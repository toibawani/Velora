# Metrics

Four events, no personal data. Signing up, finishing a first topic, finishing a
topic, and sending a Mind message are what the product is actually for; nothing
else is worth an event, and an event with a name or an email in it is a privacy
problem that cannot be undone.

## Table

```sql
create table if not exists public.events (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null check (name in (
    'signup_completed',
    'first_topic_completed',
    'topic_completed',
    'mind_message_sent'
  )),
  topic_id text check (topic_id is null or char_length(topic_id) between 1 and 120),
  created_at timestamptz not null default now()
);
```

No email, no name, no IP, no user agent. `user_id` exists so a rate can be
deduplicated, and it is deleted with the account.

## Signup to first topic

The rate that matters before launch: of the accounts created, how many read one
topic to the end.

```sql
-- numerator: accounts with any completed topic in their first 14 days
select count(distinct f.user_id)::numeric as first_topic_accounts
from public.events f
where f.name = 'first_topic_completed';

-- denominator: accounts created in the same window
select count(distinct s.user_id)::numeric as signup_accounts
from public.events s
where s.name = 'signup_completed';

-- the rate
select
  round(
    100.0 * (select count(distinct user_id) from public.events where name = 'first_topic_completed')
    / nullif((select count(distinct user_id) from public.events where name = 'signup_completed'), 0),
    1
  ) as signup_to_first_topic_percent;

-- cohort version: accounts created in a given week, first topic within 14 days
with cohort as (
  select user_id, min(created_at) as signed_up_at
  from public.events
  where name = 'signup_completed'
  group by user_id
)
select
  date_trunc('week', cohort.signed_up_at) as week,
  count(*) as accounts,
  count(*) filter (
    where exists (
      select 1 from public.events t
      where t.user_id = cohort.user_id
        and t.name = 'first_topic_completed'
        and t.created_at < cohort.signed_up_at + interval '14 days'
    )
  ) as read_one,
  round(
    100.0 * count(*) filter (
      where exists (
        select 1 from public.events t
        where t.user_id = cohort.user_id
          and t.name = 'first_topic_completed'
          and t.created_at < cohort.signed_up_at + interval '14 days'
      )
    ) / count(*),
    1
  ) as percent
from cohort
group by 1
order by 1;
```

## Seven-day return

An account that reads on two different days within a week is the honest early
measure of "came back"; a page load is not.

```sql
with first_read as (
  select user_id, min(created_at) as first_read_at
  from public.events
  where name = 'topic_completed'
  group by user_id
)
select
  count(*) as readers,
  count(*) filter (
    where exists (
      select 1 from public.events e
      where e.user_id = first_read.user_id
        and e.name = 'topic_completed'
        and e.created_at > first_read.first_read_at
        and e.created_at < first_read.first_read_at + interval '7 days'
    )
  ) as returned,
  round(
    100.0 * count(*) filter (
      where exists (
        select 1 from public.events e
        where e.user_id = first_read.user_id
          and e.name = 'topic_completed'
          and e.created_at > first_read.first_read_at
          and e.created_at < first_read.first_read_at + interval '7 days'
      )
    ) / count(*),
    1
  ) as return_7d_percent
from first_read;
```

## The one question

After the first completed topic, one optional question, asked once:

> What did you come here to learn, and did you find it?

It is optional, it can be skipped, and the answer is stored beside the account
rather than in `events` so the event stream stays free of free text. Until that
column exists in a migration, the question is not asked at all rather than asked
and dropped.
