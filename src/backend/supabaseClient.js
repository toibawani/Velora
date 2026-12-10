import { createClient } from '@supabase/supabase-js';

/**
 * The only place a Supabase client is created.
 *
 * Both values are public by design: the project URL and the publishable
 * ("anon") key. Row Level Security, not the key, decides what a request can
 * read. The service role key is never read here and must never appear in a
 * REACT_APP_ variable; it exists only inside the delete-account Edge Function.
 *
 * The PKCE flow is used for both the OAuth redirect and the email links. Tokens
 * stay in this browser's session and are refreshed by the SDK; no custom
 * session, cookie or token handling exists in this project.
 */
const url = process.env.REACT_APP_SUPABASE_URL;
const key = process.env.REACT_APP_SUPABASE_ANON_KEY;

const isValidUrl = (value) => {
  if (!value || typeof value !== 'string') return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

export const backendEnabled = Boolean(url && key && isValidUrl(url));

/**
 * The project host, for messages that must name what is unreachable.
 *
 * A host is public — it is in every request the browser makes — and naming it
 * is what turns "something went wrong" into "this project no longer exists".
 * The key is never exported from here.
 */
export const supabaseProjectHost = backendEnabled ? new URL(url).host : '';

export const supabase = backendEnabled
  ? createClient(url, key, {
      auth: {
        flowType: 'pkce',
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

/**
 * The current access token, for the one place that needs it by hand: the
 * Authorization header on /api/minds-chat and /api/delete-account.
 *
 * getSession refreshes an expired token before answering, so a request made
 * after a long pause is not sent with a dead token. Returns '' when nobody is
 * signed in.
 */
export async function getAccessToken() {
  if (!backendEnabled) return '';
  const { data, error } = await supabase.auth.getSession();
  if (error) return '';
  return data.session?.access_token || '';
}
