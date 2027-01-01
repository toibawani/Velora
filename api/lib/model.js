/**
 * One small model adapter: streaming and non-streaming, two providers.
 *
 * Anthropic's Messages API is the default. An OpenAI-compatible endpoint is
 * supported because deployers sometimes route through a gateway; that is a
 * configuration change, not a second code path in the app.
 *
 * This file never throws a provider error at the caller with provider detail
 * attached: status codes are returned, and the endpoint decides what a client
 * is allowed to see. Upstream bodies are logged server-side, truncated.
 */

const { getConfig } = require('./config');

function sanitizeMessages(messages) {
  // Providers require alternating roles. Merge consecutive same-role turns and
  // drop anything before the first user turn.
  const merged = [];
  for (const turn of messages) {
    if (!turn || !turn.content) continue;
    const role = turn.role === 'assistant' ? 'assistant' : 'user';
    const content = String(turn.content).slice(0, 6000);
    const last = merged[merged.length - 1];
    if (last && last.role === role) last.content += `\n\n${content}`;
    else merged.push({ role, content });
  }
  while (merged.length && merged[0].role !== 'user') merged.shift();
  return merged;
}

function anthropicBody({ system, messages, maxTokens, stream }) {
  const { model } = getConfig();
  return {
    model,
    max_tokens: maxTokens,
    system,
    messages,
    stream,
    // A little warmth. The dossier supplies the voice; the temperature only
    // stops it reciting. Not high enough to invite invention.
    temperature: 0.72,
  };
}

function openaiBody({ system, messages, maxTokens, stream }) {
  const { model } = getConfig();
  return {
    model,
    max_tokens: maxTokens,
    temperature: 0.72,
    stream,
    messages: system ? [{ role: 'system', content: system }, ...messages] : messages,
  };
}

function requestFor({ system, messages, maxTokens, stream }) {
  const config = getConfig();
  if (config.provider === 'openai') {
    return {
      url: `${config.baseUrl}/chat/completions`,
      headers: {
        'content-type': 'application/json',
        authorization: `Bearer ${config.apiKey}`,
      },
      body: openaiBody({ system, messages, maxTokens, stream }),
    };
  }
  return {
    url: `${config.baseUrl}/v1/messages`,
    headers: {
      'content-type': 'application/json',
      'x-api-key': config.apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: anthropicBody({ system, messages, maxTokens, stream }),
  };
}

/** Pull a text delta out of one SSE data payload, for either provider. */
function deltaFromEvent(provider, event) {
  if (provider === 'openai') {
    return event?.choices?.[0]?.delta?.content || '';
  }
  if (event?.type === 'content_block_delta' && event.delta?.type === 'text_delta') {
    return event.delta.text || '';
  }
  return '';
}

function doneFromEvent(provider, event) {
  if (provider === 'openai') return Boolean(event?.choices?.[0]?.finish_reason);
  return event?.type === 'message_stop';
}

function errorFromEvent(event) {
  if (event?.type === 'error') return event.error?.message || 'upstream error';
  return '';
}

/**
 * Timing and retry policy. One place, because a timeout that lives in three
 * files is a timeout nobody can reason about.
 *
 *   FIRST_BYTE_MS  how long the provider may take before it has sent headers.
 *   TOTAL_MS       the whole stream, once headers arrived.
 *   MAX_RETRIES    two extra attempts, and only before a byte of text is sent.
 *
 * A retry after streaming started would duplicate text at the client, so it is
 * never done. Only 429, 529, 5xx and network failures retry; every other 4xx is
 * a request the provider will refuse again just as fast.
 */
const FIRST_BYTE_MS = 15000;
const TOTAL_MS = 90000;
const MAX_RETRIES = 2;
const RETRY_BASE_MS = 500;

const RETRYABLE_STATUS = new Set([429, 529, 500, 502, 503, 504]);

/**
 * How long the provider asked us to wait, in whole seconds.
 *
 * Groq's 429 body says "Please try again in 7.5s" and also sends Retry-After.
 * Reading both lets the browser show a real countdown instead of "wait a
 * moment". Returns 0 when the provider gave no usable hint.
 */
function retrySeconds(header, body) {
  const fromHeader = Number(header);
  if (Number.isFinite(fromHeader) && fromHeader > 0) return Math.ceil(fromHeader);
  const fromBody = /try again in ([0-9.]+)\s*s/i.exec(body || '');
  if (fromBody) {
    const n = Number(fromBody[1]);
    if (Number.isFinite(n) && n > 0) return Math.ceil(n);
  }
  return 0;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Full jitter: uniform between 0 and the exponential ceiling. */
function backoff(attempt, retryAfterHeader) {
  const retryAfter = Number(retryAfterHeader);
  if (Number.isFinite(retryAfter) && retryAfter > 0) {
    return Math.min(retryAfter * 1000, 20000);
  }
  const ceiling = RETRY_BASE_MS * 2 ** attempt;
  return Math.floor(Math.random() * ceiling);
}

/**
 * One attempt to open the stream. Resolves with the response, or with a status
 * when the failure is of a kind that may be retried. The caller decides.
 */
async function openStream(request, signal) {
  const controller = new AbortController();
  const forward = () => controller.abort();
  if (signal) {
    if (signal.aborted) controller.abort();
    else signal.addEventListener('abort', forward);
  }
  const timer = setTimeout(() => controller.abort(), FIRST_BYTE_MS);
  try {
    const upstream = await fetch(request.url, {
      method: 'POST',
      headers: request.headers,
      body: JSON.stringify(request.body),
      signal: controller.signal,
    });
    return { upstream, controller, forward };
  } catch (error) {
    const timedOut = !signal?.aborted;
    return {
      failure: { status: signal?.aborted ? 499 : timedOut ? 504 : 502, retryable: !signal?.aborted },
      controller,
      forward,
    };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Stream a reply. Calls onDelta(text) for each chunk. Resolves with
 * { ok, status } — never with provider error text.
 */
async function streamChat({ system, messages, maxTokens, signal, onDelta }) {
  const config = getConfig();
  const request = requestFor({
    system,
    messages: sanitizeMessages(messages),
    maxTokens,
    stream: true,
  });

  let opened;
  for (let attempt = 0; ; attempt += 1) {
    // The endpoint aborted because the reader closed the tab: stop immediately,
    // without retrying a request nobody is waiting for.
    if (signal?.aborted) return { ok: false, status: 499 };

    opened = await openStream(request, signal);

    if (opened.upstream) {
      const upstream = opened.upstream;
      if (upstream.ok && upstream.body) break;
      const detail = await upstream.text().catch(() => '');
      console.error('[minds] upstream error', upstream.status, detail.slice(0, 400));
      const retryAfter = retrySeconds(upstream.headers?.get?.('retry-after'), detail);
      const retryable = RETRYABLE_STATUS.has(upstream.status) && attempt < MAX_RETRIES;
      if (!retryable) {
        signal?.removeEventListener?.('abort', opened.forward);
        return { ok: false, status: upstream.status, ...(retryAfter ? { retryAfter } : {}) };
      }
      const wait = backoff(attempt, upstream.headers?.get?.('retry-after'));
      signal?.removeEventListener?.('abort', opened.forward);
      await sleep(wait);
      continue;
    }

    const failure = opened.failure;
    signal?.removeEventListener?.('abort', opened.forward);
    if (!failure.retryable || attempt >= MAX_RETRIES) {
      return { ok: false, status: failure.status };
    }
    await sleep(backoff(attempt));
  }

  const upstream = opened.upstream;
  const controller = opened.controller;
  // From here on the client has (or will get) real text; a retry would duplicate
  // it, so the only remaining timeout is the overall stream deadline.
  const total = setTimeout(() => controller.abort(), TOTAL_MS);

  const reader = upstream.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let wroteText = false;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      let idx;
      // eslint-disable-next-line no-cond-assign
      while ((idx = buffer.indexOf('\n')) >= 0) {
        const line = buffer.slice(0, idx).trim();
        buffer = buffer.slice(idx + 1);
        if (!line.startsWith('data:')) continue;
        const payload = line.slice(5).trim();
        if (!payload || payload === '[DONE]') continue;
        let event;
        try {
          event = JSON.parse(payload);
        } catch {
          continue;
        }
        const failure = errorFromEvent(event);
        if (failure) {
          console.error('[minds] stream error', failure.slice(0, 300));
          return { ok: false, status: 502 };
        }
        const text = deltaFromEvent(config.provider, event);
        if (text) {
          wroteText = true;
          onDelta(text);
        }
        if (doneFromEvent(config.provider, event)) {
          if (!wroteText) {
            console.error('[minds] stream ended without text');
            return { ok: false, status: 502 };
          }
          return { ok: true, status: 200 };
        }
      }
    }
    if (!wroteText) {
      console.error('[minds] stream ended without text');
      return { ok: false, status: 502 };
    }
    return { ok: true, status: 200 };
  } catch (error) {
    if (signal?.aborted) return { ok: false, status: 499 };
    console.error('[minds] stream read failed', error?.message || error);
    return { ok: false, status: 502 };
  } finally {
    clearTimeout(total);
    signal?.removeEventListener?.('abort', opened.forward);
  }
}

/** Non-streaming completion, used for the rolling conversation summary. */
async function completeText({ system, messages, maxTokens }) {
  const config = getConfig();
  const request = requestFor({
    system,
    messages: sanitizeMessages(messages),
    maxTokens,
    stream: false,
  });

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FIRST_BYTE_MS);
  let upstream;
  try {
    upstream = await fetch(request.url, {
      method: 'POST',
      headers: request.headers,
      body: JSON.stringify(request.body),
      signal: controller.signal,
    });
  } catch (error) {
    console.error('[minds] summary request failed', error?.message || error);
    return '';
  } finally {
    clearTimeout(timer);
  }
  if (!upstream.ok) {
    const detail = await upstream.text().catch(() => '');
    console.error('[minds] summary upstream error', upstream.status, detail.slice(0, 300));
    return '';
  }
  const data = await upstream.json().catch(() => null);
  if (config.provider === 'openai') {
    return String(data?.choices?.[0]?.message?.content || '').trim();
  }
  const parts = Array.isArray(data?.content) ? data.content : [];
  return parts
    .filter((part) => part?.type === 'text')
    .map((part) => part.text)
    .join('')
    .trim();
}

module.exports = { streamChat, completeText, sanitizeMessages };
