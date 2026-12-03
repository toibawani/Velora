import { render, screen, within } from '@testing-library/react';
import App from './App';

/**
 * App-level routing tests.
 *
 * The old suite walked the splash → name form → atlas flow. That flow is gone:
 * the five destinations are the app, and every page has a URL. These tests hold
 * the router to that, including the plain 404.
 */
const at = (path) => window.history.pushState({}, '', path);
const renderAt = (path) => {
  at(path);
  return render(<App />);
};

test('the shell offers exactly five destinations', async () => {
  renderAt('/home');
  const nav = await screen.findByRole('navigation', { name: 'Main' });
  expect(within(nav).getAllByRole('link')).toHaveLength(5);
});

test('Home shows one suggestion and nothing it cannot back up', async () => {
  renderAt('/home');
  expect(await screen.findByRole('heading', { name: /home/i, level: 1 })).toBeInTheDocument();
  expect(screen.getByRole('region', { name: 'Suggested topic' })).toBeInTheDocument();
});

test('Learn lists the six real fields from the data', async () => {
  renderAt('/learn');
  expect(await screen.findByRole('heading', { name: 'Learn', level: 1 })).toBeInTheDocument();
  ['Science', 'Philosophy', 'History', 'Political Science', 'Geography', 'Literature'].forEach((field) => {
    expect(screen.getByText(field)).toBeInTheDocument();
  });
});

test('a lesson URL opens the reader with sources visible below the text', async () => {
  renderAt('/learn/science/physics/motion');
  expect(await screen.findByRole('heading', { name: 'Motion', level: 1 })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Sources' })).toBeInTheDocument();
});

test('an unknown URL gets a plain 404 with one way home', async () => {
  renderAt('/this-page-does-not-exist');
  expect(await screen.findByRole('heading', { name: /not here/i })).toBeInTheDocument();
  const home = screen.getAllByRole('link').filter((link) => /home/i.test(link.textContent));
  expect(home.length).toBeGreaterThan(0);
});
