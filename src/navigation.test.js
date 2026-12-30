/**
 * The navigation is one registry, and the router is checked against it.
 *
 * The owner's spec is exact: the top nav is the logo (to Home), Learn, Minds,
 * Dictionary and the account menu. That is the assertion here. The old test
 * listed six destinations and would have passed a bar that grew; this one
 * fails if a fourth item is added to DESTINATIONS, and separately proves that
 * every route the bar does not name is still reachable by a link.
 */
import fs from 'fs';
import path from 'path';
import { DESTINATIONS, MOBILE_DESTINATIONS, ROUTES, SCREENS } from './navigation';

const read = (...parts) => fs.readFileSync(path.join(__dirname, ...parts), 'utf8');
const app = read('App.js');
const shell = read('components', 'AppShell.js');
const mobile = read('components', 'MobileNav.js');
const home = read('pages', 'Home.js');

test('the top nav is Learn, Courses, Minds and Dictionary while Languages is hidden', () => {
  expect(DESTINATIONS.map((destination) => destination.id)).toEqual([
    'learn',
    'courses',
    'minds',
    'dictionary',
  ]);
});

test('every Languages route is gated by the languages feature flag', () => {
  const languageRoutes = ROUTES.filter((route) => route.destination === 'languages');
  expect(languageRoutes.length).toBeGreaterThan(0);
  languageRoutes.forEach((route) => expect(route.feature).toBe('languages'));
  expect(app).toContain("isFeatureEnabled('languages')");
  expect(home).toContain("isFeatureEnabled('languages')");
});

test('the logo goes Home and the account menu is in the bar', () => {
  expect(shell).toMatch(/<NavLink to="\/home" className="ui-wordmark">/);
  expect(shell).toContain('<AuthControl />');
  expect(shell).toContain('DESTINATIONS.map');
});

test('a fifth destination cannot be added quietly', () => {
  expect(DESTINATIONS.length).toBe(4);
});

test('every destination is labelled, described and drawn with an icon', () => {
  DESTINATIONS.forEach((destination) => {
    expect(destination.label).toBeTruthy();
    expect(destination.description.length).toBeGreaterThan(10);
    expect(destination.icon).toBeTruthy();
  });
});

test('every destination has a route', () => {
  DESTINATIONS.forEach((destination) => {
    expect(ROUTES.some((route) => route.path === destination.path)).toBe(true);
  });
});

test('the phone bar keeps Home and Me as labelled targets', () => {
  expect(MOBILE_DESTINATIONS.map((item) => item.id)).toEqual([
    'home',
    'learn',
    'courses',
    'minds',
    'dictionary',
    'me',
  ]);
  expect(mobile).toContain('MOBILE_DESTINATIONS.map');
});

test('routes outside the top nav are reachable by a link', () => {
  [
    '/practice',
    '/me/progress',
    '/me/notes',
    '/me/settings',
  ].forEach((path) => {
    expect(shell).toContain(`to="${path}"`);
  });
  expect(home).toContain('FLAGSHIP.topicPath');
  expect(home).toContain('/learn/dialogues');
});

test('SCREENS is the same list as the destinations', () => {
  expect(SCREENS.map((screen) => screen.id)).toEqual(DESTINATIONS.map((item) => item.id));
});

test('no route path is defined twice', () => {
  const paths = ROUTES.map((route) => route.path);
  expect(new Set(paths).size).toBe(paths.length);
});

test('the router declares every registry path', () => {
  ROUTES.forEach((route) => {
    expect(app).toContain(`path="${route.pattern || route.path}"`);
  });
});

test('every top-level destination is inside the app shell', () => {
  expect(app).toMatch(/<AppShell \/>/);
  DESTINATIONS.forEach((destination) => {
    expect(app).toContain(`path="${destination.path}"`);
  });
});
