-- Velora — table privileges for the API roles.
--
-- The tables and their row level security policies existed, but no GRANT was
-- ever issued to `authenticated`. Every signed-in read and write answered
-- "permission denied for table ..." (42501), which surfaced in the app as
-- "Not saved to your account yet". RLS still decides which rows each account
-- sees; these grants only let the role reach the table at all.
--
-- Safe to run twice: GRANT is idempotent.

grant usage on schema public to anon, authenticated, service_role;

-- Shared content: readable without an account.
grant select on public.explanations to anon, authenticated;

-- Account-owned tables: RLS on each table restricts every row to its owner.
grant select, insert, update, delete on public.profiles to authenticated;
grant select, insert, update, delete on public.progress_events to authenticated;
grant select, insert, update, delete on public.topic_notes to authenticated;
grant select, insert, update, delete on public.next_up to authenticated;
grant select, insert, update, delete on public.game_results to authenticated;
grant select, insert, update, delete on public.mind_chats to authenticated;
grant select, insert, update, delete on public.streak_days to authenticated;

-- Append-only tables: insert is all a browser needs.
grant insert on public.events to authenticated;
grant insert on public.feedback to anon, authenticated;
grant insert on public.reports to anon, authenticated;

-- Identity columns draw from their sequences.
grant usage, select on all sequences in schema public to authenticated;
