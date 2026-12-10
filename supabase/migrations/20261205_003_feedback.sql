-- One optional answer after a reader's first finished topic.
--
-- This existed only inside apply_all.sql, which is how the bundle and the
-- migration history first disagreed: every other table had a file here. It is
-- insert-only, like events, and carries no personal data beyond the account id.
--
-- Re-runnable: the table is created only if absent and the policy is dropped
-- before it is created.

create table if not exists public.feedback (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  body text not null check (char_length(body) between 1 and 1000),
  created_at timestamptz not null default now()
);

create index if not exists feedback_created_idx on public.feedback (created_at);

alter table public.feedback enable row level security;

drop policy if exists feedback_insert_own on public.feedback;
create policy feedback_insert_own on public.feedback
  for insert to authenticated
  with check ((select auth.uid()) = user_id);
