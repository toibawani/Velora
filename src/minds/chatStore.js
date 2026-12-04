import { backendEnabled, supabase } from '../backend/supabaseClient';
import { chatMessageSchema } from '../auth/schemas';

/**
 * One conversation per account per Mind, in mind_chats.
 *
 * The browser sends `user_id` because the column is part of the row it upserts,
 * but the database is what decides: every policy on mind_chats compares
 * user_id with auth.uid(), so a forged id writes nothing and reads nothing.
 * There is no localStorage fallback — a chat that only exists on one device is
 * the thing accounts were introduced to fix.
 *
 * Two caps, for different reasons:
 *   MAX_STORED_MESSAGES  keeps a row small enough to load with the page.
 *   MAX_SENT_TURNS       is what the endpoint accepts as history; the server
 *                        slices again, so this is only about the request size.
 */
export const MAX_STORED_MESSAGES = 200;
export const MAX_SENT_TURNS = 12;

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

export async function loadMindChat(slug) {
  if (!backendEnabled) return [];
  const { data, error } = await supabase
    .from('mind_chats')
    .select('messages')
    .eq('mind_slug', slug)
    .maybeSingle();
  if (error) {
    if (process.env.NODE_ENV !== 'production') console.error('[minds] load failed', error);
    throw new Error('Your saved conversation could not be loaded.');
  }
  return toRendered(data?.messages);
}

export async function saveMindChat(slug, userId, messages) {
  if (!backendEnabled || !userId) return;
  const stored = toStored(messages);
  if (stored.length === 0) return;
  const { error } = await supabase.from('mind_chats').upsert(
    {
      user_id: userId,
      mind_slug: slug,
      messages: stored,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'user_id,mind_slug' }
  );
  if (error && process.env.NODE_ENV !== 'production') {
    console.error('[minds] save failed', error);
  }
}

export async function clearMindChat(slug) {
  if (!backendEnabled) return;
  const { error } = await supabase.from('mind_chats').delete().eq('mind_slug', slug);
  if (error && process.env.NODE_ENV !== 'production') {
    console.error('[minds] clear failed', error);
  }
}
