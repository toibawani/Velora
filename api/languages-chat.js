const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { z } = require('zod');
const {
  bearer,
  requireUser,
  rateLimit,
  costCap,
  claimIdempotency,
  releaseIdempotency,
  corsHeaders,
  blockedOrigin,
  bodyTooLarge,
} = require('./lib/auth');
const { getConfig } = require('./lib/config');
const { consumeQuota } = require('./lib/quota');
const { beginRequest } = require('./lib/log');
const { streamChat, completeText } = require('./lib/model');

const MAX_MESSAGE_CHARS = 2500;
const MAX_HISTORY_MESSAGES = 20;
const MAX_SUMMARY_CHARS = 2000;
const RECENT_TURNS = 12;

const LIMIT = { userMax: 20, ipMax: 40, windowMs: 10 * 60 * 1000 };

const requestSchema = z
  .object({
    language: z.string().trim().min(1).max(40),
    level: z.enum(['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2']),
    message: z.string().trim().min(1).max(MAX_MESSAGE_CHARS),
    summary: z.string().max(MAX_SUMMARY_CHARS).optional().default(''),
    goals: z.string().max(1000).optional().default(''),
    history: z
      .array(
        z
          .object({
            role: z.enum(['user', 'assistant']),
            content: z.string().min(1).max(MAX_MESSAGE_CHARS),
          })
          .strict()
      )
      .max(MAX_HISTORY_MESSAGES)
      .default([]),
  })
  .strict();

const ERROR_TEXT = {
  not_configured: 'Languages is not configured on this deployment yet.',
  unauthorized: 'Your session ended. Sign in again to keep talking.',
  unverified: 'Confirm your email address before talking with a partner.',
  forbidden_origin: 'This request is not allowed from this address.',
  bad_request: 'That message could not be read.',
  rate_limited: 'You have sent a lot of messages. Wait a few minutes and try again.',
  quota_exhausted: 'You have used today\'s messages. The count resets at midnight UTC.',
  too_large: 'That request is too large.',
  busy: 'The partner is not answering right now. Try again in a moment.',
  duplicate: 'That message is already being answered.',
  misconfigured: 'Languages is misconfigured on this deployment.',
  disabled: 'Language partners are turned off on this deployment right now.',
  timeout: 'The sign-in service took too long to answer. Try again.',
  upstream: 'The partner could not answer just now. Try again.',
  stream: 'The connection dropped mid-answer. Try again.',
};

const headers = (req, extra = {}) => ({
  ...corsHeaders(req),
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
  ...extra,
});

function jsonError(req, res, status, key, extraHeaders = {}) {
  res.writeHead(status, headers(req, { 'Content-Type': 'application/json', ...extraHeaders }));
  res.end(JSON.stringify({ error: ERROR_TEXT[key] || ERROR_TEXT.upstream, code: key }));
}

function send(res, payload) {
  if (!res.writableEnded) res.write(`data: ${JSON.stringify(payload)}\n\n`);
}

let promptBuilder = null;
async function loadPromptBuilder() {
  if (!promptBuilder) {
    const mod = await import(pathToFileURL(path.join(__dirname, '..', 'src', 'languages', 'bot', 'systemPrompt.js')).href);
    promptBuilder = mod.buildLanguageBotPrompt;
  }
  return promptBuilder;
}

async function main(req, res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

  if (req.method === 'OPTIONS') {
    res.writeHead(204, headers(req));
    return res.end();
  }
  if (req.method !== 'POST') {
    res.writeHead(405, headers(req, { Allow: 'POST, OPTIONS', 'Content-Type': 'application/json' }));
    return res.end(JSON.stringify({ error: 'Method not allowed' }));
  }
  if (blockedOrigin(req)) return jsonError(req, res, 403, 'forbidden_origin');
  if (bodyTooLarge(req)) return jsonError(req, res, 413, 'too_large');

  const { user, reason } = await requireUser(req);
  if (reason === 'not_configured') return jsonError(req, res, 503, 'not_configured');
  if (reason === 'timeout') return jsonError(req, res, 503, 'timeout');
  if (reason === 'unverified') return jsonError(req, res, 403, 'unverified');
  if (!user) return jsonError(req, res, 401, 'unauthorized');

  const config = getConfig();
  if (process.env.LANG_BOT_ENABLED === 'false') return jsonError(req, res, 503, 'disabled');
  if (!config.apiKey) return jsonError(req, res, 503, 'misconfigured');

  const limited = rateLimit(req, user.id, LIMIT);
  if (limited.limited) {
    return jsonError(req, res, 429, 'rate_limited', { 'Retry-After': String(limited.retryAfter) });
  }
  const cap = costCap(user.id);
  if (cap.limited) {
    return jsonError(req, res, 429, 'rate_limited', { 'Retry-After': String(cap.retryAfter) });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = null; }
  }
  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) return jsonError(req, res, 400, 'bad_request');
  const { language, level, message, history, summary, goals } = parsed.data;

  const idempotencyKey = String(req.headers['idempotency-key'] || '').trim();
  if (idempotencyKey && !/^[\w:.-]{8,128}$/.test(idempotencyKey)) {
    return jsonError(req, res, 400, 'bad_request');
  }

  // Spend one of today's messages before a token is spent, the same way the
  // Minds endpoint does. The account comes from the verified token, never the
  // body, and an unreachable counter refuses instead of passing free traffic.
  let quota;
  try {
    quota = await consumeQuota({
      baseUrl: process.env.SUPABASE_URL,
      serviceKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
      userId: user.id,
      userCap: process.env.LANG_USER_DAILY_CAP || process.env.LANG_DAILY_CAP,
      globalCap: process.env.LANG_GLOBAL_DAILY_CAP || process.env.MINDS_GLOBAL_DAILY_CAP,
    });
  } catch (error) {
    if (error?.name === 'AbortError') return undefined;
    const code = error?.code === 'not_configured' ? 'misconfigured' : 'busy';
    return jsonError(req, res, 503, code);
  }
  if (!quota.allowed) {
    return jsonError(req, res, 429, 'quota_exhausted', {
      'Retry-After': String(Math.max(1, Math.ceil((Date.parse(quota.resetAt) - Date.now()) / 1000))),
    });
  }

  if (!claimIdempotency(user.id, idempotencyKey)) {
    return jsonError(req, res, 409, 'duplicate');
  }

  const buildPrompt = await loadPromptBuilder();
  const system = buildPrompt({ language, level, goals });

  // Fold older turns into summary if long.
  let rollingSummary = summary;
  if (history.length > RECENT_TURNS) {
    const older = history.slice(0, history.length - RECENT_TURNS);
    const folded = await completeText({
      system: 'Compress the conversation into at most 80 words, preserving questions and answers.',
      messages: [{ role: 'user', content: older.map((t) => `${t.role}: ${t.content}`).join('\n').slice(0, 8000) }],
      maxTokens: 200,
    });
    if (folded) rollingSummary = folded.slice(0, MAX_SUMMARY_CHARS);
  }
  const recent = history.slice(-RECENT_TURNS);

  const messages = [...recent, { role: 'user', content: message }];
  if (rollingSummary) {
    // inject as system suffix
  }

  const fullSystem = rollingSummary ? `${system}\n\nCONVERSATION SO FAR:\n${rollingSummary}` : system;

  res.writeHead(200, headers(req, {
    'Content-Type': 'text/event-stream; charset=utf-8',
    'Cache-Control': 'no-cache, no-transform',
    Connection: 'keep-alive',
    'X-Accel-Buffering': 'no',
  }));

  const heartbeat = setInterval(() => {
    if (!res.writableEnded) res.write(': keep-alive\n\n');
  }, 15000);
  if (typeof heartbeat.unref === 'function') heartbeat.unref();

  send(res, { type: 'meta', summary: rollingSummary || undefined });

  const controller = new AbortController();
  const abort = () => controller.abort();
  req.on('close', abort);
  req.on('aborted', abort);

  let result;
  try {
    result = await streamChat({
      system: fullSystem,
      messages,
      maxTokens: config.maxOutputTokens,
      signal: controller.signal,
      onDelta: (text) => send(res, { type: 'delta', text }),
    });
  } finally {
    clearInterval(heartbeat);
  }

  if (!result.ok) releaseIdempotency(user.id, idempotencyKey);
  if (result.ok) {
    send(res, { type: 'done' });
  } else if (result.status !== 499) {
    send(res, { type: 'error', message: result.status === 429 ? ERROR_TEXT.busy : ERROR_TEXT.upstream, code: result.status === 429 ? 'busy' : 'upstream' });
  }
  res.end();
}

module.exports = async function handler(req, res) {
  const request = beginRequest(req, '/api/languages-chat');
  res.setHeader('X-Request-Id', request.id);
  try {
    await main(req, res);
    request.done(res.statusCode || 200);
  } catch (error) {
    console.error('[languages] unhandled', error?.message || error);
    request.fail(error);
    if (!res.headersSent) {
      jsonError(req, res, 500, 'upstream');
    } else if (!res.writableEnded) {
      send(res, { type: 'error', message: ERROR_TEXT.stream, code: 'stream' });
      res.end();
    }
  }
};

module.exports.requestSchema = requestSchema;