import { backendEnabled, supabase } from '../backend/supabaseClient';
import { chatMessageSchema } from '../auth/schemas';
import { isMissingTableError, logOnce, markTableMissing, tableMissing } from '../backend/dataSync';
import { queueMindChat } from '../backend/accountSync';
import {
  KEYS,
  getStorageNamespace,
  listStoredKeys,
  readValue,
  removeValue,
  writeValue,
} from '../utils/storage';

/**
 * One conversation per account per Mind, in mind_chats — with a local cache
 * for the two cases where the database cannot be the only copy: a deployment
 * with no Supabase project, and a browser that is signed out mid-conversation.
 *
 * The browser sends `user_id` because the column is part of the row it upserts,
 * but the database is what decides: every policy on mind_chats compares user_id
 * with auth.uid(), so a forged id writes nothing and reads nothing.
 *
 * The rolling summary is a cache, not an authority: it lives in localStorage
 * keyed by Mind, because it only saves a model call and the transcript itself is
 * in the row. Losing it costs nothing but a little context.
 *
 * Two caps, for different reasons:
 *   MAX_STORED_MESSAGES  keeps a row small enough to load with the page.
 *   MAX_SENT_TURNS       is what the endpoint accepts as history; the server
 *                        slices again, so this is only about request size.
 */
export const MAX_STORED_MESSAGES = 200;
export const MAX_SENT_TURNS = 20;

const chatKey = (slug) => `${KEYS.MIND_CHAT_PREFIX}${slug}`;
const summaryKey = (slug) => `${KEYS.MIND_SUMMARY_PREFIX}${slug}`;

// Where conversations lived before they were registered keys. One unwrapped
// JSON array per Mind, with no account namespace.
const legacyChatKey = (slug) => `velora.mindchat.${slug}`;

/** Only what belongs in the database: no pending placeholder, no React state. */
const toStored = (messages) =>
  messages
    .filter((message) => (message.role === 'user' || message.role === 'assistant') && message.content)
    .map((message) => ({
      role: message.role,
      content: String(message.content).slice(0, 4000),
      ts: Number.isFinite(message.ts) ? message.ts : Date.now(),
      ...(message.grounded ? { grounded: message.grounded.slice(0, 12) } : {}),
      ...(message.sources ? { sources: message.sources.slice(0, 12) } : {}),
      ...(message.error ? { error: true } : {}),
    }))
    .slice(-MAX_STORED_MESSAGES);

/** Rows written by this build only; a message that does not match is dropped. */
const toRendered = (rows) => {
  if (!Array.isArray(rows)) return [];
  return rows
    .map((row) => chatMessageSchema.safeParse(row))
    .filter((result) => result.success)
    .map((result) => ({ ...result.data, pending: false }));
};

/* --------------------------------------------------------------- local --- */

function readLocal(slug) {
  const stored = toRendered(readValue(chatKey(slug), []));
  if (stored.length) return stored;

  // A browser that has never signed in may still hold the old dot-keyed copy.
  // A signed-in account must never read it: on a shared machine that is how one
  // person's conversation shows up in another person's account.
  if (getStorageNamespace()) return [];
  let legacy = [];
  try {
    legacy = toRendered(JSON.parse(window.localStorage.getItem(legacyChatKey(slug)) || '[]'));
  } catch {
    return [];
  }
  if (legacy.length) {
    // Copy it forward once so the next read is an ordinary namespaced read.
    writeValue(chatKey(slug), legacy);
    removeValue(legacyChatKey(slug));
  }
  return legacy;
}

function writeLocal(slug, messages) {
  // The account copy still exists when this fails, so a failed cache write is
  // not worth a sentence on screen.
  writeValue(chatKey(slug), toStored(messages));
}

/* ---------------------------------------------------------------- api --- */

export async function loadMindChat(slug, userId) {
  if (!backendEnabled || !userId) return readLocal(slug);
  if (tableMissing('mind_chats')) return readLocal(slug);

  const { data, error } = await supabase
    .from('mind_chats')
    .select('messages')
    .eq('mind_slug', slug)
    .maybeSingle();

  if (error) {
    if (isMissingTableError(error)) {
      markTableMissing('mind_chats');
      logOnce('mind_chats', '[minds] mind_chats table unavailable; history disabled.');
      return readLocal(slug);
    }
    if (process.env.NODE_ENV !== 'production') console.error('[minds] load failed', error);
    // A local copy is better than an empty page when the network is down.
    const local = readLocal(slug);
    if (local.length) return local;
    throw new Error('Your saved conversation could not be loaded.');
  }
  const rows = toRendered(data?.messages);
  if (rows.length) return rows;
  return readLocal(slug);
}

export async function saveMindChat(slug, userId, messages) {
  const stored = toStored(messages);
  if (stored.length === 0) return;

  // Always keep the local copy: it is what makes a reload instant and what
  // survives a failed write.
  writeLocal(slug, messages);

  if (!backendEnabled || !userId || tableMissing('mind_chats')) return;

  const { error } = await supabase.from('mind_chats').upsert(
    {
      user_id: userId,
      mind_slug: slug,
      messages: stored,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'user_id,mind_slug' }
  );
  if (error) {
    if (isMissingTableError(error)) {
      markTableMissing('mind_chats');
      logOnce('mind_chats', '[minds] mind_chats table unavailable; history disabled.');
      return;
    }
    if (process.env.NODE_ENV !== 'production') {
      console.error('[minds] save failed', error);
    }
    // The sentence on screen is already safe locally. The account copy is
    // retried from the outbox instead of being dropped.
    queueMindChat(slug, stored);
  }
}

export async function clearMindChat(slug, userId) {
  removeValue(chatKey(slug));
  removeValue(legacyChatKey(slug));
  if (!backendEnabled || !userId || tableMissing('mind_chats')) return;
  const { error } = await supabase.from('mind_chats').delete().eq('mind_slug', slug);
  if (error) {
    if (isMissingTableError(error)) {
      markTableMissing('mind_chats');
      logOnce('mind_chats', '[minds] mind_chats table unavailable; history disabled.');
    } else if (process.env.NODE_ENV !== 'production') {
      console.error('[minds] clear failed', error);
    }
  }
}

/**
 * The reader's recent conversations, newest first, for the browse page.
 * Returns [{ slug, messages, updatedAt }]. A failure is an empty list: this is
 * a convenience shelf, not the conversation itself.
 */
export async function listMindChats(userId) {
  const localSlugs = listStoredKeys()
    .filter((key) => key.startsWith(KEYS.MIND_CHAT_PREFIX))
    .map((key) => key.slice(KEYS.MIND_CHAT_PREFIX.length));
  const localEntries = localSlugs.map((slug) => {
    const messages = readLocal(slug);
    const last = messages[messages.length - 1];
    return { slug, messages, updatedAt: last?.ts || 0 };
  });

  if (!backendEnabled || !userId || tableMissing('mind_chats')) {
    return localEntries.sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 6);
  }

  const { data, error } = await supabase
    .from('mind_chats')
    .select('mind_slug, messages, updated_at')
    .order('updated_at', { ascending: false })
    .limit(6);

  if (error) {
    if (isMissingTableError(error)) {
      markTableMissing('mind_chats');
      logOnce('mind_chats', '[minds] mind_chats table unavailable; history disabled.');
    }
    return localEntries.sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 6);
  }

  const remote = (data || [])
    .map((row) => {
      const messages = toRendered(row.messages);
      return {
        slug: row.mind_slug,
        messages,
        updatedAt: row.updated_at ? Date.parse(row.updated_at) : messages[messages.length - 1]?.ts || 0,
      };
    })
    .filter((entry) => entry.slug && entry.messages.length > 0);

  // Prefer the fresher of the two copies for each Mind.
  const bySlug = new Map(localEntries.map((entry) => [entry.slug, entry]));
  for (const entry of remote) {
    const local = bySlug.get(entry.slug);
    if (!local || local.updatedAt <= entry.updatedAt) bySlug.set(entry.slug, entry);
  }
  return [...bySlug.values()].sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 6);
}

/* ------------------------------------------------------------- summary --- */

export function loadSummary(slug) {
  return String(readValue(summaryKey(slug), '') || '').slice(0, 2000);
}

export function saveSummary(slug, summary) {
  // It is a cache; a failure costs context, not the conversation.
  if (summary) writeValue(summaryKey(slug), summary.slice(0, 2000));
  else removeValue(summaryKey(slug));
}
