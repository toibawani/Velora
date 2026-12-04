/**
 * The only two variables the browser can see, and the only two it can report.
 *
 * The server keeps SUPABASE_SERVICE_ROLE_KEY and the AI key; a browser build
 * has no way to read them and must not pretend to. This answers one question —
 * "can this build sign anyone in?" — without ever exposing a value.
 *
 * The values are read when this is called, not when the module loads, so a test
 * can set them per case and nothing depends on import order.
 */

const looksLikeUrl = (value) => {
  if (!value) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

/** Empty or unusable names, in the order they appear in .env.example. */
export const missingBrowserConfig = () => {
  const url = process.env.REACT_APP_SUPABASE_URL;
  const key = process.env.REACT_APP_SUPABASE_ANON_KEY;

  const missing = [];
  if (!url) missing.push('REACT_APP_SUPABASE_URL');
  else if (!looksLikeUrl(url)) missing.push('REACT_APP_SUPABASE_URL (not a valid URL)');
  if (!key) missing.push('REACT_APP_SUPABASE_ANON_KEY');
  return missing;
};
