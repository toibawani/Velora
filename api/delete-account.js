/**
 * /api/delete-account — remove the signed-in account, and only that account.
 *
 * The browser never holds the service role key. This function:
 *   1. reads the bearer token;
 *   2. asks Supabase who it belongs to (auth.getUser) with the anon key;
 *   3. deletes exactly that user with a service-role client that exists only
 *      inside this invocation.
 *
 * The only thing read from the body is the current password, so that a stolen
 * access token is not enough to destroy an account. No user id is ever read.
 * An account with no password (social sign-in) must have signed in within the
 * last ten minutes. Rows are removed by on delete cascade.
 *
 * Env (server-side only):
 *   SUPABASE_URL               required
 *   SUPABASE_ANON_KEY          required, to verify the caller
 *   SUPABASE_SERVICE_ROLE_KEY  required, to delete the user
 */

const { createClient } = require('@supabase/supabase-js');
const { requireUser, rateLimit, corsHeaders, blockedOrigin } = require('./lib/auth');
const { beginRequest } = require('./lib/log');

const json = (res, status, body, extra = {}) => {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    ...extra,
  });
  res.end(JSON.stringify(body));
};

const RECENT_SIGN_IN_MS = 10 * 60 * 1000;

function passwordFrom(req) {
  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return '';
    }
  }
  const value = body && body.password;
  return typeof value === 'string' && value.length <= 200 ? value : '';
}

/** True when the caller has just proved they are the account's owner. */
async function reauthenticated(user, password) {
  const providers = user.app_metadata?.providers || [user.app_metadata?.provider || 'email'];
  if (!providers.includes('email')) {
    return Date.now() - Date.parse(user.last_sign_in_at || '') < RECENT_SIGN_IN_MS;
  }
  if (!password) return false;
  // A throwaway client: the shared verification client must never hold a session.
  const check = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  const { data, error } = await check.auth.signInWithPassword({ email: user.email, password });
  return !error && data?.user?.id === user.id;
}

module.exports = async function handler(req, res) {
  const request = beginRequest(req, '/api/delete-account');
  res.setHeader('X-Request-Id', request.id);
  res.on('finish', () => request.done(res.statusCode || 200));

  if (req.method === 'OPTIONS') {
    res.writeHead(204, corsHeaders(req));
    return res.end();
  }

  if (blockedOrigin(req)) {
    return json(res, 403, { error: 'Origin not allowed' });
  }

  if (req.method !== 'POST') {
    return json(res, 405, { error: 'Method not allowed' }, { ...corsHeaders(req), Allow: 'POST, OPTIONS' });
  }

  // Who first, then what: a caller is told it is not signed in before it is
  // told anything about how this deployment is configured.
  const { user, reason } = await requireUser(req);
  if (reason === 'not_configured' || reason === 'timeout') {
    return json(res, 503, { error: 'Account deletion is not configured on this deployment.' });
  }
  if (!user) {
    return json(
      res,
      401,
      { error: reason === 'missing' ? 'Sign in first.' : 'That session is not valid.' },
      corsHeaders(req)
    );
  }

  const url = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) {
    return json(res, 503, { error: 'Account deletion is not configured on this deployment.' });
  }

  // Guessing a password through this route has to be slow.
  const limited = rateLimit(req, `delete:${user.id}`, { userMax: 5, ipMax: 60, windowMs: 10 * 60 * 1000 });
  if (limited.limited) {
    return json(res, 429, { error: 'Too many attempts. Wait a few minutes.' }, {
      ...corsHeaders(req),
      'Retry-After': String(limited.retryAfter),
    });
  }
  if (!(await reauthenticated(user, passwordFrom(req)))) {
    return json(res, 403, { error: 'Confirm your password to delete the account.' }, corsHeaders(req));
  }

  const admin = createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });

  // The id comes from the verified token, never from the request.
  const { error } = await admin.auth.admin.deleteUser(user.id);
  if (error) {
    console.error('[delete-account] failed', error.status || '', error.message);
    return json(res, 500, { error: 'The account could not be deleted. Try again.' });
  }

  return json(res, 200, { deleted: true }, corsHeaders(req));
};
