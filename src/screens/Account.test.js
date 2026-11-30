import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import Account from './Account';

jest.mock('../backend/supabaseClient', () => ({ backendEnabled: false }));

test('names the screen and says what an account is for', () => {
  render(<Account setScreen={() => {}} />);
  expect(screen.getByRole('heading', { name: 'Account', level: 1 })).toBeInTheDocument();
  expect(screen.getByText(/works without one/i)).toBeInTheDocument();
});

test('explains the missing backend by variable name, never by value', () => {
  render(<Account setScreen={() => {}} />);
  expect(
    screen.getByRole('heading', { name: /no account backend configured/i }),
  ).toBeInTheDocument();
  expect(screen.getByText('REACT_APP_SUPABASE_URL')).toBeInTheDocument();
  expect(screen.getByText('REACT_APP_SUPABASE_ANON_KEY')).toBeInTheDocument();
});

test('reaches the privacy notice and the terms', () => {
  const setScreen = jest.fn();
  render(<Account setScreen={setScreen} />);

  fireEvent.click(screen.getByRole('button', { name: /read the privacy notice/i }));
  expect(setScreen).toHaveBeenCalledWith('privacy');

  fireEvent.click(screen.getByRole('button', { name: /read the terms/i }));
  expect(setScreen).toHaveBeenCalledWith('terms');
});
