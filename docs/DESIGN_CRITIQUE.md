# Design critique

Two passes, on the screens that were captured. “Before” images are the four
committed from the previous run (home 1280 dark, home 360 dark, home 1280 light,
topic 1280 dark). Learn, Minds and Dictionary were reviewed live before their
changes but their before images were not kept; that is stated rather than
pretended.

## Home — before (`before-home-1280-dark.png`)

1. The field grid was six identical tiles with covers, name and count: the
   icon-title-blurb card grid the redesign exists to remove.
2. A “Practice” row of three cards and a four-cell stats ledger sat below it,
   which made the page read like a SaaS landing page.
3. The hero was the only editorial thing on the page; everything after it was
   inventory.

### Changed

- Fields are now a table of contents: serif numerals, field name, and
  “N of M written” computed from `LEARN_FIELDS` at runtime. Fields with no
  written content are one muted line at the end, not empty cards.
- The practice card grid and the stats ledger are gone.
- The start-here block stays first for everyone, with a real excerpt from the
  first written lesson and a real simulation preview; returning readers get the
  Continue card below it, not instead of it.

### Second pass — still weak

- The excerpt and simulation preview still sit in thin bordered boxes. They
  read as cards, not as marginal notes. A future pass should let the excerpt
  run without a border and place the simulation in the margin.
- The page is long; the dictionary and dialogues sections at the bottom are
  still two-column rows that break the single-column reading rhythm.

## Home — 360 (`after-home-360-dark.png`)

1. The hero excerpt had been a fixed two-column block; at 360 it squeezed.
2. The field tiles were tall and repeated the same shape six times.
3. The footer links were close to the bottom bar.

### Changed

- The hero collapses to one column below 900px.
- The contents rows keep their numeral and name, and move the count under the
  name.
- Footer links have a 44px minimum height.

### Second pass — still weak

- The excerpt is still a bordered box at 360; it costs vertical space before
  the contents.

## Learn — level 1

1. It was a 3×2 grid of tinted cards, each with a description and “0 topics
   written” for half of them.
2. The tinted backgrounds made empty fields look as substantial as written
   ones.
3. The grid said “Six fields” but presented them as six equal products.

### Changed

- A single-column table of contents with hairline dividers.
- Counts are “89 written of 188” for live fields and “In development” for the
  rest; both are computed from the same data the routes use.
- The 0-written fields no longer get a coloured card.

### Second pass — still weak

- The description under each field is two lines of body copy; at a glance the
  rows are still heavier than a book’s contents page. A future pass could drop
  the descriptions at level 1 and keep them for the field screen.

## Topic — Black holes (`after-topic-1280-dark.png`)

1. The level rail and the reading column were already close to right.
2. The active level title received a full focus outline on load, which looked
   like a selected box rather than a reading position.
3. Sources and uncertainty were below the text, not marginal.

### Changed

- No structural change in this pass beyond the shared token and tap-target
  fixes; the measure is 62–72 characters at 1280 and line height is 1.7.
- The focus outline is keyboard-only now; it no longer appears on a page load.

### Second pass — still weak

- Sources are still inline below the text at every width. The brief asked for
  marginal notes on wide screens; that is not done.

## Minds browse (`after-minds-1280-dark.png`)

1. The list was already a typographic index, but the tabs and the search field
   sat between the heading and the names.
2. The initials boxes (AE, IN) are the closest thing to an avatar; they are
   initials, not portraits, and carry no invented face.
3. “Pick up where you left off” duplicated the same rows as the index.

### Changed

- Kept the index and the real dates/descriptions; no portraits were added.
- The shared tap-target and focus fixes apply to the tab row and search.

### Second pass — still weak

- The “pick up where you left off” block is still a second list above the
  index; on a first visit it is empty space.

## Dictionary (`after-dictionary-1280-dark.png`)

1. The subject pill row is a second navigation bar above the index.
2. Letter headings are useful; the chevrons on every row are decorative.
3. The entry rows are dense but readable.

### Changed

- No structural change in this pass; the tap-target and focus fixes apply.

### Second pass — still weak

- The subject pills are still pills; a typographic filter line would be more
  book-like.

## Sign up / Sign in (`after-signup-1280-dark.png`, `after-signin-1280-dark.png`)

1. No card, no shadow, labels above inputs — this already met the brief.
2. The column is centred in the viewport rather than aligned to a page margin.
3. The orange submit button is the only large colour block on the page.

### Changed

- Inputs and the password reveal are now 44px tall; the wordmark link is 44px.
- No visual restyle was needed beyond that.

### Second pass — still weak

- The column is still centred. A left-aligned column at a fixed page margin
  would read more like a book and less like a login template.

## What was not reviewed visually

- Settings and Privacy were not captured in this pass. Their routes passed the
  automated layout checks (`npm run ui:check`), but no one looked at them.
- Light-theme topic and 360 duplicates of the secondary screens were dropped to
  stay under the 24-image cap, as the brief allows.

## Round 3 — every image in `docs/screenshots/MANIFEST.md`

Each line is what I saw in that file, not what it was meant to show. The manifest records the URL and h1 the browser actually rendered.

- `after-home-1280-dark.png` — flagship title, level-0 excerpt and the orbital simulation under a hairline; no card around the prose, no card around the panel.
- `after-home-1280-light.png` — same structure in light; the simulation canvas is the only bordered box, as specified.
- `after-home-360-dark.png` — one column, excerpt above the simulation, both still open on the page; the top bar keeps search, theme and account at 44px.
- `after-learn-1280-dark.png` — numbered typographic index; Science/Philosophy/History carry real counts, the other three read "In development".
- `after-learn-science-1280-dark.png` — six discipline tiles with motifs; still tile-like, which is the weakest surface in the atlas.
- `after-learn-physics-1280-dark.png` — module rail with rings and dotted unwritten topics; the rail's small type is hard to scan at 1280.
- `after-topic-1280-dark.png` — the deep read: rail left, level body right; the page h1 appears twice (breadcrumb header and the read's own title).
- `after-topic-1280-light.png` — light version of the same; the active rail row still uses a left stripe, against the stated no-stripe rule.
- `after-topic-360-dark.png` — after the header fix the title no longer breaks one word per line; the disclosure, level title and body read in order.
- `after-minds-1280-dark.png` — typographic index, no duplicate "pick up" block; the tab strip overflows with no visible scroll affordance.
- `after-minds-360-dark.png` — one column, tabs cut at the right edge ("Ph…"); it scrolls, but nothing says so.
- `after-mind-einstein-1280-dark.png` — the chat opens scrolled past its own header, so the first thing visible is mid-answer; proof the h1 exists, not that it is on screen.
- `after-dictionary-1280-dark.png` — A–Z chips at 44px, entries as list rows; chips are the only control-heavy part of the page.
- `after-dictionary-momentum-1280-dark.png` — entry reads well: definition, "In use", one source; the active sidebar row is the same left stripe.
- `after-signup-1280-dark.png` — left-aligned column at the logo edge, 26rem, labels above inputs, no card or shadow.
- `after-signin-1280-dark.png` — same frame as sign-up, one button, human copy; the two pages no longer move under the reader.
- `after-settings-1280-dark.png` — three short sections, theme control now 44px per segment; plenty of empty space below, which is honest for the amount that is settable.
- `after-privacy-1280-dark.png` — numbered sections at the page gutter after the fix; still the most template-like page in the product.
- `after-terms-1280-dark.png` — same frame as privacy; "Back" sits alone above the fold and the page has no footer.
- `after-signup-360-dark.png` — one full-width column, all controls reachable, no horizontal scroll.

## Still weak after round 3

- The active navigation row (sidebar, dictionary, deep-read rail) is a left border stripe. The rule says no stripe cards; these are nav states, but the shape is the same.
- `/deep/black-holes` renders its title twice: once in the page header and once inside the read.
- The Mind chat restore scrolls the header out of view on a fresh open.
- Discipline tiles on a field page are still boxes; the rest of Learn is typographic.
- Legal pages are structurally consistent now but still read as a template: numbered headings over paragraphs, no cross-links.
- The Minds tab strip clips rather than wrapping or showing a fade.

## Round 4 — every image in `docs/screenshots/MANIFEST.md`

Same rule as round 3: one line per file, written from what the image shows.
Commit for this pass is the one that contains this section; the manifest carries
the byte counts and the measured viewport.

- `after-home-1280-dark.png` — flagship title, level-0 excerpt and the orbital simulation under a hairline; the sidebar marks Home by nothing, which is correct because Home is not one of the three nav destinations.
- `after-home-1280-light.png` — same two-column structure in light; the canvas is the only bordered box and the search field is the only raised control.
- `after-home-360-dark.png` — one column: kicker, title, two full-width buttons, the four-step list, then the excerpt; the bottom bar marks Home in accent and every target is a full row.
- `after-learn-1280-dark.png` — numbered index; counts sit under each description and read as data, not as a badge.
- `after-learn-360-dark.png` — the same index at 360: number, name, description and count stack in one column, and the bottom bar marks Learn; the History description is cut by the fold, not by the layout.
- `after-learn-science-1280-dark.png` — the six disciplines are now rows on hairlines with the count right-aligned; no box, no radius, no motif, and the page finally matches the index above it.
- `after-learn-physics-1280-dark.png` — module rail of rings and dotted unwritten topics; the small type in the rail is still the densest reading on the page.
- `after-topic-1280-dark.png` — one h1 only: the breadcrumb header carries "Learn / Black holes" and the read's own header carries the title; the current level is a wash with a semibold title, no stripe.
- `after-topic-1280-light.png` — the light version shows the same single title and the same wash-only current row; the white reader panel on the grid is the heaviest surface in the product and is unchanged from round 3.
- `after-topic-360-dark.png` — title appears once and fits on two lines; the disclosure reads "Level 0: The big picture", then "LEVEL 0 OF 7"; the body is legible at 360 with no horizontal scroll.
- `after-minds-1280-dark.png` — the nine group tabs now wrap to two rows, so "Women Who Changed History" is complete instead of cut; the list below keeps hairlines and no cards.
- `after-minds-360-dark.png` — the same wrap at 360, five groups on two rows and the fifth on a third; nothing is truncated and nothing needs a sideways gesture.
- `after-mind-einstein-1280-dark.png` — the chat opens with "VELORA MINDS", the name and the tabs on screen, then the conversation in its own scroll area, so the header is no longer scrolled away.
- `after-dictionary-1280-dark.png` — A–Z chips at 44px and entries as rows; the active sidebar row is a raised ground with semibold text instead of a stripe.
- `after-dictionary-momentum-1280-dark.png` — one entry: definition, "In use", one source, and the same stripe-free active row.
- `after-signup-1280-dark.png` — left-aligned column at the logo edge, 26rem wide, labels above inputs, no card and no shadow.
- `after-signin-1280-dark.png` — the same frame as sign-up with one button; the two pages still do not move under the reader.
- `after-settings-1280-dark.png` — three sections that each do something: theme, a real three-step reading size, and the account this browser is signed in as; the vague "Reading" paragraph is gone.
- `after-privacy-1280-dark.png` — prose that names Supabase, Anthropic, Vercel and the actual tables, with an opening paragraph instead of a policy template.
- `after-terms-1280-dark.png` — same frame; numbered sections but written as sentences about this app, including what a Mind is not.
- `after-signup-360-dark.png` — one full-width column, all five controls reachable, no horizontal scroll, 8-character hint under the password field.

## Still weak after round 4

- The lecture panel on `/deep/black-holes` is a white sheet on a grid at both themes: the strongest rectangle in the product, and the only page where the canvas is behind the text rather than beside it.
- `/learn/physics`'s module rail is still set at caption size; at 1280 the unwritten-topic dots are hard to tell from punctuation.
- The mind chat's own header ("BEGIN ANYWHERE" and the first opener) is set in uppercase at display size, which reads as a section marker rather than as a question you can click.
- Legal pages are now specific but still long: seven or eight numbered sections is a lot for one person's app, and there is no in-page index.
- Typographic sizes are fixed at three steps; there is no per-page override, so the reading view and the index scale together.
- Nothing was reviewed at 200% browser zoom or with a screen reader; both are listed in `docs/A11Y.md` as not covered.
