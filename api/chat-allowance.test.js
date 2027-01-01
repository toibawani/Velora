/**
 * What costs a reader one of today's messages, and what must not.
 */
const mockConsume = jest.fn();
const mockStream = jest.fn();

jest.mock('./lib/quota', () => ({ consumeQuota: (...args) => mockConsume(...args) }));
jest.mock('./lib/model', () => ({
  streamChat: (...args) => mockStream(...args),
  completeText: jest.fn(async () => ''),
}));
jest.mock('./lib/auth', () => ({
  ...jest.requireActual('./lib/auth'),
  requireUser: async () => ({ user: { id: 'reader-1' } }),
}));

const minds = require('./minds-chat');
const languages = require('./languages-chat');

const call = async (handler, body, key) => {
  const res = {
    statusCode: 0,
    headersSent: false,
    writableEnded: false,
    setHeader() {},
    on() {},
    write() {},
    writeHead(status) {
      this.statusCode = status;
      this.headersSent = true;
    },
    end() {
      this.writableEnded = true;
    },
  };
  await handler({ method: 'POST', headers: { 'idempotency-key': key }, socket: {}, body }, res);
  return res.statusCode;
};

beforeAll(() => {
  process.env.ANTHROPIC_API_KEY = 'test-key-not-real';
  jest.spyOn(console, 'log').mockImplementation(() => {});
  jest.spyOn(console, 'info').mockImplementation(() => {});
  jest.spyOn(console, 'error').mockImplementation(() => {});
});

beforeEach(() => {
  mockConsume.mockReset().mockResolvedValue({ allowed: false, resetAt: new Date().toISOString() });
});

test('an unknown Mind spends nothing', async () => {
  // The status is not asserted: Jest cannot run the roster's dynamic import.
  await call(minds, { slug: 'nobody', message: 'hi' }, 'key-unknown-1');
  expect(mockConsume).not.toHaveBeenCalled();
});

test('a refused message can be retried with the same key', async () => {
  const body = { language: 'Persian', level: 'A0', message: 'hi' };
  expect(await call(languages, body, 'key-retry-001')).toBe(429);
  expect(await call(languages, body, 'key-retry-001')).toBe(429);
});

test('the language partner spends the database allowance', async () => {
  await call(languages, { language: 'Persian', level: 'A0', message: 'hi' }, 'key-spend-001');
  expect(mockConsume).toHaveBeenCalledWith(expect.objectContaining({ userId: 'reader-1' }));
  expect(mockStream).not.toHaveBeenCalled();
});

test('an oversized body is refused before it is validated', async () => {
  const body = { slug: 'plato', message: 'x'.repeat(200000) };
  expect(await call(minds, body, 'key-large-001')).toBe(413);
});
