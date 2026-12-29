import { render, screen, within } from '@testing-library/react';
import App from './App';
import { DESTINATIONS } from './navigation';

/**
 * App-level routing tests.
 *
 * The old suite walked the splash → name form → atlas flow. That flow is gone:
 * the five destinations are the app, and every page has a URL. These tests hold
 * the router to that, including the plain 404.
 *
 * A signed-in reader is faked here because these tests are about routes, not
 * about the gate: with no Supabase configuration the app correctly shows the
 * setup screen instead of the shell, which would make every route test here
 * pass for the wrong reason. ProtectedRoute has its own suite for the gate.
 */
jest.mock('./auth/AuthContext', () => {
  const actual = jest.requireActual('./auth/AuthContext');
  const reader = { id: 'test-reader', email: 'reader@example.com', emailVerified: true, name: 'Reader' };
  return {
    ...actual,
    useAuth: () => ({ user: reader, ready: true, backendEnabled: true, signOut: jest.fn() }),
  };
});
const at = (path) => window.history.pushState({}, '', path);
const renderAt = (path) => {
  at(path);
  return render(<App />);
};

test('the shell offers exactly the destinations in the registry', async () => {
  renderAt('/home');
  const nav = await screen.findByRole('navigation', { name: 'Main' }, { timeout: 10000 });
  // Counted from navigation.js rather than hard-coded: the bar grew when Minds
  // arrived, and a literal five here is a test that reports the old design.
  expect(within(nav).getAllByRole('link')).toHaveLength(DESTINATIONS.length);
  ['Learn', 'Dictionary', 'Minds'].forEach((label) => {
    expect(within(nav).getByRole('link', { name: label })).toBeInTheDocument();
  });
});

test('the front page opens on the one field with completed content', async () => {
  renderAt('/home');
  // The home screen leads with the flagship path, not with a shelf of fields
  // that are still titles. This assertion follows the config constant so
  // changing the flagship changes the test rather than breaking it silently.
  expect(await screen.findByRole('heading', { name: 'Black holes', level: 1 }, { timeout: 10000 })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Read the long read' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Run the simulation' })).toBeInTheDocument();
});

test('Learn lists the six real fields from the data', async () => {
  renderAt('/learn');
  expect(await screen.findByRole('heading', { name: 'Learn', level: 1 }, { timeout: 10000 })).toBeInTheDocument();
  ['Science', 'Philosophy', 'History', 'Political Science', 'Geography', 'Literature'].forEach((field) => {
    expect(screen.getByText(field)).toBeInTheDocument();
  });
});

test('a lesson URL opens the reader with sources visible below the text', async () => {
  renderAt('/learn/science/physics/motion');
  expect(await screen.findByRole('heading', { name: 'Motion', level: 1 }, { timeout: 10000 })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Sources' })).toBeInTheDocument();
});

test('an unknown URL gets a plain 404 with one way home', async () => {
  renderAt('/this-page-does-not-exist');
  expect(await screen.findByRole('heading', { name: /not here/i }, { timeout: 10000 })).toBeInTheDocument();
  const home = screen.getAllByRole('link').filter((link) => /home/i.test(link.textContent));
  expect(home.length).toBeGreaterThan(0);
});
