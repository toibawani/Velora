/**
 * Importing pre-account data, end to end through the outbox.
 *
 * The two properties that matter:
 *   - the old copy is deleted only after every write confirmed;
 *   - importing twice cannot duplicate a note, a task or a conversation.
 *
 * Both are tested against a fake Supabase client that can be made to fail.
 */
jest.mock('./supabaseClient', () => ({
  backendEnabled: true,
  supabase: { from: jest.fn() },
}));

const USER = { id: '00000000-0000-4000-8000-00000000b0b1' };

let failUpsert = false;
let written = [];

const boot = () => {
  const { supabase } = require('./supabaseClient');
  supabase.from.mockImplementation((table) => ({
    select: async () => ({ data: [], error: null }),
    insert: async (row) => {
      if (failUpsert) return { error: { message: 'network down', code: '503' } };
      written.push({ table, row });
      return { error: null };
    },
    upsert: async (row) => {
      if (failUpsert) return { error: { message: 'network down', code: '503' } };
      written.push({ table, row });
      return { error: null };
    },
  }));
  return require('./accountSync');
};

const storage = () => require('../utils/storage');

test('an import before sign-in has finished refuses to touch anything', async () => {
  const sync = boot();
  seedDevice();
  require('../utils/storage').setStorageNamespace(null);
  const result = await sync.importLegacyDevice(USER.id);
  expect(result.ok).toBe(false);
  expect(legacyStillThere()).toBe(true);
});

/** Written the way the pre-account build wrote it: unscoped, no namespace. */
const seedDevice = () => {
  const { KEYS } = storage();
  window.localStorage.setItem(
    KEYS.TOPIC_NOTES,
    JSON.stringify({
      v: 1,
      data: [
        { id: 'n1', topicId: 'motion', body: 'Force is not a stuff.', createdAt: '2026-01-02T00:00:00.000Z' },
      ],
    })
  );
  window.localStorage.setItem(
    KEYS.TASKS,
    JSON.stringify({ v: 1, data: [{ id: 't1', text: 'Read the Indus entry again' }] })
  );
  window.localStorage.setItem(
    'velora.mindchat.woolf',
    JSON.stringify([{ role: 'user', content: 'A room of one’s own?', ts: 1 }])
  );
};

const legacyStillThere = () => Boolean(window.localStorage.getItem(storage().KEYS.TOPIC_NOTES));

beforeEach(() => {
  jest.resetModules();
  window.localStorage.clear();
  failUpsert = false;
  written = [];
  // Signing in scopes storage to the account before any screen reads a key.
  require('../utils/storage').setStorageNamespace(USER.id);
});

afterEach(() => {
  require('../utils/storage').setStorageNamespace(null);
});

test('the prompt offers what is on the device, once per account', () => {
  const sync = boot();
  seedDevice();
  const scan = sync.legacyImportFor(USER.id);
  expect(scan.families.map((family) => family.id)).toEqual(['notes', 'next_up', 'mind_chats']);

  sync.markLocalMergeHandled(USER.id);
  expect(sync.legacyImportFor(USER.id)).toBeNull();
});

test('a successful import writes through the outbox and then clears the old copy', async () => {
  const sync = boot();
  seedDevice();
  sync.startAccountSync(USER);

  const result = await sync.importLegacyDevice(USER.id);

  expect(result.ok).toBe(true);
  expect(result.imported.map((entry) => entry.id).sort()).toEqual(['mind_chats', 'next_up', 'notes']);
  expect(written.map((entry) => entry.table)).toEqual(
    expect.arrayContaining(['topic_notes', 'next_up', 'mind_chats'])
  );
  expect(legacyStillThere()).toBe(false);
  expect(window.localStorage.getItem('velora.mindchat.woolf')).toBeNull();
  expect(sync.legacyImportFor(USER.id)).toBeNull();
});

test('a failed server write keeps the old copy and says so', async () => {
  const sync = boot();
  seedDevice();
  sync.startAccountSync(USER);
  failUpsert = true;

  const result = await sync.importLegacyDevice(USER.id);

  expect(result.ok).toBe(false);
  expect(result.kept).toBe(true);
  expect(result.error).toMatch(/network down/);
  expect(legacyStillThere()).toBe(true);
  expect(window.localStorage.getItem('velora.mindchat.woolf')).not.toBeNull();
});

test('the recovered import clears the old copy and does not duplicate rows', async () => {
  const sync = boot();
  seedDevice();
  sync.startAccountSync(USER);
  failUpsert = true;
  await sync.importLegacyDevice(USER.id);
  failUpsert = false;

  const second = await sync.importLegacyDevice(USER.id);
  expect(second.ok).toBe(true);
  expect(legacyStillThere()).toBe(false);

  const { readValue } = storage();
  const notes = readValue(storage().KEYS.TOPIC_NOTES, []);
  expect(notes).toHaveLength(1);
  expect(notes[0].body).toBe('Force is not a stuff.');
});

test('importing twice from an untouched device adds nothing twice', async () => {
  const sync = boot();
  seedDevice();
  sync.startAccountSync(USER);

  await sync.importLegacyDevice(USER.id);
  // Simulate the old copy surviving (a browser that was closed mid-import).
  seedDevice();
  const second = await sync.importLegacyDevice(USER.id);

  expect(second.ok).toBe(true);
  const { readValue } = storage();
  expect(readValue(storage().KEYS.TOPIC_NOTES, [])).toHaveLength(1);
  expect(readValue(storage().KEYS.TASKS, [])).toHaveLength(1);
});
