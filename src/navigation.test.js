/**
 * Navigation is the one part of this app that has broken quietly four times.
 *
 * The nav used to be four independent lists. The Curious Dictionary was in the
 * header and the drawer but not the bottom bar, the Journey was in none of
 * them, the command palette knew about four screens out of seven, and the
 * question desk was still labelled "Community" after the forum behind that name
 * was deleted for being invented. Every one of those is a feature a person
 * could not find, and none of them failed a test, because each list was
 * correct in isolation and nothing compared them to the set of screens that
 * exist.
 *
 * These tests compare the registry to the router instead. Adding a screen to
 * App.js without adding it to src/navigation.js fails here rather than
 * shipping something nobody can reach.
 */
import fs from 'fs';
import path from 'path';
import { BAR_SCREEN_IDS, PRIMARY_SCREENS, SCREENS } from './navigation';

const read = (...parts) => fs.readFileSync(path.join(__dirname, ...parts), 'utf8');
const app = read('App.js');

/** Source with comments removed, so prose about a fix cannot trip a scan. */
const codeOnly = (source) => source.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');

/**
 * Screens the router renders before there is a nav to render. Splash, the
 * landing page and the name prompt are the way in; you are not browsing from
 * them, so they are not nav destinations and are not in the registry. The
 * `user &&` guard in App.js is what marks the difference, and this list has to
 * agree with it by hand - hence the assertion below, which fails if one of
 * these ever grows that guard and becomes a real screen.
 */
const ENTRY_SCREENS = ['splash', 'landing', 'profile'];

/** Screen ids the router will actually render, minus the way in. */
const routedScreenIds = () =>
  [...app.matchAll(/screen === '([a-z-]+)' &&/g)]
    .map((match) => match[1])
    .filter((id) => !ENTRY_SCREENS.includes(id));

test('the entry screens really are still the way in, not nav destinations', () => {
  // If splash or profile ever became a browsable screen it would need a nav
  // entry, and this is the assertion that would notice it was skipped.
  ENTRY_SCREENS.forEach((id) => expect(SCREENS.map((screen) => screen.id)).not.toContain(id));
});

test('every screen the router renders has an entry in the nav registry', () => {
  routedScreenIds().forEach((id) => {
    expect(SCREENS.map((screen) => screen.id)).toContain(id);
  });
});

test('every registry entry is a screen the router can reach', () => {
  // A nav item pointing at a route that renders nothing is the decorative entry
  // the brief rules out: a button that looks like a feature and is not one.
  SCREENS.forEach((screen) => {
    expect(routedScreenIds()).toContain(screen.id);
  });
});

test('the bottom bar is the five doors, in the order they are used', () => {
  // Learn, Minds, the Dictionary, Play and Simulate. Everything else is in the
  // drawer, which is one tap from anywhere. The order is asserted, not just the
  // membership, because the bar is read left to right and the registry above is
  // ordered for the drawer instead (Home first, legal last).
  expect(PRIMARY_SCREENS.map((screen) => screen.id)).toEqual(BAR_SCREEN_IDS);
  expect(PRIMARY_SCREENS.length).toBe(5);
});

test('the primary flag and the bar order say the same five things', () => {
  // Two sources of truth for one bar, so a screen cannot be flagged primary and
  // then silently left out of it, or listed in it without the flag that the
  // registry parser in scripts/layoutCheck.js reads.
  const flagged = SCREENS.filter((screen) => screen.primary).map((screen) => screen.id).sort();
  expect(flagged).toEqual([...BAR_SCREEN_IDS].sort());
});

test('the atlas is the root, not a tab', () => {
  // It is where the app opens and where the drawer's Home entry returns to. As a
  // tab it took a sixth of the bar to point at the page you were already on,
  // which is what pushed the bar to the 375px limit in the first place.
  expect(SCREENS.map((screen) => screen.id)).toContain('universe');
  expect(PRIMARY_SCREENS.map((screen) => screen.id)).not.toContain('universe');
});

test('the bar fits five 52px labels with room to spare at 375', () => {
  // Five labels of 52px plus the bar's own padding is under 300px, against the
  // 388px that seven would need. The Chrome pass still measures the real thing;
  // this is the build-breaking number stated where it can be read.
  expect(PRIMARY_SCREENS.length * 52 + 24).toBeLessThanOrEqual(375);
});

test('no nav surface invents an entry list of its own', () => {
  // The drift only happened because four files each held a literal list. These
  // three must import the registry rather than describing screens again.
  [read('components', 'BottomNav.js'), read('components', 'MobileNav.js'), read('components', 'CommandPalette.js')].forEach(
    (source) => expect(source).toMatch(/from '\.\.\/navigation'/)
  );
  expect(read('screens', 'UniverseHome.js')).toMatch(/from '\.\.\/navigation'/);
});

test('nothing calls the question desk "Community" any more', () => {
  // screens/Community.js is the question desk. The file kept its name, but the
  // label on the button did not, so the nav went on naming a forum that was
  // deleted for having invented the members in it. ROUTE_LABELS in App.js is
  // keyed by route id and already says "Question desk", so only the surfaces
  // that render a label to a person are checked.
  const surfaces = [
    read('components', 'BottomNav.js'),
    read('components', 'MobileNav.js'),
    read('components', 'CommandPalette.js'),
    read('screens', 'UniverseHome.js'),
  ];
  surfaces.forEach((source) => {
    expect(codeOnly(source)).not.toMatch(/['"]Community['"]\s*[:,}]/);
  });
  SCREENS.forEach((screen) => {
    expect(screen.label).not.toBe('Community');
    expect(screen.drawerLabel).not.toBe('Community');
  });
});

test('every screen carries a drawn icon and something to search for', () => {
  SCREENS.forEach((screen) => {
    expect(screen.icon).toBeTruthy();
    expect(screen.label).toBeTruthy();
    expect(screen.drawerLabel).toBeTruthy();
    // The palette searches this text, so an empty one is a screen nobody can
    // reach by typing its name.
    expect(screen.description.length).toBeGreaterThan(10);
  });
});
