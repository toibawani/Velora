-- One row per account per UTC day, counting Minds messages.
--
-- Written only by public.consume_minds_message(), which is SECURITY DEFINER and
-- reads the caller from auth.uid(). No client has an insert, update or delete
-- policy, and those privileges are revoked below, so a browser cannot give
-- itself more messages by writing the table directly. It can read its own row
-- and nothing else.
--
-- The daily limit lives in public.minds_daily_limit() and nowhere else: the
-- function that consumes, the function that reports state and the UI after that
-- all read the same number.

create table if not exists public.minds_quota (
  user_id uuid not null references auth.users (id) on delete cascade,
  day date not null default ((now() at time zone 'utc')::date),
  used integer not null default 0 check (used >= 0),
  primary key (user_id, day)
);

alter table public.minds_quota enable row level security;

drop policy if exists minds_quota_select_own on public.minds_quota;
create policy minds_quota_select_own on public.minds_quota
  for select to authenticated
  using ((select auth.uid()) = user_id);

revoke insert, update, delete on public.minds_quota from anon, authenticated;

-- The one place the limit is set.
create or replace function public.minds_daily_limit()
returns integer
language sql
immutable
as $$ select 40::integer $$;

/* Consume one message for the caller.
 *
 * The insert-or-increment is a single statement, so two requests that arrive
 * together at limit - 1 cannot both pass: the second sees used = limit in the
 * WHERE of the conflict branch, updates nothing, and comes back consumed =
 * false. Nothing here trusts a user id from the request.
 */
create or replace function public.consume_minds_message()
returns table (consumed boolean, used integer, daily_limit integer, reset_at timestamptz)
language plpgsql
security definer
set search_path = ''
as $$
declare
  caller uuid := auth.uid();
  limit_today integer := public.minds_daily_limit();
  today date := (now() at time zone 'utc')::date;
  counted integer;
begin
  if caller is null then
    raise exception 'not authenticated' using errcode = '42501';
  end if;

  insert into public.minds_quota as q (user_id, day, used)
  values (caller, today, 1)
  on conflict (user_id, day) do update
    set used = q.used + 1
    where q.used < limit_today
  returning q.used into counted;

  if counted is null then
    select q.used into counted
      from public.minds_quota q
     where q.user_id = caller and q.day = today;
    return query
      select false, coalesce(counted, limit_today), limit_today,
             ((today + 1)::timestamp at time zone 'utc');
  else
    return query
      select true, counted, limit_today,
             ((today + 1)::timestamp at time zone 'utc');
  end if;
end;
$$;

/* What the UI shows before a message: used of limit, and when it resets. */
create or replace function public.minds_quota_state()
returns table (used integer, daily_limit integer, reset_at timestamptz)
language sql
security definer
set search_path = ''
as $$
  select coalesce(q.used, 0),
         public.minds_daily_limit(),
         (((now() at time zone 'utc')::date + 1)::timestamp at time zone 'utc')
    from (select auth.uid() as uid) caller
    left join public.minds_quota q
      on q.user_id = caller.uid
     and q.day = (now() at time zone 'utc')::date
$$;

revoke all on function public.consume_minds_message() from public, anon;
revoke all on function public.minds_quota_state() from public, anon;
revoke all on function public.minds_daily_limit() from public, anon;
grant execute on function public.consume_minds_message() to authenticated;
grant execute on function public.minds_quota_state() to authenticated;
grant execute on function public.minds_daily_limit() to authenticated;
