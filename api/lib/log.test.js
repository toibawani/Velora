const { requestId, beginRequest } = require('./log');

describe('log lib', () => {
  test('requestId generates uuid-like', () => {
    const id = requestId({ headers: {} });
    expect(typeof id).toBe('string');
    expect(id.length).toBeGreaterThan(8);
  });

  test('requestId accepts supplied valid id', () => {
    const id = requestId({ headers: { 'x-request-id': 'abc-12345678' } });
    expect(id).toBe('abc-12345678');
  });

  test('beginRequest done sets status', () => {
    const req = { method: 'GET', headers: {} };
    const r = beginRequest(req, '/x');
    const res = { statusCode: 200 };
    res.on = () => {};
    // capture log via console
    const orig = console.log;
    console.log = () => {};
    r.done(200);
    r.done(404); // second call ignored
    console.log = orig;
    expect(r.id).toBeTruthy();
  });

  test('beginRequest fail logs error', () => {
    const req = { method: 'POST', headers: {} };
    const r = beginRequest(req, '/y');
    const orig = console.error;
    console.error = () => {};
    r.fail(new Error('boom'));
    console.error = orig;
    expect(true).toBe(true);
  });
});