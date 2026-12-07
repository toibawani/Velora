/**
 * GET /api/health — is this deployment configured, and nothing more.
 *
 * It reports presence as booleans and never a value: not the project ref, not a
 * key prefix, not the model name if that would identify the account. That is
 * enough for an uptime check or a five-second triage ("is the key missing, or
 * is the model refusing?") and useless to anyone who finds it.
 *
 * It deliberately does not call Supabase or Anthropic. A health check that
 * spends money or fails when a third party is slow is a health check that wakes
 * somebody up for the wrong reason; the 5xx rate in the logs is the real signal.
 */

const { beginRequest } = require('./lib/log');
const { getConfig } = require('./lib/config');

const present = (value) => Boolean(String(value || '').trim());

module.exports = function handler(req, res) {
  const request = beginRequest(req, '/api/health');

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD', 'Content-Type': 'application/json' });
    request.done(405);
    return res.end(JSON.stringify({ error: 'Method not allowed' }));
  }

  const config = getConfig();
  const body = {
    ok: true,
    // Names only. A false is the action: set that variable on the host.
    env: {
      supabaseUrl: present(process.env.SUPABASE_URL || process.env.REACT_APP_SUPABASE_URL),
      supabaseAnonKey: present(
        process.env.SUPABASE_ANON_KEY || process.env.REACT_APP_SUPABASE_ANON_KEY
      ),
      supabaseServiceRoleKey: present(process.env.SUPABASE_SERVICE_ROLE_KEY),
      modelKey: present(config.apiKey),
      allowedOrigin: present(process.env.MINDS_ALLOWED_ORIGIN),
    },
    provider: config.provider,
  };

  res.writeHead(200, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'X-Request-Id': request.id,
  });
  request.done(200);
  return res.end(JSON.stringify(body));
};
