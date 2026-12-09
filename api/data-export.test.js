const handler = require('./data-export');

function mockRes() {
  const res = { statusCode: 200, headers: {}, body: '' };
  res.setHeader = (k, v) => { res.headers[k] = v; };
  res.writeHead = (code, headers) => { res.statusCode = code; Object.assign(res.headers, headers || {}); };
  res.end = (b) => { res.body = b; };
  res.on = () => {};
  return res;
}

describe('data-export', () => {
  test('OPTIONS returns 204', async () => {
    const req = { method: 'OPTIONS', headers: {} };
    const res = mockRes();
    await handler(req, res);
    expect(res.statusCode).toBe(204);
  });

  test('missing config returns 503', async () => {
    delete process.env.SUPABASE_URL;
    delete process.env.SUPABASE_ANON_KEY;
    const req = { method: 'POST', headers: {} };
    const res = mockRes();
    await handler(req, res);
    expect(res.statusCode).toBe(503);
  });

  test('TABLE_OWNERS exported', () => {
    expect(handler.TABLE_OWNERS.profiles).toBe('id');
  });
});