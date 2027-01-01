/**
 * /api/minds-chat — Velora Minds chat endpoint (Vercel-style serverless).
 *
 *   0. verifies the caller's Supabase access token (the id comes from that
 *      answer, never from the body) and rate-limits per user and per IP
 *   1. validates the request with zod, including a hard cap on every field
 *   2. loads the dossier, retrieves the chunks relevant to this message
 *   3. folds older turns into a rolling summary when the chat is long
 *   4. builds the system prompt server-side and streams the reply as SSE
 *
 * The browser never sees the API key, the system prompt or the dossier. A
 * request carries { slug, message, history, summary } and gets text back.
 *
 * Env (server-side only; see .env.example):
 *   ANTHROPIC_API_KEY    required (or OPENAI_API_KEY with MINDS_PROVIDER=openai)
 *   SUPABASE_URL         required, to verify the caller
 *   SUPABASE_ANON_KEY    required, to verify the caller
 *   MINDS_MODEL          optional, default claude-sonnet-5-5 (api/lib/config.js)
 *   MINDS_MAX_TOKENS     optional, capped at 1600
 *   MINDS_ALLOWED_ORIGIN optional production origin
 */

const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { z } = require('zod');
const { buildChunks, bm25Search, SECTION_BOOSTS } = require('./lib/retrieval');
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
const {
  buildSystemPrompt,
  buildRetrievalQuery,
  buildSummaryPrompt,
  summaryMessages,
} = require('./lib/prompt');

const MAX_MESSAGE_CHARS = 2500;
const MAX_HISTORY_MESSAGES = 20;
const MAX_SUMMARY_CHARS = 2000;
/** Turns kept verbatim; older turns are folded into the summary. */
const RECENT_TURNS = 12;
/**
 * Groq's free plan caps one request at 8,000 tokens per minute (input plus
 * output). Requests above that are refused with 413, so a long chat used to
 * die at turn four. The whole request is kept under a safe ceiling: a smaller
 * system prompt, a short summary, and only the newest turns kept word for word.
 * Tokens are estimated at four characters each plus a margin (measured against
 * Groq: about 4.25 characters per token for this prose).
 */
const TIGHT_BUDGET = {
  // Groq's free tier allows 8,000 tokens per minute for the whole request.
  // The old ceiling (7,600) let a ~5,300-token prompt through, so a second
  // message inside the same minute was always refused with 429 and the Mind
  // looked "limited". The prompt is now built compact and capped near 15k
  // chars (~3,500 tokens), leaving room for the reply and a second question.
  totalTokens: 6000,
  promptChars: 16000,
  summaryChars: 450,
  historyChars: 900,
  charsPerToken: 4.2,
};
/** What one account may send in ten minutes. Per user first, per IP as backup. */
const LIMIT = { userMax: 30, ipMax: 60, windowMs: 10 * 60 * 1000 };

const requestSchema = z
  .object({
    slug: z
      .string()
      .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)
      .max(80),
    message: z.string().trim().min(1).max(MAX_MESSAGE_CHARS),
    summary: z.string().max(MAX_SUMMARY_CHARS).optional().default(''),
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
    // The lesson the reader just finished, when they come from a lesson page.
    // Capped hard: it is extra reference text in the system prompt.
    lesson: z
      .object({
        title: z.string().trim().min(1).max(200),
        idea: z.string().max(3600).optional().default(''),
        uncertainty: z.string().max(1200).optional().default(''),
        answer: z.string().max(2000).optional().default(''),
      })
      .strict()
      .optional(),
  })
  .strict();

const ERROR_TEXT = {
  not_configured: 'Minds is not configured on this deployment yet.',
  unauthorized: 'Your session ended. Sign in again to keep talking.',
  unverified: 'Confirm your email address before talking with a Mind.',
  forbidden_origin:
    'Minds is not configured to accept requests from this address. This is a deployment setting, not a problem with your account.',
  bad_request: 'That message could not be read.',
  unknown_mind: 'That Mind does not exist.',
  rate_limited: 'You have sent a lot of messages. Wait a few minutes and try again.',
  quota_exhausted: 'You have used today\'s messages. The count resets at midnight UTC.',
  busy: 'The Mind is not answering right now. Try again in a moment.',
  duplicate: 'That message is already being answered.',
  misconfigured:
    'Minds has no model key on this server. Set OPENAI_API_KEY (with MINDS_PROVIDER=openai) or ANTHROPIC_API_KEY, then restart it.',
  disabled: 'Minds chat is turned off on this deployment right now.',
  timeout: 'The sign-in service took too long to answer. Try again.',
  upstream: 'The Mind could not answer just now. Your message was not lost — try again.',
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

let rosterCache = null;
async function loadRoster() {
  if (!rosterCache) {
    const mod = await import(pathToFileURL(path.join(__dirname, '..', 'src', 'minds', 'roster.js')).href);
    rosterCache = mod.MINDS || [];
  }
  return rosterCache;
}

function loadDossier(slug) {
  const dir = path.join(__dirname, '..', 'src', 'minds', 'dossiers');
  const file = path.join(dir, `${slug}.json`);
  // Defence in depth: the slug schema already forbids traversal, and this
  // makes it impossible for a future caller to bypass that.
  if (path.dirname(file) !== dir || !fs.existsSync(file)) return null;
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (error) {
    console.error('[minds] dossier parse failed', slug, error?.message || error);
    return null;
  }
}

function send(res, payload) {
  if (!res.writableEnded) res.write(`data: ${JSON.stringify(payload)}\n\n`);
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
  if (bodyTooLarge(req)) {
    res.writeHead(413, headers(req, { 'Content-Type': 'application/json' }));
    return res.end(JSON.stringify({ error: 'That message could not be read.', code: 'bad_request' }));
  }

  const { user, reason } = await requireUser(req);
  if (reason === 'not_configured') return jsonError(req, res, 503, 'not_configured');
  if (reason === 'timeout') return jsonError(req, res, 503, 'timeout');
  if (reason === 'unverified') return jsonError(req, res, 403, 'unverified');
  if (!user) return jsonError(req, res, 401, 'unauthorized');

  const config = getConfig();
  if (process.env.MINDS_CHAT_ENABLED === 'false') return jsonError(req, res, 503, 'disabled');
  if (!config.apiKey) return jsonError(req, res, 503, 'misconfigured');

  const limited = rateLimit(req, user.id, LIMIT);
  const waitText = (extra) => JSON.stringify({
    error: `You have sent a lot of messages. Try again in ${extra} seconds.`,
    code: 'rate_limited',
  });
  if (limited.limited) {
    res.writeHead(429, headers(req, {
      'Content-Type': 'application/json',
      'Retry-After': String(limited.retryAfter),
    }));
    return res.end(waitText(limited.retryAfter));
  }
  // Daily and hourly ceilings. Checked before a token is spent, and separate
  // from the burst limiter because they answer a different question: not "is
  // this too fast" but "has this account had its share today".
  const cap = costCap(user.id);
  if (cap.limited) {
    res.writeHead(429, headers(req, {
      'Content-Type': 'application/json',
      'Retry-After': String(cap.retryAfter),
    }));
    return res.end(waitText(cap.retryAfter));
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      body = null;
    }
  }
  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    // Field paths and codes only, never the reader's text.
    console.error(
      '[minds] bad request',
      JSON.stringify(parsed.error.issues.map((issue) => ({
        path: issue.path.join('.'),
        code: issue.code,
        message: issue.message,
      })))
    );
    return jsonError(req, res, 400, 'bad_request');
  }
  const { slug, message, history, summary, lesson } = parsed.data;

  const idempotencyKey = String(req.headers['idempotency-key'] || '').trim();
  if (idempotencyKey && !/^[\w:.-]{8,128}$/.test(idempotencyKey)) {
    return jsonError(req, res, 400, 'bad_request');
  }

  // Spend one of today's messages, in Postgres, before a token is spent. The
  // function takes the account from the caller's own token, so this cannot be
  // asked for on someone else's behalf, and two tabs cannot both pass at the
  // last message.
  let quota = null;
  try {
    quota = await consumeQuota({
      baseUrl: process.env.SUPABASE_URL,
      serviceKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
      userId: user.id,
      userCap: process.env.MINDS_USER_DAILY_CAP || process.env.MINDS_DAILY_CAP,
      globalCap: process.env.MINDS_GLOBAL_DAILY_CAP,
    });
  } catch (error) {
    if (error?.name === 'AbortError') return undefined;
    // No silent pass: an unreachable counter is a refusal, not a free message.
    const code = error?.code === 'not_configured' ? 'misconfigured' : 'busy';
    return jsonError(req, res, 503, code);
  }
  if (!quota.allowed) {
    return jsonError(req, res, 429, 'quota_exhausted', {
      'Retry-After': String(Math.max(1, Math.ceil((Date.parse(quota.resetAt) - Date.now()) / 1000))),
    });
  }

  const roster = await loadRoster();
  const mind = roster.find((entry) => entry.slug === slug);
  if (!mind) return jsonError(req, res, 404, 'unknown_mind');

  const dossier = loadDossier(slug);
  if (!dossier) return jsonError(req, res, 404, 'unknown_mind');

  // Claim the key only when every check has passed. A failed attempt releases
  // it below, so the reader's retry is not refused as a duplicate.
  if (!claimIdempotency(user.id, idempotencyKey)) {
    return jsonError(req, res, 409, 'duplicate');
  }

  const tight = config.provider === 'openai';
  const summaryLimit = tight ? TIGHT_BUDGET.summaryChars : MAX_SUMMARY_CHARS;

  // Keep the newest turns that fit the budget. Everything older is folded into
  // the rolling summary by one small non-streaming call. On a tight provider
  // the budget is small and the summary is the memory; elsewhere the last
  // twelve turns stay verbatim, as before.
  let cut = history.length;
  if (tight) {
    let used = 0;
    for (let i = history.length - 1; i >= 0; i -= 1) {
      const size = String(history[i].content || '').length;
      if (used + size > TIGHT_BUDGET.historyChars) break;
      used += size;
      cut = i;
    }
  } else if (history.length > RECENT_TURNS) {
    cut = history.length - RECENT_TURNS;
  }
  const older = history.slice(0, cut);
  let recent = history.slice(cut);
  let rollingSummary = summary.slice(0, summaryLimit);
  if (older.length > 0) {
    const folded = await completeText({
      system: buildSummaryPrompt(dossier),
      messages: summaryMessages(rollingSummary, older),
      maxTokens: config.summaryTokens,
    });
    if (folded) rollingSummary = folded.slice(0, summaryLimit);
  }

  // With a lesson attached, its words steer retrieval too, so the chunks
  // pulled from the dossier are the ones that bear on what the reader read.
  const lessonQuery = lesson ? ` ${lesson.title} ${String(lesson.idea || '').slice(0, 1200)}` : '';
  const query = `${buildRetrievalQuery(message, recent)}${lessonQuery}`;
  const chunks = bm25Search(
    buildChunks(dossier, tight ? { targetWords: 130 } : {}),
    query,
    {
      // Extra candidates on a tight provider: the prompt ceiling trims the
      // lowest-ranked ones, so retrieval can still find the section that fits.
      topK: tight ? 8 : 4,
      boosts: SECTION_BOOSTS,
    }
  );
  const system = buildSystemPrompt(mind, dossier, chunks, {
    query,
    summary: rollingSummary,
    lesson,
    compact: tight,
    ...(tight ? { maxChars: TIGHT_BUDGET.promptChars } : {}),
  });

  let modelMessage = message;
  if (tight) {
    // Final guard: estimate the whole request and drop the oldest kept turn if
    // it would cross the provider's per-request token ceiling.
    const budgetChars = Math.floor(
      (TIGHT_BUDGET.totalTokens - config.maxOutputTokens - 80) * TIGHT_BUDGET.charsPerToken
    );
    let room = budgetChars - system.length;
    if (modelMessage.length > room && room > 0) modelMessage = message.slice(0, Math.max(400, room));
    room = Math.max(0, budgetChars - system.length - modelMessage.length);
    while (recent.length > 0 && recent.reduce((sum, turn) => sum + turn.content.length, 0) > room) {
      recent = recent.slice(1);
    }
  }
  const messages = [...recent, { role: 'user', content: modelMessage }];

  res.writeHead(200, headers(req, {
    'Content-Type': 'text/event-stream; charset=utf-8',
    'Cache-Control': 'no-cache, no-transform',
    Connection: 'keep-alive',
    // nginx and some serverless proxies buffer a response until it is large
    // enough or finished; this header and the comment heartbeats below are
    // what keep a slow first token from looking like a dead connection.
    'X-Accel-Buffering': 'no',
  }));

  // A comment line is valid SSE and is ignored by EventSource. One every 15s
  // keeps proxies and mobile networks from closing an idle stream while the
  // model is still thinking.
  const heartbeat = setInterval(() => {
    if (!res.writableEnded) res.write(': keep-alive\n\n');
  }, 15000);
  if (typeof heartbeat.unref === 'function') heartbeat.unref();

  send(res, {
    type: 'meta',
    grounded: chunks.map((chunk) => chunk.section),
    sources: (dossier.sources || []).slice(0, 8).map((source) => source.title),
    summary: rollingSummary || undefined,
    lesson: lesson ? lesson.title : undefined,
    mind: { name: mind.name, mode: mind.mode },
  });

  // Stop paying for tokens the moment the tab goes away.
  const controller = new AbortController();
  const abort = () => controller.abort();
  req.on('close', abort);
  req.on('aborted', abort);

  let result;
  try {
    result = await streamChat({
      system,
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
    if (result.status === 429) {
      const seconds = Math.max(1, Math.ceil(Number(result.retryAfter) || 0));
      send(res, {
        type: 'error',
        message: `The Mind is limited right now. Try again in ${seconds} second${seconds === 1 ? '' : 's'}.`,
        code: 'rate_limited',
        retryAfter: seconds,
      });
    } else if (result.status === 413) {
      send(res, {
        type: 'error',
        message: 'This conversation is too long for the current model. Start a new chat, or ask for a shorter question.',
        code: 'too_long',
      });
    } else {
      send(res, {
        type: 'error',
        message: ERROR_TEXT.upstream,
        code: 'upstream',
      });
    }
  }
  res.end();
}

module.exports = async function handler(req, res) {
  const request = beginRequest(req, '/api/minds-chat');
  res.setHeader('X-Request-Id', request.id);
  try {
    await main(req, res);
    request.done(res.statusCode || 200);
  } catch (error) {
    console.error('[minds] unhandled', error?.message || error);
    request.fail(error);
    if (!res.headersSent) {
      // Release the claim made without a reply; the try/catch has no key in
      // scope here, so duplicate suppression expires on its own.
      jsonError(req, res, 500, 'upstream');
    } else if (!res.writableEnded) {
      send(res, { type: 'error', message: ERROR_TEXT.stream, code: 'stream' });
      res.end();
    }
  }
};

// Exposed for tests: the request schema.
module.exports.requestSchema = requestSchema;
