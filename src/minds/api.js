import { getAccessToken } from '../backend/supabaseClient';

/**
 * Client for /api/minds-chat.
 *
 * The endpoint streams Server-Sent Events:
 *   {"type":"meta","grounded":[...],"sources":[...],"mind":{...}}
 *   {"type":"delta","text":"..."}   (repeated)
 *   {"type":"done"}
 *   {"type":"error","message":"..."}
 *
 * Every request carries the Supabase access token. The server verifies it and
 * takes the user id from the verified token, never from this payload, so
 * nothing here can ask for someone else's rate limit or chats.
 */

export class MindsApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

/**
 * The functions are served from the origin root — Vercel in production, the
 * local dev server in development — so this path is never prefixed with
 * PUBLIC_URL, which is "/Velora" for the Pages build and "/" in dev.
 */
const ENDPOINT = '/api/minds-chat';

export async function streamMindReply(
  { slug, message, history = [] },
  { onMeta, onDelta, onDone, onError, signal } = {}
) {
  let token = '';
  try {
    token = await getAccessToken();
  } catch (error) {
    token = '';
  }
  if (!token) {
    onError?.(new MindsApiError('Your session has ended. Sign in again to keep talking.', 401));
    return;
  }

  let response;
  try {
    response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        slug,
        message,
        history: history.slice(-12),
      }),
      signal,
    });
  } catch (err) {
    if (err?.name === 'AbortError') return;
    onError?.(new MindsApiError('Could not reach the Minds service. Check your connection and try again.'));
    return;
  }

  if (!response.ok || !response.body) {
    const status = response.status;
    let detail =
      status === 401
        ? 'Your session has ended. Sign in again to keep talking.'
        : status === 429
        ? 'You have sent a lot of messages. Wait a few minutes and try again.'
        : 'The mind could not answer right now.';
    try {
      const data = await response.json();
      if (data?.error && status !== 401) detail = data.error;
    } catch {
      // non-JSON error body
    }
    onError?.(new MindsApiError(detail, status));
    return;
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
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
          else if (event.type === 'done') onDone?.();
          else if (event.type === 'error') {
            onError?.(new MindsApiError(event.message || 'The mind could not answer right now.'));
          }
        }
      }
    }
  } catch (err) {
    if (err?.name === 'AbortError') return;
    onError?.(new MindsApiError('The connection dropped mid-answer. Try again.'));
  }
}
