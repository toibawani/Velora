-- Global per-day Minds quota. Counts every message across all accounts so a
-- runaway client or a leaked key cannot spend an unbounded amount in one day.
-- Written only by public.consume_minds_message().

create table if not exists public.minds_global_quota (
  day date primary key,
  used integer not null default 0 check (used >= 0)
);

alter table public.minds_global_quota enable row level security;

-- No client policy: anon/authenticated have no access at all.
revoke all on public.minds_global_quota from anon, authenticated;

create or replace function public.minds_global_daily_limit()
returns integer
language sql
immutable
as $$ select 1000::integer $$;

/* Consume one message for the caller, checking both the per-user and the
 * global daily cap. A single statement keeps parallel requests from
 * overshooting either cap. */
create or replace function public.consume_minds_message(
  p_user_id uuid default null,
  p_user_cap integer default 40,
  p_global_cap integer default 1000
)
returns table (consumed boolean, used integer, daily_limit integer, reset_at timestamptz)
language plpgsql
security definer
set search_path = ''
as $$
declare
  caller uuid := auth.uid();
  user_cap integer := coalesce(p_user_cap, 40);
  global_cap integer := coalesce(p_global_cap, 1000);
  today date := (now() at time zone 'utc')::date;
  user_counted integer;
  global_counted integer;
begin
  -- Service-role callers have no JWT; they name the account explicitly. A
  -- caller with a JWT always acts as itself, so no client can spend on behalf
  -- of another account.
  if caller is null then
    caller := p_user_id;
  end if;
  if caller is null then
    raise exception 'not authenticated' using errcode = '42501';
  end if;

  -- Global increment first; if it fails the user counter is not touched.
  insert into public.minds_global_quota as g (day, used)
  values (today, 1)
  on conflict (day) do update
    set used = g.used + 1
    where g.used < global_cap
  returning g.used into global_counted;

  if global_counted is null then
    -- global cap reached
    select q.used into user_counted
      from public.minds_quota q
     where q.user_id = caller and q.day = today;
    return query
      select false, coalesce(user_counted, 0), user_cap,
             ((today + 1)::timestamp at time zone 'utc');
  end if;

  insert into public.minds_quota as q (user_id, day, used)
  values (caller, today, 1)
  on conflict (user_id, day) do update
    set used = q.used + 1
    where q.used < user_cap
  returning q.used into user_counted;

  if user_counted is null then
    -- user cap reached: roll back the global increment
    update public.minds_global_quota as g set used = g.used - 1 where g.day = today and g.used > 0;
    select q.used into user_counted
      from public.minds_quota q
     where q.user_id = caller and q.day = today;
    return query
      select false, coalesce(user_counted, user_cap), user_cap,
             ((today + 1)::timestamp at time zone 'utc');
  end if;

  return query
    select true, user_counted, user_cap,
           ((today + 1)::timestamp at time zone 'utc');
end;
$$;

-- The zero-argument overload from the first quota migration is replaced by this
-- one. Leaving both in place made consume_minds_message() ambiguous because
-- every argument here has a default.
drop function if exists public.consume_minds_message();
revoke all on function public.consume_minds_message(uuid, integer, integer) from public, anon, authenticated;
grant execute on function public.consume_minds_message(uuid, integer, integer) to service_role;
grant execute on function public.consume_minds_message(uuid, integer, integer) to authenticated;