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
const { requireUser, rateLimit, corsHeaders, blockedOrigin } = require('./lib/auth');
const { getConfig } = require('./lib/config');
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
/** What one account may send in ten minutes. Per user first, per IP as backup. */
const LIMIT = { userMax: 30, ipMax: 60, windowMs: 10 * 60 * 1000 };

const requestSchema = z.object({
  slug: z
    .string()
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)
    .max(80),
  message: z.string().trim().min(1).max(MAX_MESSAGE_CHARS),
  summary: z.string().max(MAX_SUMMARY_CHARS).optional().default(''),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().min(1).max(MAX_MESSAGE_CHARS),
      })
    )
    .max(MAX_HISTORY_MESSAGES)
    .default([]),
});

const ERROR_TEXT = {
  not_configured: 'Minds is not configured on this deployment yet.',
  unauthorized: 'Sign in to talk with a Mind.',
  unverified: 'Confirm your email address before talking with a Mind.',
  forbidden_origin: 'This site is not allowed to talk to Minds from that address.',
  bad_request: 'That message could not be read.',
  unknown_mind: 'That Mind does not exist.',
  rate_limited: 'You have sent a lot of messages. Wait a few minutes and try again.',
  busy: 'The Mind is not answering right now. Try again in a moment.',
  misconfigured: 'Minds is misconfigured on this deployment.',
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

  const { user, reason } = await requireUser(req);
  if (reason === 'not_configured') return jsonError(req, res, 503, 'not_configured');
  if (reason === 'unverified') return jsonError(req, res, 403, 'unverified');
  if (!user) return jsonError(req, res, 401, 'unauthorized');

  const config = getConfig();
  if (!config.apiKey) return jsonError(req, res, 503, 'misconfigured');

  const limited = rateLimit(req, user.id, LIMIT);
  if (limited.limited) {
    return jsonError(req, res, 429, 'rate_limited', {
      'Retry-After': String(limited.retryAfter),
    });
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
  if (!parsed.success) return jsonError(req, res, 400, 'bad_request');
  const { slug, message, history, summary } = parsed.data;

  const roster = await loadRoster();
  const mind = roster.find((entry) => entry.slug === slug);
  if (!mind) return jsonError(req, res, 404, 'unknown_mind');

  const dossier = loadDossier(slug);
  if (!dossier) return jsonError(req, res, 404, 'unknown_mind');

  // Fold everything older than RECENT_TURNS into the rolling summary. One
  // small non-streaming call, only when the conversation is actually long.
  let rollingSummary = summary;
  if (history.length > RECENT_TURNS) {
    const older = history.slice(0, history.length - RECENT_TURNS);
    const folded = await completeText({
      system: buildSummaryPrompt(dossier),
      messages: summaryMessages(summary, older),
      maxTokens: config.summaryTokens,
    });
    if (folded) rollingSummary = folded.slice(0, MAX_SUMMARY_CHARS);
  }
  const recent = history.slice(-RECENT_TURNS);

  const query = buildRetrievalQuery(message, recent);
  const chunks = bm25Search(buildChunks(dossier), query, {
    topK: 4,
    boosts: SECTION_BOOSTS,
  });
  const system = buildSystemPrompt(mind, dossier, chunks, { query, summary: rollingSummary });

  const messages = [...recent, { role: 'user', content: message }];

  res.writeHead(200, headers(req, {
    'Content-Type': 'text/event-stream; charset=utf-8',
    'Cache-Control': 'no-cache, no-transform',
    Connection: 'keep-alive',
    'X-Accel-Buffering': 'no',
  }));

  send(res, {
    type: 'meta',
    grounded: chunks.map((chunk) => chunk.section),
    sources: (dossier.sources || []).slice(0, 8).map((source) => source.title),
    summary: rollingSummary || undefined,
    mind: { name: mind.name, mode: mind.mode },
  });

  // Stop paying for tokens the moment the tab goes away.
  const controller = new AbortController();
  const abort = () => controller.abort();
  req.on('close', abort);
  req.on('aborted', abort);

  const result = await streamChat({
    system,
    messages,
    maxTokens: config.maxOutputTokens,
    signal: controller.signal,
    onDelta: (text) => send(res, { type: 'delta', text }),
  });

  if (result.ok) {
    send(res, { type: 'done' });
  } else if (result.status !== 499) {
    send(res, {
      type: 'error',
      message: result.status === 429 ? ERROR_TEXT.busy : ERROR_TEXT.upstream,
      code: result.status === 429 ? 'busy' : 'upstream',
    });
  }
  res.end();
}

module.exports = async function handler(req, res) {
  try {
    await main(req, res);
  } catch (error) {
    console.error('[minds] unhandled', error?.message || error);
    if (!res.headersSent) {
      jsonError(req, res, 500, 'upstream');
    } else if (!res.writableEnded) {
      send(res, { type: 'error', message: ERROR_TEXT.stream, code: 'stream' });
      res.end();
    }
  }
};
