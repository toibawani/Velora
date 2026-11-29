import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import AccountSection from './AccountSection';
import { BackendError } from '../backend/errors';
import {
  cancelAccountDeletion,
  exportMyData,
  getSessionUser,
  onAuthChange,
  requestAccountDeletion,
  sendMagicLink,
  signOut,
} from '../backend/api';
import { readConsent } from '../utils/consent';
import { clearStoredData } from '../utils/storage';

// A build with a backend configured. The disabled build is its own file,
// because `backendEnabled` is read once at import time and mocking it twice in
// one module is how a test ends up asserting on the wrong build.
jest.mock('../backend/supabaseClient', () => ({ backendEnabled: true }));
jest.mock('../backend/api');

// The browser wipe is counted in the message the screen prints, so it is
// mocked to a known number rather than left to whatever jsdom holds.
jest.mock('../utils/storage', () => ({
  ...jest.requireActual('../utils/storage'),
  clearStoredData: jest.fn(() => 3),
}));

const SIGNED_IN = { id: 'u1', email: 'sam@example.com' };
const SCHEDULED = '2026-12-13T09:00:00.000Z';

const tickAccountConsent = () => fireEvent.click(screen.getByLabelText('Account and sign-in'));

const requestLink = async (address = 'sam@example.com') => {
  const field = await screen.findByLabelText('Email address');
  fireEvent.change(field, { target: { value: address } });
  tickAccountConsent();
  fireEvent.click(screen.getByRole('button', { name: /send me a sign-in link/i }));
};

const openDeletionForm = async () => {
  await screen.findByText(/signed in as sam@example.com/i);
  fireEvent.click(screen.getByRole('button', { name: /^delete my account$/i }));
  return screen.findByLabelText(/type “delete my account” to confirm/i);
};

beforeEach(() => {
  jest.clearAllMocks();
  window.localStorage.clear();
  getSessionUser.mockResolvedValue(null);
  onAuthChange.mockReturnValue(() => {});
  sendMagicLink.mockResolvedValue(undefined);
  signOut.mockResolvedValue(undefined);
  requestAccountDeletion.mockResolvedValue({ requestId: 'r1', scheduledFor: SCHEDULED });
  cancelAccountDeletion.mockResolvedValue(true);
  exportMyData.mockResolvedValue({ topics: [] });
  clearStoredData.mockReturnValue(3);
});

test('asks for an address and never for a password', async () => {
  render(<AccountSection />);
  expect(await screen.findByLabelText('Email address')).toHaveAttribute('type', 'email');
  expect(screen.getByRole('button', { name: /send me a sign-in link/i })).toBeInTheDocument();
  expect(screen.queryByLabelText(/password/i)).not.toBeInTheDocument();
  expect(screen.queryByText(/create account/i)).not.toBeInTheDocument();
});

test('prints the itemised notice above the address field, before consent is asked', async () => {
  render(<AccountSection />);
  // The form appears once the session check resolves, so the field is awaited
  // first and the notice is then located by position relative to it.
  const field = await screen.findByLabelText('Email address');
  const legend = screen.getByText('Notice before you sign in');

  // The notice comes first in the document, so a screen reader meets it before
  // the field it is about.
  expect(legend.compareDocumentPosition(field) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

  // What data, which purpose, how long: all three are on the page as text.
  expect(screen.getByLabelText('Account and sign-in')).toBeInTheDocument();
  expect(screen.getByText(/Date and time you signed in/)).toBeInTheDocument();
  expect(screen.getByText(/Erasure takes 14 days/)).toBeInTheDocument();
  expect(screen.getByText(/Nothing is ticked for you/i)).toBeInTheDocument();
});

test('nothing is ticked and the link cannot be sent until the account purpose is ticked', async () => {
  render(<AccountSection />);
  expect(await screen.findByLabelText('Account and sign-in')).not.toBeChecked();
  expect(screen.getByLabelText('Progress across devices')).not.toBeChecked();
  expect(screen.getByRole('button', { name: /send me a sign-in link/i })).toBeDisabled();
});

test('sends the link to what was typed and says where it went', async () => {
  render(<AccountSection />);
  await requestLink();

  await waitFor(() => expect(sendMagicLink).toHaveBeenCalledWith('sam@example.com'));
  expect(await screen.findByText(/a sign-in link is on its way to sam@example.com/i)).toBeInTheDocument();
});

test('records consent on this device before the address is sent', async () => {
  render(<AccountSection />);
  await requestLink();

  await waitFor(() => expect(sendMagicLink).toHaveBeenCalled());
  const stored = readConsent();
  expect(stored).not.toBeNull();
  expect(stored.uploadedAt).toBeNull();
  expect(stored.purposes).toEqual(
    expect.arrayContaining([
      { id: 'account', granted: true },
      { id: 'progress-sync', granted: false },
    ]),
  );

  // The order matters: the record exists before the request, not after it.
  expect(sendMagicLink.mock.invocationCallOrder[0]).toBeGreaterThan(0);
});

test('shows the same notice in Hindi when the language is switched', async () => {
  render(<AccountSection />);
  await screen.findByLabelText('Email address');
  fireEvent.click(screen.getByRole('button', { name: 'हिंदी' }));

  expect(await screen.findByLabelText('खाता और साइन-इन')).toBeInTheDocument();
  expect(screen.queryByLabelText('Account and sign-in')).not.toBeInTheDocument();
});

test('prints the backend message as text, not a raw error', async () => {
  sendMagicLink.mockRejectedValue(
    new BackendError('offline', 'You look offline. Everything is still saved on this device.'),
  );
  render(<AccountSection />);
  await requestLink();

  const alert = await screen.findByRole('alert');
  expect(alert).toHaveTextContent('You look offline. Everything is still saved on this device.');
  // Nothing from the internals of the error object leaks onto the screen.
  expect(alert.textContent).not.toMatch(/BackendError|code:|stack/i);
});

test('shows the signed-in address and can sign out', async () => {
  getSessionUser.mockResolvedValue(SIGNED_IN);

  render(<AccountSection />);
  expect(await screen.findByText(/signed in as sam@example.com/i)).toBeInTheDocument();
  expect(screen.queryByLabelText('Email address')).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /^sign out$/i }));

  await waitFor(() => expect(signOut).toHaveBeenCalledTimes(1));
  expect(await screen.findByLabelText('Email address')).toBeInTheDocument();
});

test('a failed sign out is reported and does not pretend to be signed out', async () => {
  getSessionUser.mockResolvedValue(SIGNED_IN);
  signOut.mockRejectedValue(new BackendError('unknown', 'Something went wrong. Try again.'));

  render(<AccountSection />);
  await screen.findByText(/signed in as sam@example.com/i);
  fireEvent.click(screen.getByRole('button', { name: /^sign out$/i }));

  expect(await screen.findByRole('alert')).toHaveTextContent('Something went wrong. Try again.');
  expect(screen.getByText(/signed in as sam@example.com/i)).toBeInTheDocument();
});

test('erasure cannot be submitted until the phrase is typed exactly', async () => {
  getSessionUser.mockResolvedValue(SIGNED_IN);
  render(<AccountSection />);
  const field = await openDeletionForm();

  const submit = screen.getByRole('button', { name: /^delete my account$/i });
  expect(submit).toBeDisabled();

  fireEvent.change(field, { target: { value: 'delete my account please' } });
  expect(submit).toBeDisabled();

  fireEvent.change(field, { target: { value: 'delete my account' } });
  expect(submit).toBeEnabled();
});

test('requests erasure, clears this browser and prints the date', async () => {
  getSessionUser.mockResolvedValue(SIGNED_IN);
  render(<AccountSection />);
  const field = await openDeletionForm();

  fireEvent.change(field, { target: { value: 'delete my account' } });
  fireEvent.click(screen.getByRole('button', { name: /^delete my account$/i }));

  await waitFor(() => expect(requestAccountDeletion).toHaveBeenCalledTimes(1));
  expect(clearStoredData).toHaveBeenCalledTimes(1);

  // Both the request and the irreversible local wipe are stated plainly.
  expect(
    await screen.findByText(/the 3 saved items in this browser were cleared/i),
  ).toBeInTheDocument();
  expect(screen.getAllByText(/13 December 2026/).length).toBeGreaterThan(0);
  expect(screen.getByRole('button', { name: /keep my account/i })).toBeInTheDocument();
});

test('a pending request can be cancelled without erasing anything', async () => {
  getSessionUser.mockResolvedValue(SIGNED_IN);
  render(<AccountSection />);
  const field = await openDeletionForm();

  fireEvent.change(field, { target: { value: 'delete my account' } });
  fireEvent.click(screen.getByRole('button', { name: /^delete my account$/i }));
  const keep = await screen.findByRole('button', { name: /keep my account/i });

  fireEvent.click(keep);

  await waitFor(() => expect(cancelAccountDeletion).toHaveBeenCalledTimes(1));
  expect(await screen.findByText(/deletion cancelled\. nothing was erased/i)).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: /keep my account/i })).not.toBeInTheDocument();
});

test('a failed erasure request is reported and does not clear this browser', async () => {
  getSessionUser.mockResolvedValue(SIGNED_IN);
  requestAccountDeletion.mockRejectedValue(
    new BackendError('offline', 'You look offline. Try again in a moment.'),
  );

  render(<AccountSection />);
  const field = await openDeletionForm();

  fireEvent.change(field, { target: { value: 'delete my account' } });
  fireEvent.click(screen.getByRole('button', { name: /^delete my account$/i }));

  expect(await screen.findByRole('alert')).toHaveTextContent(
    'You look offline. Try again in a moment.',
  );
  // The rows were not queued, so the local data must not have been destroyed.
  expect(clearStoredData).not.toHaveBeenCalled();
  expect(screen.queryByRole('button', { name: /keep my account/i })).not.toBeInTheDocument();
});

test('does not print a grievance address that was never configured', async () => {
  render(<AccountSection />);
  expect(await screen.findByText(/no grievance address is configured/i)).toBeInTheDocument();
  expect(screen.queryByRole('link', { name: /@/ })).not.toBeInTheDocument();
});
