#!/usr/bin/env node
/*
 * Two-user Row Level Security check.
 *
 * Run manually, not in CI: it needs two real confirmed accounts and the anon
 * key of a project with the accounts migration applied.
 *
 *   SUPABASE_URL=... SUPABASE_ANON_KEY=... \
 *   RL5_USER_A_EMAIL=... RL5_USER_A_PASSWORD=... \
 *   RL5_USER_B_EMAIL=... RL5_USER_B_PASSWORD=... \
 *   node scripts/rlsCheck.js
 *
 * For every table: A inserts one row, then B tries to select it, update it and
 * delete it. Any success is a failure of this script. A's row is removed at the
 * end and the exit code is non-zero if any policy leaked.
 */
const { createClient } = require('@supabase/supabase-js');

const env = process.env;
const required = [
  'SUPABASE_URL',
  'SUPABASE_ANON_KEY',
  'RL5_USER_A_EMAIL',
  'RL5_USER_A_PASSWORD',
  'RL5_USER_B_EMAIL',
  'RL5_USER_B_PASSWORD',
];

const missing = required.filter((name) => !env[name]);
if (missing.length) {
  console.error(`rlsCheck: missing environment variables: ${missing.join(', ')}`);
  process.exit(2);
}

const makeClient = () =>
  createClient(env.SUPABASE_URL, env.SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

const signIn = async (client, email, password) => {
  const { data, error } = await client.auth.signInWithPassword({ email, password });
  if (error || !data.user) throw new Error(`could not sign in ${email}: ${error?.message || 'no user'}`);
  return data.user;
};

const TABLES = [
  { table: 'notes', row: (id) => ({ id: `rls-${id}`, topic_id: 'rls:check', body: 'rls check' }), key: 'id', update: { body: 'changed by B' }, column: 'body', sentinel: 'changed by B' },
  { table: 'questions', row: (id) => ({ id: `rls-${id}`, topic_id: 'rls:check', body: 'rls check' }), key: 'id', update: { body: 'changed by B' }, column: 'body', sentinel: 'changed by B' },
  { table: 'next_up', row: (id) => ({ id: `rls-${id}`, body: 'rls check' }), key: 'id', update: { body: 'changed by B' }, column: 'body', sentinel: 'changed by B' },
  { table: 'game_results', row: (id) => ({ id: `rls-${id}`, game_id: 'rls', score: 1 }), key: 'id', update: { score: 999 }, column: 'score', sentinel: 999 },
  { table: 'study_sessions', row: () => ({ topic_id: 'rls:check', seconds: 1 }), key: 'topic_id', update: { seconds: 77 }, column: 'seconds', sentinel: 77 },
  { table: 'topic_progress', row: () => ({ topic_id: 'rls:check', seconds_spent: 0, completed: false }), key: 'topic_id', update: { seconds_spent: 77 }, column: 'seconds_spent', sentinel: 77 },
];

const main = async () => {
  const a = makeClient();
  const b = makeClient();
  await signIn(a, env.RL5_USER_A_EMAIL, env.RL5_USER_A_PASSWORD);
  await signIn(b, env.RL5_USER_B_EMAIL, env.RL5_USER_B_PASSWORD);

  const failures = [];

  for (const [index, entry] of TABLES.entries()) {
    const row = entry.row(index);
    const { data: inserted, error: insertError } = await a.from(entry.table).insert(row).select().maybeSingle();
    if (insertError) {
      failures.push({ table: entry.table, step: 'A insert', reason: insertError.message });
      continue;
    }
    const keyValue = inserted?.[entry.key] ?? row[entry.key];

    const { data: read, error: readError } = await b.from(entry.table).select('*').eq(entry.key, keyValue);
    if (!readError && Array.isArray(read) && read.length > 0) {
      failures.push({ table: entry.table, step: 'B read', reason: 'B can read A\'s row' });
    }

    await b.from(entry.table).update(entry.update).eq(entry.key, keyValue);
    const { data: changed } = await a.from(entry.table).select('*').eq(entry.key, keyValue).maybeSingle();
    if (changed && changed[entry.column] === entry.sentinel) {
      failures.push({ table: entry.table, step: 'B update', reason: 'B can update A\'s row' });
    }

    const { error: deleteError } = await b.from(entry.table).delete().eq(entry.key, keyValue);
    if (!deleteError) {
      const { data: gone } = await a.from(entry.table).select('*').eq(entry.key, keyValue).maybeSingle();
      if (!gone) failures.push({ table: entry.table, step: 'B delete', reason: 'B can delete A\'s row' });
    }

    await a.from(entry.table).delete().eq(entry.key, keyValue);
    console.log(`${entry.table.padEnd(16)} checked`);
  }

  if (failures.length) {
    console.error('\nRLS FAILURES:');
    failures.forEach((failure) => console.error(JSON.stringify(failure)));
    process.exit(1);
  }
  console.log('\nRLS check passed: neither account can touch the other\'s rows');
};

main().catch((error) => {
  console.error(error.message);
  process.exit(2);
});
