/**
 * /api/data-export — every row the signed-in account owns, as one JSON blob.
 *
 * Who: the bearer token is verified with Supabase (auth.getUser). The user id
 * comes from that answer and is never read from the body, so a caller cannot
 * export someone else's rows.
 *
 * What: every table that holds account rows is listed in TABLE_OWNERS with the
 * column that owns them. That map is the point of this file. The earlier version
 * queried every table by `user_id`; profiles is owned by `id` and reports by
 * `reporter_id`, so both came back empty without an error. It also used the
 * caller's own token, which cannot read the insert-only tables (events,
 * feedback) under RLS at all.
 *
 * How: the write path (delete-account) already holds the service role key, so
 * this endpoint uses it too, but only to read rows that match the verified id.
 * Every query carries the owner filter; there is no unfiltered read.
 *
 * Env (server-side only):
 *   SUPABASE_URL                 required
 *   SUPABASE_ANON_KEY            required, to verify the caller
 *   SUPABASE_SERVICE_ROLE_KEY    required to read every table; without it the
 *                                export still answers, but insert-only tables
 *                                come back empty and the response says so.
 *
 * The rows contain no password, token or key, and any field that looks like one
 * is removed before the body is written.
 */

const { createClient } = require('@supabase/supabase-js');
const { bearer, corsHeaders, blockedOrigin } = require('./lib/auth');
const { beginRequest } = require('./lib/log');

/** Every account-owned table, and the column that holds the account id. */
const TABLE_OWNERS = {
  profiles: 'id',
  progress_events: 'user_id',
  topic_notes: 'user_id',
  next_up: 'user_id',
  game_results: 'user_id',
  mind_chats: 'user_id',
  explanations: 'user_id',
  reports: 'reporter_id',
  events: 'user_id',
  feedback: 'user_id',
  streak_days: 'user_id',
  minds_quota: 'user_id',
};

const SENSITIVE = /pass(word)?|token|secret|api[_-]?key|service[_-]?role|authorization/i;

const withoutSecrets = (row) => {
  if (!row || typeof row !== 'object') return row;
  return Object.fromEntries(Object.entries(row).filter(([key]) => !SENSITIVE.test(key)));
};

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

const configured = () => Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY);

async function main(req, res) {
  if (!configured()) {
    return json(res, 503, { error: 'The data export is not configured on this deployment.' });
  }

  const token = bearer(req);
  if (!token) return json(res, 401, { error: 'Sign in first.' }, corsHeaders(req));

  const url = process.env.SUPABASE_URL;
  const anonKey = process.env.SUPABASE_ANON_KEY;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  const verifier = createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });

  let user;
  try {
    const { data, error } = await verifier.auth.getUser(token);
    if (error || !data?.user) return json(res, 401, { error: 'That session is not valid.' }, corsHeaders(req));
    user = data.user;
  } catch {
    return json(res, 401, { error: 'That session is not valid.' }, corsHeaders(req));
  }

  const reader = serviceKey
    ? createClient(url, serviceKey, {
        auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
      })
    : verifier;

  const userId = user.id;
  const result = {};
  const unreadable = [];

  for (const [table, owner] of Object.entries(TABLE_OWNERS)) {
    const { data, error } = await reader.from(table).select('*').eq(owner, userId);
    if (error) {
      // RLS without the service key cannot read insert-only tables. That is a
      // gap in the export, so it is named in the response instead of being
      // reported as "this account has no events".
      result[table] = [];
      unreadable.push(table);
    } else {
      result[table] = (data || []).map(withoutSecrets);
    }
  }

  const body = { tables: result, exportedAt: new Date().toISOString(), owner: { id: userId, email: user.email || null } };
  if (unreadable.length) body.unreadable = unreadable;

  return json(
    res,
    200,
    body,
    {
      ...corsHeaders(req),
      'Content-Disposition': 'attachment; filename="velora-data-export.json"',
    }
  );
}

module.exports = async function handler(req, res) {
  const request = beginRequest(req, '/api/data-export');
  res.setHeader('X-Request-Id', request.id);
  res.on('finish', () => request.done(res.statusCode || 200));

  if (req.method === 'OPTIONS') {
    res.writeHead(204, corsHeaders(req));
    return res.end();
  }
  if (blockedOrigin(req)) return json(res, 403, { error: 'Origin not allowed' });
  if (req.method !== 'POST') {
    return json(res, 405, { error: 'Method not allowed' }, { ...corsHeaders(req), Allow: 'POST, OPTIONS' });
  }

  try {
    await main(req, res);
  } catch (error) {
    console.error('[data-export] unhandled', error?.message || error);
    if (!res.headersSent) return json(res, 500, { error: 'The data export failed. Try again.' });
    if (!res.writableEnded) res.end();
  }
};

module.exports.TABLE_OWNERS = TABLE_OWNERS;
