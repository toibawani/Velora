import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ResetPassword from './ResetPassword';
import { useAuth } from '../../auth/AuthContext';

jest.mock('../../auth/AuthContext', () => ({
  ...jest.requireActual('../../auth/AuthContext'),
  useAuth: jest.fn(),
}));

const baseAuth = (overrides = {}) => ({
  user: { id: 'u1', email: 'reader@example.com', emailVerified: true },
  ready: true,
  backendEnabled: true,
  setNewPassword: jest.fn().mockResolvedValue(undefined),
  ...overrides,
});

const renderPage = () =>
  render(
    <MemoryRouter>
      <ResetPassword />
    </MemoryRouter>
  );

test('the recovery link sets the new password without asking for the old one', async () => {
  const setNewPassword = jest.fn().mockResolvedValue(undefined);
  useAuth.mockReturnValue(baseAuth({ setNewPassword }));
  renderPage();

  fireEvent.change(screen.getByLabelText('New password'), { target: { value: 'a-good-password' } });
  fireEvent.change(screen.getByLabelText('Confirm new password'), {
    target: { value: 'a-good-password' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Save password' }));

  await waitFor(() => expect(setNewPassword).toHaveBeenCalledWith('a-good-password'));
});

test('without a recovery session the page explains the link and offers a new one', () => {
  useAuth.mockReturnValue(baseAuth({ user: null }));
  renderPage();

  expect(screen.getByText(/only works from the link in your email/i)).toBeTruthy();
  expect(screen.getByRole('link', { name: 'Send a new link' })).toBeTruthy();
  expect(screen.queryByRole('button', { name: 'Save password' })).toBeNull();
});

test('a mismatched confirmation is refused before the SDK is called', async () => {
  const setNewPassword = jest.fn();
  useAuth.mockReturnValue(baseAuth({ setNewPassword }));
  renderPage();

  fireEvent.change(screen.getByLabelText('New password'), { target: { value: 'a-good-password' } });
  fireEvent.change(screen.getByLabelText('Confirm new password'), {
    target: { value: 'another-password' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Save password' }));

  expect(await screen.findByText('The two passwords do not match.')).toBeTruthy();
  expect(setNewPassword).not.toHaveBeenCalled();
});
