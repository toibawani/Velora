#!/usr/bin/env node
/*
 * Proof that supabase/apply_all.sql is re-runnable.
 *
 * Run 1 on an empty database, run 2 on the same database, then insert a user
 * (which the signup trigger turns into a profiles row) and run 3 on a database
 * that already holds data. Runs 2 and 3 must not change the schema signature
 * and must not change any row count.
 *
 *   node supabase/test/apply-twice.mjs
 */
import { openDatabase, applyAll, signature, rowCounts, renderTable, USER_A } from './harness.mjs';

const failures = [];
const log = (line) => console.log(line);

const diff = (before, after) => {
  const a = new Set(before.split('\n'));
  const b = new Set(after.split('\n'));
  return {
    removed: [...a].filter((line) => !b.has(line)),
    added: [...b].filter((line) => !a.has(line)),
  };
};

const main = async () => {
  const db = await openDatabase();
  const steps = [];

  const empty = await signature(db);
  log(`empty database: ${empty === '' ? 'no public objects' : 'unexpected objects'}`);
  if (empty !== '') failures.push('a fresh database already had public objects');

  const record = async (label, run) => {
    const beforeSignature = await signature(db);
    const beforeRows = await rowCounts(db);
    const started = Date.now();
    let error = null;
    try {
      await run();
    } catch (caught) {
      error = caught;
    }
    const elapsed = Date.now() - started;
    const afterSignature = await signature(db);
    const afterRows = await rowCounts(db);
    const change = diff(beforeSignature, afterSignature);
    const rowChange = Object.entries(afterRows).filter(([table, count]) => beforeRows[table] !== count);

    if (error) failures.push(`${label} raised: ${error.message}`);
    steps.push({
      label,
      ms: elapsed,
      statements: error ? 'stopped' : 'ok',
      schema: change.added.length + change.removed.length === 0
        ? 'unchanged'
        : `+${change.added.length} / -${change.removed.length}`,
      rows: rowChange.length === 0 ? 'unchanged' : JSON.stringify(Object.fromEntries(rowChange)),
    });

    log(`\n--- ${label} (${elapsed} ms) ---`);
    if (error) {
      log(`ERROR: ${error.message}`);
    } else {
      log('no statement raised');
    }
    if (change.added.length) log(`schema added:\n  ${change.added.join('\n  ')}`);
    if (change.removed.length) log(`schema removed:\n  ${change.removed.join('\n  ')}`);
    log(`row counts: ${JSON.stringify(afterRows)}`);
    return { error, change, rowChange };
  };

  const first = await record('run 1 on empty database', () => applyAll(db));
  if (first.error) failures.push(`run 1 raised: ${first.error.message}`);
  const second = await record('run 2 on the same database', () => applyAll(db));

  if (second.change.added.length || second.change.removed.length) {
    failures.push('run 2 changed the schema');
  }
  if (second.rowChange.length) failures.push('run 2 changed row counts');

  await db.query(`insert into auth.users (id, email) values ($1, 'a@test.dev')`, [USER_A]);
  const rowsAfterSignup = await rowCounts(db);
  log(`\nafter inserting one auth.users row: profiles = ${rowsAfterSignup.profiles}`);
  if (rowsAfterSignup.profiles !== 1) failures.push('the signup trigger did not create exactly one profile');

  const third = await record('run 3 on a database that already has a profile', () => applyAll(db));
  if (third.change.added.length || third.change.removed.length) {
    failures.push('run 3 changed the schema');
  }
  if (third.rowChange.length) failures.push('run 3 changed row counts');
  const rowsAfterThird = await rowCounts(db);
  if (rowsAfterThird.profiles !== 1) failures.push('run 3 lost or duplicated the existing profile row');

  log('\n=== summary ===');
  log(renderTable(
    ['run', 'ms', 'statements', 'schema', 'rows'],
    steps.map((step) => [step.label, step.ms, step.statements, step.schema, step.rows]),
  ));

  if (failures.length) {
    log('\nFAILED');
    failures.forEach((failure) => log(`  - ${failure}`));
    process.exitCode = 1;
    return;
  }
  log('\nPASS: three runs of apply_all.sql, no error, no schema change after the first run, no row lost');
  log(`final schema signature: ${(await signature(db)).length} characters`);
  await db.close();
};

main().then(() => {
  process.exitCode = process.exitCode || 0;
}).catch(async (error) => {
  console.error(`apply-twice: ${error.stack}`);
  process.exitCode = 1;
});
