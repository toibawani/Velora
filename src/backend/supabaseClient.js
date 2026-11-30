import { createClient } from '@supabase/supabase-js';

const url = (process.env.REACT_APP_SUPABASE_URL || '').trim();
const key = (process.env.REACT_APP_SUPABASE_ANON_KEY || '').trim();

function build() {
  if (!url || !key) return null;
  // A publishable key that is truncated, or a URL that parses but has no host,
  // is not a configuration: it is a half-set secret. Returning null here is the
  // difference between the signed-out app and a blank page, because
  // createClient() throws on a bad URL and that throw happens at module load,
  // before any error boundary exists. The deployed site hit exactly that.
  if (key.length < 20) return null;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    const host = parsed.hostname;
    if (!host) return null;
    // A host with no dot is a mistake in a deployment and a normal thing in
    // local development, so localhost stays allowed.
    if (host !== 'localhost' && !host.includes('.')) return null;
    return createClient(url, key, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    });
  } catch (e) {
    return null;
  }
}

export const supabase = build();
export const backendEnabled = supabase !== null;