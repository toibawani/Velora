/**
 * The sync layer has two jobs and both are tested here:
 *  - when the table exists, the write goes out with the right shape;
 *  - when it does not, the app keeps working, says so once, and stops asking.
 */
import { supabase } from './supabaseClient';
import {
  pushNote,
  pullNotes,
  pushTask,
  pushGameResult,
  isMissingTableError,
  _resetSyncCache,
} from './dataSync';

jest.mock('./supabaseClient', () => ({
  backendEnabled: true,
  supabase: { from: jest.fn() },
}));


const missingError = { code: 'PGRST205', message: 'Could not find the table public.topic_notes' };

beforeEach(() => {
  _resetSyncCache();
  supabase.from.mockReset();
  jest.spyOn(console, 'warn').mockImplementation(() => {});
});

afterEach(() => {
  console.warn.mockRestore();
});

test('a missing table is recognised from its code or message', () => {
  expect(isMissingTableError(missingError)).toBe(true);
  expect(isMissingTableError({ code: '42P01' })).toBe(true);
  expect(isMissingTableError({ message: 'permission denied for table topic_notes' })).toBe(true);
  expect(isMissingTableError({ code: '23505' })).toBe(false);
});

test('the connected path upserts a note with the account and body', async () => {
  const upsert = jest.fn().mockResolvedValue({ error: null });
  supabase.from.mockReturnValue({ upsert });

  await pushNote('user-1', {
    id: 'note-1',
    topicId: 'motion',
    body: 'A reference point is not optional.',
    createdAt: '2026-12-06T00:00:00.000Z',
    updatedAt: '2026-12-06T00:00:00.000Z',
  });

  expect(supabase.from).toHaveBeenCalledWith('topic_notes');
  expect(upsert).toHaveBeenCalledWith(
    expect.objectContaining({ user_id: 'user-1', topic_id: 'motion', body: 'A reference point is not optional.' }),
    { onConflict: 'id' }
  );
  expect(console.warn).not.toHaveBeenCalled();
});

test('a missing table is logged once and the next write does not hit the network', async () => {
  const upsert = jest.fn().mockResolvedValue({ error: missingError });
  supabase.from.mockReturnValue({ upsert });

  await pushNote('user-1', { id: 'note-1', topicId: 'motion', body: 'one', createdAt: '', updatedAt: '' });
  await pushNote('user-1', { id: 'note-2', topicId: 'motion', body: 'two', createdAt: '', updatedAt: '' });

  expect(console.warn).toHaveBeenCalledTimes(1);
  expect(console.warn.mock.calls[0][0]).toMatch(/unavailable; using local cache/);
  expect(supabase.from).toHaveBeenCalledTimes(1);
});

test('a missing table makes a pull return null instead of throwing', async () => {
  const eq = jest.fn().mockResolvedValue({ data: null, error: missingError });
  const select = jest.fn().mockReturnValue({ eq });
  supabase.from.mockReturnValue({ select });

  await expect(pullNotes('user-1')).resolves.toBeNull();
  expect(console.warn).toHaveBeenCalledTimes(1);
});

test('task writes use the next_up table and the upsert shape', async () => {
  const upsert = jest.fn().mockResolvedValue({ error: null });
  supabase.from.mockReturnValue({ upsert });

  await pushTask('user-1', { id: 't-1', text: 'Read the primary source', done: false, createdAt: '2026-12-06' });

  expect(supabase.from).toHaveBeenCalledWith('next_up');
  expect(upsert).toHaveBeenCalledWith(
    expect.objectContaining({ user_id: 'user-1', body: 'Read the primary source', done: false }),
    { onConflict: 'id' }
  );
});

test('a game result writes score and play time', async () => {
  const insert = jest.fn().mockResolvedValue({ error: null });
  supabase.from.mockReturnValue({ insert });

  await pushGameResult('user-1', 'quiz', { best: 7, at: '2026-12-06T00:00:00.000Z' });

  expect(supabase.from).toHaveBeenCalledWith('game_results');
  expect(insert).toHaveBeenCalledWith({
    user_id: 'user-1',
    game_id: 'quiz',
    score: 7,
    played_at: '2026-12-06T00:00:00.000Z',
  });
});
