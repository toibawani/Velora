# Private staging setup (not a launch)

Staging is a private copy of VELORA with its own throwaway Supabase project and
its own Vercel project or preview. Nothing here makes the site public.

Cost of every component named below:

- Supabase: Free tier, no card. One throwaway test project.
- Vercel: Hobby (free) preview or project.
- Email (optional for staging): any SMTP provider's free tier, for example
  Resend's free tier (about 3,000 emails a month). Supabase's built-in sender
  is rate limited (often about 2 emails an hour) and is only for a quick test.
- Minds key: not needed for Stage 1. Do not add `ANTHROPIC_API_KEY` until Stage 2
  and until you approve its estimated spend.

## 1. Create the staging Supabase project (about 3 minutes)

1. Open https://supabase.com/dashboard and sign in.
2. Click **New project**.
3. Name: `velora-staging`. Database password: generate one and store it in your
   password manager. Region: the one nearest you (for India, `South Asia
   (Mumbai)`).
4. Plan: **Free**. Click **Create new project** and wait for it to finish.
5. Open **Project Settings → API** (or **Data API** in newer dashboards). Copy
   and keep these three values:
   - Project URL (`https://<ref>.supabase.co`)
   - `anon` public key
   - `service_role` secret key (server only; never in a `REACT_APP_` variable)
6. Open **Project Settings → Database** and copy the project ref from the URL.

## 2. Apply the schema (about 3 minutes)

1. In the project, open **SQL Editor → New query**.
2. Paste `begin;` on the first line.
3. Paste the whole of `supabase/apply_all.sql` below it.
4. Paste `commit;` on the last line and click **Run**.
5. Open a second query, paste all of `supabase/verify.sql`, and click **Run**.
   Expected: every one of the 12 tables shows RLS `true` (including
   `minds_quota`), the "tables without RLS" result is empty, and the policies
   result has one row per policy.
6. If you have `SUPABASE_URL`, `SUPABASE_ANON_KEY` and
   `SUPABASE_SERVICE_ROLE_KEY` in your local shell or `.env`, run
   `npm run doctor` and check every table says `exists`.

The SQL bundle has no `DROP TABLE`, `DELETE` or `TRUNCATE`.

## 3. Configure staging Auth (about 4 minutes)

In the staging project, open **Authentication**:

1. **URL Configuration** (or **Settings → URL Configuration**):
   - **Site URL**: your staging origin, for example
     `https://velora-staging.vercel.app`.
   - **Redirect URLs**: add
     - `https://velora-staging.vercel.app/auth/callback`
     - `https://velora-staging.vercel.app/reset-password`
     - `http://localhost:3000/auth/callback`
     - `http://localhost:3000/reset-password`
2. **Providers → Email**: keep **Enable email confirmations** on. Keep
   **Secure email change** and **Secure password change** on.
3. **Rate limits**: note the email rate limit shown. With the built-in sender,
   confirmation emails can arrive slowly; that is expected.
4. **SMTP Settings** (recommended for a real email test): turn on **Custom
   SMTP** and enter your provider's host, port, username, password and sender
   address. Click **Send test email** and confirm it arrives.
   Free tiers exist (Resend, Brevo, Mailgun). Do not pay for one without saying
   so first.
5. **Providers → Email → Confirm email**: on.

## 4. Create the private staging deployment (about 5 minutes)

Option A — separate Vercel project (simplest, keep it private):

1. Open https://vercel.com/new, sign in with GitHub, import `toibawani/Velora`.
2. Project name: `velora-staging`. Production branch:
   `fix/tests-and-origins-lesson` (or the current stage branch).
3. Before the first deploy, open **Settings → Environment Variables** and add
   for **Preview** and **Production**:
   - `REACT_APP_SUPABASE_URL` = staging Project URL
   - `REACT_APP_SUPABASE_ANON_KEY` = staging anon key
   - `REACT_APP_APP_ORIGIN` = `https://velora-staging.vercel.app` (no trailing
     slash)
   - `SUPABASE_URL` = staging Project URL
   - `SUPABASE_ANON_KEY` = staging anon key
   - `SUPABASE_SERVICE_ROLE_KEY` = staging service_role key
   - `MINDS_ALLOWED_ORIGIN` = `https://velora-staging.vercel.app`
   Leave `ANTHROPIC_API_KEY` unset for Stage 1.
4. Open **Settings → Deployment Protection** and choose **Vercel
   Authentication** (or Password Protection). This keeps staging private.
5. Click **Deploy**. Note the deployed URL. Use that exact URL as the Site URL
   and in `REACT_APP_APP_ORIGIN` if Vercel gives a different hostname.
6. Run the smoke check from the repo:

   ```
   SMOKE_ALLOWED_ORIGIN=https://velora-staging.vercel.app npm run smoke -- https://velora-staging.vercel.app
   ```

## 5. Real staging checks to run by hand (about 10 minutes)

Use a real inbox you can open. Every line below is a check on the LAUNCH GATE.

1. **Sign up**: open `/signup`, create an account with a real address you own.
   Expect the "Check your email" screen.
2. **Email arrives**: open the link in the email. Expect `/auth/callback` to
   sign you in and land on `/home`.
3. **Login**: log out from the account menu, then sign in at `/login`.
4. **Wrong password**: try a wrong password at `/login`; expect "Email or
   password is wrong." and the form still there.
5. **Refresh**: reload while signed in; still signed in.
6. **Two tabs**: open `/home` in two tabs, log out in one; the other should
   leave the app for `/login` (or show the signed-out state on reload).
7. **Password reset**: open `/forgot-password`, enter the address, open the
   email link, set a new password, then sign in with the new password.
8. **Account deletion**: open `/me/account`, type the email and current
   password, click **Delete account**. Expect to land on the signed-out app;
   sign-in with the old password must fail.
9. **Export**: before deleting, click **Export my data** and check the JSON file
   downloads.

If any step fails, copy the URL, the visible text, and the browser console error
into the Stage 1 report; do not change staging data by hand.
