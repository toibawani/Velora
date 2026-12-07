/**
 * One JSON line per request, with an id that ties the lines together.
 *
 * What is deliberately absent: bearer tokens, API keys, email addresses and
 * message content. A log is copied into dashboards, pasted into issues and kept
 * after the account it describes is deleted, so it carries the smallest amount
 * of information that can answer "what happened to this request".
 *
 * The host captures stdout; there is no paid logging service and no transport
 * here. docs/RUNBOOK.md says where to read these lines.
 */

const { randomUUID } = require('crypto');

function requestId(req) {
  const supplied = req.headers['x-request-id'];
  if (typeof supplied === 'string' && /^[\w.-]{8,128}$/.test(supplied)) return supplied;
  return randomUUID();
}

/**
 * Write one structured line. `fields` must never contain user content; the
 * helpers below only pass ids, status codes and durations.
 */
function logLine(level, event, fields = {}) {
  const line = JSON.stringify({
    ts: new Date().toISOString(),
    level,
    event,
    ...fields,
  });
  if (level === 'error') console.error(line);
  else console.log(line);
}

/**
 * Starts a request. Returns { id, done(status, extra) }. `done` is safe to call
 * once; a second call would double-count a request in any log query.
 */
function beginRequest(req, route) {
  const id = requestId(req);
  const started = Date.now();
  let finished = false;
  return {
    id,
    done(status, extra = {}) {
      if (finished) return;
      finished = true;
      logLine(status >= 500 ? 'error' : 'info', 'request', {
        requestId: id,
        route,
        method: req.method,
        status,
        durationMs: Date.now() - started,
        ...extra,
      });
    },
    fail(error, extra = {}) {
      if (finished) return;
      finished = true;
      logLine('error', 'request_failed', {
        requestId: id,
        route,
        method: req.method,
        durationMs: Date.now() - started,
        // The message, not the stack: a stack can contain a URL with a key in
        // a query string, and the message is what a runbook can act on.
        error: String(error?.message || error || 'unknown').slice(0, 300),
        ...extra,
      });
    },
  };
}

module.exports = { beginRequest, logLine, requestId };
