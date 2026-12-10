/**
 * The one optional question after a reader's first completed topic.
 *
 * It is offered once, can be dismissed without an answer, and never blocks the
 * lesson. The answer is kept locally first, then written to the feedback table
 * if that table exists; a missing table costs the remote copy, not the answer.
 */
import { KEYS, readValue, writeValue, removeValue } from './storage';
import { backendEnabled, supabase } from '../backend/supabaseClient';
import { isMissingTableError, logOnce, markTableMissing, tableMissing } from '../backend/dataSync';

export const FEEDBACK_MAX = 1000;

export const isFirstTopicQuestionPending = () =>
  Boolean(readValue(KEYS.FIRST_TOPIC_QUESTION_PENDING, false)) &&
  !readValue(KEYS.FIRST_TOPIC_FEEDBACK, null);

export const dismissFirstTopicQuestion = () => {
  removeValue(KEYS.FIRST_TOPIC_QUESTION_PENDING);
  writeValue(KEYS.FIRST_TOPIC_FEEDBACK, { dismissed: true, at: new Date().toISOString() });
};

export const getFirstTopicFeedback = () => readValue(KEYS.FIRST_TOPIC_FEEDBACK, null);

/** Stores the answer locally and best-effort in the feedback table. */
export async function submitFirstTopicFeedback(body) {
  const text = String(body || '').trim().slice(0, FEEDBACK_MAX);
  if (!text) return { ok: false, remote: false };

  writeValue(KEYS.FIRST_TOPIC_FEEDBACK, { body: text, at: new Date().toISOString() });
  removeValue(KEYS.FIRST_TOPIC_QUESTION_PENDING);

  if (!backendEnabled || !supabase) return { ok: true, remote: false };
  if (tableMissing('feedback')) return { ok: true, remote: false };

  let userId = null;
  try {
    const { data } = await supabase.auth.getSession();
    userId = data?.session?.user?.id || null;
  } catch {
    userId = null;
  }
  if (!userId) return { ok: true, remote: false };

  const { error } = await supabase.from('feedback').insert({ user_id: userId, body: text });
  if (error) {
    if (isMissingTableError(error)) {
      markTableMissing('feedback');
      logOnce('feedback', '[feedback] table unavailable; answer kept on this device.');
    } else {
      logOnce(`feedback:${error.code || error.message}`, '[feedback] could not be sent; kept on this device.');
    }
    return { ok: true, remote: false };
  }
  return { ok: true, remote: true };
}
