const { requestSchema } = require('./languages-chat');
const { requireUser, rateLimit, costCap, claimIdempotency } = require('./lib/auth');
const { consumeQuota } = require('./lib/quota');
const { streamChat } = require('./lib/model');
const { getConfig } = require('./lib/config');
const handler = require('./languages-chat');

jest.mock('./lib/auth', () => {
  const actual = jest.requireActual('./lib/auth');
  return {
    ...actual,
    requireUser: jest.fn(),
    rateLimit: jest.fn(),
    costCap: jest.fn(),
    claimIdempotency: jest.fn(),
    releaseIdempotency: jest.fn(),
  };
});

jest.mock('./lib/quota', () => ({ consumeQuota: jest.fn() }));
jest.mock('./lib/model', () => ({ streamChat: jest.fn(), completeText: jest.fn() }));
jest.mock('./lib/config', () => ({ getConfig: jest.fn() }));

function fakeRes() {
  const res = {
    statusCode: 200,
    headers: {},
    writableEnded: false,
    body: '',
    setHeader(key, value) { this.headers[key.toLowerCase()] = value; },
    writeHead(status, headers = {}) {
      this.statusCode = status;
      Object.entries(headers).forEach(([key, value]) => this.setHeader(key, value));
      return this;
    },
    write(chunk) { this.body += chunk; return true; },
    end(chunk) { if (chunk) this.body += chunk; this.writableEnded = true; },
  };
  return res;
}

const baseReq = (body) => ({
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body,
});

beforeEach(() => {
  jest.clearAllMocks();
  requireUser.mockResolvedValue({ user: { id: 'user-1' } });
  rateLimit.mockReturnValue({ limited: false, retryAfter: 0 });
  costCap.mockReturnValue({ limited: false, retryAfter: 0 });
  claimIdempotency.mockReturnValue(true);
  getConfig.mockReturnValue({ apiKey: 'test-key', maxOutputTokens: 100 });
});

describe('languages-chat requestSchema', () => {
  const valid = { language: 'persian', level: 'A1', message: 'hello' };

  test('accepts a valid request', () => {
    expect(requestSchema.safeParse(valid).success).toBe(true);
  });

  test('rejects a bad level and oversized message', () => {
    expect(requestSchema.safeParse({ ...valid, level: 'Z9' }).success).toBe(false);
    expect(requestSchema.safeParse({ ...valid, message: 'a'.repeat(2501) }).success).toBe(false);
  });

  test('rejects unknown keys and too much history', () => {
    expect(requestSchema.safeParse({ ...valid, extra: true }).success).toBe(false);
    const history = Array.from({ length: 21 }, () => ({ role: 'user', content: 'hi' }));
    expect(requestSchema.safeParse({ ...valid, history }).success).toBe(false);
  });
});

describe('languages-chat handler guards', () => {
  test('kill switch refuses before quota or model', async () => {
    process.env.LANG_BOT_ENABLED = 'false';
    const res = fakeRes();
    await handler(baseReq({ language: 'persian', level: 'A1', message: 'hi' }), res);
    delete process.env.LANG_BOT_ENABLED;
    expect(res.statusCode).toBe(503);
    expect(JSON.parse(res.body).code).toBe('disabled');
    expect(consumeQuota).not.toHaveBeenCalled();
    expect(streamChat).not.toHaveBeenCalled();
  });

  test('oversized body is refused before auth or model', async () => {
    const res = fakeRes();
    const req = baseReq('a'.repeat(70 * 1024));
    await handler(req, res);
    expect(res.statusCode).toBe(413);
    expect(streamChat).not.toHaveBeenCalled();
  });

  test('an exhausted quota is refused before the model is called', async () => {
    consumeQuota.mockResolvedValue({
      allowed: false,
      used: 40,
      limit: 40,
      resetAt: new Date(Date.now() + 60000).toISOString(),
    });
    const res = fakeRes();
    await handler(baseReq({ language: 'persian', level: 'A1', message: 'hi' }), res);
    expect(res.statusCode).toBe(429);
    expect(JSON.parse(res.body).code).toBe('quota_exhausted');
    expect(consumeQuota).toHaveBeenCalledTimes(1);
    expect(consumeQuota.mock.calls[0][0].userId).toBe('user-1');
    expect(streamChat).not.toHaveBeenCalled();
    expect(claimIdempotency).not.toHaveBeenCalled();
  });
});
