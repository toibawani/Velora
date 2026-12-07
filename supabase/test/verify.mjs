#!/usr/bin/env node
/*
 * Runs supabase/verify.sql against a database built from apply_all.sql and
 * asserts the three things the file is meant to show:
 *
 *   1. every expected table exists,
 *   2. row level security is on for every public table,
 *   3. every table has at least one policy.
 *
 * It prints the raw query output as well as the verdict, so the output can be
 * pasted into a report as evidence.
 *
 *   node supabase/test/verify.mjs
 */
import { openDatabase, applyAll, readSql, stripLineComments, renderTable } from './harness.mjs';

export const EXPECTED_TABLES = [
  'events',
  'explanations',
  'feedback',
  'game_results',
  'mind_chats',
  'minds_quota',
  'next_up',
  'profiles',
  'progress_events',
  'reports',
  'streak_days',
  'topic_notes',
];

const main = async () => {
  const db = await openDatabase();
  await applyAll(db);

  const failures = [];

  const tables = (await db.query(`
    select tablename, rowsecurity from pg_tables
     where schemaname = 'public' order by tablename
  `)).rows;
  console.log('1. tables and RLS');
  console.log(renderTable(['tablename', 'rowsecurity'], tables.map((row) => [row.tablename, row.rowsecurity])));

  const noRls = (await db.query(`
    select tablename from pg_tables where schemaname = 'public' and not rowsecurity order by tablename
  `)).rows;
  console.log('\n2. tables without RLS (must be empty)');
  console.log(noRls.length === 0 ? '(zero rows)' : noRls.map((row) => row.tablename).join('\n'));
  if (noRls.length) failures.push(`${noRls.length} table(s) without RLS`);

  const policies = (await db.query(`
    select tablename, policyname, cmd, array_to_string(roles, ',') as roles
      from pg_policies where schemaname = 'public' order by tablename, policyname
  `)).rows;
  console.log('\n3. policies');
  console.log(renderTable(
    ['tablename', 'policyname', 'cmd', 'roles'],
    policies.map((row) => [row.tablename, row.policyname, row.cmd, row.roles]),
  ));

  console.log('\n4. expected tables');
  const expected = (await db.query(`
    with expected(name) as (values ${EXPECTED_TABLES.map((name) => `('${name}')`).join(', ')})
    select expected.name,
           case when t.tablename is null then 'MISSING' else 'present' end as status,
           coalesce(t.rowsecurity, false) as rls
      from expected
      left join pg_tables t on t.schemaname = 'public' and t.tablename = expected.name
     order by expected.name
  `)).rows;
  console.log(renderTable(['name', 'status', 'rls'], expected.map((row) => [row.name, row.status, row.rls])));

  for (const row of expected) {
    if (row.status !== 'present') failures.push(`${row.name} is missing`);
    if (!row.rls) failures.push(`${row.name} has RLS off`);
    if (!policies.some((policy) => policy.tablename === row.name)) failures.push(`${row.name} has no policy`);
  }

  /* The raw file must also be executable as written, so run it too. */
  await db.exec(stripLineComments(await readSql('verify.sql')));

  console.log(`\n${EXPECTED_TABLES.length} expected tables, ${failures.length} failure(s)`);
  if (failures.length) {
    failures.forEach((failure) => console.log(`  - ${failure}`));
    process.exitCode = 1;
  }
  await db.close();
};

main().catch((error) => {
  console.error(`verify: ${error.stack}`);
  process.exitCode = 1;
});
