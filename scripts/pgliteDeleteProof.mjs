#!/usr/bin/env node
/*
 * Delete one account, keep the other.
 *
 * Runs supabase/apply_all.sql in PGlite (the real file, the real foreign keys),
 * gives A and B a row in every table that belongs to a user, deletes A's auth
 * row the way the admin API does, and counts what is left.
 *
 * The interesting part is what a cascade cannot do by itself: `explanations`,
 * `reports` and `feedback` are user rows too, so they are checked the same way
 * as the rest. A table that keeps rows after the delete is a failure, not a
 * footnote.
 *
 *   npm run db:delete
 *
 * Exit code 0 only when A is gone from every table and B is untouched.
 */
import {
  openDatabase,
  applyAll,
  USER_A,
  USER_B,
} from '../supabase/test/harness.mjs';

const TABLES = [
  { name: 'profiles', owner: 'id' },
  { name: 'progress_events', owner: 'user_id' },
  { name: 'explanations', owner: 'user_id' },
  { name: 'reports', owner: 'reporter_id' },
  { name: 'mind_chats', owner: 'user_id' },
  { name: 'streak_days', owner: 'user_id' },
  { name: 'topic_notes', owner: 'user_id' },
  { name: 'next_up', owner: 'user_id' },
  { name: 'game_results', owner: 'user_id' },
  { name: 'events', owner: 'user_id' },
  { name: 'feedback', owner: 'user_id' },
  { name: 'minds_quota', owner: 'user_id' },
];

const db = await openDatabase();
await applyAll(db);

const today = new Date().toISOString().slice(0, 10);

const rowsFor = (user, explanationId) => [
  ['progress_events', 'user_id, topic_id, kind', [user, 'black-holes', 'lesson_read']],
  ['explanations', 'user_id, topic_id, body', [user, 'black-holes', `An explanation from ${user.slice(-4)} that is long enough.`]],
  ['reports', 'explanation_id, reporter_id, reason', [explanationId, user, 'This needs a source.']],
  ['mind_chats', 'user_id, mind_slug', [user, 'socrates']],
  ['streak_days', 'user_id, day', [user, today]],
  ['topic_notes', 'user_id, topic_id, body', [user, 'black-holes', 'A note.']],
  ['next_up', 'user_id, body', [user, 'Read the next topic.']],
  ['game_results', 'user_id, game_id, score', [user, 'orbit', 10]],
  ['events', 'user_id, name', [user, 'topic_completed']],
  ['feedback', 'user_id, body', [user, 'The explanation needed a source I could check.']],
  ['minds_quota', 'user_id, day, used', [user, today, 1]],
];

const addUser = async (user, email, displayName) => {
  await db.query(
    `insert into auth.users (id, email, raw_user_meta_data) values ($1, $2, $3::jsonb)`,
    [user, email, JSON.stringify({ display_name: displayName })]
  );
  // The trigger on auth.users creates the profile; this is the fallback for a
  // harness that runs the file without the trigger, and a no-op when it ran.
  await db.query(
    `insert into public.profiles (id, display_name) values ($1, $2) on conflict (id) do nothing`,
    [user, displayName]
  );

  const explanation = await db.query(
    `insert into public.explanations (user_id, topic_id, body) values ($1, $2, $3) returning id`,
    [user, 'black-holes', 'Escape velocity passes the speed of light at the horizon.']
  );
  const explanationId = explanation.rows[0].id;

  for (const [table, columns, values] of rowsFor(user, explanationId)) {
    const params = values.map((_, index) => `$${index + 1}`);
    await db.query(
      `insert into public.${table} (${columns}) values (${params.join(', ')})`,
      values
    );
  }
  return explanationId;
};

await addUser(USER_A, 'a@example.com', 'Reader A');
await addUser(USER_B, 'b@example.com', 'Reader B');

const countFor = async (table, owner, user) => {
  const { rows } = await db.query(
    `select count(*)::int as n from public.${table} where ${owner} = $1`,
    [user]
  );
  return rows[0].n;
};

const before = {};
for (const { name, owner } of TABLES) {
  before[name] = await countFor(name, owner, USER_A);
}

// One statement, exactly what the admin API does. No follow-up deletes: a
// table that only empties because this script tidied up would not be a cascade.
await db.query(`delete from auth.users where id = $1`, [USER_A]);

const checks = [];
for (const { name, owner } of TABLES) {
  const aLeft = await countFor(name, owner, USER_A);
  const bLeft = await countFor(name, owner, USER_B);
  checks.push({
    table: name,
    name: `A's rows gone from ${name}`,
    passed: aLeft === 0 && before[name] > 0,
    detail: `before=${before[name]} after=${aLeft}`,
  });
  checks.push({
    table: name,
    name: `B's rows kept in ${name}`,
    passed: bLeft > 0,
    detail: `after=${bLeft}`,
  });
}

for (const check of checks) {
  console.log(`${check.passed ? 'PASS' : 'FAIL'}  ${check.name} (${check.detail})`);
}

const passed = checks.filter((check) => check.passed).length;
const failed = checks.length - passed;
console.log(`${passed} passed, ${failed} failed, ${checks.length} checks`);
await db.close();
process.exitCode = failed ? 1 : 0;
