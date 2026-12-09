#!/usr/bin/env node
import { openDatabase, applyAll, USER_A, USER_B, asRole } from '../supabase/test/harness.mjs';

const TABLES = [
  { name: 'profiles', owner: 'id', insertCols: 'id, display_name', insertVals: (u) => [u, 'name' + u.slice(-4)] },
  { name: 'progress_events', owner: 'user_id', insertCols: 'user_id, topic_id, kind', insertVals: (u) => [u, 'black-holes', 'lesson_read'] },
  { name: 'explanations', owner: 'user_id', insertCols: 'user_id, topic_id, body', insertVals: (u) => [u, 'black-holes', `An explanation from ${u.slice(-4)} that is long enough.`] },
  { name: 'reports', owner: 'reporter_id', insertCols: 'explanation_id, reporter_id, reason', insertVals: (u, extra) => [extra.explanationId, u, 'This needs a source.'] },
  { name: 'mind_chats', owner: 'user_id', insertCols: 'user_id, mind_slug', insertVals: (u) => [u, 'socrates'] },
  { name: 'streak_days', owner: 'user_id', insertCols: 'user_id, day', insertVals: (u) => [u, new Date().toISOString().slice(0, 10)] },
  { name: 'topic_notes', owner: 'user_id', insertCols: 'user_id, topic_id, body', insertVals: (u) => [u, 'black-holes', 'A note.'] },
  { name: 'next_up', owner: 'user_id', insertCols: 'user_id, body', insertVals: (u) => [u, 'Read the next topic.'] },
  { name: 'game_results', owner: 'user_id', insertCols: 'user_id, game_id, score', insertVals: (u) => [u, 'orbit', 10] },
  { name: 'events', owner: 'user_id', insertCols: 'user_id, name', insertVals: (u) => [u, 'topic_completed'] },
  { name: 'feedback', owner: 'user_id', insertCols: 'user_id, body', insertVals: (u) => [u, 'The explanation needed a source I could check.'] },
  { name: 'minds_quota', owner: 'user_id', insertCols: 'user_id, day, used', insertVals: (u) => [u, new Date().toISOString().slice(0, 10), 1] },
];

let failures = 0;
const fail = (msg) => { console.error('FAIL:', msg); failures++; };
const pass = (msg) => console.log('PASS:', msg);

const db = await openDatabase();
await applyAll(db);

await db.query(`insert into auth.users (id, email) values ($1,'a@test.dev'),($2,'b@test.dev') on conflict do nothing`, [USER_A, USER_B]);

const { rows: tbls } = await db.query(`select relname, relrowsecurity from pg_class where relnamespace='public'::regnamespace and relkind='r' order by relname`);
for (const t of tbls) {
  if (!t.relrowsecurity) fail(`RLS disabled on ${t.relname}`);
  else pass(`RLS enabled on ${t.relname}`);
}

const ctx = { explanationId: null };
await asRole(db, 'authenticated', USER_A, async () => {
  await db.query(`insert into public.explanations (user_id, topic_id, body) values ($1,'black-holes','A long enough explanation body here.')`, [USER_A]);
});
const { rows: explRows } = await db.query(`select id from public.explanations where user_id=$1`, [USER_A]);
ctx.explanationId = explRows[0].id;

for (const t of TABLES) {
  if (t.name === 'reports' || t.name === 'profiles') continue;
  for (const u of [USER_A, USER_B]) {
    const vals = t.insertVals(u, ctx);
    const placeholders = vals.map((_, i) => `$${i + 1}`).join(',');
    await db.query(`insert into public.${t.name} (${t.insertCols}) values (${placeholders})`, vals);
  }
}
for (const u of [USER_A, USER_B]) {
  const vals = [ctx.explanationId, u, 'This needs a source.'];
  await db.query(`insert into public.reports (explanation_id, reporter_id, reason) values ($1,$2,$3)`, vals);
}

for (const t of TABLES) {
  await asRole(db, 'authenticated', USER_B, async () => {
    const { rows } = await db.query(`select count(*)::int as n from public.${t.name} where ${t.owner}=$1`, [USER_A]);
    if (rows[0].n !== 0) fail(`B can read A rows in ${t.name}`);
    else pass(`B cannot read A rows in ${t.name}`);
  });
}

for (const t of TABLES) {
  await asRole(db, 'authenticated', USER_B, async () => {
    const vals = t.insertVals(USER_A, ctx);
    const placeholders = vals.map((_, i) => `$${i + 1}`).join(',');
    try {
      await db.query(`insert into public.${t.name} (${t.insertCols}) values (${placeholders})`, vals);
      fail(`B inserted row as A in ${t.name}`);
    } catch (e) {
      pass(`B insert-as-A rejected in ${t.name}`);
    }
  });
}

await asRole(db, 'anon', null, async () => {
  try {
    const { rows } = await db.query(`select count(*)::int as n from public.progress_events`);
    if (rows[0].n !== 0) fail('anon can read progress_events');
    else pass('anon cannot read progress_events');
  } catch (e) {
    pass('anon progress_events access blocked');
  }
});

await db.query(`delete from auth.users where id=$1`, [USER_A]);
for (const t of TABLES) {
  const { rows } = await db.query(`select count(*)::int as n from public.${t.name} where ${t.owner}=$1`, [USER_A]);
  if (rows[0].n !== 0) fail(`A rows remain in ${t.name} after delete`);
  else pass(`A rows removed from ${t.name}`);
}
const { rows: bcheck } = await db.query(`select count(*)::int as n from public.progress_events where user_id=$1`, [USER_B]);
if (bcheck[0].n !== 1) fail('B progress rows lost');
else pass('B rows untouched');

await db.close();
if (failures > 0) { console.error(`\n${failures} failure(s)`); process.exit(1); }
console.log('\nAll RLS checks passed.');
process.exit(0);
EOF