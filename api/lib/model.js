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

  const upstream = await fetch(request.url, {
    method: 'POST',
    headers: request.headers,
    body: JSON.stringify(request.body),
    signal,
  });

  if (!upstream.ok || !upstream.body) {
    const detail = await upstream.text().catch(() => '');
    // Server log only; the client gets a sanitized message from the endpoint.
    console.error('[minds] upstream error', upstream.status, detail.slice(0, 400));
    return { ok: false, status: upstream.status };
  }

  const reader = upstream.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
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
        if (text) onDelta(text);
        if (doneFromEvent(config.provider, event)) return { ok: true, status: 200 };
      }
    }
    return { ok: true, status: 200 };
  } catch (error) {
    if (signal?.aborted) return { ok: false, status: 499 };
    console.error('[minds] stream read failed', error?.message || error);
    return { ok: false, status: 502 };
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

  const upstream = await fetch(request.url, {
    method: 'POST',
    headers: request.headers,
    body: JSON.stringify(request.body),
  });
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
