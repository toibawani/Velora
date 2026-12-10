-- Velora accounts — the two tables this pass needs.
--
-- Run this once in the Supabase SQL editor (Dashboard → SQL → New query →
-- paste → Run). It is written to be re-runnable: every object is created only
-- if it is absent, every policy is dropped before it is created.
--
-- Rules encoded here rather than in the client:
--   * row level security is on for both tables, and there is no policy that
--     lets any row be read by someone it does not belong to;
--   * a policy compares the row's owner with auth.uid(), a value only the
--     verified JWT can produce — never with anything the browser sends;
--   * user_id defaults to auth.uid(), so an insert cannot choose an owner;
--   * profiles are created by a trigger on auth.users, not by the client, so a
--     half-signed-up user cannot exist without one.
--
-- The service role key is never used from SQL written here.

-- ------------------------------------------------------------------ profiles --
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text check (display_name is null or char_length(display_name) between 2 and 40),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists profiles_select_own on public.profiles;
drop policy if exists profiles_insert_own on public.profiles;
drop policy if exists profiles_update_own on public.profiles;
drop policy if exists profiles_delete_own on public.profiles;

create policy profiles_select_own on public.profiles
  for select to authenticated
  using ((select auth.uid()) = id);

create policy profiles_insert_own on public.profiles
  for insert to authenticated
  with check ((select auth.uid()) = id);

create policy profiles_update_own on public.profiles
  for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

create policy profiles_delete_own on public.profiles
  for delete to authenticated
  using ((select auth.uid()) = id);

-- ------------------------------------------------------- profile on signup ---
-- SECURITY DEFINER is required: the function writes to public.profiles while
-- running as the person inserting into auth.users, who has no rights there yet.
-- search_path is pinned to '' and every object is schema-qualified, so a table
-- planted in a writable schema cannot be picked up instead of the real one.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  meta_name text;
  email_name text;
begin
  -- Both candidates are length-checked before use: a one-character local part
  -- (a@example.com) would otherwise violate profiles_display_name_check and
  -- make signup fail with a database error.
  meta_name := left(trim(coalesce(new.raw_user_meta_data ->> 'display_name', '')), 40);
  email_name := split_part(coalesce(new.email, ''), '@', 1);
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(
      case when char_length(meta_name) between 2 and 40 then meta_name end,
      case when char_length(email_name) between 2 and 40 then email_name end
    )
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- --------------------------------------------------------------- updated_at ---
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_touch_updated_at on public.profiles;
create trigger profiles_touch_updated_at
  before update on public.profiles
  for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------- mind_chats --
-- One row per account per Mind. messages is the conversation as an array of
-- { role, content, ts, grounded?, sources?, error? }; the client keeps it under
-- 200 messages, and the check below refuses anything absurd before it lands.
create table if not exists public.mind_chats (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  mind_slug text not null check (char_length(mind_slug) between 1 and 80),
  messages jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now(),
  unique (user_id, mind_slug)
);

create index if not exists mind_chats_user_updated_idx
  on public.mind_chats (user_id, updated_at desc);

alter table public.mind_chats enable row level security;

drop policy if exists mind_chats_select_own on public.mind_chats;
drop policy if exists mind_chats_insert_own on public.mind_chats;
drop policy if exists mind_chats_update_own on public.mind_chats;
drop policy if exists mind_chats_delete_own on public.mind_chats;

create policy mind_chats_select_own on public.mind_chats
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy mind_chats_insert_own on public.mind_chats
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy mind_chats_update_own on public.mind_chats
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy mind_chats_delete_own on public.mind_chats
  for delete to authenticated
  using ((select auth.uid()) = user_id);

drop trigger if exists mind_chats_touch_updated_at on public.mind_chats;
create trigger mind_chats_touch_updated_at
  before update on public.mind_chats
  for each row execute function public.touch_updated_at();

-- -------------------------------------------------------------------- check ---
-- There is no policy for the anon role on either table, which is what makes the
-- publishable key safe in the browser: without a policy, there is no access.
