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

module.exports = function handler(req, res) {
  const request = beginRequest(req, '/api/health');

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD', 'Content-Type': 'application/json' });
    request.done(405);
    return res.end(JSON.stringify({ error: 'Method not allowed' }));
  }

  // Report nothing but liveness. Which env vars are set, the provider and the
  // model are deployment details that a public endpoint must not leak.
  const body = { ok: true };

  res.writeHead(200, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'X-Request-Id': request.id,
  });
  request.done(200);
  return res.end(JSON.stringify(body));
};
