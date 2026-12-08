/**
 * The prompt has to say what it found before it asks, and it has to be honest
 * when the server has not confirmed the write.
 */
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import MergePrompt from './MergePrompt';

const scan = {
  available: true,
  total: 4,
  corrupt: [],
  families: [
    { id: 'notes', label: 'Notes on topics', count: 3, unit: ['note', 'notes'] },
    { id: 'mind_chats', label: 'Conversations', count: 1, unit: ['conversation', 'conversations'] },
  ],
};

jest.mock('../auth/AuthContext', () => ({
  useAuth: () => ({ user: { id: 'user-1' }, backendEnabled: true }),
}));

jest.mock('../backend/accountSync', () => ({
  legacyImportFor: jest.fn(),
  importLegacyDevice: jest.fn(),
  markLocalMergeHandled: jest.fn(),
}));

const sync = () => require('../backend/accountSync');

beforeEach(() => {
  sync().legacyImportFor.mockReset();
  sync().importLegacyDevice.mockReset();
  sync().markLocalMergeHandled.mockReset();
});

test('it lists each family and its real count before importing', () => {
  sync().legacyImportFor.mockReturnValue(scan);
  render(<MergePrompt />);

  expect(screen.getByRole('heading', { name: 'Found on this device' })).toBeInTheDocument();
  expect(screen.getByText('3 notes, 1 conversation')).toBeInTheDocument();
  expect(screen.getByText('Notes on topics: 3 notes')).toBeInTheDocument();
  expect(screen.getByText('Conversations: 1 conversation')).toBeInTheDocument();
});

test('nothing is offered when there is nothing to import', () => {
  sync().legacyImportFor.mockReturnValue(null);
  const { container } = render(<MergePrompt />);
  expect(container).toBeEmptyDOMElement();
});

test('a confirmed import says what was added and that the old copy is gone', async () => {
  sync().legacyImportFor.mockReturnValue(scan);
  sync().importLegacyDevice.mockResolvedValue({
    ok: true,
    kept: false,
    imported: scan.families.map((family) => ({ ...family, count: family.count })),
  });
  render(<MergePrompt />);

  fireEvent.click(screen.getByRole('button', { name: 'Add to my account' }));

  await waitFor(() => expect(screen.getByRole('heading', { name: 'Added to your account' })).toBeInTheDocument());
  expect(screen.getByText(/3 notes, 1 conversation now belong to your account/)).toBeInTheDocument();
});

test('an unconfirmed import keeps the old copy and says so', async () => {
  sync().legacyImportFor.mockReturnValue(scan);
  sync().importLegacyDevice.mockResolvedValue({
    ok: false,
    kept: true,
    pending: 2,
    error: 'network down',
    imported: scan.families,
  });
  render(<MergePrompt />);

  fireEvent.click(screen.getByRole('button', { name: 'Add to my account' }));

  await waitFor(() => expect(screen.getByRole('heading', { name: 'Saved, still sending' })).toBeInTheDocument());
  expect(screen.getByText(/old copy stays here until every write reaches the server/)).toBeInTheDocument();
});

test('“Not now” is remembered for this account', () => {
  sync().legacyImportFor.mockReturnValue(scan);
  render(<MergePrompt />);
  fireEvent.click(screen.getByRole('button', { name: 'Not now' }));
  expect(sync().markLocalMergeHandled).toHaveBeenCalledWith('user-1');
});
