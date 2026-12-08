/**
 * The outbox, tested against a fake Supabase client.
 *
 * The property that matters: a Mind conversation written while the network is
 * down is still in localStorage and still queued after a reload, and it is not
 * presented as saved until the row is actually written.
 */
jest.mock('./supabaseClient', () => ({
  backendEnabled: true,
  supabase: { from: jest.fn() },
}));

const USER = { id: '00000000-0000-4000-8000-00000000a11c' };
const TURNS = [{ role: 'user', content: 'What is a good question?' }];

let failUpsert = false;
let written = [];

const boot = () => {
  const { supabase } = require('./supabaseClient');
  supabase.from.mockImplementation((table) => ({
    select: async () => ({ data: [], error: null }),
    insert: async () => ({ error: null }),
    upsert: async (row) => {
      if (failUpsert) return { error: { message: 'network down', code: '503' } };
      written.push({ table, row });
      return { error: null };
    },
  }));
  return require('./accountSync');
};

const drain = async (flush) => {
  for (let attempt = 0; attempt < 20; attempt += 1) {
    await flush();
    if (outbox().length === 0) return;
    await new Promise((resolve) => setTimeout(resolve, 5));
  }
};

const outbox = () => {
  const { KEYS, readValue } = require('../utils/storage');
  const items = readValue(KEYS.SYNC_OUTBOX, []);
  return Array.isArray(items) ? items : [];
};

beforeEach(() => {
  jest.resetModules();
  window.localStorage.clear();
  failUpsert = false;
  written = [];
});

test('one Mind conversation is queued once, keeping the newest turns', async () => {
  const { startAccountSync, queueMindChat } = boot();
  startAccountSync(USER);

  queueMindChat('socrates', TURNS);
  queueMindChat('socrates', [...TURNS, { role: 'assistant', content: 'Ask why.' }]);

  const items = outbox();
  expect(items).toHaveLength(1);
  expect(items[0]).toMatchObject({ table: 'mind_chats', slug: 'socrates' });
  expect(items[0].messages).toHaveLength(2);
});

test('a queued conversation survives a reload', async () => {
  const first = boot();
  first.startAccountSync(USER);
  first.queueMindChat('socrates', TURNS);

  // A reload: the module is rebuilt, localStorage is not.
  jest.resetModules();
  const second = boot();
  second.startAccountSync(USER);
  const before = outbox();
  expect(before).toHaveLength(1);

  await drain(second.flush);
  expect(written.map((entry) => entry.table)).toEqual(['mind_chats']);
  expect(outbox()).toHaveLength(0);
});

test('a failed push keeps the conversation and says so', async () => {
  const { startAccountSync, queueMindChat, flush, getAccountSyncState } = boot();
  startAccountSync(USER);
  await flush();

  failUpsert = true;
  queueMindChat('socrates', TURNS);
  await flush();

  expect(outbox()).toHaveLength(1);
  expect(getAccountSyncState().error).toMatch(/network down/);
  expect(getAccountSyncState().pending).toBe(1);

  failUpsert = false;
  await drain(flush);
  expect(outbox()).toHaveLength(0);
  expect(getAccountSyncState().error).toBeNull();
});

test('a second tab replacing the same conversation does not double-send', async () => {
  const { startAccountSync, queueMindChat, flush } = boot();
  startAccountSync(USER);
  await flush();

  queueMindChat('socrates', TURNS);
  // Another tab wrote its own queue between this tab's read and write.
  const { KEYS, readValue, writeValue } = require('../utils/storage');
  const items = readValue(KEYS.SYNC_OUTBOX, []);
  writeValue(KEYS.SYNC_OUTBOX, [...items]);
  queueMindChat('socrates', TURNS);

  expect(outbox()).toHaveLength(1);
  await drain(flush);
  expect(written).toHaveLength(1);
});
