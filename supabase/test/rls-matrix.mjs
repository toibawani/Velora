#!/usr/bin/env node
/*
 * User A / user B / anonymous matrix for every table in supabase/apply_all.sql.
 *
 * For every table: A inserts a row, B inserts a row, then each of them tries to
 * read, update and delete the other's row, then anon tries all three. A also
 * tries to insert a row that claims B's user_id.
 *
 * Rows are located by ctid, not by `insert ... returning id`: RETURNING is
 * subject to the table's SELECT policy, and `events` and `feedback` have none on
 * purpose (a browser must not be able to read them back). Affected-row counts
 * are used instead, so the check does not depend on a permission the product
 * deliberately withholds.
 *
 *   node supabase/test/rls-matrix.mjs
 *
 * Exit code 0 only when every expected outcome happened.
 */
import {
  openDatabase, applyAll, asRole, renderTable, USER_A, USER_B,
} from './harness.mjs';

const today = new Date().toISOString().slice(0, 10);

/* `update` is the statement that should succeed for the row's owner. Tables
 * without one are insert-only by design: apply_all.sql gives them no update
 * policy, and `revoke update` covers explanations. */
export const TABLES = [
  { name: 'progress_events', own: () => ({ topic_id: 'black-holes', kind: 'lesson_read' }), update: null },
  { name: 'explanations', own: () => ({ topic_id: 'black-holes', body: 'Escape velocity passes the speed of light at the horizon.' }), update: null },
  { name: 'mind_chats', own: () => ({ mind_slug: 'ci-mind' }), update: { mind_slug: 'ci-mind-edited' } },
  { name: 'streak_days', own: () => ({ day: today }), update: null },
  { name: 'topic_notes', own: () => ({ topic_id: 'black-holes', body: 'A note written by its owner.' }), update: { body: 'Edited by its owner.' } },
  { name: 'next_up', own: () => ({ body: 'Read the next topic.' }), update: { body: 'Edited by its owner.' } },
  { name: 'game_results', own: () => ({ game_id: 'orbit', score: 10 }), update: null },
  /* events and feedback have an INSERT policy and no SELECT policy, so a
   * browser cannot read its own rows back. That is the design, not a gap. */
  { name: 'events', own: () => ({ name: 'topic_completed' }), update: null, readBack: false },
  { name: 'feedback', own: () => ({ body: 'A test answer.' }), update: null, readBack: false },
];

const results = [];

const settle = async (promise) => {
  try {
    const result = await promise;
    return { ok: true, rows: result.rows, affected: result.affectedRows };
  } catch (error) {
    return { ok: false, error: error.message.split('\n')[0] };
  }
};

const check = (table, name, expected, outcome, detail = '') => {
  results.push({ table, name, expected, outcome, detail, passed: outcome === expected });
};

const insertAs = (db, role, userId, table, values) => asRole(db, role, userId, () => {
  const columns = Object.keys(values);
  const params = columns.map((_, index) => `$${index + 1}`);
  return db.query(
    `insert into public.${table} (${columns.join(', ')}) values (${params.join(', ')})`,
    Object.values(values),
  );
});

const readAs = (db, role, userId, table, owner = 'user_id') => asRole(db, role, userId, () =>
  db.query(`select ${owner} from public.${table}`));

const updateAs = (db, role, userId, table, ctid, values) => asRole(db, role, userId, () => {
  const columns = Object.keys(values);
  const sets = columns.map((column, index) => `${column} = $${index + 1}`);
  return db.query(
    `update public.${table} set ${sets.join(', ')} where ctid = $${columns.length + 1}::tid`,
    [...Object.values(values), ctid],
  );
});

const deleteAs = (db, role, userId, table, ctid) => asRole(db, role, userId, () =>
  db.query(`delete from public.${table} where ctid = $1::tid`, [ctid]));

const deleteAllAs = (db, role, userId, table) => asRole(db, role, userId, () =>
  db.query(`delete from public.${table}`));

/* Test-only locator: the newest row this user owns. Postgres runs this part, not
 * the learner, so it is not a permission being granted to the client. */
const latestCtid = async (db, table, userId, owner = 'user_id') => {
  const { rows } = await db.query(
    `select ctid::text as ctid from public.${table} where ${owner} = $1 order by ctid desc limit 1`,
    [userId],
  );
  return rows[0] && rows[0].ctid;
};

const main = async () => {
  const db = await openDatabase();
  await applyAll(db);

  await db.query(
    `insert into auth.users (id, email) values ($1, 'a@test.dev'), ($2, 'bee@test.dev')`,
    [USER_A, USER_B],
  );

  /* profiles: created by the signup trigger, never by the client. */
  {
    const table = 'profiles';
    const own = await asRole(db, 'authenticated', USER_A, () => db.query('select id from public.profiles'));
    check(table, 'A reads own row', 'ok', own.rows.length === 1 && own.rows[0].id === USER_A ? 'ok' : 'wrong',
      `${own.rows.length} row(s)`);

    const other = await asRole(db, 'authenticated', USER_B, () => db.query('select id from public.profiles'));
    check(table, 'B reads its own row only', 'ok', other.rows.length === 1 && other.rows[0].id === USER_B ? 'ok' : 'leaked',
      `${other.rows.length} row(s)`);

    const ownUpdate = await asRole(db, 'authenticated', USER_A, () =>
      db.query(`update public.profiles set display_name = 'Owner A' where id = $1`, [USER_A]));
    check(table, 'A updates own row', 'ok', ownUpdate.affectedRows === 1 ? 'ok' : 'blocked');

    const crossUpdate = await asRole(db, 'authenticated', USER_A, () =>
      db.query(`update public.profiles set display_name = 'Hijacked' where id = $1`, [USER_B]));
    check(table, 'A updates B row', 'ok', crossUpdate.affectedRows === 0 ? 'ok' : 'leaked');

    const crossDelete = await asRole(db, 'authenticated', USER_A, () =>
      db.query(`delete from public.profiles where id = $1`, [USER_B]));
    check(table, 'A deletes B row', 'ok', crossDelete.affectedRows === 0 ? 'ok' : 'leaked');

    const forged = await settle(asRole(db, 'authenticated', USER_A, () =>
      db.query(`insert into public.profiles (id, display_name) values ('33333333-3333-4333-8333-333333333333', 'Forged')`)));
    check(table, 'A inserts a profile it does not own', 'rejected', forged.ok ? 'accepted' : 'rejected',
      forged.ok ? '' : forged.error.slice(0, 60));

    const anon = await asRole(db, 'anon', '', () => db.query('select id from public.profiles'));
    check(table, 'anon reads', 'ok', anon.rows.length === 0 ? 'ok' : 'leaked', `${anon.rows.length} row(s)`);

    const anonInsert = await settle(asRole(db, 'anon', '', () =>
      db.query(`insert into public.profiles (id, display_name) values ($1, 'Anon')`, [USER_A])));
    check(table, 'anon inserts', 'rejected', anonInsert.ok ? 'accepted' : 'rejected',
      anonInsert.ok ? '' : anonInsert.error.slice(0, 60));
  }

  /* A shared approved explanation: the only anon-readable row in the schema,
   * written by the service role (yours), which is how moderation works. */
  const approved = await db.query(
    `insert into public.explanations (user_id, topic_id, body, status)
     values ($1, 'black-holes', 'An approved explanation used as a report target.', 'approved')`,
    [USER_A],
  );
  if (approved.affectedRows !== 1) throw new Error('could not create the approved explanation');
  const approvedId = (await db.query(
    `select id from public.explanations where status = 'approved' order by id desc limit 1`,
  )).rows[0].id;

  const ctids = {};

  for (const table of TABLES) {
    ctids[table.name] = {};
    const owner = table.owner || 'user_id';

    const aInsert = await settle(insertAs(db, 'authenticated', USER_A, table.name, { [owner]: USER_A, ...table.own() }));
    const bInsert = await settle(insertAs(db, 'authenticated', USER_B, table.name, { [owner]: USER_B, ...table.own() }));
    if (!aInsert.ok || !bInsert.ok) {
      check(table.name, 'A and B insert their own rows', 'ok', 'error',
        (aInsert.error || bInsert.error || '').slice(0, 70));
      continue;
    }
    ctids[table.name].a = await latestCtid(db, table.name, USER_A, owner);
    ctids[table.name].b = await latestCtid(db, table.name, USER_B, owner);
    if (!ctids[table.name].a || !ctids[table.name].b) {
      check(table.name, 'A and B insert their own rows', 'ok', 'error', 'row not found after insert');
      continue;
    }

    /* explanations gives A two rows: its pending one and the approved one. */
    const expectedOwn = table.readBack === false ? 0 : (table.name === 'explanations' ? 2 : 1);
    const label = table.readBack === false ? 'A reads nothing back (no SELECT policy by design)' : `A sees only its own ${expectedOwn} row(s)`;

    const aRead = await readAs(db, 'authenticated', USER_A, table.name, owner);
    check(table.name, label, 'ok',
      aRead.rows.length === expectedOwn && aRead.rows.every((row) => row[owner] === USER_A) ? 'ok' : 'wrong',
      `${aRead.rows.length} row(s)`);

    const bRead = await readAs(db, 'authenticated', USER_B, table.name, owner);
    /* explanations adds the approved row, which everyone may read. */
    const bOwn = table.readBack === false ? 0 : 1;
    const bOwnRows = bRead.rows.filter((row) => row[owner] === USER_B).length;
    const bTotal = table.name === 'explanations' ? bOwn + 1 : bOwn;
    check(table.name, `B sees ${bOwn} own row(s) and nothing else it should not`, 'ok',
      bRead.rows.length === bTotal && bOwnRows === bOwn ? 'ok' : 'leaked',
      `${bRead.rows.length} row(s), ${bOwnRows} its own`);

    if (table.update) {
      const ownUpdate = await updateAs(db, 'authenticated', USER_A, table.name, ctids[table.name].a, table.update);
      check(table.name, 'A updates own row', 'ok', ownUpdate.affectedRows === 1 ? 'ok' : 'blocked');
      const crossUpdate = await updateAs(db, 'authenticated', USER_A, table.name, ctids[table.name].b, table.update);
      check(table.name, 'A updates B row', 'ok', crossUpdate.affectedRows === 0 ? 'ok' : 'leaked');
    } else {
      const ownUpdate = await settle(updateAs(db, 'authenticated', USER_A, table.name, ctids[table.name].a, { [owner]: USER_A }));
      check(table.name, 'A updates own row (insert-only by design)', 'ok',
        !ownUpdate.ok || ownUpdate.affected === 0 ? 'ok' : 'changed',
        ownUpdate.ok ? `${ownUpdate.affected} row(s)` : 'permission denied');
    }

    /* explanations revokes DELETE outright, so a refusal is a pass here. */
    const crossDelete = await settle(deleteAs(db, 'authenticated', USER_A, table.name, ctids[table.name].b));
    check(table.name, 'A deletes B row', 'ok',
      !crossDelete.ok || crossDelete.affected === 0 ? 'ok' : 'leaked',
      crossDelete.ok ? `${crossDelete.affected} row(s)` : 'permission denied');

    const forged = await settle(insertAs(db, 'authenticated', USER_A, table.name, { [owner]: USER_B, ...table.own() }));
    check(table.name, 'A inserts a row with B user_id', 'rejected', forged.ok ? 'accepted' : 'rejected',
      forged.ok ? '' : forged.error.slice(0, 55));

    const expectedAnonRows = table.name === 'explanations' ? 1 : 0;
    const anonRead = await settle(asRole(db, 'anon', '', () => db.query(`select user_id from public.${table.name}`)));
    check(table.name, `anon reads (${expectedAnonRows} approved row by design)`, 'ok',
      anonRead.ok && anonRead.rows.length === expectedAnonRows ? 'ok' : 'leaked',
      `${anonRead.rows ? anonRead.rows.length : 'error'} row(s)`);

    const anonInsert = await settle(insertAs(db, 'anon', '', table.name, { [owner]: USER_A, ...table.own() }));
    check(table.name, 'anon inserts', 'rejected', anonInsert.ok ? 'accepted' : 'rejected',
      anonInsert.ok ? '' : anonInsert.error.slice(0, 55));

    const anonDelete = await settle(deleteAllAs(db, 'anon', '', table.name));
    check(table.name, 'anon deletes everything it can see', 'ok',
      !anonDelete.ok || anonDelete.affected === 0 ? 'ok' : 'leaked',
      anonDelete.ok ? `${anonDelete.affected} row(s)` : anonDelete.error.slice(0, 45));
  }

  /* reports needs an explanation to point at, so it runs after explanations. */
  {
    const table = 'reports';
    const owner = 'reporter_id';
    const own = { explanation_id: approvedId, reason: 'This explanation is a test target.' };
    const aInsert = await settle(insertAs(db, 'authenticated', USER_A, table, { [owner]: USER_A, ...own }));
    const bInsert = await settle(insertAs(db, 'authenticated', USER_B, table, { [owner]: USER_B, ...own }));
    if (!aInsert.ok || !bInsert.ok) {
      check(table, 'A and B insert their own rows', 'ok', 'error', (aInsert.error || bInsert.error || '').slice(0, 70));
    } else {
      const aCtid = await latestCtid(db, table, USER_A, owner);
      const bCtid = await latestCtid(db, table, USER_B, owner);

      const aRead = await asRole(db, 'authenticated', USER_A, () => db.query('select reporter_id from public.reports'));
      check(table, 'A reads exactly its own 1 row', 'ok',
        aRead.rows.length === 1 && aRead.rows[0].reporter_id === USER_A ? 'ok' : 'wrong', `${aRead.rows.length} row(s)`);

      const bRead = await asRole(db, 'authenticated', USER_B, () => db.query('select reporter_id from public.reports'));
      check(table, 'B reads exactly its own 1 row', 'ok',
        bRead.rows.length === 1 && bRead.rows[0].reporter_id === USER_B ? 'ok' : 'wrong', `${bRead.rows.length} row(s)`);

      const crossUpdate = await settle(updateAs(db, 'authenticated', USER_A, table, bCtid, { reason: 'hijacked' }));
      check(table, 'A updates B row', 'ok', crossUpdate.ok && crossUpdate.affected === 0 ? 'ok' : 'leaked');

      const crossDelete = await settle(deleteAs(db, 'authenticated', USER_A, table, bCtid));
      check(table, 'A deletes B row', 'ok',
        !crossDelete.ok || crossDelete.affected === 0 ? 'ok' : 'leaked',
        crossDelete.ok ? `${crossDelete.affected} row(s)` : 'permission denied');

      const forged = await settle(insertAs(db, 'authenticated', USER_A, table, { [owner]: USER_B, ...own }));
      check(table, 'A inserts a row with B user_id', 'rejected', forged.ok ? 'accepted' : 'rejected',
        forged.ok ? '' : forged.error.slice(0, 55));

      const anonRead = await settle(asRole(db, 'anon', '', () => db.query('select reporter_id from public.reports')));
      check(table, 'anon reads', 'ok', anonRead.ok && anonRead.rows.length === 0 ? 'ok' : 'leaked',
        `${anonRead.rows ? anonRead.rows.length : 'error'} row(s)`);

      const anonInsert = await settle(insertAs(db, 'anon', '', table, { [owner]: USER_A, ...own }));
      check(table, 'anon inserts', 'rejected', anonInsert.ok ? 'accepted' : 'rejected',
        anonInsert.ok ? '' : anonInsert.error.slice(0, 55));

      void aCtid;
    }
  }

  /* explanations: the rules the generic pass cannot express. */
  {
    const selfApprove = await settle(asRole(db, 'authenticated', USER_A, () =>
      db.query(`insert into public.explanations (topic_id, body, status)
                values ('black-holes', 'Trying to approve my own explanation.', 'approved')`)));
    check('explanations', 'A inserts an already-approved row', 'rejected',
      selfApprove.ok ? 'accepted' : 'rejected', selfApprove.ok ? '' : selfApprove.error.slice(0, 55));

    const statusChange = await settle(asRole(db, 'authenticated', USER_A, () =>
      db.query(`update public.explanations set status = 'approved' where ctid = $1::tid`, [ctids.explanations.a])));
    check('explanations', 'A changes its own pending status', 'rejected',
      statusChange.ok ? 'accepted' : 'rejected', statusChange.ok ? '' : statusChange.error.slice(0, 50));

    const anonApproved = await asRole(db, 'anon', '', () =>
      db.query(`select id, status from public.explanations`));
    check('explanations', 'anon reads only approved rows', 'ok',
      anonApproved.rows.length === 1 && anonApproved.rows[0].status === 'approved' ? 'ok' : 'leaked',
      `${anonApproved.rows.length} row(s)`);
  }

  /* minds_quota: no client may write it at all. The only write path is
   * consume_minds_message(), which takes the caller from auth.uid(). */
  {
    const table = 'minds_quota';

    const aInsert = await settle(insertAs(db, 'authenticated', USER_A, table,
      { user_id: USER_A, day: today, used: 1 }));
    check(table, 'A inserts a quota row directly', 'rejected', aInsert.ok ? 'accepted' : 'rejected',
      aInsert.ok ? '' : aInsert.error.slice(0, 60));

    const forged = await settle(insertAs(db, 'authenticated', USER_A, table,
      { user_id: USER_B, day: today, used: 0 }));
    check(table, 'A inserts a row with B user_id', 'rejected', forged.ok ? 'accepted' : 'rejected',
      forged.ok ? '' : forged.error.slice(0, 60));

    /* Postgres seeds a row for each learner so the read tests have something to
     * hide. This is the test harness, not a client. */
    await db.query(
      `insert into public.minds_quota (user_id, day, used) values ($1, $2, 3), ($3, $2, 7)`,
      [USER_A, today, USER_B],
    );

    const aRead = await asRole(db, 'authenticated', USER_A, () =>
      db.query(`select user_id, used from public.${table}`));
    check(table, 'A reads only its own row', 'ok',
      aRead.rows.length === 1 && aRead.rows[0].user_id === USER_A ? 'ok' : 'leaked',
      `${aRead.rows.length} row(s)`);

    const aUpdate = await settle(asRole(db, 'authenticated', USER_A, () =>
      db.query(`update public.${table} set used = 0`)));
    check(table, 'A resets its own counter', 'rejected',
      !aUpdate.ok || aUpdate.affected === 0 ? 'rejected' : 'accepted',
      aUpdate.ok ? `${aUpdate.affected} row(s)` : aUpdate.error.slice(0, 45));

    const aDelete = await settle(asRole(db, 'authenticated', USER_A, () =>
      db.query(`delete from public.${table}`)));
    check(table, 'A deletes its row', 'rejected',
      !aDelete.ok || aDelete.affected === 0 ? 'rejected' : 'accepted',
      aDelete.ok ? `${aDelete.affected} row(s)` : aDelete.error.slice(0, 45));

    const anonRead = await settle(asRole(db, 'anon', '', () =>
      db.query(`select user_id from public.${table}`)));
    check(table, 'anon reads', 'ok',
      anonRead.ok && anonRead.rows.length === 0 ? 'ok' : 'leaked',
      `${anonRead.rows ? anonRead.rows.length : 'error'} row(s)`);

    const anonConsume = await settle(asRole(db, 'anon', '', () =>
      db.query('select * from public.consume_minds_message()')));
    check(table, 'anon consumes a message', 'rejected', anonConsume.ok ? 'accepted' : 'rejected',
      anonConsume.ok ? '' : anonConsume.error.slice(0, 45));

    /* The function counts for the caller, not for whoever the row names. */
    const first = await asRole(db, 'authenticated', USER_A, () =>
      db.query('select * from public.consume_minds_message()'));
    check(table, 'A consumes: counted from its own row', 'ok',
      first.rows[0].consumed === true && first.rows[0].used === 4 ? 'ok' : 'wrong',
      `used ${first.rows[0].used} after a row of 3`);

    const state = await asRole(db, 'authenticated', USER_A, () =>
      db.query('select * from public.minds_quota_state()'));
    check(table, 'A reads its state', 'ok',
      state.rows[0].used === 4 && state.rows[0].daily_limit > 0 ? 'ok' : 'wrong',
      `${state.rows[0].used} of ${state.rows[0].daily_limit}`);
  }

  /* Concurrent consumption at the edge: only one of two may pass. */
  {
    const table = 'minds_quota';
    await db.query(`update public.minds_quota set used = public.minds_daily_limit() - 1 where user_id = $1`,
      [USER_A]);
    const both = await Promise.all([
      asRole(db, 'authenticated', USER_A, () => db.query('select * from public.consume_minds_message()')),
      asRole(db, 'authenticated', USER_A, () => db.query('select * from public.consume_minds_message()')),
    ]).then((rows) => rows.map((r) => r.rows[0].consumed)).catch(() => ['error']);
    check(table, 'two parallel calls at limit - 1', 'ok',
      both.filter(Boolean).length === 1 ? 'ok' : 'both passed',
      `${both.filter(Boolean).length} of 2 counted`);

    const after = await asRole(db, 'authenticated', USER_A, () =>
      db.query('select * from public.consume_minds_message()'));
    check(table, 'the next call after the limit', 'ok',
      after.rows[0].consumed === false && after.rows[0].used === after.rows[0].daily_limit ? 'ok' : 'wrong',
      `used ${after.rows[0].used} of ${after.rows[0].daily_limit}, consumed ${after.rows[0].consumed}`);
  }

  const failed = results.filter((row) => !row.passed);
  console.log(renderTable(
    ['table', 'check', 'expected', 'observed', 'result'],
    results.map((row) => [row.table, row.name, row.expected, row.detail || row.outcome, row.passed ? 'PASS' : 'FAIL']),
  ));
  console.log(`\n${results.length - failed.length} passed, ${failed.length} failed, ${results.length} checks`);
  if (failed.length) process.exitCode = 1;
  await db.close();
};

main().catch((error) => {
  console.error(`rls-matrix: ${error.stack}`);
  process.exitCode = 1;
});
