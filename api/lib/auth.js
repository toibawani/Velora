/**
 * Who is calling, according to Supabase — never according to the request body.
 *
 * Both API functions verify the bearer token the same way: an anon-key client
 * calls auth.getUser(token), which asks Supabase who the token belongs to. A
 * missing, expired, forged or signed-out token is refused. The user id used
 * downstream always comes from that answer, so a request cannot name its own
 * user and there is no IDOR to exploit.
 *
 * Nothing here uses the service role key: that belongs to delete-account only.
 */

const { createClient } = require('@supabase/supabase-js');

let verificationClient = null;

const configured = () => Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY);

function client() {
  if (!configured()) return null;
  if (!verificationClient) {
    verificationClient = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    });
  }
  return verificationClient;
}

const bearer = (req) => {
  const header = req.headers?.authorization || req.headers?.Authorization || '';
  const match = /^Bearer\s+(.+)$/i.exec(String(header));
  return match ? match[1].trim() : '';
};

/**
 * Returns { user } on success, or { reason } where reason is one of
 * 'missing' (no token), 'invalid' (Supabase refused it), 'unverified' (the
 * address was never confirmed) or 'not_configured'.
 */
async function requireUser(req) {
  const supabase = client();
  if (!supabase) return { reason: 'not_configured' };

  const token = bearer(req);
  if (!token) return { reason: 'missing' };

  // A stalled Supabase call must not hold the request open. Fail closed after
  // 5s rather than letting the caller hang.
  let result;
  try {
    result = await Promise.race([
      supabase.auth.getUser(token),
      new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 5000)),
    ]);
  } catch (e) {
    if (String(e?.message) === 'timeout') return { reason: 'timeout' };
    return { reason: 'invalid' };
  }
  const { data, error } = result || {};
  if (error || !data?.user) return { reason: 'invalid' };

  const user = data.user;
  // Phone sign-in is not supported, so an email confirmation is the only proof
  // of ownership this endpoint accepts.
  const confirmed = Boolean(user.email_confirmed_at || user.confirmed_at);
  if (!confirmed) return { reason: 'unverified' };
  return { user };
}

/* --------------------------------------------------------------- limiting --- */
/**
 * Two buckets, because they fail differently.
 *
 * Per user is the honest limit: it is what stops one account spending the
 * owner's API credit, and it cannot be dodged by changing networks. Per IP is
 * the backup for someone creating accounts to get more allowance, and for
 * unauthenticated noise. Both are in-memory and therefore per instance, which
 * makes them a speed bump rather than a wall — the platform limit does the rest.
 */
const buckets = new Map();
const MAX_BUCKETS = 20000;

function hit(key, max, windowMs) {
  const now = Date.now();
  let bucket = buckets.get(key);
  if (!bucket || now > bucket.reset) {
    bucket = { count: 0, reset: now + windowMs };
    buckets.set(key, bucket);
  }
  bucket.count += 1;
  if (buckets.size > MAX_BUCKETS) buckets.clear();
  return { limited: bucket.count > max, retryAfter: Math.ceil((bucket.reset - now) / 1000) };
}

function clientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (forwarded) return String(forwarded).split(',')[0].trim();
  return req.socket?.remoteAddress || 'unknown';
}

/** { limited, retryAfter, scope } — scope says which bucket ran out. */
function rateLimit(req, userId, options = {}) {
  const userMax = options.userMax ?? 30;
  const windowMs = options.windowMs ?? 10 * 60 * 1000;
  const ipMax = options.ipMax ?? 60;

  const perUser = userId ? hit(`u:${userId}`, userMax, windowMs) : { limited: false, retryAfter: 0 };
  if (perUser.limited) return { limited: true, retryAfter: perUser.retryAfter, scope: 'user' };

  const perIp = hit(`i:${clientIp(req)}`, ipMax, windowMs);
  if (perIp.limited) return { limited: true, retryAfter: perIp.retryAfter, scope: 'ip' };

  return { limited: false, retryAfter: 0, scope: null };
}

/* ------------------------------------------------------------- daily caps --- */
/**
 * Two ceilings per account, separate from the burst limit above.
 *
 * MINDS_HOURLY_CAP (default 20) and MINDS_DAILY_CAP (default 100) exist so a
 * launch cannot spend the owner's model credit indefinitely. They are
 * env-configurable on purpose: the number is a business decision, not a
 * constant.
 *
 * These are in-memory, which means per serverless instance. An account that
 * lands on three instances gets up to three times the ceiling, and a restart
 * forgets today's count. This is a soft ceiling, not an accounting system. The
 * smallest honest fix for a shared one is Redis (Upstash); it is not added
 * here because it is a new paid service and the owner has not approved it.
 */
const caps = new Map();
const MAX_CAP_ENTRIES = 20000;

const positiveInt = (value, fallback) => {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return fallback;
  return Math.floor(n);
};

function capHit(userId, name, max, windowMs) {
  const now = Date.now();
  const key = `${name}:${userId}`;
  let entry = caps.get(key);
  if (!entry || now >= entry.reset) {
    entry = { count: 0, reset: now + windowMs };
    caps.set(key, entry);
  }
  entry.count += 1;
  if (caps.size > MAX_CAP_ENTRIES) caps.clear();
  return {
    limited: entry.count > max,
    retryAfter: Math.max(1, Math.ceil((entry.reset - now) / 1000)),
    scope: name,
  };
}

/**
 * { limited, retryAfter, scope } for the daily and hourly ceilings.
 * Checked before the model is called, never after.
 */
function costCap(userId) {
  const daily = positiveInt(process.env.MINDS_DAILY_CAP, 100);
  const hourly = positiveInt(process.env.MINDS_HOURLY_CAP, 20);
  const hour = capHit(userId, 'hour', hourly, 60 * 60 * 1000);
  if (hour.limited) return hour;
  const day = capHit(userId, 'day', daily, 24 * 60 * 60 * 1000);
  if (day.limited) return day;
  return { limited: false, retryAfter: 0, scope: null };
}

/* ----------------------------------------------------------- idempotency --- */
/**
 * One key per message, scoped to the account that sent it.
 *
 * The client generates the key and reuses it when it retries, so a network
 * retry or a double-click is one model call and one stored turn, not two.
 * Like the caps above this is in-memory: on serverless it only dedups within an
 * instance. A shared store is the upgrade path, and the client still holds the
 * key so nothing about the contract changes when that lands.
 */
const idempotencyKeys = new Map();
const IDEMPOTENCY_TTL_MS = 10 * 60 * 1000;
const MAX_IDEMPOTENCY_KEYS = 10000;

/** True when this key has not been claimed by this user in the last 10 minutes. */
function claimIdempotency(userId, key) {
  if (!key) return true;
  const now = Date.now();
  const scoped = `${userId}:${key}`;
  const seen = idempotencyKeys.get(scoped);
  if (seen && now - seen < IDEMPOTENCY_TTL_MS) return false;
  idempotencyKeys.set(scoped, now);
  if (idempotencyKeys.size > MAX_IDEMPOTENCY_KEYS) {
    for (const [entryKey, at] of idempotencyKeys) {
      if (now - at >= IDEMPOTENCY_TTL_MS) idempotencyKeys.delete(entryKey);
    }
    if (idempotencyKeys.size > MAX_IDEMPOTENCY_KEYS) idempotencyKeys.clear();
  }
  return true;
}

/**
 * Free a key whose attempt failed before any answer was sent, so the reader's
 * "Try again" is not refused as a duplicate of the attempt that just failed.
 */
function releaseIdempotency(userId, key) {
  if (!key) return;
  idempotencyKeys.delete(`${userId}:${key}`);
}

/* ------------------------------------------------------------------- cors --- */
/**
 * Strict CORS.
 *
 * Production origin comes from MINDS_ALLOWED_ORIGIN on the host. In
 * development every loopback origin is allowed, on any port: CRA moves to 3002
 * the moment 3000 is taken, and a hard-coded :3000 turned that into a 403 that
 * looked exactly like a signed-out session. A request with no Origin header is
 * same-origin (or a server) and is let through, because browsers always send
 * Origin on a cross-site request and never in a form POST to its own page.
 */
const LOCAL_ORIGINS = ['http://localhost:3000', 'http://127.0.0.1:3000'];

const isLoopbackOrigin = (origin) => {
  try {
    const { protocol, hostname } = new URL(origin);
    return (
      (protocol === 'http:' || protocol === 'https:') &&
      ['localhost', '127.0.0.1', '::1', '[::1]'].includes(hostname)
    );
  } catch {
    return false;
  }
};

function allowOrigin(origin) {
  if (!origin) return null;
  const configuredOrigin = process.env.MINDS_ALLOWED_ORIGIN;
  if (configuredOrigin && origin === configuredOrigin) return origin;
  if (process.env.NODE_ENV !== 'production' && isLoopbackOrigin(origin)) return origin;
  if (LOCAL_ORIGINS.includes(origin)) return origin;
  return null;
}

function corsHeaders(req, { allowAuthorization = true } = {}) {
  const origin = req.headers.origin;
  const headers = {
    Vary: 'Origin',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': allowAuthorization ? 'Authorization, Content-Type' : 'Content-Type',
    'Access-Control-Max-Age': '600',
  };
  const allowed = allowOrigin(origin);
  if (allowed) headers['Access-Control-Allow-Origin'] = allowed;
  return headers;
}

/** True when the request comes from somewhere this deployment does not serve. */
function blockedOrigin(req) {
  const origin = req.headers.origin;
  return Boolean(origin) && !allowOrigin(origin);
}

/**
 * Abort when the reader goes away. This listens on the response: on current
 * Node the request's own 'close' fires once its body has been read, so a
 * listener added there afterwards never hears the tab closing.
 */
function abortOnDisconnect(res) {
  const controller = new AbortController();
  if (res.destroyed) controller.abort();
  else {
    res.on('close', () => {
      if (!res.writableEnded) controller.abort();
    });
  }
  return controller;
}

/** True when a parsed body is far larger than any request the app sends. */
function oversized(body, maxChars = 100000) {
  if (body == null) return false;
  return (typeof body === 'string' ? body : JSON.stringify(body)).length > maxChars;
}

module.exports = {
  abortOnDisconnect,
  oversized,
  bearer,
  requireUser,
  rateLimit,
  costCap,
  claimIdempotency,
  releaseIdempotency,
  clientIp,
  corsHeaders,
  blockedOrigin,
  configured,
};
