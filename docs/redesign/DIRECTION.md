# Velora Redesign Direction

## 1. Resolving `edition.css` vs `book.css` vs `global-compat.css`

Velora currently suffers from three competing styling layers: `edition.css` introduces rounded pastel pigment fields (`--field-blush`, `--radius-3xl`) and `radius-full` pills; `global-compat.css` fights `index.css` with `!important` overrides; and `book.css` tries to normalize both back to squared paper-and-ink at the end of the cascade.

**Decision:** Adopt **Squared Paper-and-Ink** as the single visual system.
- **`src/styles/design-tokens.css`** owns all CSS custom properties: colors (light & dark), typography families and scale, 4/8px spacing scale, squared radii, hairline border roles, transition timings, and z-index layers.
- **`src/index.css`** owns CSS reset, `body::before` paper grain, base element typography (`h1`–`h6`, `p`, `a`), `:focus-visible` ring, scrollbars, and `@media (prefers-reduced-motion: reduce)`.
- **`src/styles/book.css`** owns the shared editorial primitives (`.vl-page`, `.vl-kicker`, `.vl-heading`, `.vl-lede`, `.vl-rule`, `.vl-numeral`, `.vl-btn`, `.vl-btn--quiet`, `.vl-field--ink`, `.vl-field--oxblood`) and the global `44px` minimum interactive target floor.
- **Delete:**
  - `src/styles/edition.css` — delete entirely after migrating `.vl-page`, `.vl-kicker`, `.vl-numeral`, `.vl-rule`, and `.vl-btn` into `book.css`. Remove all five pastel `--field-*` pigment blocks, `.vl-scallop`, `.vl-blob`, `.vl-pill`, and `.vl-card:hover` shadow-lifts.
  - `src/styles/global-compat.css` — delete entirely. Replace `!important` specificity escapes with explicit button classes (`.vl-btn`, `.vl-btn--quiet`, `.vl-icon-btn`).
  - Per-screen `/* Collection pass */` override blocks at the bottom of screen CSS files will be folded into clean, single-pass stylesheets as each screen is rebuilt.

---

## 2. Final Design Tokens

- **Radii (Squared):** `--radius-xs: 2px`, `--radius-sm: 3px`, `--radius-md: 3px`, `--radius-lg: 4px`, `--radius-xl: 4px`, `--radius-2xl: 4px`, `--radius-3xl: 4px`, `--radius-full: 3px`. Only genuine circular indicators (dot markers) use `border-radius: 50%`. Zero pill badges.
- **Borders & Elevation (Hairlines Only):**
  - `--border-subtle` (`rgba(25, 16, 9, 0.10)`), `--border-default` (`0.16`), `--border-strong` (`0.28`).
  - Zero blurred drop shadows: `--shadow-none: none`; `--shadow-xs/sm/md/lg` remain `inset 0 0 0 1px` hairline aliases. Zero hover-lift `translateY` animations.
- **Typography Roles & Scale:**
  - **Display (`Fraunces`, upright only — no italic accent words in headings):** `--text-display: clamp(3rem, 6vw, 5.5rem)`, `--text-title: clamp(2rem, 4.2vw, 3.25rem)`, `--text-heading: clamp(1.5rem, 2.6vw, 2rem)`, `--text-subhead: clamp(1.25rem, 1.8vw, 1.4375rem)`.
  - **Reading (`Source Serif 4`):** `--text-lead: clamp(1.125rem, 1.4vw, 1.3125rem)`, `--text-body: 1.125rem` (`18px`), `--measure: 62ch` (`68ch` max for lessons).
  - **UI Chrome (`Source Sans 3`):** `--text-ui: 0.9375rem` (`15px`), `--text-small: 0.8125rem`, `--text-micro: 0.75rem`.
- **Spacing (4/8px Scale):** `--space-1: 4px`, `--space-2: 8px`, `--space-3: 12px`, `--space-4: 16px`, `--space-5: 20px`, `--space-6: 24px`, `--space-8: 32px`, `--space-10: 40px`, `--space-12: 48px`, `--space-16: 64px`.
- **Colors (One Accent Only):**
  - Light: Paper `--bg-primary: #F3EDE1`, Elevated `--bg-elevated: #FBF6EC`, Ink `--text-primary: #191009` / `--text-secondary: #4E3F31` / `--text-tertiary: #6F5F4D`, Accent `--accent-primary: #B1431A` (`#8C3213` hover, `#FDF7EC` contrast).
  - Dark: Night `--bg-primary: #14100B`, Elevated `--bg-elevated: #241C14`, Ink `--text-primary: #F4ECDF` / `--text-secondary: #C6B5A2` / `--text-tertiary: #A08B78`, Lifted Accent `--accent-primary: #E06D44`.
- **44px Minimum Target Rule:** Every interactive `button`, `a.vl-btn`, `[role="button"]`, `input`, `select`, and tab control enforces `min-height: 44px` (and `min-width: 44px` for icon-only buttons) across all viewports.
- **Icon Policy:** Use `lucide-react` icons only where they clarify action or orientation (navigation, back arrow, search, external link, theme state). Remove decorative card icons, Unicode arrows (`←`), and emoji in headings.

---

## 3. Shared `PageHeader` + `BackButton` Specification

Replace every per-screen header and ad-hoc back button with one shared component:
- **Files:** `src/components/ui/PageHeader.js`, `src/styles/ui/PageHeader.css`
- **Props:**
  - `title` (string, required): Screen title rendered in `Fraunces` (`h1`).
  - `kicker` (string, optional): Uppercase `Source Sans 3` micro-label above title.
  - `subtitle` (string, optional): Short 1-line orientation note.
  - `onBack` (function, optional): Renders `BackButton` with Lucide `<ArrowLeft size={16} aria-hidden="true" />` and `backLabel` (default `'Back to Atlas'`).
  - `actions` (ReactNode, optional): Right-aligned control slot (e.g., Save/Share, Timeframe switcher).
  - `sticky` (boolean, default `true`): Solid `--bg-primary` sticky bar with `1px solid var(--border-default)` bottom rule (no glassmorphism).
- **Mobile Clearance:** Below `768px`, `.vl-page-header` reserves `padding-right: calc(var(--space-4) + 48px + var(--space-3))` so the right-side `actions` and `title` never collide with the fixed `48px` `.mobile-nav-toggle`.

---

## 4. Plan to Cut `UniverseHome.css` from 2,313 Lines

- **Delete:**
  - Legacy Tailwind-escaped utility stubs (lines 39–67, e.g. `.bg-\[\#8C4A2F\]` with `!important`).
  - Duplicate `.uh-card` declarations and empty spacer lines (lines 552–754).
  - Appended `/* Collection pass */` override block (lines 755–2313) that re-styles selectors already declared above.
  - Boxed `.uh-method-grid` cards and `--bg-glass` / `box-shadow` leftovers.
- **Rebuild (~280 lines):** Single-pass, token-backed CSS organized into 4 regions: `uh-header`, `uh-today-rail` (focus + resume), `uh-atlas-directory` (master-detail field rail + topic index + top inline preview), and responsive breakpoints (`1050px`, `768px`, `375px`). Zero `!important`.
- **Verification:** `UniverseHome.test.js`, `npm run test:layout`, `npm run test:atlas-tap`, `npm run test:a11y`, `node scripts/checkContrast.js`, and 1440/375 before/after screenshot comparison.

---

## 5. Screen-by-Screen Redesign Plan (Phase 3 Order)

**Demo-Critical Priority Order:** (1) Landing/Splash, (2) Home/Atlas, (3) Lesson Reader, (4) Lab, then (5–11) the remaining screens.

1. **Landing & Splash** (`src/screens/Splash.js`, `src/screens/LandingPage.js`, `src/styles/Splash.css`, `src/styles/LandingPage.css`)
   - Separate the first-run cover from the catalogue landing; replace pastel plates and arched boxes with an asymmetric two-column editorial hero and a ruled live-inventory rail.
   - Remove hover shadows on `.lp-final-cta` and mobile masthead padding hacks by integrating shared header clearance.
2. **Home / Dashboard (`UniverseHome` top workspace)** (`src/screens/UniverseHome.js`, `src/styles/UniverseHome.css`)
   - Restructure into a two-zone workspace: a compact "Today" focus & resume rail beside/above the Atlas entry, eliminating stacked boxed cards and nested scroll containers.
   - Rebuild `UniverseHome.css` down from 2,313 lines to ~280 lines with zero `!important` rules.
3. **Atlas (Field & Topic Directory)** (`src/screens/UniverseHome.js`, `src/components/AtlasIndex.js`, `src/styles/AtlasIndex.css`, `src/styles/UniverseHome.css`)
   - Convert the field browser into a clean master-detail directory: persistent field rail on desktop (44px horizontal tab strip on mobile), inline topic preview pinned at the top of the reading pane, and 44px ruled topic rows.
4. **Dictionary** (`src/screens/Dictionary.js`, `src/styles/Dictionary.css`)
   - Replace the stacked control card + card stream with a split reference layout: sticky A-Z & subject filter rail + single-column ruled lexicon entries with inline expandable analogies and verified source links.
   - Replace all `radius-full` filter/recent pills and `28px` letter buttons with `44px` squared controls.
5. **Lesson Reader & Learn Syllabus** (`src/screens/Learn.js`, `src/components/LessonReader.js`, `src/styles/Learn.css`, `src/styles/LessonReader.css`)
   - Remove inline style objects and clickable `<div>` elements in `Learn.js`; unify syllabus modules as clean ruled chapter lists and move `LessonReader` into a `68ch` reading column with a desktop outline/progress rail and 44px `PageHeader` actions.
6. **Simulations (`Lab`)** (`src/screens/Lab.js`, `src/components/SimulationLab.js`, `src/styles/SimulationLab.css`, `src/styles/PhysicsSimulations.css`, `src/styles/RelativityLab.css`)
   - Adopt `PageHeader` and restructure into a two-column lab bench: parameter controls in a fixed instrument rail, live simulation canvas in the primary pane, and stated model limits below.
7. **Games Hub & Games** (`src/screens/Games.js`, `src/styles/Games.css`, `src/styles/BrainGames.css`, `src/styles/GameStyles.css`)
   - Replace the 6-card grid with decorative corner discs and hover-lift shadows with a structured room switcher + compact ruled index/list showing difficulty, duration, and personal bests; enforce 44px filter chips and tabs.
8. **Journey** (`src/screens/Journey.js`, `src/styles/Journey.css`)
   - Replace the circular node-and-card timeline and pill day-tags with a chronological study ledger grouped by date, tabular durations, `PageHeader`, and an honest empty state.
9. **Analytics (`Insights`)** (`src/screens/Analytics.js`, `src/styles/Analytics.css`)
   - Rebuild with `PageHeader`, a 44px squared timeframe switcher, rule-divided summary figures, clean horizontal distribution bars, and the explicit "not measured" disclosure list.
10. **Settings & Legal** (`src/screens/Settings.js`, `src/screens/Privacy.js`, `src/screens/Terms.js`, `src/styles/Settings.css`, `src/styles/Legal.css`)
    - Adopt `PageHeader`, replace `38px` pill choice chips with `44px` squared segmented buttons, remove colored `border-left` warning bars, and keep the local-storage ledger and inline Supabase sync status.
11. **Onboarding & Sign-in (`LocalProfile`)** (`src/screens/LocalProfile.js`, `src/styles/Auth.css`)
    - Replace the pastel blush plate and pill interest tags with a centered, two-step squared editorial sheet (`44px+` selection tiles, Lucide back arrow, clear local-only disclosure).
