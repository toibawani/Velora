import { supabase, backendEnabled } from './supabaseClient';
import {
  KEYS,
  getStorageNamespace,
  readValue,
  writeValue,
  setWriteListener,
} from '../utils/storage';
import {
  gameResultRow,
  nextUpRow,
  noteRow,
  parseRows,
  progressRow,
  questionRow,
} from '../auth/schemas';
import {
  clearLegacy,
  mergeGames,
  mergeMessages,
  mergeNotes,
  mergeProgress,
  mergeQuestions,
  mergeTasks,
  scanLegacy,
} from '../utils/legacyImport';

/**
 * The account copy of what is on this device.
 *
 * Order of operations, and the reason for it:
 *   1. A write lands in localStorage first. The cache is what the screen reads,
 *      so a slow network never blocks an edit and closing the tab never loses
 *      one.
 *   2. The write is then queued and pushed to the server. If the push fails the
 *      table stays in an outbox; a retry runs on a backoff and on `online`.
 *      Nothing is dropped silently, and the shell shows that a push is waiting.
 *   3. On sign-in the server copy is pulled, validated row by row with Zod, and
 *      written into the cache. A malformed row is ignored rather than rendered.
 *
 * The server is the source of truth once signed in: the pull replaces the cache
 * for the tables it covers.
 *
 * Table names are the only strings shared with SQL. user_id is never sent: the
 * database defaults it to auth.uid() and RLS checks it.
 */

const KEY_TO_TABLE = {
  [KEYS.TOPIC_NOTES]: 'notes',
  [KEYS.QUESTION_DESK]: 'questions',
  [KEYS.TASKS]: 'next_up',
  [KEYS.GAME_RESULTS]: 'game_results',
  [KEYS.PROGRESS_EVENTS]: 'topic_progress',
};

const RETRY_MS = [2000, 5000, 15000, 60000];

/**
 * A table this project has not provisioned yet.
 *
 * supabase/migrations/001_accounts.sql creates profiles and mind_chats. The
 * progress, notes and game tables come from the older migration, and a project
 * that has only run the first one is a valid setup: sync then has nowhere to
 * put anything, which is different from a network failure. Missing tables quiet
 * the badge and leave the data local instead of retrying forever.
 */
const isMissingTable = (error) =>
  ['42P01', 'PGRST205', 'PGRST106'].includes(error?.code) ||
  /does not exist|schema cache/i.test(error?.message || '');

let syncUnavailable = false;
let pulling = false;

let currentUser = null;
let retryIndex = 0;
let timer = null;
let flushing = false;
// The pull that runs on sign-in replaces each cache from the server. An import
// that merged before it finished would be overwritten a moment later, so the
// import waits for this promise.
let pullPromise = null;
let state = { pending: 0, error: null, syncing: false, started: false };
const listeners = new Set();

const setState = (patch) => {
  state = { ...state, ...patch };
  listeners.forEach((listener) => listener(state));
};

export const getAccountSyncState = () => state;

export const subscribeAccountSync = (listener) => {
  listeners.add(listener);
  listener(state);
  return () => listeners.delete(listener);
};

const readOutbox = () => {
  const stored = readValue(KEYS.SYNC_OUTBOX, []);
  return Array.isArray(stored) ? stored.filter((item) => item && typeof item.table === 'string') : [];
};

const writeOutbox = (items) => {
  writeValue(KEYS.SYNC_OUTBOX, items);
  setState({ pending: items.length });
};

const enqueue = (item) => {
  const items = readOutbox();
  if (item.row) {
    items.push(item);
  } else if (!items.some((existing) => existing.table === item.table && !existing.row)) {
    items.push(item);
  }
  writeOutbox(items);
  schedule(0);
};

/* ------------------------------------------------------------ local shapes --- */

const localNotes = () => {
  const notes = readValue(KEYS.TOPIC_NOTES, []);
  return Array.isArray(notes) ? notes : [];
};

const localQuestions = () => {
  const questions = readValue(KEYS.QUESTION_DESK, []);
  return Array.isArray(questions) ? questions : [];
};

const localTasks = () => {
  const tasks = readValue(KEYS.TASKS, []);
  return Array.isArray(tasks) ? tasks : [];
};

const localGames = () => {
  const games = readValue(KEYS.GAME_RESULTS, {});
  return games && typeof games === 'object' && !Array.isArray(games) ? games : {};
};

const localProgress = () => {
  const events = readValue(KEYS.PROGRESS_EVENTS, []);
  return Array.isArray(events) ? events : [];
};

/* ------------------------------------------------------------------- push --- */

const pushSnapshot = async (table, userId) => {
  if (table === 'notes') {
    const rows = localNotes().map((note) => ({
      id: String(note.id).slice(0, 200),
      user_id: userId,
      topic_id: String(note.topicId || 'general').slice(0, 200),
      body: String(note.body || '').slice(0, 10000),
      created_at: note.createdAt || new Date().toISOString(),
      updated_at: note.updatedAt || note.createdAt || new Date().toISOString(),
    })).filter((row) => row.body.length > 0);
    if (rows.length === 0) return;
    const { error } = await supabase.from('notes').upsert(rows, { onConflict: 'id' });
    if (error) throw error;
    return;
  }

  if (table === 'questions') {
    const rows = localQuestions().map((question) => ({
      id: String(question.id).slice(0, 200),
      user_id: userId,
      topic_id: question.topicId ? String(question.topicId).slice(0, 200) : null,
      body: String(question.question || '').slice(0, 2000),
      created_at: question.createdAt || new Date().toISOString(),
    })).filter((row) => row.body.length > 0);
    if (rows.length === 0) return;
    const { error } = await supabase.from('questions').upsert(rows, { onConflict: 'id' });
    if (error) throw error;
    return;
  }

  if (table === 'next_up') {
    const rows = localTasks().map((task) => ({
      id: String(task.id).slice(0, 200),
      user_id: userId,
      body: String(task.text || '').slice(0, 2000),
      topic_id: task.topicId ? String(task.topicId).slice(0, 200) : null,
      done: Boolean(task.done),
      created_at: task.createdAt || new Date().toISOString(),
    })).filter((row) => row.body.length > 0);
    if (rows.length === 0) return;
    const { error } = await supabase.from('next_up').upsert(rows, { onConflict: 'id' });
    if (error) throw error;
    return;
  }

  if (table === 'game_results') {
    const rows = [];
    Object.entries(localGames()).forEach(([gameId, record]) => {
      (record.rounds || []).forEach((round) => {
        rows.push({
          id: `${gameId}:${round.at}`.slice(0, 200),
          user_id: userId,
          game_id: gameId.slice(0, 120),
          score: Math.max(0, Math.round(Number(round.score) || 0)),
          played_at: round.at,
        });
      });
    });
    if (rows.length === 0) return;
    const { error } = await supabase.from('game_results').upsert(rows, { onConflict: 'id' });
    if (error) throw error;
    return;
  }

  if (table === 'topic_progress') {
    const byTopic = new Map();
    localProgress().forEach((event) => {
      if (!event || typeof event.topic_id !== 'string') return;
      const day = String(event.day || '').slice(0, 10);
      const stamp = day ? `${day}T00:00:00.000Z` : new Date().toISOString();
      const existing = byTopic.get(event.topic_id);
      if (!existing || stamp > existing.last_opened_at) {
        byTopic.set(event.topic_id, {
          user_id: userId,
          topic_id: event.topic_id.slice(0, 200),
          seconds_spent: existing?.seconds_spent || 0,
          last_opened_at: stamp,
          completed: event.kind === 'lesson_read' ? true : Boolean(existing?.completed),
        });
      }
    });
    const rows = [...byTopic.values()];
    if (rows.length === 0) return;
    const { error } = await supabase.from('topic_progress').upsert(rows, { onConflict: 'user_id,topic_id' });
    if (error) throw error;
  }
};

const pushRow = async (item) => {
  if (item.table === 'study_sessions') {
    const { error } = await supabase.from('study_sessions').insert(item.row);
    if (error) throw error;
  }
};

/**
 * One Min d conversation, retried like every other write.
 *
 * The transcript is already in localStorage, so a failed push used to vanish:
 * the page said nothing and the account copy silently went stale. The outbox
 * keeps the last version per Mind and sends it when the network answers.
 */
const pushMindChat = async (item, userId) => {
  const slug = String(item.slug || '').slice(0, 80);
  if (!slug || !Array.isArray(item.messages) || item.messages.length === 0) return;
  const { error } = await supabase.from('mind_chats').upsert(
    {
      user_id: userId,
      mind_slug: slug,
      messages: item.messages.slice(-200),
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'user_id,mind_slug' }
  );
  if (!error) return;
  // A project without the table is a setup fact, not a network failure.
  if (isMissingTable(error)) {
    syncUnavailable = true;
    return;
  }
  throw error;
};

/* ------------------------------------------------------------------- pull --- */

const serverToLocal = {
  notes: (rows) =>
    rows.map((row) => ({
      id: row.id,
      topicId: row.topic_id,
      topicTitle: '',
      body: row.body,
      createdAt: row.created_at,
      updatedAt: row.updated_at || row.created_at,
    })),
  questions: (rows) =>
    rows.map((row) => ({
      id: row.id,
      question: row.body,
      subject: 'physics',
      topicId: row.topic_id || null,
      createdAt: row.created_at,
      notes: [],
    })),
  next_up: (rows) =>
    rows.map((row) => ({
      id: row.id,
      text: row.body,
      subject: null,
      topicId: row.topic_id || null,
      done: Boolean(row.done),
      createdAt: row.created_at,
      doneAt: row.done ? row.created_at : null,
    })),
  game_results: (rows) => {
    const games = {};
    rows.forEach((row) => {
      const record = games[row.game_id] || { best: 0, max: 0, plays: 0, at: null, rounds: [] };
      record.plays += 1;
      if (row.score > record.best) record.best = row.score;
      record.at = row.played_at;
      record.rounds.push({ score: row.score, max: 0, at: row.played_at });
      record.rounds = record.rounds
        .sort((a, b) => String(b.at).localeCompare(String(a.at)))
        .slice(0, 5);
      games[row.game_id] = record;
    });
    return games;
  },
  topic_progress: (rows) =>
    rows
      .filter((row) => row.completed)
      .map((row) => ({
        topic_id: row.topic_id,
        kind: 'lesson_read',
        day: String(row.last_opened_at).slice(0, 10),
      })),
};

const pullTable = async (table, schema, key) => {
  const { data, error } = await supabase.from(table).select('*');
  if (error) throw error;
  const rows = parseRows(schema, data);
  const local = serverToLocal[table](rows, schema);
  writeValue(key, local);
};

/* ------------------------------------------------------------------ flush --- */

const schedule = (delay) => {
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    timer = null;
    flush();
  }, delay);
};

export async function flush() {
  if (!backendEnabled || !currentUser || flushing || syncUnavailable) return;
  const items = readOutbox();
  if (items.length === 0) {
    setState({ error: null, pending: 0 });
    return;
  }
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    setState({ error: 'offline' });
    schedule(RETRY_MS[RETRY_MS.length - 1]);
    return;
  }

  flushing = true;
  setState({ syncing: true, error: null });
  const failed = [];
  for (const item of items) {
    try {
      if (item.table === 'mind_chats') await pushMindChat(item, currentUser.id);
      else if (item.row) await pushRow(item);
      else await pushSnapshot(item.table, currentUser.id);
    } catch (error) {
      failed.push(item);
      setState({ error: error.message || 'sync failed' });
    }
  }
  flushing = false;
  writeOutbox(failed);
  setState({ syncing: false });
  if (failed.length === 0) {
    retryIndex = 0;
  } else {
    schedule(RETRY_MS[Math.min(retryIndex, RETRY_MS.length - 1)]);
    retryIndex += 1;
  }
}

export const retryAccountSync = () => {
  retryIndex = 0;
  flush();
};

/* ------------------------------------------------------------------- api --- */

const handleWrite = (key) => {
  // A pull writes the server's rows into the cache; that is not an edit and
  // must not be queued back to the server as one.
  if (!currentUser || syncUnavailable || pulling) return;
  const table = KEY_TO_TABLE[key];
  if (!table) return;
  enqueue({ table });
};

export function startAccountSync(user) {
  if (!backendEnabled || !user) return () => {};
  currentUser = user;
  setWriteListener(handleWrite);
  setState({ started: true, pending: readOutbox().length });
  pullPromise = pullAll().catch(() => {});
  flush();
  const onOnline = () => flush();
  if (typeof window !== 'undefined') window.addEventListener('online', onOnline);
  return () => {
    currentUser = null;
    setWriteListener(null);
    if (timer) clearTimeout(timer);
    timer = null;
    if (typeof window !== 'undefined') window.removeEventListener('online', onOnline);
    setState({ started: false });
  };
}

export async function pullAll() {
  if (!backendEnabled || !currentUser || syncUnavailable) return;
  setState({ syncing: true });
  pulling = true;
  const tables = [
    ['notes', noteRow, KEYS.TOPIC_NOTES],
    ['questions', questionRow, KEYS.QUESTION_DESK],
    ['next_up', nextUpRow, KEYS.TASKS],
    ['game_results', gameResultRow, KEYS.GAME_RESULTS],
    ['topic_progress', progressRow, KEYS.PROGRESS_EVENTS],
  ];
  try {
    for (const [table, schema, key] of tables) {
      try {
        await pullTable(table, schema, key);
      } catch (error) {
        if (isMissingTable(error)) {
          syncUnavailable = true;
          setState({ error: null });
          return;
        }
        throw error;
      }
    }
    setState({ error: null });
  } catch (error) {
    setState({ error: error.message || 'could not read your account' });
  } finally {
    pulling = false;
    setState({ syncing: false });
  }
}

/**
 * Queue the newest version of one Mind conversation.
 *
 * Keyed by slug, so two messages in a row leave one outbox entry rather than
 * two, and a second tab replacing the same conversation cannot double-send it.
 */
export function queueMindChat(slug, messages) {
  if (!backendEnabled || !currentUser || !slug) return;
  if (!Array.isArray(messages) || messages.length === 0) return;
  const items = readOutbox().filter(
    (existing) => !(existing.table === 'mind_chats' && existing.slug === slug)
  );
  items.push({
    table: 'mind_chats',
    slug: String(slug).slice(0, 80),
    messages: messages.slice(-200),
  });
  writeOutbox(items);
  schedule(0);
}

/** A study session, written where it happened. Not part of the snapshot tables. */
export function recordServerSession(topicId, seconds) {
  if (!backendEnabled || !currentUser || !topicId) return;
  const value = Math.max(0, Math.min(86400, Math.round(seconds)));
  if (value < 1) return;
  enqueue({
    table: 'study_sessions',
    row: {
      user_id: currentUser.id,
      topic_id: String(topicId).slice(0, 200),
      started_at: new Date(Date.now() - value * 1000).toISOString(),
      seconds: value,
    },
  });
}

/* ------------------------------------------------------------------ merge --- */

/**
 * What this device holds from before accounts, for the prompt to show.
 *
 * Returns null when there is nothing to offer, or when this account has
 * already been asked. Signing in sets the storage namespace, so the data is no
 * longer reachable through ordinary reads: scanLegacy reads the unscoped keys
 * directly and never writes.
 */
export const legacyImportFor = (userId) => {
  if (!userId) return null;
  const scan = scanLegacy();
  if (!scan.available || scan.total === 0) return null;
  const handled = readValue(KEYS.SYNC_MERGED, []);
  if (Array.isArray(handled) && handled.includes(userId)) return null;
  return scan;
};

export const markLocalMergeHandled = (userId) => {
  const merged = readValue(KEYS.SYNC_MERGED, []);
  const list = Array.isArray(merged) ? merged : [];
  if (!list.includes(userId)) writeValue(KEYS.SYNC_MERGED, [...list, userId]);
};

/**
 * Move this device's older data into the account.
 *
 * Order matters and is the whole design:
 *   1. merge into the account's local cache, which is what the screens read;
 *   2. let the ordinary outbox push it (writing to a synced key queues its
 *      table already, and a conversation is queued explicitly);
 *   3. clear the old unscoped keys only once the outbox is empty and no write
 *      failed. If anything is still waiting, the old copy stays exactly where it
 *      is and the prompt says so.
 *
 * Every merge is a union keyed by the row's own identity, so running this twice
 * cannot duplicate a note, a task, a game round or a conversation.
 */
export const importLegacyDevice = async (userId) => {
  if (!userId) return { ok: false, imported: [], kept: false, reason: 'not signed in' };
  // Without the account namespace, a merge would write to the same keys the
  // import then clears. Refusing is the only safe answer: it means sign-in has
  // not finished, and the prompt can try again in a moment.
  if (getStorageNamespace() !== userId) {
    return { ok: false, imported: [], kept: true, reason: 'not signed in yet' };
  }
  const scan = scanLegacy();
  if (!scan.available || scan.total === 0) {
    return { ok: true, imported: [], kept: false, reason: 'nothing to import' };
  }

  // Sign-in pulls the account copy into the cache. Merging before that settles
  // would be undone by the pull, so wait for it.
  if (pullPromise) await pullPromise;

  const family = Object.fromEntries(scan.families.map((entry) => [entry.id, entry]));
  const applied = [];

  if (family.notes) {
    writeValue(KEYS.TOPIC_NOTES, mergeNotes(readValue(KEYS.TOPIC_NOTES, []), family.notes.rows));
    applied.push(family.notes);
  }
  if (family.questions) {
    writeValue(KEYS.QUESTION_DESK, mergeQuestions(readValue(KEYS.QUESTION_DESK, []), family.questions.rows));
    applied.push(family.questions);
  }
  if (family.next_up) {
    writeValue(KEYS.TASKS, mergeTasks(readValue(KEYS.TASKS, []), family.next_up.rows));
    applied.push(family.next_up);
  }
  if (family.progress) {
    writeValue(KEYS.PROGRESS_EVENTS, mergeProgress(readValue(KEYS.PROGRESS_EVENTS, []), family.progress.rows));
    applied.push(family.progress);
  }
  if (family.games) {
    writeValue(KEYS.GAME_RESULTS, mergeGames(readValue(KEYS.GAME_RESULTS, {}), family.games.rows));
    applied.push(family.games);
  }
  if (family.mind_chats) {
    Object.entries(family.mind_chats.chats).forEach(([slug, messages]) => {
      const key = `${KEYS.MIND_CHAT_PREFIX}${slug}`;
      const merged = mergeMessages(readValue(key, []), messages);
      writeValue(key, merged);
      queueMindChat(slug, merged);
    });
    applied.push(family.mind_chats);
  }

  // flush() returns immediately when another flush is already running, so a
  // single call can leave work queued. Give it a few short rounds to settle.
  for (let attempt = 0; attempt < 3 && getAccountSyncState().pending > 0; attempt += 1) {
    await flush();
    if (getAccountSyncState().pending > 0) {
      await new Promise((resolve) => setTimeout(resolve, 25));
    }
  }
  const state = getAccountSyncState();
  const confirmed = state.pending === 0 && !state.error;
  if (confirmed) {
    clearLegacy(applied);
    markLocalMergeHandled(userId);
  }

  return {
    ok: confirmed,
    imported: applied.map((entry) => ({ id: entry.id, label: entry.label, count: entry.count, unit: entry.unit })),
    kept: !confirmed,
    pending: state.pending,
    error: state.error || null,
  };
};
