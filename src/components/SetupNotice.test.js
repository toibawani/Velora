import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import SetupNotice from './SetupNotice';

/**
 * The missing-env screen has two jobs, and both are testable.
 *
 * It must name exactly what is missing, because "something went wrong" sends
 * people to the wrong file. And it must contain no value, no key-shaped string
 * and no server-only variable name: this screen is reachable in a production
 * build, so anything printed here is public.
 */
const renderNotice = () =>
  render(
    <MemoryRouter>
      <SetupNotice />
    </MemoryRouter>
  );

test('it names the two browser variables', () => {
  renderNotice();
  expect(screen.getByText('REACT_APP_SUPABASE_URL')).toBeInTheDocument();
  expect(screen.getByText('REACT_APP_SUPABASE_ANON_KEY')).toBeInTheDocument();
});

test('it says how to fix it, including the restart', () => {
  renderNotice();
  expect(screen.getByText(/\.env\.example/)).toBeInTheDocument();
  expect(screen.getByText(/npm run dev/)).toBeInTheDocument();
  expect(screen.getByText(/once at startup/i)).toBeInTheDocument();
});

test('it never mentions a server-only secret', () => {
  renderNotice();
  const text = document.body.textContent || '';
  expect(text).not.toMatch(/SERVICE_ROLE/i);
  expect(text).not.toMatch(/ANTHROPIC_API_KEY/);
  expect(text).not.toMatch(/eyJ/); // the shape of a JWT
});

test('it offers a way back to the front page', () => {
  renderNotice();
  expect(screen.getByRole('link', { name: /back to the front page/i })).toBeInTheDocument();
});
