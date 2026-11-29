import { supabase, backendEnabled } from './supabaseClient';
import { BackendError, mapError } from './errors';
import {
  validateEmail,
  validateDisplayName,
  validateExplanation,
  validateTopicId,
  validateReason,
} from './validate';
import { validateConsentRecord, purposeById, confirmationMatches } from './dpdp';

/**
 * Every call VELORA makes to the server, in one file.
 *
 * The rules for this module:
 *  - No component talks to `supabase` directly. A screen that imports the client
 *    can forget a validation, and the failure then arrives as a PostgREST string
 *    in a toast.
 *  - Every call throws a BackendError, never a raw provider object, so a screen
 *    shows `error.message` and nothing else.
 *  - Nothing here runs when `backendEnabled` is false. The throw is a programming
 *    error, not a user-facing state: the UI is supposed to hide the account
 *    controls entirely in that build.
 *  - No call asks for or uses a service-role key. The session token of the
 *    signed-in person is the only authority, and Row Level Security decides what
 *    it can reach.
 */

function requireBackend() {
  if (!backendEnabled) {
    throw new BackendError('disabled', 'Accounts are not available in this build.');
  }
}

async function currentUserId() {
  const { data } = await supabase.auth.getSession();
  const id = data && data.session && data.session.user && data.session.user.id;
  if (!id) throw new BackendError('session', 'Sign in first.');
  return id;
}

/** The URL a magic link returns to: the app root, under the Pages subpath. */
const redirectTo = () => `${window.location.origin}${process.env.PUBLIC_URL || ''}/`;

export async function sendMagicLink(email) {
  requireBackend();
  if (!validateEmail(email)) {
    throw new BackendError('invalid', 'That email address does not look right.');
  }
  const { error } = await supabase.auth.signInWithOtp({
    email: email.trim(),
    options: { emailRedirectTo: redirectTo(), shouldCreateUser: true },
  });
  if (error) throw mapError(error);
}

export async function signOut() {
  requireBackend();
  const { error } = await supabase.auth.signOut();
  if (error) throw mapError(error);
}

export async function getSessionUser() {
  if (!backendEnabled) return null;
  try {
    const { data } = await supabase.auth.getSession();
    return (data && data.session && data.session.user) || null;
  } catch {
    return null;
  }
}

/** Returns an unsubscribe function, or a no-op when there is no backend. */
export function onAuthChange(callback) {
  if (!backendEnabled) return () => {};
  const { data } = supabase.auth.onAuthStateChange((_event, session) =>
    callback((session && session.user) || null),
  );
  return () => data.subscription.unsubscribe();
}

export async function saveDisplayName(name) {
  requireBackend();
  if (!validateDisplayName(name)) {
    throw new BackendError('invalid', 'Names need 2 to 30 characters.');
  }
  const id = await currentUserId();
  const { error } = await supabase
    .from('profiles')
    .upsert({ id, display_name: name.trim() }, { onConflict: 'id' });
  if (error) throw mapError(error);
}

export async function fetchProgress() {
  requireBackend();
  const { data, error } = await supabase
    .from('progress_events')
    .select('topic_id, kind, day')
    .limit(5000);
  if (error) throw mapError(error);
  return data || [];
}

/**
 * Writes the events the server does not have.
 *
 * Batched because a first sync can be a few hundred rows and PostgREST takes the
 * batch as one request. `ignoreDuplicates` makes the write idempotent, so a
 * retry after a timeout cannot fail on the rows that did land.
 */
export async function pushProgress(events) {
  requireBackend();
  if (!events.length) return 0;
  const user_id = await currentUserId();
  const rows = events
    .filter((event) => validateTopicId(event.topic_id))
    .map((event) => ({
      user_id,
      topic_id: event.topic_id,
      kind: event.kind,
      day: event.day,
    }));

  for (let index = 0; index < rows.length; index += 200) {
    const { error } = await supabase.from('progress_events').upsert(
      rows.slice(index, index + 200),
      { onConflict: 'user_id,topic_id,kind,day', ignoreDuplicates: true },
    );
    if (error) throw mapError(error);
  }
  return rows.length;
}

export async function submitExplanation(topicId, body) {
  requireBackend();
  if (!validateTopicId(topicId)) throw new BackendError('invalid', 'Unknown topic.');
  if (!validateExplanation(body)) {
    throw new BackendError(
      'invalid',
      'Explanations need 20 to 600 characters so they can be reviewed.',
    );
  }
  const user_id = await currentUserId();
  const { error } = await supabase
    .from('explanations')
    .insert({ user_id, topic_id: topicId, body: body.trim() });
  if (error) throw mapError(error);
}

export async function fetchApprovedExplanations(topicId) {
  requireBackend();
  if (!validateTopicId(topicId)) return [];
  const { data, error } = await supabase
    .from('explanations')
    .select('id, body, created_at')
    .eq('topic_id', topicId)
    .eq('status', 'approved')
    .order('created_at', { ascending: false })
    .limit(20);
  if (error) throw mapError(error);
  return data || [];
}

export async function reportExplanation(explanationId, reason) {
  requireBackend();
  if (!validateReason(reason)) {
    throw new BackendError('invalid', 'Give a short reason, 3 to 300 characters.');
  }
  const reporter_id = await currentUserId();
  const { error } = await supabase
    .from('reports')
    .insert({ explanation_id: explanationId, reporter_id, reason: reason.trim() });
  if (error) throw mapError(error);
}

/**
 * Consent, erasure and the s.12 export.
 *
 * `pushConsent` writes rows, never an update: the same purpose consented to
 * twice, or consented to and then withdrawn, is two rows with two timestamps.
 * That is what makes a withdrawal reviewable after the fact.
 */
export async function pushConsent(record, onlyPurposeIds = null) {
  requireBackend();
  const check = validateConsentRecord(record);
  if (!check.valid) {
    throw new BackendError('invalid', 'The consent record is incomplete or out of date.');
  }
  const user_id = await currentUserId();

  // A device clock can be ahead. The database refuses a future timestamp, and a
  // refused write would silently lose the record, so it is clamped here.
  const recordedAt = new Date(record.recordedAt);
  const recorded_at =
    recordedAt.getTime() > Date.now() ? new Date().toISOString() : recordedAt.toISOString();

  const wanted = Array.isArray(onlyPurposeIds) ? onlyPurposeIds.filter((id) => purposeById(id)) : null;
  const rows = record.purposes
    .filter((purpose) => purposeById(purpose.id))
    .filter((purpose) => !wanted || wanted.includes(purpose.id))
    .map((purpose) => ({
      user_id,
      policy_version: record.policyVersion,
      purpose: purpose.id,
      granted: purpose.granted === true,
      locale: record.locale,
      recorded_at,
    }));

  if (!rows.length) return 0;
  const { error } = await supabase.from('consent_events').insert(rows);
  if (error) throw mapError(error);
  return rows.length;
}

export async function fetchConsentHistory() {
  requireBackend();
  const { data, error } = await supabase
    .from('consent_events')
    .select('purpose, granted, locale, policy_version, recorded_at')
    .order('recorded_at', { ascending: false })
    .limit(100);
  if (error) throw mapError(error);
  return data || [];
}

export async function requestAccountDeletion() {
  requireBackend();
  const { data, error } = await supabase.rpc('request_account_deletion');
  if (error) throw mapError(error);
  const row = Array.isArray(data) ? data[0] : data;
  return { requestId: row ? row.request_id : null, scheduledFor: row ? row.scheduled_for : null };
}

export async function cancelAccountDeletion() {
  requireBackend();
  const { data, error } = await supabase.rpc('cancel_account_deletion');
  if (error) throw mapError(error);
  return data === true;
}

export async function fetchDeletionRequest() {
  requireBackend();
  const { data, error } = await supabase
    .from('deletion_requests')
    .select('scheduled_for, status, requested_at')
    .eq('status', 'pending')
    .order('requested_at', { ascending: false })
    .limit(1);
  if (error) throw mapError(error);
  const row = (data || [])[0];
  return row ? { scheduledFor: row.scheduled_for, requestedAt: row.requested_at } : null;
}

/** Every row this account holds, as one object. Server-side, scoped by auth.uid(). */
export async function exportMyData() {
  requireBackend();
  const { data, error } = await supabase.rpc('export_my_data');
  if (error) throw mapError(error);
  return data;
}

/**
 * A delete is only attempted for the exact phrase, checked here as well as in
 * the component: a caller that skips the screen does not skip the rule.
 */
export async function requestAccountDeletionConfirmed(typed) {
  if (!confirmationMatches(typed)) {
    throw new BackendError('invalid', 'Type the confirmation phrase exactly before deleting.');
  }
  return requestAccountDeletion();
}

export async function countApprovedExplanations() {
  requireBackend();
  const { count, error } = await supabase
    .from('explanations')
    .select('id', { count: 'exact', head: true })
    .eq('status', 'approved');
  if (error) throw mapError(error);
  return count || 0;
}
