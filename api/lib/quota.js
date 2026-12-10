/**
 * The daily Minds allowance, read and spent through Postgres.
 *
 * The counter lives in public.minds_quota and is incremented only by
 * public.consume_minds_message(). This module calls that function with the
 * server's service role key and the verified user id, so no client can call it
 * directly and no client can choose the caps: both are server-side.
 *
 * readQuota still uses the caller's own token, because the UI reads its own
 * counter directly and never spends through this module.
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

async function callRpc(fn, { baseUrl, key, token, fetchImpl, signal, body }) {
  // `key` is the apikey/bearer used for this call. For consume this is the
  // service role key; for read this is the anon key with the user's token.
  const authToken = token || key;
  if (!baseUrl || !key || !authToken) throw new QuotaError('not_configured');
  let response;
  try {
    response = await fetchImpl(endpoint(baseUrl, fn), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: key,
        Authorization: `Bearer ${authToken}`,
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
async function consumeQuota({ baseUrl, serviceKey, userId, fetchImpl = fetch, signal, userCap, globalCap }) {
  if (!baseUrl || !serviceKey || !userId) throw new QuotaError('not_configured');
  const body = { p_user_id: userId };
  if (userCap != null) body.p_user_cap = Number(userCap);
  if (globalCap != null) body.p_global_cap = Number(globalCap);
  const row = await callRpc(CONSUME, { baseUrl, key: serviceKey, token: serviceKey, fetchImpl, signal, body });
  const quota = shaped(row);
  if (!row.consumed) return { allowed: false, ...quota };
  return { allowed: true, ...quota };
}

/** Read the counter without spending anything. */
async function readQuota({ baseUrl, anonKey, token, fetchImpl = fetch, signal }) {
  const row = await callRpc(STATE, { baseUrl, key: anonKey, token, fetchImpl, signal });
  return shaped(row);
}

module.exports = { consumeQuota, readQuota, QuotaError };