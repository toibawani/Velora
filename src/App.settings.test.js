import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';
import { KEYS } from './utils/storage';

/**
 * The shell, not a hand-wrapped page.
 *
 * The missing ThemeProvider shipped once because every page test rendered the
 * page with its own provider around it, so nothing failed when the app itself
 * forgot to mount one. This renders <App /> exactly as index.js does and uses
 * the Appearance control on /me/settings, which is the screen a reader uses.
 *
 * AuthContext is mocked because these tests are about the shell and the theme,
 * not about the gate; ProtectedRoute has its own suite.
 */
jest.mock('./auth/AuthContext', () => {
  const actual = jest.requireActual('./auth/AuthContext');
  const reader = { id: 'test-reader', email: 'reader@example.com', emailVerified: true, name: 'Reader' };
  return {
    ...actual,
    useAuth: () => ({ user: reader, ready: true, backendEnabled: true, signOut: jest.fn() }),
  };
});

const renderAt = (path) => {
  window.history.pushState({}, '', path);
  return render(<App />);
};

// Warm the lazy route before the first render. Under a full-suite run the
// dynamic import competes with the other 113 files and can exceed the one-second
// default findByRole waits, which made this file fail only when it was not run
// alone. The test is about the shell and the theme, not about chunk timing.
beforeAll(() => import('./pages/Settings'));

beforeEach(() => {
  window.localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
});

test('/me/settings renders inside the real app tree', async () => {
  renderAt('/me/settings');
  expect(await screen.findByRole('heading', { name: 'Settings', level: 1 }, { timeout: 10000 })).toBeInTheDocument();
  expect(screen.getByRole('group', { name: 'Color theme' })).toBeInTheDocument();
});

test('the chosen theme is applied and survives a remount', async () => {
  const view = renderAt('/me/settings');
  await screen.findByRole('heading', { name: 'Settings', level: 1 }, { timeout: 10000 });

  fireEvent.click(screen.getByRole('button', { name: 'Theme: Light' }));

  expect(document.documentElement.getAttribute('data-theme')).toBe('light');
  expect(window.localStorage.getItem(KEYS.THEME)).toBe('light');
  expect(screen.getByRole('button', { name: 'Theme: Light' })).toHaveAttribute(
    'aria-pressed',
    'true'
  );

  view.unmount();

  // A fresh mount reads the saved choice, so a reload keeps the theme.
  renderAt('/me/settings');
  await screen.findByRole('heading', { name: 'Settings', level: 1 }, { timeout: 10000 });

  expect(document.documentElement.getAttribute('data-theme')).toBe('light');
  expect(screen.getByRole('button', { name: 'Theme: Light' })).toHaveAttribute(
    'aria-pressed',
    'true'
  );
});
