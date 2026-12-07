/**
 * Write queue with retry and backoff for flaky networks.
 *
 * Stores pending writes in localStorage so they survive a reload.
 * Each write has a unique idempotency key to prevent double-sends across tabs.
 * States: 'saving' | 'saved' | 'failed' (with retry button).
 *
 * Usage:
 *   const q = createWriteQueue({ onStateChange });
 *   q.enqueue({ table, row, idempotencyKey });
 *   // q.state -> 'saving' | 'saved' | 'failed'
 *   // q.retry() -> retry failed writes
 */

import { KEYS } from './storage';
const STORAGE_KEY = KEYS.WRITE_QUEUE;

const DEFAULT_MAX_RETRIES = 5;
const DEFAULT_BASE_DELAY_MS = 1000;
const DEFAULT_MAX_DELAY_MS = 30000;

export function createWriteQueue({ onStateChange, maxRetries = DEFAULT_MAX_RETRIES, baseDelay = DEFAULT_BASE_DELAY_MS, maxDelay = DEFAULT_MAX_DELAY_MS } = {}) {
  let queue = [];
  let state = 'saved'; // 'saving' | 'saved' | 'failed'
  let retryCount = 0;
  let retryTimer = null;

  // Load queue from localStorage on init
  function load() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        queue = JSON.parse(raw);
        if (queue.length > 0) {
          state = 'saving';
          onStateChange?.(state);
        }
      }
    } catch {
      queue = [];
    }
  }

  function persist() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(queue));
    } catch {
      // Storage full or blocked — queue stays in memory only
    }
  }

  function setState(newState) {
    state = newState;
    onStateChange?.(state);
  }

  function enqueue(write) {
    const entry = {
      ...write,
      id: write.idempotencyKey || `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      createdAt: new Date().toISOString(),
      retries: 0,
      nextRetryAt: Date.now(),
    };
    // Dedup by idempotency key
    const existing = queue.find(q => q.id === entry.id);
    if (existing) return; // Already queued
    queue.push(entry);
    persist();
    setState('saving');
    scheduleProcess();
  }

  function scheduleProcess() {
    if (retryTimer) clearTimeout(retryTimer);
    const now = Date.now();
    const next = queue.find(q => q.nextRetryAt <= now);
    if (!next) {
      if (queue.length === 0) {
        setState('saved');
      } else {
        const earliest = Math.min(...queue.map(q => q.nextRetryAt));
        retryTimer = setTimeout(scheduleProcess, Math.max(0, earliest - now));
      }
      return;
    }
    processQueue();
  }

  async function processQueue() {
    if (queue.length === 0) {
      setState('saved');
      return;
    }

    const entry = queue[0];
    if (entry.nextRetryAt > Date.now()) {
      retryTimer = setTimeout(scheduleProcess, entry.nextRetryAt - Date.now());
      return;
    }

    setState('saving');
    try {
      // The actual write function must be provided by the caller
      if (typeof entry.execute === 'function') {
        await entry.execute(entry);
      }
      // Success: remove from queue
      queue.shift();
      persist();
      retryCount = 0;
      scheduleProcess();
    } catch (error) {
      entry.retries += 1;
      if (entry.retries >= maxRetries) {
        setState('failed');
        queue.unshift(entry); // Keep failed entry at front
        persist();
        return;
      }
      const delay = Math.min(baseDelay * Math.pow(2, entry.retries - 1), maxDelay);
      entry.nextRetryAt = Date.now() + delay;
      persist();
      retryTimer = setTimeout(scheduleProcess, delay);
    }
  }

  function retry() {
    if (queue.length === 0) {
      setState('saved');
      return;
    }
    // Reset retry counts and retry immediately
    for (const entry of queue) {
      entry.retries = 0;
      entry.nextRetryAt = Date.now();
    }
    persist();
    scheduleProcess();
  }

  function clear() {
    queue = [];
    persist();
    setState('saved');
    if (retryTimer) clearTimeout(retryTimer);
  }

  // Initialize
  load();

  return {
    get state() { return state; },
    get queue() { return [...queue]; },
    get pendingCount() { return queue.length; },
    enqueue,
    retry,
    clear,
  };
}
