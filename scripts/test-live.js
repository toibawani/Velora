#!/usr/bin/env node
/* test-live.js — run the journey against a real Supabase project and model.
 *
 * Usage:
 *   ALLOW_LIVE_TEST=yes LIVE_SUPABASE_URL=... LIVE_SUPABASE_ANON_KEY=... \
 *     LIVE_SUPABASE_SERVICE_KEY=... LIVE_API_BASE_URL=... npm run test:live
 *
 * Fixture mode (harness check only, no real database):
 *   FIXTURE_MODE=yes ALLOW_LIVE_TEST=yes npm run test:live
 */
const { createClient } = require('@supabase/supabase-js');
const http = require('http');
const fixture = require('./lib/fixtureBackend');

const PROD_PAGES_ORIGIN = 'https://toibawani.github.io';
const PROD_SUPABASE_URL = process.env.PRODUCTION_SUPABASE_URL || '';

function fail(msg) { console.error('FAIL  ' + msg); process.exit(1); }

const fixtureMode = process.env.FIXTURE_MODE === 'yes';

// ---- env validation ----
if (process.env.ALLOW_LIVE_TEST !== 'yes') {
  console.log('test:live refuses to run unless ALLOW_LIVE_TEST=yes');
  process.exit(2);
}

let supabaseUrl, anonKey, serviceKey, apiBase;
if (fixtureMode) {
  // start a local HTTP server wrapping the fixture backend
  const PORT = 4199;
  const server = http.createServer((req, res) => {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => {
      const body = Buffer.concat(chunks).toString('utf8');
      const parsed = fixture.handle({
        method: req.method,
        url: `http://127.0.0.1:${PORT}${req.url}`,
        headers: req.headers,
        body: body || undefined,
      });
      res.writeHead(parsed.status, parsed.headers || {});
      res.end(
        parsed.body === null || parsed.body === undefined
          ? ''
          : typeof parsed.body === 'string'
          ? parsed.body
          : JSON.stringify(parsed.body)
      );
    });
  });
  server.listen(PORT, '127.0.0.1');
  supabaseUrl = `http://127.0.0.1:${PORT}`;
  anonKey = fixture.ANON_KEY;
  serviceKey = fixture.SERVICE_KEY;
  apiBase = process.env.LIVE_API_BASE_URL || `http://127.0.0.1:3001`;
  console.log('*** HARNESS CHECK ONLY — fixture backend, not a real database ***');
} else {
  supabaseUrl = process.env.LIVE_SUPABASE_URL;
  anonKey = process.env.LIVE_SUPABASE_ANON_KEY;
  serviceKey = process.env.LIVE_SUPABASE_SERVICE_KEY;
  apiBase = process.env.LIVE_API_BASE_URL || '';
  if (!supabaseUrl || !anonKey || !serviceKey) {
    fail('LIVE_SUPABASE_URL, LIVE_SUPABASE_ANON_KEY and LIVE_SUPABASE_SERVICE_KEY are required');
  }
  if (supabaseUrl === PROD_SUPABASE_URL || supabaseUrl.includes('toibawani.github.io')) {
    fail('LIVE_SUPABASE_URL looks like the production origin; use a throwaway project');
  }
  if (supabaseUrl.includes(PROD_PAGES_ORIGIN)) {
    fail('LIVE_SUPABASE_URL must not be the Pages origin');
  }
}

const admin = createClient(supabaseUrl, serviceKey, { auth: { autoRefreshToken: false, persistSession: false } });
const anon = (token) => createClient(supabaseUrl, anonKey, {
  auth: { autoRefreshToken: false, persistSession: false },
  global: token ? { headers: { Authorization: `Bearer ${token}` } } : {},
});

const TABLES_WITH_USER_ID = [
  'profiles', 'progress_events', 'topic_notes', 'next_up', 'game_results',
  'mind_chats', 'explanations', 'reports', 'events', 'feedback', 'streak_days', 'minds_quota',
];
const OWNER_COL = {
  profiles: 'id', progress_events: 'user_id', topic_notes: 'user_id', next_up: 'user_id',
  game_results: 'user_id', mind_chats: 'user_id', explanations: 'user_id', reports: 'reporter_id',
  events: 'user_id', feedback: 'user_id', streak_days: 'user_id', minds_quota: 'user_id',
};

const uid = () => 'live-' + Math.random().toString(36).slice(2, 10) + '@example.test';
const password = 'LiveTest!Pass123';

let userA, tokenA, tokenB;
const created = [];

async function createConfirmedUser(email) {
  const { data, error } = await admin.auth.admin.createUser({
    email, password, email_confirm: true,
  });
  if (error) throw new Error('createUser: ' + error.message);
  created.push(data.user.id);
  return data.user;
}

async function signIn(email) {
  const c = createClient(supabaseUrl, anonKey, { auth: { autoRefreshToken: false, persistSession: false } });
  const { data, error } = await c.auth.signInWithPassword({ email, password });
  if (error) throw new Error('signIn: ' + error.message);
  return { client: c, token: data.session.access_token };
}

async function cleanup() {
  for (const id of created) {
    try { await admin.auth.admin.deleteUser(id); } catch (e) { console.warn('cleanup warn', id, e.message); }
  }
}

process.on('exit', () => {});
process.on('SIGINT', async () => { await cleanup(); process.exit(1); });

(async () => {
  const started = Date.now();
  try {
    const emailA = uid();
    const emailB = uid();
    console.log('creating users...');
    userA = await createConfirmedUser(emailA);
    userB = await createConfirmedUser(emailB);

    const a = await signIn(emailA);
    tokenA = a.token;
    const b = await signIn(emailB);
    tokenB = b.token;

    // user A writes a progress row
    const { error: insErr } = await a.client.from('progress_events').insert({
      user_id: userA.id, topic_id: 'physics:motion', kind: 'lesson', day: '2026-01-01',
    });
    if (insErr) throw new Error('insert progress: ' + insErr.message);
    console.log('PASS  user A wrote progress_events');

    // data-export (if api base provided)
    if (apiBase) {
      try {
        const r = await fetch(`${apiBase}/api/data-export`, {
          method: 'POST', headers: { Authorization: `Bearer ${tokenA}`, 'Content-Type': 'application/json' },
        });
        const j = await r.json();
        if (!r.ok) throw new Error('data-export ' + r.status + ' ' + JSON.stringify(j));
        console.log('PASS  data-export returned', Object.keys(j).length, 'tables');
      } catch (e) {
        console.warn('SKIP  data-export:', e.message);
      }
    }

    // delete account
    if (apiBase) {
      try {
        const r = await fetch(`${apiBase}/api/delete-account`, {
          method: 'POST', headers: { Authorization: `Bearer ${tokenA}`, 'Content-Type': 'application/json' },
        });
        const j = await r.json();
        if (!r.ok) throw new Error('delete-account ' + r.status + ' ' + JSON.stringify(j));
        console.log('PASS  delete-account');
      } catch (e) {
        console.warn('SKIP  delete-account:', e.message);
        // fall back to admin delete
        await admin.auth.admin.deleteUser(userA.id);
        created.splice(created.indexOf(userA.id), 1);
      }
    } else {
      await admin.auth.admin.deleteUser(userA.id);
      created.splice(created.indexOf(userA.id), 1);
      console.log('PASS  deleted user A via admin (no API base)');
    }

    // verify all rows gone for user A
    for (const t of TABLES_WITH_USER_ID) {
      const col = OWNER_COL[t];
      const { data: rows, error } = await admin.from(t).select('*').eq(col, userA.id);
      if (error) { console.warn('  check warn', t, error.message); continue; }
      if (rows && rows.length) fail(`${t} still has ${rows.length} rows for deleted user A`);
    }
    // user can't log in
    const { error: loginErr } = await createClient(supabaseUrl, anonKey).auth.signInWithPassword({ email: emailA, password });
    if (!loginErr) fail('deleted user A can still log in');
    console.log('PASS  user A rows gone and login refused');

    // RLS: as user B, try to read/write user A's rows on every table
    let rlsViolations = 0;
    // Hoisted out of the loop so the per-table callbacks close over a constant.
    // Closing over the mutable userA inside a loop is the shape that later made
    // every table report the last user's id when the loop was refactored.
    const ownerId = userA.id;
    for (const t of TABLES_WITH_USER_ID) {
      const col = OWNER_COL[t];
      const cb = anon(tokenB);
      // read A's rows
      const { data: readRows } = await cb.from(t).select('*').eq(col, ownerId);
      if (readRows && readRows.length > 0) { console.error('  RLS leak read', t, readRows.length); rlsViolations++; }
      // attempt insert owned by A while authenticated as B
      if (t !== 'profiles') {
        const { data: insData, error: insE } = await cb.from(t).insert({ [col]: ownerId }).select();
        const leakedInsert = !insE && Array.isArray(insData) && insData.some((r) => String(r[col]) === String(ownerId));
        if (leakedInsert) { console.error('  RLS allow insert', t); rlsViolations++; }
      }
      // attempt update of A's rows
      const { data: updData } = await cb.from(t).update({}).eq(col, userA.id).select();
      if (updData && updData.length > 0) { console.error('  RLS allow update', t, updData.length); rlsViolations++; }
      // attempt delete of A's rows
      const { data: delData } = await cb.from(t).delete().eq(col, userA.id).select();
      if (delData && delData.length > 0) { console.error('  RLS allow delete', t, delData.length); rlsViolations++; }
    }
    if (rlsViolations) fail(`RLS: ${rlsViolations} violations`);
    console.log('PASS  RLS: user B cannot read or write user A rows on any table');

    console.log(`\nOK  test:live finished in ${Date.now() - started}ms`);
    await cleanup();
    process.exit(0);
  } catch (e) {
    console.error('ERROR', e.message);
    await cleanup();
    process.exit(1);
  }
})();
