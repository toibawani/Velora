/**
 * Client for /api/minds-chat.
 *
 * The endpoint streams Server-Sent Events:
 *   {"type":"meta","grounded":[...],"sources":[...],"mind":{...}}
 *   {"type":"delta","text":"..."}   (repeated)
 *   {"type":"done"}
 *   {"type":"error","message":"..."}
 */

export class MindsApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

export async function streamMindReply(
  { slug, message, history = [] },
  { onMeta, onDelta, onDone, onError, signal } = {}
) {
  let response;
  try {
    response = await fetch(`${window.location.origin}/api/minds-chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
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
    let detail = 'The mind could not answer right now.';
    try {
      const data = await response.json();
      if (data?.error) detail = data.error;
    } catch {
      // non-JSON error body
    }
    onError?.(new MindsApiError(detail, response.status));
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
          else if (event.type === 'error') onError?.(new MindsApiError(event.message || 'The mind could not answer right now.'));
        }
      }
    }
  } catch (err) {
    if (err?.name === 'AbortError') return;
    onError?.(new MindsApiError('The connection dropped mid-answer. Try again.'));
  }
}
