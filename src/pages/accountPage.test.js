import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Account from './Account';
import { useAuth } from '../auth/AuthContext';

jest.mock('../auth/AuthContext', () => ({
  useAuth: jest.fn(),
}));

const baseAuth = (overrides = {}) => ({
  user: { id: 'u1', email: 'reader@example.com', displayName: 'Reader', emailVerified: true },
  backendEnabled: true,
  pendingEmail: null,
  updateDisplayName: jest.fn().mockResolvedValue(undefined),
  updatePassword: jest.fn().mockResolvedValue(undefined),
  updateEmail: jest.fn().mockResolvedValue(undefined),
  verifyPassword: jest.fn().mockResolvedValue(undefined),
  exportData: jest.fn().mockResolvedValue(new Blob(['{}'], { type: 'application/json' })),
  signOut: jest.fn().mockResolvedValue(undefined),
  signOutEverywhere: jest.fn(),
  deleteAccount: jest.fn().mockResolvedValue(undefined),
  ...overrides,
});

const renderPage = () =>
  render(
    <MemoryRouter>
      <Account />
    </MemoryRouter>
  );

beforeEach(() => {
  window.URL.createObjectURL = jest.fn(() => 'blob:export');
  window.URL.revokeObjectURL = jest.fn();
});

test('shows the current email and no pending notice by default', () => {
  useAuth.mockReturnValue(baseAuth());
  renderPage();
  expect(screen.getByText(/Signed in as reader@example.com/)).toBeTruthy();
  expect(screen.queryByText(/to confirm the new address/i)).toBeNull();
});

test('a pending email is named without replacing the current address', () => {
  useAuth.mockReturnValue(baseAuth({ pendingEmail: 'new@example.com' }));
  renderPage();
  expect(screen.getByText(/Signed in as reader@example.com/)).toBeTruthy();
  expect(screen.getByText(/Check new@example.com to confirm/i)).toBeTruthy();
});

test('every id on the page is unique', () => {
  useAuth.mockReturnValue(baseAuth());
  renderPage();
  // The claim is about every element, not only the interactive ones, so this
  // has to read the rendered tree directly. screen has no "all elements" query.
  // eslint-disable-next-line testing-library/no-node-access
  const ids = [...document.querySelectorAll('[id]')].map((element) => element.id);
  expect(ids.length).toBe(new Set(ids).size);
});

test('a wrong current password is reported in the password form', async () => {
  const updatePassword = jest
    .fn()
    .mockRejectedValue(Object.assign(new Error('nope'), { code: 'current_password_wrong' }));
  useAuth.mockReturnValue(baseAuth({ updatePassword }));
  renderPage();
  fireEvent.change(screen.getByLabelText('Current password'), { target: { value: 'wrong-one' } });
  fireEvent.change(screen.getByLabelText('New password'), { target: { value: 'a-good-password' } });
  fireEvent.change(screen.getByLabelText('Confirm new password'), {
    target: { value: 'a-good-password' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Change password' }));
  expect(await screen.findByText('Current password is wrong.')).toBeTruthy();
  expect(updatePassword).toHaveBeenCalledWith('wrong-one', 'a-good-password');
});

test('changing the email requires the current password and reports the pending state', async () => {
  const updateEmail = jest.fn().mockResolvedValue(undefined);
  useAuth.mockReturnValue(baseAuth({ updateEmail }));
  renderPage();
  const emailInput = screen.getByLabelText('New email');
  fireEvent.change(emailInput, { target: { value: 'new@example.com' } });
  fireEvent.click(screen.getByRole('button', { name: 'Change email' }));
  expect(await screen.findByText('Enter your current password.')).toBeTruthy();
  expect(updateEmail).not.toHaveBeenCalled();

  fireEvent.change(screen.getByLabelText('Current password for email change'), {
    target: { value: 'my-password' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Change email' }));
  await waitFor(() => expect(updateEmail).toHaveBeenCalledWith('new@example.com', 'my-password'));
  expect(await screen.findByText(/Check the new address to confirm/)).toBeTruthy();
});

test('delete needs the typed email before it asks the server', async () => {
  const deleteAccount = jest.fn();
  useAuth.mockReturnValue(baseAuth({ deleteAccount }));
  renderPage();
  fireEvent.click(screen.getByRole('button', { name: 'Delete account' }));
  expect(await screen.findByText('Type the email on this account to confirm.')).toBeTruthy();
  expect(deleteAccount).not.toHaveBeenCalled();
});

test('delete verifies the password, then deletes, once both are given', async () => {
  const verifyPassword = jest.fn().mockResolvedValue(undefined);
  const deleteAccount = jest.fn().mockResolvedValue(undefined);
  useAuth.mockReturnValue(baseAuth({ verifyPassword, deleteAccount }));
  renderPage();
  fireEvent.change(screen.getByLabelText('Your email'), {
    target: { value: 'reader@example.com' },
  });
  fireEvent.change(screen.getByLabelText('Current password for deletion'), {
    target: { value: 'my-password' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Delete account' }));
  await waitFor(() => expect(deleteAccount).toHaveBeenCalled());
  expect(verifyPassword).toHaveBeenCalledWith('my-password');
});

test('a failed password re-check stops the delete', async () => {
  const verifyPassword = jest
    .fn()
    .mockRejectedValue(Object.assign(new Error('nope'), { code: 'current_password_wrong' }));
  const deleteAccount = jest.fn();
  useAuth.mockReturnValue(baseAuth({ verifyPassword, deleteAccount }));
  renderPage();
  fireEvent.change(screen.getByLabelText('Your email'), {
    target: { value: 'reader@example.com' },
  });
  fireEvent.change(screen.getByLabelText('Current password for deletion'), {
    target: { value: 'wrong' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Delete account' }));
  expect(await screen.findByText('Current password is wrong.')).toBeTruthy();
  expect(deleteAccount).not.toHaveBeenCalled();
});
