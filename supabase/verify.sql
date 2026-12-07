-- Run after apply_all.sql. Every returned row is a fact you can read.
--
-- A correct run looks like:
--   1. the table list includes profiles, progress_events, explanations,
--      reports, mind_chats, topic_notes, next_up, game_results, events,
--      streak_days, feedback;
--   2. the "tables without row level security" query returns zero rows;
--   3. the policy list has at least one policy per table, all scoped to
--      auth.uid() or approved content.

-- 1. Tables and whether RLS is on.
select tablename, rowsecurity
from pg_tables
where schemaname = 'public'
order by tablename;

-- 2. Any public table still missing RLS. Expect zero rows.
select tablename
from pg_tables
where schemaname = 'public' and not rowsecurity
order by tablename;

-- 3. Every policy, with the command and roles it applies to.
select tablename, policyname, cmd, roles
from pg_policies
where schemaname = 'public'
order by tablename, policyname;

-- 4. Tables the app expects, and whether each is present.
with expected(name) as (
  values
    ('profiles'), ('progress_events'), ('explanations'), ('reports'),
    ('mind_chats'), ('topic_notes'), ('next_up'), ('game_results'),
    ('events'), ('streak_days'), ('feedback'), ('minds_quota')
)
select expected.name,
       case when t.tablename is null then 'MISSING' else 'present' end as status,
       coalesce(t.rowsecurity, false) as rls
from expected
left join pg_tables t
  on t.schemaname = 'public' and t.tablename = expected.name
order by expected.name;
