# Stage 0 audit: every route at 1440 and 375, light and dark

Captured on `stage-0-corrections`, branched from `main` at `45ae8c1`.

Method: Chrome (puppeteer-core) against the CRA dev server at
`http://localhost:3000`, a seeded local profile, `prefers-color-scheme`
emulated per theme, viewport 1440x900 and 375x812. Each route was opened by
pressing the app's own drawer item. No screen override hook exists on `main`, so
navigation is the real navigation.

Files: `<route>-<width>-<theme>.png`, 52 images, 13 routes x 2 widths x 2 themes.

## What `src/navigation.js` contains on `main`

13 screens: `universe`, `learn`, `dictionary`, `games`, `analytics`, `journey`,
`tasks`, `roadmap`, `settings`, `community`, `dialogues`, `privacy`, `terms`.

`dossiers`, `lab` and `account` are **not** in `main`'s navigation. They exist
only on the unmerged `stage-0*` / `design-and-content` branches, so they were not
opened here.

## Nothing failed to open

All 13 routes loaded at all four combinations with no console errors and a
distinct heading on each. There is no account/sign-in surface to open: the build
has no Supabase URL, so the client is `null` and the app runs signed out by
design.

## One line per screen

- **universe (Home)** — Strong: one primary action ("Explore the atlas"), the
  at-a-glance counts (06 / 34 / 572) and an honest daily question. Confusing: a
  large empty band sits under the hero before "The daily return", so the page
  reads as two disconnected halves. Off-system: the top bar says "Flow" and
  "Insights" while the drawer and screen headings say "Flow Games" and
  "Analytics".
- **learn** — Strong: "0 of 37 topics read (0%)" is qualified as what this
  browser recorded, not what the reader knows. Confusing: every row repeats the
  same subtitle "Motion and forces" and the same "NOT READ", which looks like a
  data bug rather than a state. Off-system: header is a back button plus an
  inline subject title; no other screen uses that shape.
- **dictionary** — Strong: count first (186), "3 of 186 checked against source",
  subjects with per-subject counts. Confusing: at 375 the search placeholder is
  clipped ("Search across all subjects (" ) and a stray "/" key opens on top of
  it. Off-system: back button reads "Atlas" here, "Return to Universe" on Learn.
- **games** — Strong: names the offer precisely ("8 games and 6 simulations,
  holding 269 questions") and separates concept, brain and simulation tabs.
  Confusing: the "Concept Puzzles" tab renders filled while the other two are
  outlined, so three tabs look like one selected plus two disabled. Off-system:
  no page heading in the same type scale as the other screens.
- **analytics** — Strong: "Not Measured Yet" explains why learning style, best
  time of day and mastery have no numbers instead of inventing them. Confusing:
  "0 closed" and "0 topics" read as failure states with no next step; a tall
  empty column sits under the left panel. Off-system: centred title with the back
  button on the left, unlike Journey.
- **journey** — Strong: the empty state is honest ("Nothing recorded yet") and
  offers exactly one action. Confusing: the page is almost entirely empty, and
  the title sits inline with the back button. Off-system: a third distinct header
  layout on a third consecutive screen.
- **tasks (Next up)** — Strong: states plainly why it is not the question desk
  and that there are no due dates or reminders. Confusing: the input's
  placeholder is a full example sentence, so it reads as pre-filled text; the
  submit looks enabled while the box is empty. Off-system: the salmon panel
  colour appears nowhere else, and "Back to the atlas" is top-right here but
  top-left elsewhere.
- **roadmap** — Strong: 9 / 6 / 6 summary and an explicit "no dates on this page
  because there is no schedule behind them". Confusing: the three summary tiles
  collide ("9 WORKING NOW 6 PARTLY BUILT 6 NOT STARTED" runs together). Off-system:
  back button top-right, header unlike the rest.
- **settings** — Strong: numbered sections and the honest note that learning
  style is self-report, kept apart from measured numbers. Confusing: "How you
  said you learn" refers to setup answers this session never gave, so all choices
  look unselected with no explanation. Off-system: the orange section numerals
  appear on no other screen.
- **community (Question Desk)** — Strong: one clear ask box and "No questions
  yet" rather than fake activity. Confusing: the "LESSON YOU THINK MIGHT ANSWER
  IT" caption floats over the select it labels. Off-system: same salmon panel as
  Next up, and a third header arrangement.
- **dialogues (Intellectual Dialogues)** — Strong: the disclaimer that replies
  are scripted, not the person and not a live model, is the best honesty on any
  screen. Confusing: content is clipped under the sticky header, whose rule cuts
  through the text, and a greeting is already present before any question.
  Off-system: back button says "Atlas"; send button is salmon.
- **privacy** — Strong: plain language, "last updated", numbered sections, and a
  precise list of what leaves the browser. Confusing: the only way back is "Back
  to Settings" even though the drawer links here directly. Off-system: prose
  screens have no heading bar while app screens do.
- **terms (Terms of Service)** — Strong: MIT licence scope, "no account needed",
  and what signing in does and does not upload. Confusing: same "Back to
  Settings" mismatch as Privacy. Off-system: same missing heading bar.

## Cross-screen observations

- Three different header layouts and three different back-button labels
  ("Return to Universe", "Back", "Back to the atlas", "Atlas", "Back to
  Settings") for one level of navigation.
- The salmon/tinted panel is used for Tasks and Question Desk only, so it reads
  as a different component family rather than the same card.
- The mobile bar has 6 items (Atlas, Learn, Dictionary, Flow, Insights, Journey)
  and overlaps page content at 375 (the Home "Topics 572" row is behind it).
