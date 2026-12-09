const { consumeQuota, readQuota, QuotaError } = require('./quota');

describe('quota lib', () => {
  const base = { baseUrl: 'https://example.supabase.co', serviceKey: 'svc', userId: 'u1' };
  test('unreachable throws unreachable', async () => {
    const fetchImpl = jest.fn(async () => { throw new Error('net'); });
    await expect(consumeQuota({ ...base, fetchImpl })).rejects.toThrow(QuotaError);
    try { await consumeQuota({ ...base, fetchImpl }); } catch (e) { expect(e.code).toBe('unreachable'); }
  });
  test('missing config throws not_configured', async () => {
    try { await consumeQuota({ baseUrl: '', serviceKey: 'a', userId: 'u', fetchImpl: jest.fn() }); } catch (e) { expect(e.code).toBe('not_configured'); return; }
    throw new Error('expected throw');
  });
  test('401 maps to unauthorized', async () => {
    const fetchImpl = jest.fn(async () => ({ ok: false, status: 401, json: async () => ({}) }));
    try { await consumeQuota({ ...base, fetchImpl }); } catch (e) { expect(e.code).toBe('unauthorized'); }
  });
  test('readQuota calls state rpc', async () => {
    const fetchImpl = jest.fn(async () => ({ ok: true, status: 200, json: async () => [{ used: 5, daily_limit: 40, reset_at: '2026-12-09T00:00:00Z' }] }));
    const r = await readQuota({ baseUrl: base.baseUrl, anonKey: 'anon', token: 'tok', fetchImpl });
    expect(r.used).toBe(5);
    expect(fetchImpl.mock.calls[0][0]).toMatch(/minds_quota_state$/);
  });
});