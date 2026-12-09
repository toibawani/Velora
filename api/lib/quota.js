/**
 * The daily Minds allowance, read and spent through Postgres.
 *
 * The counter lives in public.minds_quota and is incremented only by
 * public.consume_minds_message(), which takes the user from auth.uid(). This
 * module calls that function with the caller's own access token, so no
 * service_role key exists anywhere in the request path: the database decides
 * who is asking.
 *
 * Every dependency that touches the network or the clock is injectable, so the
 * tests in src/minds/quota.test.js run in Node with no server and no Supabase.
 */

const CONSUME = 'consume_minds_message';
const STATE = 'minds_quota_state';

class QuotaError extends Error {
  constructor(code) {
    super(code);
    this.code = code;
  }
}

function endpoint(baseUrl, fn) {
  return `${String(baseUrl).replace(/\/+$/, '')}/rest/v1/rpc/${fn}`;
}

async function callRpc(fn, { baseUrl, anonKey, token, fetchImpl, signal, body }) {
  if (!baseUrl || !anonKey || !token) throw new QuotaError('not_configured');
  let response;
  try {
    response = await fetchImpl(endpoint(baseUrl, fn), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: anonKey,
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body || {}),
      signal,
    });
  } catch (error) {
    if (error?.name === 'AbortError') throw error;
    throw new QuotaError('unreachable');
  }
  if (!response.ok) throw new QuotaError(response.status === 401 ? 'unauthorized' : 'unavailable');
  let rows;
  try {
    rows = await response.json();
  } catch {
    throw new QuotaError('unavailable');
  }
  if (!Array.isArray(rows) || !rows.length) throw new QuotaError('unavailable');
  return rows[0];
}

const shaped = (row) => ({
  used: Number(row.used),
  limit: Number(row.daily_limit),
  resetAt: row.reset_at,
});

/** Spend one message. Never throws for an exhausted allowance: that is a result. */
async function consumeQuota({ baseUrl, anonKey, token, fetchImpl = fetch, signal, userCap, globalCap }) {
  const caps = {};
  if (userCap != null) caps.p_user_cap = Number(userCap);
  if (globalCap != null) caps.p_global_cap = Number(globalCap);
  const row = await callRpc(CONSUME, { baseUrl, anonKey, token, fetchImpl, signal, body: caps });
  const quota = shaped(row);
  if (!row.consumed) return { allowed: false, ...quota };
  return { allowed: true, ...quota };
}

/** Read the counter without spending anything. */
async function readQuota({ baseUrl, anonKey, token, fetchImpl = fetch, signal }) {
  const row = await callRpc(STATE, { baseUrl, anonKey, token, fetchImpl, signal });
  return shaped(row);
}

module.exports = { consumeQuota, readQuota, QuotaError };
