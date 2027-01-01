import { getAccessToken } from '../backend/supabaseClient';

/**
 * Client for /api/minds-chat.
 *
 * The endpoint streams Server-Sent Events:
 *   {"type":"meta","grounded":[...],"sources":[...],"summary":"...","mind":{...}}
 *   {"type":"delta","text":"..."}   (repeated)
 *   {"type":"done"}
 *   {"type":"error","message":"...","code":"..."}
 *
 * Every request carries the Supabase access token. The server verifies it and
 * takes the user id from the verified token, never from this payload.
 *
 * Error messages are the server's sanitized text, or one written here for a
 * transport failure. Provider detail never reaches this file.
 */

export class MindsApiError extends Error {
  constructor(message, status, code = '') {
    super(message);
    this.status = status;
    this.code = code;
  }
}

const ENDPOINT = '/api/minds-chat';

const LOCAL_TEXT = {
  network: 'Could not reach the Minds service. Check your connection and try again.',
  dropped: 'The connection dropped mid-answer. Try again.',
  session: 'Your session has ended. Sign in again to keep talking.',
};

export async function streamMindReply(
  { slug, message, history = [], summary = '', idempotencyKey = '', lesson = null },
  { onMeta, onDelta, onDone, onError, signal } = {}
) {
  let token = '';
  try {
    token = await getAccessToken();
  } catch {
    token = '';
  }
  if (!token) {
    onError?.(new MindsApiError(LOCAL_TEXT.session, 401, 'unauthorized'));
    return;
  }

  let response;
  try {
    response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        // One key per message, reused by a retry. The server dedups per user so
        // a slow double-click cannot spend two model calls or store two turns.
        ...(idempotencyKey ? { 'Idempotency-Key': idempotencyKey } : {}),
      },
      body: JSON.stringify({
        slug,
        message,
        history: history.slice(-20),
        summary: summary.slice(0, 2000),
        // The lesson the reader just read, so the Mind can argue about it.
        ...(lesson && lesson.title ? { lesson } : {}),
      }),
      signal,
    });
  } catch (err) {
    if (err?.name === 'AbortError') return;
    onError?.(new MindsApiError(LOCAL_TEXT.network, 0, 'network'));
    return;
  }

  if (!response.ok || !response.body) {
    const status = response.status;
    let text =
      status === 401
        ? LOCAL_TEXT.session
        : status === 409
          ? 'That message is already being answered.'
          : status === 429
          ? 'You have sent a lot of messages. Wait a few minutes and try again.'
          : status === 503
            ? 'Minds is not available on this deployment yet.'
            : 'The Mind could not answer right now.';
    let code = '';
    try {
      const data = await response.json();
      if (data?.error) text = data.error;
      if (data?.code) code = data.code;
    } catch {
      // Non-JSON error body; the status-based text is enough.
    }
    onError?.(new MindsApiError(text, status, code));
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
              new MindsApiError(event.message || 'The Mind could not answer right now.', 0, event.code || '')
            );
          }
        }
      }
    }
    // A stream that ends without done and without an error is a truncation.
    // After an explicit error event the failure has already been reported;
    // calling onDone here would turn it into a false "empty reply".
    if (!sawDone && !sawError) onDone?.();
  } catch (err) {
    if (err?.name === 'AbortError') return;
    onError?.(new MindsApiError(LOCAL_TEXT.dropped, 0, 'stream'));
  }
}
