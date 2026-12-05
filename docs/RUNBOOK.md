# Runbook

What to look at, in what order, when something is wrong. Every step names
tooling that exists today: the host's function logs, Supabase's own logs and
advisors, and the repository. There is no paid monitoring service, and adding
one needs the owner's approval.

## First: is it configured?

```bash
curl -s https://<app-host>/api/health
```

The answer is names only:

```json
{"ok":true,"env":{"supabaseUrl":true,"supabaseAnonKey":true,"supabaseServiceRoleKey":true,"modelKey":true,"allowedOrigin":false},"provider":"anthropic"}
```

A `false` is the action: set that variable on the host and redeploy. `modelKey`
false means every Minds request will answer 503 `misconfigured`; that is the
model key, not the reader's session.

## Alert conditions

| Condition | Where to look | First response |
| --- | --- | --- |
| `request` lines with `status >= 500` above 2% of requests over 10 minutes | host function logs, filter `"level":"error"` | read the matching `request_failed` lines by `requestId`; a provider 5xx is not ours, a 500 with `error` naming a Supabase timeout is |
| Provider 429/529 spikes (the player sees "not answering right now") | logs with `route=/api/minds-chat` and `status=502`, plus provider status page | check the retry ladder is running (`src/server/minds.test.js` is the contract); if 429s persist, lower `MINDS_HOURLY_CAP` until the provider recovers |
| Daily cap hits (429 `rate_limited`) | count `status=429` by `requestId`; the player's message says "sent a lot of messages" | expected ceiling behaviour. Raise `MINDS_DAILY_CAP` deliberately, never as a reflex |
| Auth failure spikes (401/403) | `status=401` is "session ended"; `status=403` with `unverified` is an unconfirmed address | 401 is normal after a token expires; a sudden flood of 403 `unverified` means confirmation emails are not arriving — see Supabase Auth logs |
| `forbidden_origin` 403 | logs `code=forbidden_origin` | a deployment setting: add the origin to `MINDS_ALLOWED_ORIGIN` or fix the app origin. Never a reader's account problem |
| Build output contains a secret | CI job "no server secret in the build output" | the build is red before publish; rotate the key and find the `REACT_APP_` variable that leaked it |

## Where the lines come from

`api/lib/log.js` writes one JSON line per request:

```json
{"ts":"2026-12-05T10:00:00.000Z","level":"info","event":"request","requestId":"…","route":"/api/minds-chat","method":"POST","status":200,"durationMs":8421}
```

`requestId` is in the `X-Request-Id` response header, so a player's screenshot
of the network tab points at the right line. No token, key, email or message
content is logged; that is a rule in the file, not a habit.

## Supabase

- **Auth logs**: confirmation and reset email failures, rate limits on sends.
- **Advisors**: security (RLS disabled, missing policies) and performance
  (unindexed foreign keys, sequential scans). Run both before every deploy.
- **Database**: slow query log for anything over 200 ms; the hot queries are the
  chat load and the progress upsert.

## If the API is down

1. `/api/health` answers → the worker runs; the database or the model is the
   problem, go to the two sections above.
2. `/api/health` 404 or a host error page → the function was not deployed on
   this host. The GitHub Pages build cannot run functions at all; that is why the
   README says Minds needs the Vercel-style host.
3. Errors say "Minds is not configured on this deployment yet" → the
   `SUPABASE_URL`/`SUPABASE_ANON_KEY` pair is missing on the host, see the
   first step.

## Webhook verification pattern, when one arrives

There is no webhook endpoint today. When the first one is added, it must:

1. read the **raw body** before any JSON parse and verify the signature over it;
2. compare with a **constant-time** function (`crypto.timingSafeEqual`), never
   `===`;
3. reject a timestamp older than 5 minutes;
4. store the event id and reject a repeat (replay protection).

That is written here, next to the runbook, so the first webhook cannot be added
without it.
