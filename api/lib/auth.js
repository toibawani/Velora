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

  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data?.user) return { reason: 'invalid' };

  const user = data.user;
  // A phone account has no email at all, so checking only email_confirmed_at
  // would lock out every reader who signed in with a number.
  const confirmed = Boolean(
    user.email_confirmed_at || user.confirmed_at || user.phone_confirmed_at
  );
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

module.exports = { requireUser, rateLimit, clientIp, corsHeaders, blockedOrigin, configured };
