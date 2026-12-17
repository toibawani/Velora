# Data map: where user data really lives

This is the truth. If a claim in /privacy, README, LIMITATIONS, the data
export, or the delete-account behaviour disagrees with this file, the claim is
wrong and must be fixed here first.

## Storage locations

- **localStorage (this browser).** The cache the screens read. Scoped per
  account when signed in (`velora_u<id>_...`); plain keys when signed out.
- **Supabase tables (hosted Postgres).** The account copy. Only some kinds
  have a table. See the table list below.
- **api process memory (Vercel function instance).** The Minds quota counter.
  Resets on cold start and on every instance.
- **Sent to the model provider (Anthropic or OpenAI).** Minds chat messages,
  plus the system prompt and retrieved dossier text, on every request. Not
  stored by this app; the provider's own retention policy applies.
- **Never leaves this browser:** study minutes, the question desk, usage
  events, review schedule, analytics opt-in, return visits, today's question,
  last lesson, recent terms, explanations, myth streak, preferences, onboarding.

## User data kinds

| kind | localStorage | Supabase table | who can read | retention | in data export | removed by delete-account |
| --- | --- | --- | --- | --- | --- | --- |
| Account profile (id, email) | no | profiles (id) | owner (RLS) | until deletion | yes | yes (cascade) |
| Progress (topic read, day) | progress_events | progress_events (user_id) | owner (RLS) | until deletion | yes | yes (cascade) |
| Topic notes | topic_notes | topic_notes (user_id) | owner (RLS) | until deletion | yes | yes (cascade) |
| Next up list | tasks | next_up (user_id) | owner (RLS) | until deletion | yes | yes (cascade) |
| Game results | game_results | game_results (user_id) | owner (RLS) | until deletion | yes | yes (cascade) |
| Minds chat history | mindchat_<slug>, mindsummary_<slug> | mind_chats (user_id, mind_slug) | owner (RLS) | until deletion | yes | yes (cascade) |
| Language progress | language_progress | none (local only) | this browser only | until cleared | no | local only |
| Language review words | language_review_words | none (local only) | this browser only | until cleared | no | local only |
| Minds quota counter | no | minds_quota (user_id) | owner (RLS) | until deletion | yes | yes (cascade) |
| Explanations written | my_explanations | explanations (user_id) | owner (RLS) | until deletion | yes | yes (cascade) |
| Reports filed | no | reports (reporter_id) | owner (RLS) | until deletion | yes | yes (cascade) |
| Usage events | events (local) | events (user_id) | owner (RLS) | until deletion | yes | yes (cascade) |
| Feedback | no | feedback (user_id) | owner (RLS) | until deletion | yes | yes (cascade) |
| Streak days | no | streak_days (user_id) | owner (RLS) | until deletion | yes | yes (cascade) |
| Study minutes / time | learning_analytics | none | this browser only | until cleared | no | local only |
| Question desk | question_desk | none | this browser only | until cleared | no | local only |
| Review / revision schedule | reviews, revision_schedule | none | this browser only | until cleared | no | local only |
| Game results (local-only copy) | game_results | (also synced) | this browser only | until cleared | yes (server copy) | local copy stays unless cleared by hand |
| Minds chat (local cache) | mindchat_<slug> | (also synced) | this browser only | until cleared | yes (server copy) | local cache stays unless cleared by hand |
| Notes (local cache) | topic_notes | (also synced) | this browser only | until cleared | yes (server copy) | local cache stays unless cleared by hand |
| Progress (local cache) | progress_events | (also synced) | this browser only | until cleared | yes (server copy) | local cache stays unless cleared by hand |
| Preferences, theme, text size | theme, text_size, preferences, pref_* | none | this browser only | until cleared | no | local only |
| Onboarding answers | onboarding_done, onboarding_preferences | none | this browser only | until cleared | no | local only |
| Last lesson, recent terms | last_lesson, recent_terms | none | this browser only | until cleared | no | local only |
| Today's question, return visits | today_question, return_visits | none | this browser only | until cleared | no | local only |
| Analytics opt-in | analytics_optin | none | this browser only | until cleared | no | local only |
| Account namespace flag | sync_merged_users | none | this browser only | until cleared | no | local only |
| Sync outbox | sync_outbox | none | this browser only | until cleared | no | local only |

## Cross-device sync: what actually syncs

Only these sync today, and only when signed in:
- Progress (lesson_read events).
- Topic notes.
- Next up list.
- Game results.
- Minds chat history and quota.
- Account profile, explanations, reports, events, feedback, streak_days are
  written by the server or by the app on the server's behalf; they are not
  pulled back into localStorage by this client.

Nothing else crosses devices. Study minutes, the question desk, review
schedule, preferences and onboarding stay on the device where they were made.
There is no "sync everything" and no migration of local data to a new device
beyond the legacy import offered once per account.

## Sent to the model provider

Every language partner request sends to the provider (Anthropic or OpenAI, chosen by
`MINDS_PROVIDER` / the same model config):
- the partner system prompt with language, level and goals,
- the user's message and recent turns.

Every Minds chat request sends to the provider (Anthropic or OpenAI, chosen by
`MINDS_PROVIDER`):
- the system prompt built from the Mind's dossier,
- the retrieved dossier passages,
- the user's message,
- the recent conversation turns (up to the truncation limit).

The provider's own retention and training policy applies to that data. This app
does not store the provider's copy.

## Quota counter

`minds_quota` is a real table and is read and written by the server function.
`api/lib/quota.js` also keeps an in-memory counter per function instance. On
a serverless host that counter resets on every cold start and is not shared
between instances, so it is not a reliable limit. The table is the honest
record; the in-memory counter is a best-effort guard. See LIMITATIONS.

## What delete-account removes

`api/delete-account.js` calls `admin.auth.admin.deleteUser(user.id)`. Every
table that references `auth.users` has `ON DELETE CASCADE`, so deleting the
auth user removes all rows for that user in profiles, progress_events,
topic_notes, next_up, game_results, mind_chats, explanations, reports,
events, feedback, streak_days, minds_quota. The local cache in this browser is
not cleared by delete-account; it stays until the user clears site data or
signs in as someone else. Data sent to the model provider is not deleted by
this app.

## What data-export includes

All twelve tables in `api/data-export.js` TABLE_OWNERS, filtered to the
verified user id, with sensitive-looking fields stripped. It does not include
anything that lives only in localStorage, and it does not include anything sent
to the model provider.