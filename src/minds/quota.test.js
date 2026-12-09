/**
 * The quota client, with the network replaced.
 *
 * These run in Node with no server: fetch is a stub, so what is tested is the
 * decision — allowed, exhausted, unreachable, unauthenticated — and the exact
 * request that reaches Postgres.
 */
const { consumeQuota, readQuota, QuotaError } = require('../../api/lib/quota');

const base = {
  baseUrl: 'https://example.supabase.co',
  serviceKey: 'service-role-key',
  userId: 'user-1',
  anonKey: 'anon-key',
  token: 'user-token',
};

const respond = (status, body) => jest.fn(async () => ({
  ok: status >= 200 && status < 300,
  status,
  json: async () => body,
}));

const row = (consumed, used, limit = 40) => [{
  consumed,
  used,
  daily_limit: limit,
  reset_at: '2026-12-08T00:00:00+00:00',
}];

test('consuming calls the function with the service key and the user id', async () => {
  const fetchImpl = respond(200, row(true, 7));
  const result = await consumeQuota({ ...base, fetchImpl });

  expect(result).toEqual({
    allowed: true,
    used: 7,
    limit: 40,
    resetAt: '2026-12-08T00:00:00+00:00',
  });
  const [url, options] = fetchImpl.mock.calls[0];
  expect(url).toBe('https://example.supabase.co/rest/v1/rpc/consume_minds_message');
  expect(options.headers.Authorization).toBe('Bearer service-role-key');
  expect(options.headers.apikey).toBe('service-role-key');
  const body = JSON.parse(options.body);
  expect(body.p_user_id).toBe('user-1');
});

test('an exhausted allowance is a result, not an error', async () => {
  const result = await consumeQuota({ ...base, fetchImpl: respond(200, row(false, 40)) });
  expect(result.allowed).toBe(false);
  expect(result.used).toBe(40);
  expect(result.limit).toBe(40);
});

test('reading does not spend', async () => {
  const fetchImpl = respond(200, row(true, 12));
  const result = await readQuota({ baseUrl: base.baseUrl, anonKey: base.anonKey, token: base.token, fetchImpl });
  expect(result.used).toBe(12);
  expect(fetchImpl.mock.calls[0][0]).toMatch(/minds_quota_state$/);
});

test('a 401 from Postgres is reported as unauthorized', async () => {
  await expect(consumeQuota({ ...base, fetchImpl: respond(401, {}) })).rejects.toMatchObject({
    code: 'unauthorized',
  });
});

test('a 500 is reported as unavailable, with no upstream detail', async () => {
  const error = await consumeQuota({ ...base, fetchImpl: respond(500, { message: 'pg exploded' }) })
    .catch((caught) => caught);
  expect(error).toBeInstanceOf(QuotaError);
  expect(error.code).toBe('unavailable');
  expect(error.message).not.toMatch(/exploded/);
});

test('a dropped connection is unreachable', async () => {
  await expect(
    consumeQuota({ ...base, fetchImpl: async () => { throw new Error('ECONNRESET'); } })
  ).rejects.toMatchObject({ code: 'unreachable' });
});

test('a missing service key never reaches the network', async () => {
  const fetchImpl = jest.fn();
  await expect(consumeQuota({ ...base, serviceKey: '', fetchImpl })).rejects.toMatchObject({
    code: 'not_configured',
  });
  expect(fetchImpl).not.toHaveBeenCalled();
});

test('an empty result is unavailable rather than a silent zero', async () => {
  await expect(consumeQuota({ ...base, fetchImpl: respond(200, []) })).rejects.toMatchObject({
    code: 'unavailable',
  });
});
