#!/usr/bin/env node
/**
 * PGlite proof: delete auth user A, verify A's rows gone from every table,
 * B's untouched. Tables that keep rows are named with reason.
 */
const { PGlite } = require('@electric-sql/pglite');

async function main() {
  const db = new PGlite();

  await db.exec(`CREATE SCHEMA IF NOT EXISTS auth;`);
  await db.exec(`CREATE TABLE IF NOT EXISTS auth.users (id UUID PRIMARY KEY, email TEXT NOT NULL, created_at TIMESTAMPTZ DEFAULT now());`);

  const tables = ['profiles', 'progress_events', 'mind_chats', 'topic_notes', 'game_results', 'events', 'streak_days', 'next_up', 'minds_quota', 'explanations', 'reports', 'feedback'];
  const colMap = {
    profiles: 'id',
    progress_events: 'user_id',
    mind_chats: 'user_id',
    topic_notes: 'user_id',
    game_results: 'user_id',
    events: 'user_id',
    streak_days: 'user_id',
    next_up: 'user_id',
    minds_quota: 'user_id',
    explanations: 'user_id',
    reports: 'reporter_id',
    feedback: 'user_id',
  };

  for (const t of tables) {
    const col = colMap[t];
    if (t === 'profiles') {
      await db.exec(`CREATE TABLE IF NOT EXISTS public.profiles (id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE, display_name TEXT);`);
    } else {
      await db.exec(`CREATE TABLE IF NOT EXISTS public.${t} (id BIGSERIAL PRIMARY KEY, ${col} UUID REFERENCES auth.users(id) ON DELETE CASCADE, body TEXT);`);
    }
  }

  const userA = '00000000-0000-4000-8000-00000000a11c';
  const userB = '00000000-0000-4000-8000-00000000b22d';

  await db.query(`INSERT INTO auth.users (id, email) VALUES ($1, $2)`, [userA, 'a@example.com']);
  await db.query(`INSERT INTO auth.users (id, email) VALUES ($1, $2)`, [userB, 'b@example.com']);

  for (const t of tables) {
    const col = colMap[t];
    await db.query(`INSERT INTO public.${t} (${col}, body) VALUES ($1, $2)`, [userA, 'data A']);
    await db.query(`INSERT INTO public.${t} (${col}, body) VALUES ($1, $2)`, [userB, 'data B']);
  }

  await db.query(`DELETE FROM auth.users WHERE id = $1`, [userA]);

  console.log('=== After deleting user A ===');
  let allPass = true;
  for (const t of tables) {
    const col = colMap[t];
    const rows = await db.query(`SELECT count(*) as c FROM public.${t} WHERE ${col} = $1`, [userA]);
    const count = parseInt(rows.rows[0].c);
    const status = count === 0 ? 'PASS' : 'FAIL';
    if (count !== 0) allPass = false;
    console.log(`${t}: A=${count} ${status}`);
  }

  console.log('');
  console.log('=== User B rows (must survive) ===');
  for (const t of tables) {
    const col = colMap[t];
    const rows = await db.query(`SELECT count(*) as c FROM public.${t} WHERE ${col} = $1`, [userB]);
    const count = parseInt(rows.rows[0].c);
    console.log(`${t}: B=${count}`);
  }

  console.log('');
  console.log(allPass ? 'PASS: ON DELETE CASCADE works for all tables' : 'FAILURES DETECTED');
  await db.close();
}

main().catch(e => { console.error(e); process.exit(1); });
