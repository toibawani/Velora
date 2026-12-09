const {
  bearer,
  rateLimit,
  costCap,
  claimIdempotency,
  corsHeaders,
  blockedOrigin,
  configured,
} = require('./auth');

describe('auth lib', () => {
  test('bearer extracts token', () => {
    expect(bearer({ headers: { authorization: 'Bearer abc' } })).toBe('abc');
    expect(bearer({ headers: {} })).toBe('');
  });

  test('rateLimit limits per user', () => {
    const req = { headers: {}, socket: { remoteAddress: '1.2.3.4' } };
    let r;
    for (let i = 0; i < 3; i++) r = rateLimit(req, 'u1', { userMax: 2, ipMax: 10, windowMs: 60000 });
    expect(r.limited).toBe(true);
  });

  test('costCap returns limited after cap', () => {
    process.env.MINDS_DAILY_CAP = '1';
    process.env.MINDS_HOURLY_CAP = '1';
    const r1 = costCap('cu');
    const r2 = costCap('cu');
    expect(r1.limited).toBe(false);
    expect(r2.limited).toBe(true);
    delete process.env.MINDS_DAILY_CAP;
    delete process.env.MINDS_HOURLY_CAP;
  });

  test('claimIdempotency dedups', () => {
    expect(claimIdempotency('u', 'key1')).toBe(true);
    expect(claimIdempotency('u', 'key1')).toBe(false);
    expect(claimIdempotency('u', '')).toBe(true);
  });

  test('corsHeaders allows loopback in dev', () => {
    process.env.NODE_ENV = 'development';
    const h = corsHeaders({ headers: { origin: 'http://localhost:3000' } });
    expect(h['Access-Control-Allow-Origin']).toBe('http://localhost:3000');
    delete process.env.NODE_ENV;
  });

  test('blockedOrigin', () => {
    process.env.NODE_ENV = 'production';
    expect(blockedOrigin({ headers: { origin: 'https://evil.example' } })).toBe(true);
    expect(blockedOrigin({ headers: {} })).toBe(false);
    delete process.env.NODE_ENV;
  });

  test('configured reflects env', () => {
    delete process.env.SUPABASE_URL;
    delete process.env.SUPABASE_ANON_KEY;
    expect(configured()).toBe(false);
  });
});