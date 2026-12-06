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
