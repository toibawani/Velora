# Progress

One entry per finished item: what it is, the commit, the proof, what is next.
Newest at the bottom. Anything not committed is not done.

## The queue

1. Q0 housekeeping
2. Q1 performance
3. Q2 Minds quota
4. Q3 accounts
5. Q4 legacy import
6. Q5 flaky network
7. Q6 content
8. Q7 full journey in CI
9. Q8 merge rehearsal
10. Backlog

## Q0 — housekeeping

**Commit** `76cabf6` (performance work it was blocked on), `a0e9539` (one table
list).

**Proof**

```
$ node scripts/budgetCheck.js
main chunk  |       835.9 |     835.9 |      877.7 | PASS
javascript  |      2349.3 |    2349.3 |     2466.8 | PASS
css         |       162.7 |     162.7 |      170.9 | PASS
PASS: within budget
```

```
$ npm run doctor | grep served
PASS  port 3000 — pid 6962 (node) in /Users/apple/velora
PASS  served page — index loads /static/js/bundle.js
PASS  served bundle is this commit — /static/js/bundle.js contains a0e9539
13 passed, 1 warned, 7 failed
```

The seven failures are the hosted tables, which are not applied: that needs the
owner. The one warning is the missing `ANTHROPIC_API_KEY`.

The table set is now eleven, defined once:

```
events, explanations, feedback, game_results, mind_chats, next_up,
profiles, progress_events, reports, streak_days, topic_notes
```

`src/supabaseBundle.test.js` fails if `apply_all.sql` and `supabase/migrations/`
ever disagree, or if a create is unguarded, or if the bundle can delete a row.

**Next** Q1, performance.
