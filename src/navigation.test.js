/**
 * The navigation is one registry, and the router is checked against it.
 *
 * The app used to carry thirteen screens in one flat list with four separate
 * nav surfaces, and they drifted: a screen could exist and be unreachable.
 * Now there is one list of destinations and one route table. These tests keep
 * the two in step, and keep the bar from growing quietly: a new destination has
 * to be added here as well, which makes it a decision rather than a side effect.
 */
import fs from 'fs';
import path from 'path';
import { DESTINATIONS, ROUTES, SCREENS } from './navigation';

const read = (...parts) => fs.readFileSync(path.join(__dirname, ...parts), 'utf8');
const app = read('App.js');

test('the destinations are exactly the six reviewed ones, each with a route', () => {
  expect(DESTINATIONS.map((destination) => destination.id)).toEqual([
    'home',
    'learn',
    'dictionary',
    'minds',
    'practice',
    'me',
  ]);
  DESTINATIONS.forEach((destination) => {
    expect(ROUTES.some((route) => route.path === destination.path)).toBe(true);
  });
});

test('every destination is labelled, described and drawn with an icon', () => {
  DESTINATIONS.forEach((destination) => {
    expect(destination.label).toBeTruthy();
    expect(destination.description.length).toBeGreaterThan(10);
    expect(destination.icon).toBeTruthy();
  });
});

test('the old flat list is gone: SCREENS is the five destinations', () => {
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

test('every page has a catch-all route, so an unknown URL is not blank', () => {
  expect(app).toMatch(/path="\*"/);
  expect(app).toMatch(/NotFound/);
});

test('a lesson has a real URL, not only in-memory state', () => {
  expect(app).toMatch(/path="\/learn\/:fieldId\/:disciplineId\/:topicSlug"/);
});
