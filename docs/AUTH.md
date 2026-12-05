# Accounts

Velora uses **Supabase Auth** for email/password, Google sign-in, email
verification and password reset. There is no custom password, token, session or
crypto code in this project: the browser uses one `supabase-js` client with the
PKCE flow, and the database enforces access with Row Level Security.

Why Supabase rather than a hand-rolled auth table: password hashing, session
refresh, email delivery, OAuth and reset links are the parts of auth that are
most often got wrong, and none of them are product work here. Supabase Auth is
a hosted GoTrue with a Postgres project attached, so the same project also holds
the rows RLS protects, and the publishable key can sit in the browser because a
policy — not a secret — decides what it can reach.

The **anon** key is public by design. The **service role** key is used by one
serverless function (`/api/delete-account`) and must never appear in `src/`, in
a `REACT_APP_` variable, in the build, or in git.

## What is in the repository

| File | What it does |
| --- | --- |
| `src/backend/supabaseClient.js` | the only client; PKCE; reads `REACT_APP_SUPABASE_URL` and `REACT_APP_SUPABASE_ANON_KEY`; `getAccessToken()` for the two API calls |
| `src/auth/AuthContext.js` | session from `onAuthStateChange`, sign up/in/out, resend, Google, reset, profile name, delete |
| `src/auth/schemas.js` | Zod: email, password (8+), display name (2–40), confirm password, stored chat rows |
| `src/components/ProtectedRoute.js` | skeleton while the session loads, `/login` when signed out, `/verify-email` when unconfirmed |
| `src/pages/Landing.js` | the public front page |
| `src/pages/auth/*` | sign in, create account, check your email, forgot, reset, `/auth/callback` |
| `src/utils/storage.js` | local cache, namespaced per account id (`velora_u<id>_…`) |
| `supabase/migrations/001_accounts.sql` | `profiles`, the signup trigger, `mind_chats`, RLS on both |
| `api/delete-account.js` | verifies the bearer token, deletes that user with the service role key |
| `api/minds-chat.js` | verifies the bearer token, rate-limits per user, streams the reply |
| `api/lib/auth.js` | `requireUser`, rate limiter and strict CORS shared by the functions |

## Public and private routes

Public: `/`, `/login`, `/signup`, `/forgot-password`, `/reset-password`,
`/auth/callback`, `/verify-email`, `/privacy`, `/terms`.

Everything else — Learn, Dictionary, Minds, Practice, Me — is behind
`ProtectedRoute`. A signed-out visitor is sent to `/login` with the page they
asked for, and returned to it after signing in. That return path is checked as a
relative path, so `//evil.example` cannot be used as an open redirect.

A signed-in reader who opens `/login` or `/signup` is sent to `/home`.

## Local setup

1. **Create the project** at <https://supabase.com/dashboard> → New project.
2. **Copy the URL and the anon key** from Project Settings → API into `.env`:
   ```
   REACT_APP_SUPABASE_URL=https://<ref>.supabase.co
   REACT_APP_SUPABASE_ANON_KEY=<anon key>
   SUPABASE_URL=https://<ref>.supabase.co
   SUPABASE_ANON_KEY=<anon key>
   SUPABASE_SERVICE_ROLE_KEY=<service role key>   # server only
   ANTHROPIC_API_KEY=<key>                        # Minds only
   ```
   Restart the dev server after editing `.env`; CRA reads it once at startup.
3. **Run the migration**: paste `supabase/migrations/001_accounts.sql` into the
   SQL editor and run it.
4. **URL Configuration** (Authentication → URL Configuration):
   - Site URL `http://localhost:3000`
   - Redirect URLs `http://localhost:3000/auth/callback` and
     `http://localhost:3000/reset-password`
   - Add the same two paths on your production origin when you deploy.
5. **Providers** (Authentication → Providers): Email on, Confirm email on.
   Google optional — see below.
6. Start the app and the API together: `npm run dev` (app on :3000, functions
   on :3001, forwarded by the `proxy` entry in `package.json`).

## Google sign-in

1. Google Cloud Console → APIs & Services → Credentials → Create credentials →
   OAuth client ID → Web application.
2. Authorized JavaScript origin: `http://localhost:3000`.
3. Authorized redirect URI: `https://<project-ref>.supabase.co/auth/v1/callback`
   (the Supabase callback, not the app).
4. Paste the client id and secret into Supabase → Authentication → Providers →
   Google and enable it.
5. Add `http://localhost:3000/auth/callback` to the Supabase redirect list.

Email auth works without any of this; Google is additive.

### Phone sign-in

Both **Sign in** and **Create account** offer **Email** and **Phone**. The phone
panel takes a name (on create account), a number and a six-digit code sent by
SMS; the code confirms the number and creates the account. If the number is
already registered, the same code signs in instead. It is shown as a working
form only when the project reports `external.phone: true`, and otherwise says
the provider is off.

To switch it on:

1. Supabase → Authentication → Providers → **Phone** → Enable.
2. Choose Twilio (or MessageBird/Vonage/Textlocal) and enter the Account SID,
   Auth Token and either a Message Service SID or a sender number.
3. Leave phone confirmations on — the code is the confirmation.
4. On a Twilio trial, add the test number under Verified Caller IDs: trial
   accounts only text numbers they have verified.

Every code is a paid SMS. Supabase rate-limits sends per hour, and the form
adds a 60-second resend cooldown. Numbers must be E.164 (`+14155550123`); the
form rejects anything else before a request leaves the browser. No environment
variable is involved — the credentials live in Supabase.

### Confirmation links and phones

The confirmation and reset links are built from the address the app is open
on, unless `REACT_APP_APP_ORIGIN` is set. That default is right on a deployed
site and wrong on a phone: `http://localhost:3000/...` and
`http://127.0.0.1:3000/...` point at the phone itself, so tapping the link in a
mail app gives **“site can’t be reached”**. The app cannot catch this — the
browser never reaches a server.

- **Same computer:** open the email on the machine running `npm run dev`, or
  paste the link into a browser there. The server must still be running.
- **Phone on the same Wi-Fi:** set
  `REACT_APP_APP_ORIGIN=http://<computer-lan-ip>:3000`, start the dev server
  with `HOST=0.0.0.0` (macOS may ask about incoming connections), add both that
  origin and `http://<computer-lan-ip>:3000/auth/callback` to Supabase →
  Authentication → URL Configuration, then open the app at that address.
- **Deployed:** set `REACT_APP_APP_ORIGIN=https://your.domain`, make it the
  Supabase Site URL, and add `https://your.domain/auth/callback` to the
  redirect allow list.

A `redirect_to` that is not on the allow list is silently replaced by the Site
URL, which is another way a link ends up at a host you did not expect. The
verify-email page now names the host the link will use and warns when it is a
loopback address.

For local testing only, turning off Authentication → Providers → Email →
**Confirm email** makes a new signup sign in immediately, with no link to
open. Turn it back on before testing the verification gate.

### When Google sign-in lands on a JSON error

If **Continue with Google** leaves the app and shows a page containing:

```json
{"code":400,"error_code":"validation_failed","msg":"Unsupported provider: provider is not enabled"}
```

the project has the Google provider switched off. The message comes from
Supabase, not from Velora: `signInWithOAuth` is a full-page redirect, so the app
never gets a chance to catch the error. Check it directly:

```bash
curl -s "$REACT_APP_SUPABASE_URL/auth/v1/settings" \
  -H "apikey: $REACT_APP_SUPABASE_ANON_KEY" | grep -o '"google":[a-z]*'
```

`"google":false` confirms it. Turn it on with the five steps above; the client
id and secret must both be present before the provider can be enabled. Until
then, create the account with email and password — that provider is on by
default. The app now hides the Google button when the settings call reports the
provider is off, and refuses the redirect if the button is reached anyway, so
the raw JSON page should no longer be reachable from this UI.

A `401 {"message":"Invalid API key"}` from that same URL is a different
problem: the anon key in `.env` does not belong to the project in
`REACT_APP_SUPABASE_URL`. Copy the key from Project Settings → API in the same
project, restart `npm run dev`, and check that the two values agree.

## Behaviour you should know

- **No backend configured.** With either `REACT_APP_` variable unset the app
  cannot tell who anyone is, so it fails closed: every account page and every
  protected route shows the "Accounts aren't set up yet" screen, which names the
  missing variables. The public front page still renders. That is the state CI
  builds in; it is not a production mode.
- **The `.env` filename matters.** Create React App reads `.env`,
  `.env.local`, `.env.development` and their variants — and nothing else. A file
  saved as `.env.local.` (trailing dot) or `.env.txt` is silently ignored, which
  looks exactly like never having configured anything.
- **Configured but unreachable.** Keys that point at a deleted or paused
  project still count as "configured". The account pages probe
  `/auth/v1/health` once and, if nothing answers, name the host in a notice
  above the form. Replace the two values in `.env` and restart.
- **Verification gate.** An unconfirmed account can sign in but cannot reach any
  protected route: `ProtectedRoute` sends it to `/verify-email`, which is the
  only page that can resend the link (60-second cooldown).
- **Email enumeration.** Sign-in always says "Email or password is wrong", and
  forgot-password always says "If an account exists for that email, we've sent a
  link." The one exception is a correct password on an unconfirmed account,
  which goes to the verify page — the password was right, so nothing is leaked.
- **Sessions** persist across refresh via `supabase-js`. An expired or revoked
  session produces a `SIGNED_OUT` event, which clears the user and lets
  `ProtectedRoute` send the tab to `/login`.
- **Local data is namespaced** by user id, so two accounts on one browser do not
  share notes, progress or settings. It is not migrated into the database in
  this pass; see the report's list of what is still local-only.
- **Delete account** takes no user id. The function verifies the bearer token,
  derives the id from it, and deletes that user; `profiles` and `mind_chats` go
  with it by `on delete cascade`.
- **CSP.** GitHub Pages cannot set response headers, so `public/index.html`
  carries a `meta` CSP. Vercel deployments should set the real headers
  (`Strict-Transport-Security`, `X-Frame-Options`, `frame-ancestors`), which a
  meta policy cannot.

## Email sending

Supabase's built-in sender is rate limited to a few messages per hour, which is
fine for testing and not fine for launch. For production, add custom SMTP in
Authentication → Emails → SMTP Settings (Resend, Postmark, SES and similar all
work). For local testing when the limit is in the way, turn off
Authentication → Providers → Email → **Confirm email**; the app treats a
confirmed user normally, and you can turn it back on before testing the gate.
