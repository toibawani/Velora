import { getAccessToken } from '../backend/supabaseClient';

export class LanguageBotApiError extends Error {
  constructor(message, status, code = '') {
    super(message);
    this.status = status;
    this.code = code;
  }
}

const ENDPOINT = '/api/languages-chat';

const LOCAL_TEXT = {
  network: 'Could not reach the language partner. Check your connection and try again.',
  dropped: 'The connection dropped mid-answer. Try again.',
  session: 'Your session has ended. Sign in again to keep talking.',
};

export async function streamLanguageReply(
  { language, level, message, history = [], summary = '', goals = '', idempotencyKey = '' },
  { onMeta, onDelta, onDone, onError, signal } = {}
) {
  let token = '';
  try {
    token = await getAccessToken();
  } catch {
    token = '';
  }
  if (!token) {
    onError?.(new LanguageBotApiError(LOCAL_TEXT.session, 401, 'unauthorized'));
    return;
  }

  let response;
  try {
    response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        ...(idempotencyKey ? { 'Idempotency-Key': idempotencyKey } : {}),
      },
      body: JSON.stringify({
        language,
        level,
        message,
        history: history.slice(-20),
        summary: summary.slice(0, 2000),
        goals,
      }),
      signal,
    });
  } catch (err) {
    if (err?.name === 'AbortError') return;
    onError?.(new LanguageBotApiError(LOCAL_TEXT.network, 0, 'network'));
    return;
  }

  if (!response.ok || !response.body) {
    const status = response.status;
    let text =
      status === 401
        ? LOCAL_TEXT.session
        : status === 429
          ? 'You have sent a lot of messages. Wait a few minutes and try again.'
          : status === 503
            ? 'The language partner is not available on this deployment yet.'
            : 'The partner could not answer right now.';
    let code = '';
    try {
      const data = await response.json();
      if (data?.error) text = data.error;
      if (data?.code) code = data.code;
    } catch {
      // ignore
    }
    onError?.(new LanguageBotApiError(text, status, code));
    return;
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let sawDone = false;
  let sawError = false;

  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      let idx;
      // eslint-disable-next-line no-cond-assign
      while ((idx = buffer.indexOf('\n\n')) >= 0) {
        const block = buffer.slice(0, idx);
        buffer = buffer.slice(idx + 2);
        for (const line of block.split('\n')) {
          if (!line.startsWith('data:')) continue;
          let event;
          try {
            event = JSON.parse(line.slice(5).trim());
          } catch {
            continue;
          }
          if (event.type === 'meta') onMeta?.(event);
          else if (event.type === 'delta') onDelta?.(event.text);
          else if (event.type === 'done') {
            sawDone = true;
            onDone?.();
          } else if (event.type === 'error') {
            sawError = true;
            onError?.(
              new LanguageBotApiError(event.message || 'The partner could not answer right now.', 0, event.code || '')
            );
          }
        }
      }
    }
    if (!sawDone && !sawError) onDone?.();
  } catch (err) {
    if (err?.name === 'AbortError') return;
    onError?.(new LanguageBotApiError(LOCAL_TEXT.dropped, 0, 'stream'));
  }
}