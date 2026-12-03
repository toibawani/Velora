# Accounts

Velora uses Supabase Auth for email/password, Google sign-in, email
verification and password reset. There is no custom password, token or session
code in this project: the browser uses one `supabase-js` client with the PKCE
flow, and the database enforces access with Row Level Security.

The public key is the **anon** key. It is public by design and only reaches what
RLS allows. The **service role** key is used by one Edge Function
(`delete-account`) on the server and must never appear in `src/`, in a
`REACT_APP_` variable, in the build or in git.

## What is in the repository

| File | What it does |
| --- | --- |
| `src/backend/supabaseClient.js` | the only client, PKCE, reads `REACT_APP_SUPABASE_URL` and `REACT_APP_SUPABASE_ANON_KEY` |
| `src/auth/AuthContext.js` | session state from `onAuthStateChange`, sign up/in/out, Google, reset, delete |
| `src/auth/schemas.js` | Zod: email, password (10+), display name (2–40), server rows |
| `src/components/ProtectedRoute.js` | skeleton while loading, `/login` when signed out, return to the requested page |
| `supabase/migrations/0001_accounts.sql` | tables, RLS on every table, owner-only policies |
| `supabase/functions/delete-account/index.ts` | verifies the caller's JWT, deletes that user's rows and auth user |
| `src/backend/accountSync.js` | local cache first, server copy second, retrying outbox |
| `scripts/rlsCheck.js` | manual two-user check that RLS really blocks cross-account access |

## Manual steps only you can do

1. **Create the Supabase project** at <https://supabase.com/dashboard>. Copy the
   project URL and the **anon** key from Project Settings → API.
2. **Add the redirect URLs** in Authentication → URL Configuration:
   - Site URL: `https://toibawani.github.io/Velora`
   - Redirect URLs:
     - `https://toibawani.github.io/Velora/**`
     - `http://localhost:3000/**` (development)
   The app sends email links to `/verify-email` and `/reset-password`, and the
   Google redirect to `/home`.
3. **Enable the Google provider** in Authentication → Providers → Google. Add
   the Google client id and secret there. In the Google console, the authorized
   redirect URI is `https://<project-ref>.supabase.co/auth/v1/callback`.
4. **Run the migration.** Either paste `supabase/migrations/0001_accounts.sql`
   into the SQL editor and run it, or use the CLI:
   `supabase db push` (after `supabase link --project-ref <ref>`).
5. **Deploy the Edge Function**:
   ```bash
   supabase functions deploy delete-account
   ```
   `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_URL` and `SUPABASE_ANON_KEY` are
   provided to functions by Supabase. Do not add them to `.env`.
6. **Set the two public variables locally** in an untracked `.env`:
   ```
   REACT_APP_SUPABASE_URL=https://<project-ref>.supabase.co
   REACT_APP_SUPABASE_ANON_KEY=<anon key>
   ```
7. **Set the same two values as GitHub Actions secrets** (Settings → Secrets and
   variables → Actions) so the Pages build has them:
   `REACT_APP_SUPABASE_URL`, `REACT_APP_SUPABASE_ANON_KEY`.
8. **Check RLS with two real users** (optional but recommended):
   ```
   SUPABASE_URL=... SUPABASE_ANON_KEY=... \
   RL5_USER_A_EMAIL=a@example.com RL5_USER_A_PASSWORD=... \
   RL5_USER_B_EMAIL=b@example.com RL5_USER_B_PASSWORD=... \
   node scripts/rlsCheck.js
   ```
   It signs both in, writes a row as A, and fails if B can read, update or delete
   it in any table.
9. **Turn off public sign-ups if you want an invite-only product**
   (Authentication → Sign In / Up). The app does not depend on it.

## Behaviour you should know

- **No backend configured.** A build with the two variables unset has no
  accounts to check, so the local app runs and Me → Account says so. This is the
  state CI builds in; it is not a production mode.
- **Email enumeration.** Sign-in always says "Email or password is wrong", and
  sign-up always goes to "Check your email", whether or not the address was new.
- **Failures** are shown as short sentences. The provider's error object is
  logged only in development.
- **Verification** is enforced by Supabase before a session is issued when
  "Confirm email" is on. The app shows the verify screen, not protected pages.
- **Content Security Policy.** GitHub Pages cannot set response headers, so
  `public/index.html` carries a `meta` CSP. It allows `'self'`,
  `https://*.supabase.co` (HTTPS and WebSocket) and Google's sign-in frame.
  A meta policy cannot set `frame-ancestors`, HSTS or `X-Frame-Options`; that
  limit is real and is why the project is not claiming header-level protection.
- **Delete account** removes the user's rows and the auth user. It is the only
  place the service role key is used, and it is used on the server.
