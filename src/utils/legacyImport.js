import { z } from 'zod';
import { KEYS } from './storage';

/**
 * Data written before this browser had an account.
 *
 * Accounts changed where local data is read from: every key is now scoped to
 * the signed-in user (`velora_u<id>_notes`), so the old unscoped keys
 * (`velora_notes`) are invisible to a signed-in app. That is correct for
 * privacy and it is also how a returning reader loses their notes: the app
 * signs them in, reads an empty namespace, and offers them a blank slate while
 * their work sits two keys away.
 *
 * This module is the inventory of that older data: what is there, how much of
 * it, and whether it can be read at all. It does not write anything and it does
 * not delete anything. The import lives in accountSync, because the import is
 * an account operation and it has to go through the same queue as every other
 * write.
 *
 * Rules:
 *  - Only real reader data is offered. Theme, text size, onboarding answers and
 *    analytics opt-ins are device settings, and importing them into an account
 *    would move a choice the reader made about this screen.
 *  - A value that does not parse is reported, not skipped in silence and not
 *    deleted. A corrupt note may still be recoverable by hand.
 *  - Reading never mutates.
 */

const stamp = z.string().optional();

const noteSchema = z.object({
  id: z.string().optional(),
  topicId: z.string().optional(),
  topicTitle: z.string().optional(),
  body: z.string().min(1),
  createdAt: stamp,
  updatedAt: stamp,
});

const questionSchema = z.object({
  id: z.string().optional(),
  question: z.string().min(1),
  subject: z.string().optional(),
  topicId: z.string().nullable().optional(),
  createdAt: stamp,
});

const taskSchema = z.object({
  id: z.string().optional(),
  text: z.string().min(1),
  topicId: z.string().nullable().optional(),
  done: z.boolean().optional(),
  createdAt: stamp,
});

const gameRoundSchema = z.object({
  score: z.number(),
  max: z.number().optional(),
  at: z.string().optional(),
});

const gameRecordSchema = z.object({
  best: z.number().optional(),
  max: z.number().optional(),
  plays: z.number().optional(),
  at: z.string().optional(),
  rounds: z.array(gameRoundSchema).optional(),
});

const progressEventSchema = z.object({
  topic_id: z.string().min(1),
  kind: z.string().min(1),
  day: z.string().optional(),
});

const messageSchema = z.object({
  role: z.enum(['user', 'assistant']),
  content: z.string(),
  ts: z.number().optional(),
});

/** The dot-prefixed keys conversations used before they were registered. */
const LEGACY_CHAT_PREFIX = 'velora.mindchat.';

/** A stored value, unwrapped from the version envelope when it has one. */
function readRaw(key) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return { found: false };
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && typeof parsed.v === 'number' && 'data' in parsed) {
      return { found: true, value: parsed.data };
    }
    return { found: true, value: parsed };
  } catch (error) {
    return { found: true, corrupt: error.message || 'not readable' };
  }
}

const ownKeys = () => {
  const keys = [];
  try {
    for (let index = 0; index < window.localStorage.length; index += 1) {
      const key = window.localStorage.key(index);
      if (typeof key === 'string' && key.startsWith('velora')) keys.push(key);
    }
  } catch {
    return [];
  }
  return keys;
};

/** Keys from another account's namespace are not this device's older data. */
const belongsToAnotherAccount = (key) => /^velora_u[\w-]+_/.test(key);

const plural = (count, one, many) => `${count} ${count === 1 ? one : many}`;

/**
 * What is on this device, family by family.
 *
 * Returns `families` in a fixed order, each with a count a sentence can use, the
 * parsed rows ready for import, and the exact storage keys it came from so the
 * import can clear only what it confirmed.
 */
export function scanLegacy() {
  if (typeof window === 'undefined' || !window.localStorage) {
    return { available: false, families: [], corrupt: [], total: 0, keys: [] };
  }

  const families = [];
  const corrupt = [];
  const keys = ownKeys().filter((key) => !belongsToAnotherAccount(key));

  const pushFamily = (family) => {
    if (family.count > 0) families.push(family);
  };

  const readFamily = ({ id, label, key, parse, count, unit }) => {
    const read = readRaw(key);
    if (!read.found) return;
    if (read.corrupt) {
      corrupt.push({ key, reason: read.corrupt });
      return;
    }
    const parsed = parse(read.value);
    if (!parsed.ok) {
      corrupt.push({ key, reason: parsed.reason });
      return;
    }
    pushFamily({
      id,
      label,
      keys: [key],
      count: count(parsed.rows),
      unit,
      rows: parsed.rows,
    });
  };

  const arrayOf = (schema) => (value) => {
    if (!Array.isArray(value)) return { ok: false, reason: 'expected a list' };
    const rows = value.map((item) => schema.safeParse(item)).filter((r) => r.success).map((r) => r.data);
    if (rows.length === 0 && value.length > 0) return { ok: false, reason: 'no item in the list was readable' };
    return { ok: true, rows };
  };

  readFamily({
    id: 'notes',
    label: 'Notes on topics',
    key: KEYS.TOPIC_NOTES,
    parse: arrayOf(noteSchema),
    count: (rows) => rows.length,
    unit: ['note', 'notes'],
  });

  readFamily({
    id: 'questions',
    label: 'Question desk',
    key: KEYS.QUESTION_DESK,
    parse: arrayOf(questionSchema),
    count: (rows) => rows.length,
    unit: ['question', 'questions'],
  });

  readFamily({
    id: 'next_up',
    label: 'Next up list',
    key: KEYS.TASKS,
    parse: arrayOf(taskSchema),
    count: (rows) => rows.length,
    unit: ['item', 'items'],
  });

  readFamily({
    id: 'progress',
    label: 'Reading progress',
    key: KEYS.PROGRESS_EVENTS,
    parse: arrayOf(progressEventSchema),
    count: (rows) => new Set(rows.map((row) => `${row.topic_id}|${row.day || ''}`)).size,
    unit: ['topic read', 'topics read'],
  });

  readFamily({
    id: 'games',
    label: 'Game results',
    key: KEYS.GAME_RESULTS,
    parse: (value) => {
      if (!value || typeof value !== 'object' || Array.isArray(value)) {
        return { ok: false, reason: 'expected a record per game' };
      }
      const rows = {};
      Object.entries(value).forEach(([gameId, record]) => {
        const parsed = gameRecordSchema.safeParse(record);
        if (parsed.success) rows[gameId] = parsed.data;
      });
      return Object.keys(rows).length ? { ok: true, rows } : { ok: false, reason: 'no game record was readable' };
    },
    count: (rows) => Object.keys(rows).length,
    unit: ['game', 'games'],
  });

  // Conversations. One key per Mind, written unwrapped by the older chat store.
  const chatKeys = keys.filter((key) => key.startsWith(LEGACY_CHAT_PREFIX));
  const chats = {};
  chatKeys.forEach((key) => {
    const slug = key.slice(LEGACY_CHAT_PREFIX.length);
    const read = readRaw(key);
    if (read.corrupt) {
      corrupt.push({ key, reason: read.corrupt });
      return;
    }
    if (!Array.isArray(read.value)) {
      corrupt.push({ key, reason: 'expected a list of messages' });
      return;
    }
    const messages = read.value
      .map((message) => messageSchema.safeParse(message))
      .filter((r) => r.success)
      .map((r) => r.data);
    if (messages.length) chats[slug] = messages;
  });
  pushFamily({
    id: 'mind_chats',
    label: 'Conversations',
    keys: chatKeys,
    chats,
    count: Object.keys(chats).length,
    unit: ['conversation', 'conversations'],
  });

  const total = families.reduce((sum, family) => sum + family.count, 0);
  return { available: true, families, corrupt, total, keys };
}

/** A sentence for what was found, e.g. "3 notes, 1 conversation". */
export function describeLegacy(scan = scanLegacy()) {
  return scan.families
    .map((family) => plural(family.count, family.unit[0], family.unit[1]))
    .join(', ');
}

/**
 * Removes the older copies of the families that were confirmed on the server.
 *
 * Only called after the account write succeeded. A family that did not confirm
 * keeps its old keys: the data is still here, and the outbox is already
 * retrying the write.
 */
export function clearLegacy(families) {
  if (typeof window === 'undefined' || !window.localStorage) return 0;
  let removed = 0;
  families.forEach((family) => {
    (family.keys || []).forEach((key) => {
      try {
        window.localStorage.removeItem(key);
        removed += 1;
      } catch {
        // Leave the rest alone rather than abandoning the loop.
      }
    });
  });
  return removed;
}

/* ------------------------------------------------------------- merging --- */

const keyOf = (fallbackPrefix, row, index) =>
  String(row.id || `${fallbackPrefix}:${String(row.body || row.text || row.question || '').slice(0, 40)}:${index}`);

/** Union by identity, existing copy kept unless the old one is newer. */
export function mergeNotes(current, incoming) {
  const byId = new Map();
  (Array.isArray(current) ? current : []).forEach((note, index) => {
    byId.set(keyOf('note', note, index), note);
  });
  incoming.forEach((note, index) => {
    const key = keyOf('note', note, index);
    const existing = byId.get(key);
    if (!existing) {
      byId.set(key, { ...note, id: note.id || key });
      return;
    }
    const existingAt = Date.parse(existing.updatedAt || existing.createdAt || 0);
    const nextAt = Date.parse(note.updatedAt || note.createdAt || 0);
    if (Number.isNaN(existingAt) || nextAt > existingAt) {
      byId.set(key, { ...existing, ...note, id: existing.id || key });
    }
  });
  return [...byId.values()];
}

export function mergeQuestions(current, incoming) {
  const byId = new Map();
  (Array.isArray(current) ? current : []).forEach((question, index) => {
    byId.set(keyOf('question', question, index), question);
  });
  incoming.forEach((question, index) => {
    const key = keyOf('question', question, index);
    if (!byId.has(key)) byId.set(key, { ...question, id: question.id || key });
  });
  return [...byId.values()];
}

export function mergeTasks(current, incoming) {
  const byId = new Map();
  (Array.isArray(current) ? current : []).forEach((task, index) => {
    byId.set(keyOf('task', task, index), task);
  });
  incoming.forEach((task, index) => {
    const key = keyOf('task', task, index);
    const existing = byId.get(key);
    if (!existing) {
      byId.set(key, { ...task, id: task.id || key });
      return;
    }
    // Done is a one-way door: a task finished on either copy stays finished.
    if (task.done && !existing.done) byId.set(key, { ...existing, done: true });
  });
  return [...byId.values()];
}

export function mergeProgress(current, incoming) {
  const seen = new Set();
  const merged = [];
  [...(Array.isArray(current) ? current : []), ...incoming].forEach((event) => {
    if (!event || typeof event.topic_id !== 'string') return;
    const key = `${event.topic_id}|${event.kind || ''}|${String(event.day || '').slice(0, 10)}`;
    if (seen.has(key)) return;
    seen.add(key);
    merged.push(event);
  });
  return merged;
}

export function mergeGames(current, incoming) {
  const merged = { ...(current && typeof current === 'object' ? current : {}) };
  Object.entries(incoming || {}).forEach(([gameId, record]) => {
    const existing = merged[gameId] || { best: 0, max: 0, plays: 0, at: null, rounds: [] };
    const rounds = [...(existing.rounds || []), ...(record.rounds || [])];
    const byAt = new Map();
    rounds.forEach((round) => {
      const key = String(round.at || `${round.score}`);
      if (!byAt.has(key)) byAt.set(key, round);
    });
    const sorted = [...byAt.values()].sort((a, b) => String(b.at || '').localeCompare(String(a.at || '')));
    merged[gameId] = {
      best: Math.max(Number(existing.best) || 0, Number(record.best) || 0),
      max: Math.max(Number(existing.max) || 0, Number(record.max) || 0),
      plays: (Number(existing.plays) || 0) + (Number(record.plays) || 0),
      at: existing.at && record.at ? (String(existing.at) > String(record.at) ? existing.at : record.at) : existing.at || record.at || null,
      rounds: sorted.slice(0, 5),
    };
  });
  return merged;
}

export function mergeMessages(current, incoming) {
  const existing = Array.isArray(current) ? current : [];
  if (!existing.length) return incoming;
  if (!incoming.length) return existing;
  // Keep whichever transcript is longer; a shorter one is an older copy.
  return incoming.length >= existing.length ? incoming : existing;
}

export { LEGACY_CHAT_PREFIX };
