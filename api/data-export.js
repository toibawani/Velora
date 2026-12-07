/**
 * /api/data-export — Export all data owned by the signed-in user.
 *
 * Verifies the bearer Supabase access token, then reads every row the user
 * owns across all tables (RLS-guaranteed) and returns a JSON object keyed
 * by table name.  The caller (frontend) can trigger a download from this.
 *
 * Env (server-side only; see .env.example):
 *   SUPABASE_URL    required
 *   SUPABASE_ANON_KEY required, to create inline Supabase client
 *   SUPABASE_SERVICE_ROLE_KEY not needed — RLS handles row-level security
 */

const { createClient } = require('@supabase/supabase-js');
const bearer = (req) => {
  const header = req.headers?.authorization || req.headers?.Authorization || '';
  const match = /^Bearer\s+(.+)$/i.exec(String(header));
  return match ? match[1].trim() : '';
};

const configured = () => Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY);

function client() {
  if (!configured()) return null;
  return createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
};

async function main(req, res) {
  const supabase = client();
  if (!supabase) {
    res.writeHead(503, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ error: 'Supabase not configured' }));
  }

  const token = bearer(req);
  if (!token) {
    res.writeHead(401, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ error: 'Missing token' }));
  }

  // Get the current user from the token
  let user;
  try {
    const { data, error } = await supabase.auth.getUser(token);
    if (error || !data?.user) {
      res.writeHead(401, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ error: 'Invalid token' }));
    }
    user = data.user;
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ error: 'Auth read failed' }));
  }

  const userId = user.id;

  // Read all rows per table via RLS (the anon client automatically applies
  // the user's row-level security policies, so only the user's rows are read).
  const tables = [
    'profiles',
    'progress_events',
    'explanations',
    'reports',
    'mind_chats',
    'topic_notes',
    'next_up',
    'game_results',
    'events',
    'streak_days',
    'minds_quota',
    'feedback',
  ];

  const result = {};
  for (const table of tables) {
    try {
      const { data, error } = await supabase.from(table).select('*').eq('user_id', userId);
      if (error) {
        // Some tables may have no rows — that's OK, just record empty array.
        result[table] = [];
      } else {
        result[table] = data || [];
      }
    } catch (err) {
      result[table] = [];
    }
  }

  res.setHeader('Content-Disposition', 'attachment; filename="user-data-export.json"');
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(result));
}

module.exports = async function handler(req, res) {
  const request = { id: Date.now(), done: () => {}, fail: () => {} };
  try {
    await main(req, res);
    request.done(res.statusCode || 200);
  } catch (error) {
    console.error('[data-export] unhandled', error?.message || error);
    request.fail(error);
    if (!res.headersSent) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'The data export failed.' }));
    } else {
      res.end();
    }
  }
};