/**
 * When mind_chats is missing the chat still opens, history comes from the local
 * cache, one muted line is logged, and the next call does not ask again.
 */
import { supabase } from '../backend/supabaseClient';
import { loadMindChat, saveMindChat, listMindChats } from './chatStore';
import { _resetSyncCache } from '../backend/dataSync';

jest.mock('../backend/supabaseClient', () => ({
  backendEnabled: true,
  supabase: { from: jest.fn() },
}));


const missing = { code: 'PGRST205', message: 'Could not find the table public.mind_chats' };

beforeEach(() => {
  window.localStorage.clear();
  _resetSyncCache();
  supabase.from.mockReset();
  jest.spyOn(console, 'warn').mockImplementation(() => {});
});

afterEach(() => {
  console.warn.mockRestore();
});

test('a missing table returns the local copy and logs one muted line', async () => {
  window.localStorage.setItem(
    'velora.mindchat.einstein',
    JSON.stringify([{ role: 'user', content: 'What is time?', ts: 1 }])
  );
  const maybeSingle = jest.fn().mockResolvedValue({ data: null, error: missing });
  const eq = jest.fn().mockReturnValue({ maybeSingle });
  const select = jest.fn().mockReturnValue({ eq });
  supabase.from.mockReturnValue({ select });

  const rows = await loadMindChat('einstein', 'user-1');

  expect(rows).toHaveLength(1);
  expect(rows[0].content).toBe('What is time?');
  expect(console.warn).toHaveBeenCalledTimes(1);
  expect(console.warn.mock.calls[0][0]).toMatch(/mind_chats table unavailable/);
});

test('the miss is remembered: the second load does not touch the network', async () => {
  const maybeSingle = jest.fn().mockResolvedValue({ data: null, error: missing });
  const eq = jest.fn().mockReturnValue({ maybeSingle });
  const select = jest.fn().mockReturnValue({ eq });
  supabase.from.mockReturnValue({ select });

  await loadMindChat('einstein', 'user-1');
  await loadMindChat('einstein', 'user-1');

  expect(supabase.from).toHaveBeenCalledTimes(1);
  expect(console.warn).toHaveBeenCalledTimes(1);
});

test('saving after a miss keeps the local copy and skips the network', async () => {
  const maybeSingle = jest.fn().mockResolvedValue({ data: null, error: missing });
  const eq = jest.fn().mockReturnValue({ maybeSingle });
  const select = jest.fn().mockReturnValue({ eq });
  supabase.from.mockReturnValue({ select });

  await loadMindChat('einstein', 'user-1');
  await saveMindChat('einstein', 'user-1', [{ role: 'user', content: 'Still here', ts: 2 }]);

  expect(supabase.from).toHaveBeenCalledTimes(1);
  const stored = require('../utils/storage').readValue(
    `${require('../utils/storage').KEYS.MIND_CHAT_PREFIX}einstein`,
    []
  );
  expect(stored[0].content).toBe('Still here');
});

test('the browse shelf falls back to local entries when the table is missing', async () => {
  const { KEYS, writeValue } = require('../utils/storage');
  writeValue(`${KEYS.MIND_CHAT_PREFIX}woolf`, [
    { role: 'user', content: 'A room of one’s own', ts: 5 },
  ]);
  const order = jest.fn().mockResolvedValue({ data: null, error: missing });
  const limit = jest.fn().mockReturnValue({ order });
  const orderBase = { limit };
  const select = jest.fn().mockReturnValue({ order: jest.fn().mockReturnValue(orderBase) });
  supabase.from.mockReturnValue({ select });

  const shelf = await listMindChats('user-1');

  expect(shelf.map((entry) => entry.slug)).toContain('woolf');
});

test('a cached conversation belongs to one account only', async () => {
  const { KEYS, setStorageNamespace, writeValue } = require('../utils/storage');
  setStorageNamespace('user-a');
  writeValue(`${KEYS.MIND_CHAT_PREFIX}einstein`, [
    { role: 'user', content: 'Only for A', ts: 1 },
  ]);

  // A second person signs in on the same browser.
  setStorageNamespace('user-b');
  const maybeSingle = jest.fn().mockResolvedValue({ data: null, error: null });
  supabase.from.mockReturnValue({ select: () => ({ eq: () => ({ maybeSingle }) }) });
  const rows = await loadMindChat('einstein', 'user-b');

  expect(rows).toEqual([]);
  setStorageNamespace(null);
});
