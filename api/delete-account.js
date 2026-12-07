/**
 * /api/delete-account — remove the signed-in account, and only that account.
 *
 * The browser never holds the service role key. This function:
 *   1. reads the bearer token;
 *   2. asks Supabase who it belongs to (auth.getUser) with the anon key;
 *   3. deletes exactly that user with a service-role client that exists only
 *      inside this invocation.
 *
 * The request body is not read at all: there is no user id to forge, which is
 * the whole point. profiles and mind_chats are removed by the foreign keys'
 * on delete cascade, so nothing can be left half-deleted.
 *
 * Env (server-side only):
 *   SUPABASE_URL               required
 *   SUPABASE_ANON_KEY          required, to verify the caller
 *   SUPABASE_SERVICE_ROLE_KEY  required, to delete the user
 */

const { createClient } = require('@supabase/supabase-js');
const { requireUser, corsHeaders, blockedOrigin } = require('./lib/auth');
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
