/*
 * PGlite harness for supabase/apply_all.sql.
 *
 * PGlite is a real Postgres in WebAssembly (Postgres 17). It runs the actual
 * file, not a copy of it, and the actual policies, not a paraphrase. What it
 * cannot supply is Supabase's platform: the auth schema, the anon and
 * authenticated roles, `auth.uid()`, and the default grants that Supabase
 * applies to every table in the public schema. Those are created below as
 * stubs, mirroring what Supabase's own bootstrap does.
 *
 * Everything stubbed is listed in supabase/test/README.md. If a behaviour
 * depends on a Supabase-only component that is not on that list, this harness
 * does not prove it.
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFile } from 'node:fs/promises';
import { PGlite } from '@electric-sql/pglite';

export const TEST_DIR = path.dirname(fileURLToPath(import.meta.url));
export const REPO_ROOT = path.resolve(TEST_DIR, '..', '..');

export const readSql = (name) => readFile(path.join(REPO_ROOT, 'supabase', name), 'utf8');

/* PGlite's exec splits on semicolons without honouring `--` comments, so a
 * comment containing a semicolon would break the batch. Postgres itself parses
 * the file correctly, so the comments are removed here, not from the file. */
export const stripLineComments = (sql) =>
  sql
    .split('\n')
    .map((line) => {
      const at = line.indexOf('--');
      return at === -1 ? line : line.slice(0, at);
    })
    .join('\n');

export const USER_A = '11111111-1111-4111-8111-111111111111';
export const USER_B = '22222222-2222-4222-8222-222222222222';

/* Supabase platform stubs. Each one has a counterpart in the real product. */
export const SUPABASE_STUBS = `
  -- Supabase creates these two roles and makes them the targets of RLS policies.
  create role anon nologin noinherit;
  create role authenticated nologin noinherit;
  create role service_role nologin noinherit;

  -- auth.users exists in every Supabase project; its trigger target is what
  -- matters here. Only the columns the schema touches are present.
  create schema if not exists auth;
  create table if not exists auth.users (
    id uuid primary key,
    email text unique,
    raw_user_meta_data jsonb not null default '{}'::jsonb
  );

  -- Supabase reads the verified JWT claim. Locally we set the same setting by
  -- hand, so a policy that compares auth.uid() to a column is exercised for
  -- real; only the token verification in front of it is absent.
  create or replace function auth.uid()
  returns uuid
  language sql
  stable
  as $$
    select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid
  $$;

  -- Supabase grants usage on public and default privileges on new objects to
  -- anon and authenticated. Without this every query would fail on GRANT
  -- before RLS was ever consulted, which would not test the policies at all.
  grant usage on schema auth to anon, authenticated, service_role;
  grant execute on function auth.uid() to anon, authenticated, service_role;
  grant usage on schema public to anon, authenticated, service_role;
  alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
  alter default privileges in schema public grant all on sequences to anon, authenticated, service_role;
`;

export async function openDatabase(dataDir) {
  const db = dataDir ? new PGlite(dataDir) : new PGlite();
  await db.waitReady;
  await db.exec(SUPABASE_STUBS);
  return db;
}

export async function applyAll(db) {
  await db.exec(stripLineComments(await readSql('apply_all.sql')));
}

/* A single string that changes if any table, column, policy, index, trigger or
 * RLS flag changes. Cheap to compare between runs. */
export const SCHEMA_SIGNATURE = `
  select coalesce(string_agg(line, E'\\n' order by line), '') as signature
  from (
    select 'column ' || table_name || '.' || column_name || ' ' || data_type
           || ' null=' || is_nullable || ' default=' || coalesce(column_default, '-')
           as line
      from information_schema.columns
     where table_schema = 'public'
    union all
    select 'policy ' || tablename || '.' || policyname || ' ' || cmd
           || ' roles=' || array_to_string(roles, ',') || ' using=' || coalesce(qual, '-')
           || ' check=' || coalesce(with_check, '-')
      from pg_policies
     where schemaname = 'public'
    union all
    select 'index ' || indexname || ' ' || indexdef from pg_indexes where schemaname = 'public'
    union all
    select 'trigger ' || tgname from pg_trigger where not tgisinternal
    union all
    select 'table ' || relname || ' rls=' || relrowsecurity || ' force=' || relforcerowsecurity
      from pg_class where relnamespace = 'public'::regnamespace and relkind = 'r'
    union all
    select 'function ' || p.proname || ' definer=' || p.prosecdef || ' search_path=' || coalesce(p.proconfig::text, '-')
      from pg_proc p join pg_namespace n on n.oid = p.pronamespace
     where n.nspname = 'public'
  ) parts;
`;

export async function signature(db) {
  const { rows } = await db.query(SCHEMA_SIGNATURE);
  return rows[0].signature;
}

/* Row counts for every public table, as one comparable string. */
export async function rowCounts(db) {
  const { rows } = await db.query(`
    select relname from pg_class
     where relnamespace = 'public'::regnamespace and relkind = 'r'
     order by relname
  `);
  const out = {};
  for (const { relname } of rows) {
    const result = await db.query(`select count(*)::int as n from public.${relname}`);
    out[relname] = result.rows[0].n;
  }
  return out;
}

/* Run `fn` as a role, with the JWT subject set the way Supabase sets it. */
export async function asRole(db, role, userId, fn) {
  await db.exec('reset role');
  await db.query(`select set_config('request.jwt.claim.sub', $1, false)`, [userId || '']);
  await db.exec(`set role ${role}`);
  try {
    return await fn();
  } finally {
    await db.exec('reset role');
    await db.query(`select set_config('request.jwt.claim.sub', '', false)`);
  }
}

export const PASS = 'PASS';
export const FAIL = 'FAIL';

export function renderTable(headers, rows) {
  const widths = headers.map((header, index) =>
    Math.max(header.length, ...rows.map((row) => String(row[index]).length)),
  );
  const line = (cells) => cells.map((cell, index) => String(cell).padEnd(widths[index])).join(' | ');
  const bar = widths.map((width) => '-'.repeat(width)).join('-+-');
  return [line(headers), bar, ...rows.map(line)].join('\n');
}
