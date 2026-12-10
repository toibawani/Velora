const handler = require('./health');

function mockRes() {
  const res = { statusCode: 200, headers: {}, body: '' };
  res.writeHead = (code, headers) => { res.statusCode = code; Object.assign(res.headers, headers || {}); };
  res.end = (b) => { res.body = b; };
  return res;
}

describe('health', () => {
  test('GET returns { ok: true } only', () => {
    const req = { method: 'GET', headers: {} };
    const res = mockRes();
    handler(req, res);
    expect(res.statusCode).toBe(200);
    expect(JSON.parse(res.body)).toEqual({ ok: true });
    expect(res.body).not.toMatch(/supabase|anthropic|model|key/i);
  });
  test('HEAD returns 200', () => {
    const req = { method: 'HEAD', headers: {} };
    const res = mockRes();
    handler(req, res);
    expect(res.statusCode).toBe(200);
  });
  test('POST returns 405', () => {
    const req = { method: 'POST', headers: {} };
    const res = mockRes();
    handler(req, res);
    expect(res.statusCode).toBe(405);
  });
});