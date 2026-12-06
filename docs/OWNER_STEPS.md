# Owner steps

These are the actions only you can take. Nothing here has been applied to the
hosted project from this branch.

## 1. Minds key (local only)

1. Create an Anthropic API key in your Anthropic account.
2. Open `/Users/apple/velora/.env` in an editor and add one line:
   `ANTHROPIC_API_KEY=...`
   Never paste the key into chat, a commit, `.env.example` or a screenshot.
3. Restart the dev server from the repository root:
   `cd /Users/apple/velora && npm run dev`
4. Run `npm run doctor`. Expect `ANTHROPIC_API_KEY in .env — present`.

## 2. Supabase migrations (hosted project wxiqtqvofdmxfrbbjsju)

1. Open the Supabase dashboard for project `wxiqtqvofdmxfrbbjsju`.
2. Go to **SQL Editor → New query**.
3. Paste the whole of `supabase/apply_all.sql` and press **Run**.
   It is safe to run twice; it creates tables only if absent, drops each policy
   before recreating it, and drops each trigger before recreating it.
4. Open a new query, paste `supabase/verify.sql`, and press **Run**.
   A correct result:
   - the table list includes `profiles`, `progress_events`, `explanations`,
     `reports`, `mind_chats`, `topic_notes`, `next_up`, `game_results`,
     `events`, `streak_days`, `feedback`;
   - the “tables without row level security” query returns zero rows;
   - every table has at least one policy scoped to `auth.uid()` (or, for
     `explanations`, approved content).
5. In the terminal, from `/Users/apple/velora`:
   `npm run doctor`
   Expect every table line to say `exists` and every anon-read line to say
   `anon reads nothing`. `mind_chats` should no longer say `missing`.

## 3. One real Minds message

1. With the dev server running, open `http://localhost:3000/minds/virginia-woolf`
   and sign in.
2. Send: `What did you mean by “a room of one’s own”?`
3. Success looks like a streamed answer that names Woolf’s essay, stays in her
   voice, and cites the real text in the sources line. A 503 with
   “model key is not configured” means step 1 is incomplete, not that the page
   is broken.

## 4. Live evals

With the key set and the server running:

```
cd /Users/apple/velora
npm run evals:minds -- --live
```

Record the output in `MINDS_PROGRESS.md`. Do not loosen a probe to make it pass;
report a voice or grounding failure as it is.

## 5. Reading the first-topic question

After the migrations in step 2, the optional answer after a first completed
topic is written to `public.feedback` (insert-only, RLS on). Before the
migration it is kept on the device and the app says nothing alarming. To read
answers, use the Supabase table editor or the service role from your own
machine; the browser cannot select from that table by design.

## Where environment variables go

There is no Sites configuration in this repository. The real hosts are:

- **GitHub Pages** for the static app (`homepage` in `package.json` is
  `https://toibawani.github.io/Velora`, and `.github/workflows/pages.yml`
  deploys `build/`). Its build-time values come from **GitHub repository
  secrets**: `REACT_APP_SUPABASE_URL` and `REACT_APP_SUPABASE_ANON_KEY`
  (Settings → Secrets and variables → Actions). Only public values belong here.
- **Vercel** for the two API functions (`vercel.json`, `api/minds-chat.js`,
  `api/delete-account.js`). Its server-only values come from the **Vercel
  project's Environment Variables**: `SUPABASE_URL`, `SUPABASE_ANON_KEY`,
  `SUPABASE_SERVICE_ROLE_KEY`, `ANTHROPIC_API_KEY`, and optionally
  `MINDS_ALLOWED_ORIGIN`.

Locally both sets live in `/Users/apple/velora/.env`, which is gitignored.
Never put a server key in a `REACT_APP_` variable: CRA compiles that prefix into
the browser bundle.
