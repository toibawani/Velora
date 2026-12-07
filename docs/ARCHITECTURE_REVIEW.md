# Architecture review

One row per concept, with the verdict this app earns. "Now" items are
implemented in this branch; "later" records the trigger that would move it;
"not applicable" says why, and what would change that.

## Timeouts

| | |
| --- | --- |
| Verdict | now |
| Where | `api/lib/model.js` (`openStream`, `completeText`) |
| Failure mode | Without a deadline, a stalled provider holds a serverless invocation until the platform kills it, and the reader sees a spinner with no answer and no error. Before this change nothing bounded either the connection or the stream. |
| Fix | 15 s to first byte and 90 s for the whole stream, in `openStream`/`streamChat`. `completeText` gets the same 15 s on its single call. |
| Edge cases | A slow model that legitimately needs 20 s before the first token gets a 504 and can retry; the deadline is per attempt, and the retry ladder restarts it. A client abort wins over both. |
| Test | `src/server/minds.test.js` — abort before the request is 499 and never fetches; the stream-death test is 502 with one call. |

## Supabase token verification timeout

| | |
| --- | --- |
| Verdict | now |
| Where | `api/lib/auth.js` (`requireUser`) |
| Failure mode | An unreachable Supabase project leaves the function waiting on `auth.getUser` until the platform timeout; the reader is told nothing. |
| Fix | Not sized as a number yet: the SDK does not accept an `AbortSignal` here, so the honest step is to bound the whole endpoint. This is reported as still weak rather than papered over. |
| Test | Not covered; the failure needs a network stub of `supabase-js` to exercise. |

## Retries and exponential backoff

| | |
| --- | --- |
| Verdict | now |
| Where | `api/lib/model.js` (`streamChat`) |
| Failure mode | A single 529 from the provider ended a reply although the same request two seconds later answers. |
| Fix | Two retries, full jitter from 500 ms, only before the first streamed byte, only on 429, 529, 5xx and network errors, `Retry-After` respected up to 20 s. Never after a delta, never on other 4xx. |
| Test | `src/server/minds.test.js`: 529 → stream; 400 → one call; 500 → exactly three calls; death after the first stream → one call. |

## Idempotency

| | |
| --- | --- |
| Verdict | now |
| Where | client `src/minds/api.js`, `src/screens/MindChat.js`; server `api/lib/auth.js` (`claimIdempotency`), `api/minds-chat.js` |
| Failure mode | A retry and a double-click were two model calls and two stored turns. |
| Fix | One `Idempotency-Key` per message, reused by a retry; the server dedups per verified user for ten minutes and answers 409 `duplicate`. Progress writes already use `on conflict (user_id, topic_id, kind, day)` with `ignoreDuplicates`, so a retry cannot double-count. |
| Edge cases | A serverless fleet with several instances dedups only within an instance; the 409 is therefore a best effort, and the unique key on the table is what makes progress correct regardless. |
| Test | `src/server/minds.test.js` idempotency block. |

## SSE hardening

| | |
| --- | --- |
| Verdict | now |
| Where | `api/minds-chat.js`, `src/minds/api.js` |
| Failure mode | A proxy that buffers the response, or an idle mobile network, holds a reply that has not started; a 200 that ends without `done` looks complete. |
| Fix | `Cache-Control: no-cache, no-transform`, `X-Accel-Buffering: no`, a `: keep-alive` comment every 15 s, `clearInterval` in `finally`, a clean `error` event on failure and `res.end()`; the client treats a stream that ends without `done` as finished and an `error` event as an error. Client abort closes the upstream call. |
| Test | The heartbeat is exercised only in production; the client's missing-`done` behaviour is covered by the stream tests. |

## Rate limiting and cost ceiling

| | |
| --- | --- |
| Verdict | now (recommendation: shared store) |
| Where | `api/lib/auth.js` |
| Failure mode | The burst limiter was in-memory and per instance, so one account on three instances got three times the allowance and an unbounded number of messages could spend the owner's credit. |
| Fix | `MINDS_DAILY_CAP` (default 100) and `MINDS_HOURLY_CAP` (default 20), checked before any model call. Both are environment variables so a launch has a ceiling. |
| Where in-memory fails | Serverless instances do not share memory, so a user spread over instances can exceed the caps and a restart forgets the day. This is a soft ceiling. |
| Smallest fix | Upstash Redis (a paid service) shared by instances. Recommended, not added: it needs the owner's approval. |
| Test | `src/server/minds.test.js` cost ceilings. |

## Race conditions

| | |
| --- | --- |
| Verdict | now (in the schema) |
| Where | `supabase/migrations/20261123_001_init.sql` and `20261205_002_data.sql` |
| Failure mode | A read-modify-write on a streak in JavaScript loses one of two concurrent updates, and two chat writes can interleave. |
| Fix | Progress is a set of rows with a unique key and an idempotent upsert, not a counter; streaks will be stored as a row per (user, day) so a count is a `count(*)`, never a read-modify-write; chat history is one row per account and Mind, ordered by `updated_at`. |
| Test | The SQL is not executed against a live database from this branch; see the report. |

## Database: indexes, RLS, N+1

| | |
| --- | --- |
| Verdict | now (files) / report |
| Where | `supabase/migrations/20261205_002_data.sql` |
| Failure mode | A row filter on `user_id` with no index is a sequential scan; a policy without `(select auth.uid())` re-evaluates per row. |
| Fix | An index on every `user_id` column and on the hot filters; policies written as `(select auth.uid()) = user_id`; no join loops in the client (each fetch is one request with `.select`). |
| Test | `supabase/tests/rls.sql` exists; it is written but was **not run** against a local Supabase because none is running on this machine. |

## Connection pooling

| | |
| --- | --- |
| Verdict | not applicable |
| Where | every server call |
| Why | Everything goes through `supabase-js` over HTTP to PostgREST, not a direct Postgres connection. No pooler is needed until a direct connection appears. |

## Logging, alerting, observability, runbook

| | |
| --- | --- |
| Verdict | now |
| Where | `api/lib/log.js`, `api/minds-chat.js`, `api/delete-account.js`, `api/health.js`, `docs/RUNBOOK.md` |
| Failure mode | Failures left no request id, and the runbook told nobody what to look for. |
| Fix | One JSON line per request with a request id, route, method, status and duration; never a token, key, email or message; `/api/health` reports env presence as booleans only. |
| Test | No unit test for the log format; the health route is inspected by hand in the report. |

## CI/CD

| | |
| --- | --- |
| Verdict | now |
| Where | `.github/workflows/ci.yml` |
| Fix | `npm ci`, tsc, jest, build, contrast, `lint:all`, `minds:check`, offline Minds evals and a build grep that fails on `sk-ant-` or `service_role`. Actions are pinned to version tags. No secret is required. |
| Note | Source maps are no longer generated (`GENERATE_SOURCEMAP=false`), because the map copied the server-side comment text into `build/` and a published map is source, not output. |

## Webhooks and HMAC

| | |
| --- | --- |
| Verdict | not applicable |
| Why | There is no webhook endpoint. When one arrives (a Stripe event or a Supabase hook), `docs/RUNBOOK.md` has the verification pattern to follow: raw body, constant-time compare, timestamp tolerance, replay protection. |

## Later, with the trigger

- **Circuit breaker around the model call.** Later. Trigger: a real provider outage, or real traffic. The in-process limiter above is the stopgap.
- **Redis for shared rate limits and caches.** Later. Trigger: the daily cap is hit in practice, or more than one instance serves traffic.
- **Optimistic locking on notes.** Later. Trigger: notes are editable from two devices. Today notes are local only.
- **Cron to prune chat messages and events.** Later. Trigger: `mind_chats` or `events` growth.
- **Queues, DLQ, QStash.** Later. Trigger: email, digests or any async job.
- **Read replicas and partitioning.** Later. Trigger: sustained database CPU, or tables in the tens of millions of rows.

## Not applicable, and what would change that

- **Kubernetes and Docker orchestration.** The host runs each `api/*.js` as a function; there is no container to orchestrate. A self-hosted API would change that.
- **Service discovery.** Two functions and no internal calls. A second service would change that.
- **Load balancer, reverse proxy, API gateway.** The host's edge routes `/api/*`; documenting it is all this app should do. A move to a bare VM would change that.
- **Pub/sub and event-driven architecture.** One Postgres, one writer. A second consumer of the same fact would change that.
- **Sagas and distributed transactions.** No multi-service writes: delete-account cascades inside one database. A cross-service write would change that.
- **Leader election.** No background worker that must be singular. A cron job that must not overlap would change that.
- **Sharding.** One Supabase project and one region; sharding pre-launch would be cost without need.
- **CAP theorem.** Single-region Supabase, one primary: the consistency choice is already made by the provider. It matters when a multi-region read replica appears.
- **WebSockets.** Replies are one-way and SSE covers them. Two-way collaboration in a Mind would change that.
- **Meta Graph API and WhatsApp templates.** There is no WhatsApp surface, and phone sign-in was removed in this branch.
