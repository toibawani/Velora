import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';

/**
 * The gate, one state at a time.
 *
 * The first test is the one that matters most: a build with no Supabase
 * configuration used to skip every check and render the app, which is how a
 * half-configured deploy published other people's notes. It must show the setup
 * screen instead, and it must not render the protected children at all.
 */
let mockAuth = { user: null, ready: true, backendEnabled: true };

jest.mock('../auth/AuthContext', () => ({
  useAuth: () => mockAuth,
}));

const renderAt = (path = '/minds') =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route
          path="/minds"
          element={
            <ProtectedRoute>
              <div>protected mind chat</div>
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<div>login screen</div>} />
        <Route path="/verify-email" element={<div>verify screen</div>} />
      </Routes>
    </MemoryRouter>
  );

beforeEach(() => {
  mockAuth = { user: null, ready: true, backendEnabled: true };
});

test('an unconfigured build shows the setup screen, never the app', () => {
  mockAuth = { user: null, ready: true, backendEnabled: false };
  renderAt();

  expect(screen.getByRole('heading', { name: /accounts aren’t set up yet/i })).toBeInTheDocument();
  expect(screen.queryByText('protected mind chat')).not.toBeInTheDocument();
  expect(screen.queryByText('login screen')).not.toBeInTheDocument();
});

test('it waits while the session is read instead of redirecting', () => {
  mockAuth = { user: null, ready: false, backendEnabled: true };
  renderAt();

  expect(screen.getByRole('status', { name: /checking your session/i })).toBeInTheDocument();
  expect(screen.queryByText('protected mind chat')).not.toBeInTheDocument();
  expect(screen.queryByText('login screen')).not.toBeInTheDocument();
});

test('a signed-out visitor is sent to login', () => {
  renderAt('/minds');
  expect(screen.getByText('login screen')).toBeInTheDocument();
  expect(screen.queryByText('protected mind chat')).not.toBeInTheDocument();
});

test('an unconfirmed account is sent to the verify screen', () => {
  mockAuth = {
    user: { id: 'u1', email: 'a@example.com', emailVerified: false },
    ready: true,
    backendEnabled: true,
  };
  renderAt('/minds');
  expect(screen.getByText('verify screen')).toBeInTheDocument();
});

test('a verified user gets the page', () => {
  mockAuth = {
    user: { id: 'u1', email: 'a@example.com', emailVerified: true },
    ready: true,
    backendEnabled: true,
  };
  renderAt('/minds');
  expect(screen.getByText('protected mind chat')).toBeInTheDocument();
});
