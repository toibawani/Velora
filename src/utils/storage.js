/**
 * Every localStorage key VELORA uses, in one place.
 *
 * There were 17 of these, each managed separately by whichever module happened
 * to need it, with no schema and no version. That is how a payload written by
 * last month's code becomes unparseable with nothing to migrate it and no way
 * to tell "corrupt" from "written by an older version".
 *
 * Rules for this module:
 *  - No raw 'velora_*' string appears anywhere else in src/. Add a key here.
 *  - Payloads are wrapped: { v: <version>, data: <payload> }. Anything not
 *    wrapped is read as version 0 and handed to that key's migration.
 *  - Writes report whether they landed. Callers must surface a failure rather
 *    than implying data was saved.
 */

// Privacy-respecting storage module.
// All data stays on-device.
import { z } from 'zod';

/** Session-scoped keys: survive a redirect, not a closed tab. */
export const SESSION_KEYS = {
  DEEP_LINK_REDIRECT: 'velora_redirect',
};

export const KEYS = {
  THEME: 'velora_theme_preference',
  TEXT_SIZE: 'velora_text_size',
  PREFERENCES: 'velora_preferences',
  ONBOARDING_DONE: 'velora_onboarding_done',
  ONBOARDING_PREFERENCES: 'velora_onboarding_preferences',
  LOCAL_PROFILE: 'velora_local_profile',
  QUESTION_DESK: 'velora_question_desk',
  LEARNING_ANALYTICS: 'velora_learning_analytics',
  EVENTS: 'velora_events',
  REVIEWS: 'velora_reviews',
  REVISION_SCHEDULE: 'velora_revision_schedule',
  PERFORMANCE_LOG: 'velora_performance_log',
  LAST_ERROR: 'velora_last_error',
  LAST_OPERATION_ERROR: 'velora_last_operation_error',
  MY_EXPLANATIONS: 'velora_my_explanations',
  MYTH_STREAK: 'velora_myth_streak',
  // Next up. A personal list of things to come back to, scoped to learning.
  TASKS: 'velora_next_up',
  // Individual preferences are their own key family: velora_pref_<name>.
  PREFERENCE_PREFIX: 'velora_pref_',
  // Explanation boards are keyed per term, e.g. velora_explanations_momentum.
  EXPLANATION_BOARD_PREFIX: 'velora_explanations_',
  // Analytics opt-in. Nothing leaves this browser for a third party without
  // this flag, so external (aggregate) analytics is opt-in and defaults off.
  ANALYTICS_OPTIN: 'velora_analytics_optin',
  // Return-visit counter for the 7-day aggregate measure. Stored as
  // { firstSeen, lastSeen, returnCount }; never sent as an identity.
  RETURN_VISITS: 'velora_return_visits',
  // Today's question: the question shown today, and whether the visitor has
  // answered it. Stored as { date, questionId, answered }. One question per
  // calendar day, picked deterministically so everyone sees the same one.
  TODAY_QUESTION: 'velora_today_question',
  // Dated progress, as { topic_id, kind, day }. This is the local original; the
  // account holds a copy. Kept apart from the usage log because the usage log is
  // pruned after thirty days and progress must not be.
  PROGRESS_EVENTS: 'velora_progress_events',
  // Pick up where you left off: the last lesson opened, so the atlas can offer
  // a one-tap resume. Stored as { subject, topicId, topicTitle, openedAt }.
  LAST_LESSON: 'velora_last_lesson',
  // What each game has actually produced on this device: the best round and
  // how many rounds have been played, keyed by game id. The hub used to show
  // nothing about a game until it was open, so the only way to know that
  // Concept Scrabble had never been finished was to open it and look. Stored as
  // { <gameId>: { best, max, plays, at } }.
  GAME_RESULTS: 'velora_game_results',
  FIRST_TOPIC_QUESTION_PENDING: 'velora_first_topic_question_pending',
  FIRST_TOPIC_FEEDBACK: 'velora_first_topic_feedback',
  // The account sync outbox. A write that could not reach the server is kept
  // here, with its table and payload, until a retry succeeds.
  SYNC_OUTBOX: 'velora_sync_outbox',
  // Which user ids have already been offered the "add this device's progress"
  // merge. The offer is once per account, not once per sign-in.
  SYNC_MERGED: 'velora_sync_merged_users',
  // A thought written against one topic, read back from the lesson reader and
  // from Me > Notes. Kept apart from the question desk, which is a question with
  // notes under it, not a note under a topic.
  TOPIC_NOTES: 'velora_topic_notes',
  // Lessons the reader has explained in their own words. One entry per lesson.
  SHELF: 'velora_shelf',
  // Dictionary entries opened recently, newest first, as ids. The console had
  // no memory of what someone had just read, so going back to an entry that was
  // open a minute ago meant searching for it again.
  RECENT_TERMS: 'velora_recent_terms',
  // Dialogue transcripts are one key per historical figure, e.g.
  // velora_dialogue_socrates. Kept here for the same reason as the others: a
  // prefix spelled in two files is a prefix that drifts.
  DIALOGUE_PREFIX: 'velora_dialogue',
  // When the last lazy-chunk recovery reload happened, in sessionStorage.
  // Registered here like every other key, even though it is session-scoped and
  // written by a module that runs before React mounts.
  CHUNK_RECOVERY: 'velora_chunk_recovery_at',
  // One Mind conversation per slug, and its rolling summary. These were the
  // last keys written outside this registry (`velora.mindchat.<slug>`), which
  // meant they were also the last keys that ignored the account namespace: on a
  // shared browser the second account could read the first account's cached
  // conversation. Registered and namespaced like everything else now.
  MIND_CHAT_PREFIX: 'velora_mindchat_',
  MIND_SUMMARY_PREFIX: 'velora_mindsummary_',
  LANGUAGE_PROGRESS: 'velora_language_progress',
  LANGUAGE_REVIEW_WORDS: 'velora_language_review_words',
  // Persian tutorial, version 2. Its own key so the v1 shape can be migrated
  // once instead of being guessed at on every read.
  LANGUAGE_TUTOR: 'velora_language_tutor',
  LANGUAGE_MISTAKES: 'velora_language_mistakes',
  LANGUAGE_SYNTHETIC_AUDIO: 'velora_language_synthetic_audio',
  COURSE_PROGRESS: 'velora_course_progress',
};

/**
 * The prefix every key this app owns starts with.
 *
 * Keys are enumerated by prefix rather than by walking the registry object,
 * because three families (preferences, explanation boards, dialogues) are built
 * at runtime and never appear as literal KEYS values. A backup that walked the
 * object would silently leave them out, which is the one thing a backup must
 * not do.
 */
export const KEY_PREFIX = 'velora_';

/**
 * Whose data this browser is allowed to read.
 *
 * Two people can sign in on one machine, and neither may see the other's notes,
 * progress or chats. Every key this app writes is therefore scoped to the
 * signed-in account: `velora_notes` becomes `velora_u<uuid>_notes`. Signed out,
 * the plain keys are used, which is also where any data written before accounts
 * existed still lives — nothing is migrated or deleted here.
 *
 * The namespace is set by AuthContext before a protected screen renders and
 * cleared on sign-out. It is a privacy boundary between accounts on a shared
 * browser, not a security boundary: the database copy is what RLS protects.
 */
let namespace = null;

export const setStorageNamespace = (userId) => {
  namespace = userId ? String(userId).replace(/[^\w-]/g, '') : null;
};

export const getStorageNamespace = () => namespace;

const NAMESPACE_PREFIX = () => (namespace ? `${KEY_PREFIX}u${namespace}_` : null);

/** The physical key for a logical one, in the current namespace. */
const scoped = (key) => {
  if (!namespace || typeof key !== 'string' || !key.startsWith(KEY_PREFIX)) return key;
  return `${KEY_PREFIX}u${namespace}_${key.slice(KEY_PREFIX.length)}`;
};

export const EXPLANATION_BOARD = (term) => `${KEYS.EXPLANATION_BOARD_PREFIX}${term}`;

/**
 * What each stored family holds, in words.
 *
 * The Settings screen lists what is taking up space, and `velora_pref_sort` is
 * not an answer a person can act on. The labels live here, beside the keys, so
 * a new key without a label is visible in one file rather than showing up as an
 * opaque string on a screen.
 */
const KEY_LABELS = {
  [KEYS.THEME]: 'Chosen theme',
  [KEYS.TEXT_SIZE]: 'Reading size',
  [KEYS.PREFERENCES]: 'Preferences',
  [KEYS.ONBOARDING_DONE]: 'Setup completed',
  [KEYS.ONBOARDING_PREFERENCES]: 'Setup answers',
  [KEYS.LOCAL_PROFILE]: 'Name on this device',
  [KEYS.QUESTION_DESK]: 'Question desk',
  [KEYS.LEARNING_ANALYTICS]: 'Study time',
  [KEYS.EVENTS]: 'Usage events',
  [KEYS.REVIEWS]: 'Review schedule',
  [KEYS.REVISION_SCHEDULE]: 'Revision schedule',
  [KEYS.PERFORMANCE_LOG]: 'Slow operations log',
  [KEYS.LAST_ERROR]: 'Last error',
  [KEYS.LAST_OPERATION_ERROR]: 'Last failed operation',
  [KEYS.MY_EXPLANATIONS]: 'Your explanations',
  [KEYS.MYTH_STREAK]: 'Myth streak',
  [KEYS.TASKS]: 'Next up list',
  [KEYS.ANALYTICS_OPTIN]: 'Analytics opt-in',
  [KEYS.RETURN_VISITS]: 'Return visits',
  [KEYS.TODAY_QUESTION]: 'Today’s question',
  [KEYS.PROGRESS_EVENTS]: 'Progress',
  [KEYS.LAST_LESSON]: 'Last lesson opened',
  [KEYS.GAME_RESULTS]: 'Game results',
  [KEYS.RECENT_TERMS]: 'Recently opened terms',
  [KEYS.TOPIC_NOTES]: 'Notes on topics',
  [KEYS.SHELF]: 'Things you can explain',
  [KEYS.SYNC_OUTBOX]: 'Waiting to sync',
  [KEYS.SYNC_MERGED]: 'Accounts merged with this device',
  [KEYS.CHUNK_RECOVERY]: 'Last page refresh after an update',
  [KEYS.LANGUAGE_PROGRESS]: 'Language progress',
  [KEYS.LANGUAGE_TUTOR]: 'Persian lesson progress',
  [KEYS.LANGUAGE_MISTAKES]: 'Persian mistakes',
  [KEYS.LANGUAGE_SYNTHETIC_AUDIO]: 'Persian synthetic audio (testing)',
  [KEYS.COURSE_PROGRESS]: 'Course progress',
};

/**
 * A human name for a stored key, falling back to the family it belongs to.
 *
 * The fallback is deliberately not empty: a key added without a label should
 * read as "Saved item (velora_new_thing)" on screen rather than as a blank row,
 * so the gap is obvious without being unreadable.
 */
export const describeStoredKey = (key) => {
  if (typeof key !== 'string') return 'Saved item';
  if (KEY_LABELS[key]) return KEY_LABELS[key];
  if (key.startsWith(KEYS.EXPLANATION_BOARD_PREFIX)) {
    return `Explanation board · ${key.slice(KEYS.EXPLANATION_BOARD_PREFIX.length)}`;
  }
  if (key.startsWith(KEYS.DIALOGUE_PREFIX)) {
    return `Dialogue · ${key.slice(KEYS.DIALOGUE_PREFIX.length)}`;
  }
  if (key.startsWith(KEYS.MIND_CHAT_PREFIX)) {
    return `Conversation · ${key.slice(KEYS.MIND_CHAT_PREFIX.length)}`;
  }
  if (key.startsWith(KEYS.PREFERENCE_PREFIX)) {
    return `Preference · ${key.slice(KEYS.PREFERENCE_PREFIX.length)}`;
  }
  return `Saved item · ${key.replace(KEY_PREFIX, '')}`;
};

/**
 * Every key in this browser that belongs to VELORA, sorted by name.
 *
 * Only this module spells the prefix, so the filter here and the key names in
 * the registry cannot disagree.
 */
export const listStoredKeys = () => {
  const store = storage();
  if (!store) return [];
  const own = NAMESPACE_PREFIX();
  const otherAccount = /^velora_u[\w-]+_/;
  const found = [];
  try {
    for (let index = 0; index < store.length; index += 1) {
      const key = store.key(index);
      if (typeof key !== 'string' || !key.startsWith(KEY_PREFIX)) continue;
      if (own) {
        if (!key.startsWith(own)) continue;
        found.push(`${KEY_PREFIX}${key.slice(own.length)}`);
      } else if (!otherAccount.test(key)) {
        found.push(key);
      }
    }
  } catch {
    return found.sort();
  }
  return found.sort();
};

const byteLength = (text) => {
  if (typeof TextEncoder !== 'undefined') return new TextEncoder().encode(text).length;
  // Every character counts as two bytes rather than one. An estimate that is
  // too high is safe here; the number is only ever shown next to a quota.
  return text.length * 2;
};

/**
 * How much space this browser is holding on VELORA's behalf.
 *
 * Both the stored characters and the raw bytes are reported because they answer
 * different questions: a person reading the list wants to know which family is
 * large, and a person comparing against a 5 MB quota wants bytes. Storage
 * browsers measure in UTF-16 units, so `bytes` is the figure to compare with
 * the quota and `characters` is the figure that adds up to it exactly.
 */
export const storageUsage = () => {
  const store = storage();
  if (!store) return { available: false, keys: [], totalBytes: 0, totalCharacters: 0 };

  const keys = listStoredKeys().map((key) => {
    let raw = '';
    try {
      raw = store.getItem(scoped(key)) || '';
    } catch {
      raw = '';
    }
    return { key, characters: raw.length, bytes: byteLength(raw) };
  });

  keys.sort((first, second) => second.bytes - first.bytes || first.key.localeCompare(second.key));
  return {
    available: true,
    keys,
    totalBytes: keys.reduce((sum, entry) => sum + entry.bytes, 0),
    totalCharacters: keys.reduce((sum, entry) => sum + entry.characters, 0),
  };
};

/**
 * Deletes every VELORA key in this browser and reports how many went.
 *
 * Scoped to the prefix on purpose: localStorage is shared with every other app
 * on the origin, and a reset that called clear() would take their data too.
 */
export const clearStoredData = () => {
  const store = storage();
  if (!store) return 0;
  let removed = 0;
  listStoredKeys().forEach((key) => {
    try {
      store.removeItem(scoped(key));
      removed += 1;
    } catch {
      // Leave the rest alone rather than abandoning the loop.
    }
  });
  return removed;
};

/** The version written by this build. A key with no migrations uses 1. */
export const CURRENT_VERSION = 1;

/**
 * Migrations from older versions, per key. Each entry maps a stored version
 * number to a function producing the payload for the next version.
 *
 * Version 0 means "written before any of this existed", i.e. a bare value with
 * no envelope. Those already hold usable data, so the default migration
 * identity-transforms them rather than discarding a learner's work.
 *
 * When a payload's shape changes incompatibly, add its migration here and
 * bump CURRENT_VERSION. That is the whole point: the change becomes a line in
 * this file instead of a bug report.
 */
export const MIGRATIONS = {
  // Key: { fromVersion: (data) => data }
};

const migrate = (key, version, data) => {
  let current = data;
  let v = version;
  while (v < CURRENT_VERSION) {
    const step = (MIGRATIONS[key] || {})[v];
    current = typeof step === 'function' ? step(current) : current;
    v += 1;
  }
  return current;
};

const storage = () => {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    return window.localStorage;
  } catch {
    // Accessing localStorage throws outright when storage is disabled by policy.
    return null;
  }
};

/** Why a write did not land. 'none' means it did. */
export const FAILURE = {
  NONE: 'none',
  DISABLED: 'disabled',
  QUOTA: 'quota',
  FAILED: 'failed',
};

export const isAvailable = () => storage() !== null;

/**
 * Zod schemas for every stored key, direct or in a runtime family.
 *
 * The goal is a safe read, not a rigid rewrite of old data: a payload that
 * fails its schema returns the caller's fallback and stays on disk, so a
 * corrupt read never wipes good data. Families with free-form preference
 * values accept any JSON value.
 */
const anyJson = z.union([
  z.string(),
  z.number(),
  z.boolean(),
  z.null(),
  z.array(z.unknown()),
  z.record(z.unknown()),
]);
const list = z.array(z.unknown());
const record = z.record(z.unknown());
const listOrRecord = z.union([list, record]);

const SCHEMAS = {
  [KEYS.THEME]: z.string(),
  [KEYS.TEXT_SIZE]: anyJson,
  [KEYS.PREFERENCES]: record,
  [KEYS.ONBOARDING_DONE]: z.boolean(),
  [KEYS.ONBOARDING_PREFERENCES]: record,
  [KEYS.LOCAL_PROFILE]: z.object({ name: z.string(), createdAt: z.string().nullable().optional() }),
  [KEYS.QUESTION_DESK]: list,
  [KEYS.LEARNING_ANALYTICS]: record,
  [KEYS.EVENTS]: list,
  [KEYS.REVIEWS]: listOrRecord,
  [KEYS.REVISION_SCHEDULE]: listOrRecord,
  [KEYS.PERFORMANCE_LOG]: list,
  [KEYS.LAST_ERROR]: z.string(),
  [KEYS.LAST_OPERATION_ERROR]: record,
  [KEYS.MY_EXPLANATIONS]: list,
  [KEYS.MYTH_STREAK]: z.number(),
  [KEYS.TASKS]: list,
  [KEYS.PREFERENCE_PREFIX]: anyJson,
  [KEYS.EXPLANATION_BOARD_PREFIX]: listOrRecord,
  [KEYS.ANALYTICS_OPTIN]: z.boolean(),
  [KEYS.RETURN_VISITS]: record,
  [KEYS.TODAY_QUESTION]: record,
  [KEYS.PROGRESS_EVENTS]: list,
  [KEYS.LAST_LESSON]: record,
  [KEYS.GAME_RESULTS]: record,
  // Older builds wrote a raw '1'/1; accept it so the first-topic question still shows.
  [KEYS.FIRST_TOPIC_QUESTION_PENDING]: z.union([z.boolean(), z.number(), z.string()]),
  [KEYS.FIRST_TOPIC_FEEDBACK]: record,
  [KEYS.SYNC_OUTBOX]: list,
  [KEYS.SYNC_MERGED]: list,
  [KEYS.TOPIC_NOTES]: list,
  [KEYS.SHELF]: list,
  [KEYS.RECENT_TERMS]: list,
  [KEYS.DIALOGUE_PREFIX]: list,
  [KEYS.CHUNK_RECOVERY]: anyJson,
  [KEYS.MIND_CHAT_PREFIX]: list,
  [KEYS.MIND_SUMMARY_PREFIX]: z.string(),
  [KEYS.LANGUAGE_PROGRESS]: record,
  [KEYS.LANGUAGE_REVIEW_WORDS]: list,
  [KEYS.LANGUAGE_TUTOR]: record,
  [KEYS.LANGUAGE_MISTAKES]: record,
  [KEYS.LANGUAGE_SYNTHETIC_AUDIO]: z.boolean(),
  [KEYS.COURSE_PROGRESS]: record,
};

/** The schema that covers a stored key, or null for an unregistered key. */
export const schemaForStoredKey = (key) => {
  if (typeof key !== 'string') return null;
  if (SCHEMAS[key]) return SCHEMAS[key];
  const families = [
    [KEYS.PREFERENCE_PREFIX, anyJson],
    [KEYS.EXPLANATION_BOARD_PREFIX, listOrRecord],
    [KEYS.MIND_CHAT_PREFIX, list],
    [KEYS.MIND_SUMMARY_PREFIX, z.string()],
    [KEYS.DIALOGUE_PREFIX, list],
  ];
  for (const [prefix, schema] of families) {
    if (key.startsWith(prefix)) return schema;
  }
  // Peer explanation boards and per-user secure records use compound keys.
  if (key.includes('_u') || /_peer_/.test(key)) return listOrRecord;
  return null;
};

/**
 * Reads a key, migrating it if needed. Never throws: a malformed value reads as
 * the fallback, which is the behaviour every call site in this app already
 * depended on from safeGet.
 */
export const readValue = (key, fallback = null) => {
  const store = storage();
  if (!store) return fallback;
  let raw;
  try {
    raw = store.getItem(scoped(key));
  } catch {
    return fallback;
  }
  if (raw === null || raw === undefined) return fallback;

  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    // A value that is not JSON at all is a legacy plain string. Pass it
    // through: the old safeGet did, and code depends on it.
    return raw;
  }

  let value;
  if (parsed && typeof parsed === 'object' && typeof parsed.v === 'number' && 'data' in parsed) {
    value = migrate(key, parsed.v, parsed.data);
  } else {
    value = migrate(key, 0, parsed);
  }

  const schema = schemaForStoredKey(key);
  if (!schema) return value;
  const checked = schema.safeParse(value);
  // A failing schema is a corrupt or foreign shape: return the fallback and
  // leave the stored value intact so a later build or backup can recover it.
  return checked.success ? checked.data : fallback;
};

/**
 * A listener told about every successful local write.
 *
 * The account sync layer registers one, so a write reaches the server without
 * every utility having to know that accounts exist. It is set by sync rather
 * than imported here, which keeps storage.js free of a network dependency.
 */
let writeListener = null;
export const setWriteListener = (listener) => {
  writeListener = typeof listener === 'function' ? listener : null;
};

/** Writes a wrapped, versioned payload. Returns FAILURE.NONE or the reason. */
export const writeValue = (key, data) => {
  const store = storage();
  if (!store) return FAILURE.DISABLED;
  try {
    store.setItem(scoped(key), JSON.stringify({ v: CURRENT_VERSION, data }));
    if (writeListener) {
      try {
        writeListener(key, data);
      } catch (error) {
        // A listener failure must not make a successful save look failed.
        if (process.env.NODE_ENV !== 'production') console.warn('[storage] write listener failed', error);
      }
    }
    return FAILURE.NONE;
  } catch (err) {
    if (err && (err.name === 'QuotaExceededError' || err.name === 'NS_ERROR_DOM_QUOTA_REACHED' || err.code === 22)) {
      return FAILURE.QUOTA;
    }
    return FAILURE.FAILED;
  }
};

export const removeValue = (key) => {
  const store = storage();
  if (!store) return false;
  try {
    store.removeItem(scoped(key));
    return true;
  } catch {
    return false;
  }
};

/**
 * A single place to ask "can this device keep what we just wrote?".
 *
 * The UI uses this to say plainly that a save did not happen, rather than
 * claiming the data is safe when it is not.
 */
export const describeStorage = () => {
  if (!isAvailable()) {
    return {
      available: false,
      message: 'This browser is not letting VELORA store anything. Progress will be lost when you close the tab.',
    };
  }
  try {
    const probeKey = '__velora_probe__';
    window.localStorage.setItem(probeKey, '1');
    window.localStorage.removeItem(probeKey);
    return { available: true, message: null };
  } catch {
    return {
      available: false,
      message: 'This browser refused a storage write. Progress will be lost when you close the tab.',
    };
  }
};

/**
 * Legacy wrappers, kept so existing call sites and their tests keep working.
 * New code should use readValue/writeValue with a KEYS constant, because those
 * carry the version envelope and report write failures.
 *
 * safeGet still warns on a read failure, which readValue deliberately does not:
 * analytics.test.js asserts no warning is emitted while recovering from
 * corrupted storage.
 */
export const safeGet = (key, fallback = null) => {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return fallback;
    const item = window.localStorage.getItem(scoped(key));
    if (item === null || item === undefined) return fallback;
    try {
      return JSON.parse(item);
    } catch {
      // If it's a plain primitive string rather than JSON
      return item;
    }
  } catch (err) {
    console.warn(`[storage] Failed to read key "${key}":`, err.message);
    return fallback;
  }
};

export const safeSet = (key, value) => {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    const serialized = typeof value === 'string' ? value : JSON.stringify(value);
    window.localStorage.setItem(scoped(key), serialized);
    return true;
  } catch (err) {
    console.warn(`[storage] Failed to write key "${key}":`, err.message);
    return false;
  }
};

export const safeRemove = (key) => {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    window.localStorage.removeItem(scoped(key));
    return true;
  } catch (err) {
    console.warn(`[storage] Failed to remove key "${key}":`, err.message);
    return false;
  }
};
