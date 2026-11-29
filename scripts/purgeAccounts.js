#!/usr/bin/env node
'use strict';

/**
 * Deletes the sign-in record for accounts whose data is already gone.
 *
 * purge_due_deletions() (scheduled hourly by
 * supabase/migrations/20261129_003_schedule_purges.sql) removes the rows the
 * schema owns: progress, explanations, reports, consent, the security log and
 * the profile. It cannot remove auth.users, because GoTrue owns that table and a
 * raw delete inside a function skips the session revocation the Admin API does.
 *
 * So there is always a second step, and this is it. The queue needs no column:
 * deletion_requests.user_id is `references auth.users on delete cascade`, so a
 * completed request that still exists is an account whose email address has not
 * been deleted yet, and a successful deletion removes the row by cascade. The
 * script verifies that the row is gone rather than trusting the response code.
 *
 * Usage:
 *   SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... node scripts/purgeAccounts.js
 *   ... node scripts/purgeAccounts.js --apply
 *
 * Dry run unless --apply is passed. The service role key is read from the
 * environment, never printed, never written to a file and never logged; the
 * publishable key is refused by name, because passing it here is the mistake
 * that produces a silently empty run followed by a false "nothing to do".
 */

const DEFAULT_LIMIT = 25;
const MAX_LIMIT = 200;

function usage() {
  return [
    'Delete the sign-in record for accounts whose data has already been erased.',
    '',
    '  node scripts/purgeAccounts.js [--limit=25] [--apply] [--help]',
    '',
    'Environment:',
    '  SUPABASE_URL               project URL (https://<ref>.supabase.co)',
    '  SUPABASE_SERVICE_ROLE_KEY  server-side key. Never put it in the app bundle.',
    '',
    'Without --apply it lists the queue and changes nothing.',
  ].join('\n');
}

function parseArgs(argv) {
  const options = {
    apply: false,
    help: false,
    limit: DEFAULT_LIMIT,
    url: process.env.SUPABASE_URL || process.env.REACT_APP_SUPABASE_URL || '',
    key: process.env.SUPABASE_SERVICE_ROLE_KEY || '',
  };

  for (const arg of argv) {
    if (arg === '--apply') {
      options.apply = true;
    } else if (arg === '--help' || arg === '-h') {
      options.help = true;
    } else if (arg.startsWith('--limit=')) {
      options.limit = Number(arg.slice('--limit='.length));
    } else {
      throw new Error(`unknown argument: ${arg}\n\n${usage()}`);
    }
  }

  if (!Number.isInteger(options.limit) || options.limit < 1 || options.limit > MAX_LIMIT) {
    throw new Error(`--limit must be a whole number from 1 to ${MAX_LIMIT}`);
  }
  return options;
}

/** Returns { url, key } or throws with the reason it cannot run. */
function readConfig({ url, key }) {
  const trimmedUrl = String(url || '').replace(/\/+$/, '');
  const trimmedKey = String(key || '').trim();

  if (!trimmedUrl || !trimmedKey) {
    throw new Error(
      'SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are both needed. ' +
        'Set them in the environment, not in a file that ships with the app.',
    );
  }
  if (!/^https?:\/\//.test(trimmedUrl)) {
    throw new Error('SUPABASE_URL must start with https://');
  }
  if (trimmedKey.startsWith('sb_publishable_') || trimmedKey.startsWith('eyJ')) {
    throw new Error(
      'That looks like the publishable (anon) key. This script needs the service role key: ' +
        'the Admin API refuses anything else, and the refusal below would look like "nothing to do".',
    );
  }
  return { url: trimmedUrl, key: trimmedKey };
}

function headers(key, extra = {}) {
  return { apikey: key, Authorization: `Bearer ${key}`, ...extra };
}

/**
 * Completed requests that still exist, oldest first.
 *
 * A 404 or a missing-relation error here means the migrations have not been
 * applied, which is worth saying plainly: an empty array and an unapplied schema
 * must not look the same to whoever is on call.
 */
async function listQueue({ url, key }, limit) {
  const response = await fetch(
    `${url}/rest/v1/deletion_requests?select=id,user_id,completed_at&status=eq.completed&order=completed_at.asc&limit=${limit}`,
    { headers: headers(key) },
  );

  if (!response.ok) {
    const body = await response.text();
    if (response.status === 404 || /does not exist|42P01/.test(body)) {
      throw new Error(
        'deletion_requests does not exist on this project. Apply supabase/migrations first.',
      );
    }
    throw new Error(`listing the queue failed: ${response.status} ${body.slice(0, 300)}`);
  }
  return response.json();
}

async function deleteAuthUser({ url, key }, userId) {
  const response = await fetch(`${url}/auth/v1/admin/users/${userId}`, {
    method: 'DELETE',
    headers: headers(key),
  });
  return { ok: response.ok, status: response.status, body: response.ok ? '' : (await response.text()).slice(0, 300) };
}

/** True when the request row is gone, which is the proof the cascade ran. */
async function requestRowGone({ url, key }, requestId) {
  const response = await fetch(`${url}/rest/v1/deletion_requests?id=eq.${requestId}&select=id`, {
    headers: headers(key),
  });
  if (!response.ok) return false;
  const rows = await response.json();
  return Array.isArray(rows) && rows.length === 0;
}

async function main() {
  let options;
  try {
    options = parseArgs(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    return 2;
  }

  if (options.help) {
    console.log(usage());
    return 0;
  }

  let config;
  try {
    config = readConfig(options);
  } catch (error) {
    console.error(`cannot run: ${error.message}`);
    return 2;
  }

  console.log(`project: ${config.url}`);
  console.log(options.apply ? 'mode: apply' : 'mode: dry run (pass --apply to delete)');

  let queue;
  try {
    queue = await listQueue(config, options.limit);
  } catch (error) {
    console.error(error.message);
    return 1;
  }

  if (queue.length === 0) {
    console.log('queue: empty. Every erased account has had its sign-in record removed.');
    return 0;
  }

  console.log(`queue: ${queue.length} completed request(s) awaiting auth deletion`);
  for (const row of queue) {
    console.log(`  ${row.id}  completed ${row.completed_at}  user ${row.user_id}`);
  }

  if (!options.apply) {
    console.log('\nnothing changed. Run again with --apply once the list above is what you expect.');
    return 0;
  }

  let deleted = 0;
  const failures = [];

  for (const row of queue) {
    const result = await deleteAuthUser(config, row.user_id);
    if (!result.ok) {
      failures.push({ request: row.id, user: row.user_id, status: result.status, body: result.body });
      console.error(`  failed ${row.id}: ${result.status} ${result.body}`);
      continue;
    }

    const gone = await requestRowGone(config, row.id);
    if (!gone) {
      // The Admin API said 200 but the row survived: either the cascade is
      // missing or a policy is holding it. Say so instead of counting a success.
      failures.push({ request: row.id, user: row.user_id, status: 200, body: 'request row survived deletion' });
      console.error(`  unverified ${row.id}: user deleted but the request row is still there`);
      continue;
    }

    deleted += 1;
    console.log(`  deleted ${row.id}`);
  }

  console.log(`\ndeleted: ${deleted}  failed: ${failures.length}`);
  if (failures.length) {
    console.error('re-run after fixing the failures above; the queue is idempotent.');
    return 1;
  }
  return 0;
}

main()
  .then((code) => {
    process.exitCode = code;
  })
  .catch((error) => {
    console.error(error && error.message ? error.message : error);
    process.exitCode = 1;
  });
