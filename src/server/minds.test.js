/**
 * The server-side guards, tested without a network or a provider key.
 *
 * These are the pieces a silent regression would cost money with: the daily
 * and hourly ceilings, the per-message idempotency key, retry policy before the
 * first streamed byte, and the promise that a stream is never retried once it
 * has started.
 */

// jsdom does not install the encoding globals the Node runtime provides. The
// API itself always runs in Node, so supplying the real implementations here
// tests the production code path rather than a stub of it.
const util = require('util');
global.TextEncoder = global.TextEncoder || util.TextEncoder;
global.TextDecoder = global.TextDecoder || util.TextDecoder;

const { costCap, claimIdempotency } = require('../../api/lib/auth');
const { streamChat } = require('../../api/lib/model');

const encoder = new TextEncoder();

const sseBody = (chunks) => {
  const queue = chunks.map((chunk) => encoder.encode(chunk));
  return {
    getReader: () => ({
      read: async () => (queue.length ? { done: false, value: queue.shift() } : { done: true }),
    }),
  };
};

describe('cost ceilings', () => {
  const original = { ...process.env };

  afterEach(() => {
    process.env = { ...original };
  });

  test('the hourly ceiling defaults to 20 and is per account', () => {
    delete process.env.MINDS_HOURLY_CAP;
    delete process.env.MINDS_DAILY_CAP;
    const user = `cap-${Date.now()}-${Math.random()}`;
    for (let i = 0; i < 20; i += 1) {
      expect(costCap(user).limited).toBe(false);
    }
    const blocked = costCap(user);
    expect(blocked.limited).toBe(true);
    expect(blocked.scope).toBe('hour');
    expect(costCap(`${user}-other`).limited).toBe(false);
  });

  test('MINDS_HOURLY_CAP overrides the default', () => {
    process.env.MINDS_HOURLY_CAP = '2';
    process.env.MINDS_DAILY_CAP = '100';
    const user = `cap-env-${Date.now()}-${Math.random()}`;
    expect(costCap(user).limited).toBe(false);
    expect(costCap(user).limited).toBe(false);
    expect(costCap(user)).toMatchObject({ limited: true, scope: 'hour' });
  });

  test('the daily ceiling uses MINDS_DAILY_CAP', () => {
    process.env.MINDS_HOURLY_CAP = '1000';
    process.env.MINDS_DAILY_CAP = '1';
    const user = `cap-day-${Date.now()}-${Math.random()}`;
    expect(costCap(user).limited).toBe(false);
    expect(costCap(user)).toMatchObject({ limited: true, scope: 'day' });
  });
});

describe('idempotency', () => {
  test('the same key is accepted once per account and never for another account', () => {
    const key = `k-${Date.now()}`;
    expect(claimIdempotency('user-a', key)).toBe(true);
    expect(claimIdempotency('user-a', key)).toBe(false);
    expect(claimIdempotency('user-b', key)).toBe(true);
  });

  test('a request without a key is never deduplicated', () => {
    expect(claimIdempotency('user-a', '')).toBe(true);
    expect(claimIdempotency('user-a', '')).toBe(true);
  });
});

describe('streaming retries and timeouts', () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    jest.spyOn(Math, 'random').mockReturnValue(0);
    process.env.ANTHROPIC_API_KEY = 'test-key-not-real';
    process.env.MINDS_PROVIDER = 'anthropic';
  });

  afterEach(() => {
    global.fetch = originalFetch;
    Math.random.mockRestore();
  });

  const failure = (status) => ({
    ok: false,
    status,
    text: async () => 'upstream detail that must not reach the client',
    headers: { get: () => null },
  });

  test('retries a 529 and then streams the answer', async () => {
    const calls = [];
    global.fetch = jest.fn(async () => {
      calls.push(1);
      if (calls.length === 1) return failure(529);
      return {
        ok: true,
        status: 200,
        body: sseBody([
          'data: {"type":"content_block_delta","delta":{"type":"text_delta","text":"Hallo"}}\n\n',
          'data: {"type":"message_stop"}\n\n',
        ]),
      };
    });

    const deltas = [];
    const result = await streamChat({
      system: 's',
      messages: [{ role: 'user', content: 'hi' }],
      maxTokens: 10,
      onDelta: (text) => deltas.push(text),
    });

    expect(result).toEqual({ ok: true, status: 200 });
    expect(deltas).toEqual(['Hallo']);
    expect(global.fetch).toHaveBeenCalledTimes(2);
  });

  test('does not retry a 400', async () => {
    global.fetch = jest.fn(async () => failure(400));
    const result = await streamChat({
      system: 's',
      messages: [{ role: 'user', content: 'hi' }],
      maxTokens: 10,
      onDelta: () => {},
    });
    expect(result).toEqual({ ok: false, status: 400 });
    expect(global.fetch).toHaveBeenCalledTimes(1);
  });

  test('gives up after two retries, not more', async () => {
    global.fetch = jest.fn(async () => failure(500));
    const result = await streamChat({
      system: 's',
      messages: [{ role: 'user', content: 'hi' }],
      maxTokens: 10,
      onDelta: () => {},
    });
    expect(result).toEqual({ ok: false, status: 500 });
    expect(global.fetch).toHaveBeenCalledTimes(3);
  });

  test('never retries after a stream has started', async () => {
    global.fetch = jest.fn(async () => ({
      ok: true,
      status: 200,
      body: {
        getReader: () => ({
          read: async () => {
            throw new Error('socket closed');
          },
        }),
      },
    }));
    const result = await streamChat({
      system: 's',
      messages: [{ role: 'user', content: 'hi' }],
      maxTokens: 10,
      onDelta: () => {},
    });
    expect(result).toEqual({ ok: false, status: 502 });
    expect(global.fetch).toHaveBeenCalledTimes(1);
  });

  test('a client disconnect is reported as aborted, not retried', async () => {
    const controller = new AbortController();
    controller.abort();
    global.fetch = jest.fn(async () => failure(500));
    const result = await streamChat({
      system: 's',
      messages: [{ role: 'user', content: 'hi' }],
      maxTokens: 10,
      signal: controller.signal,
      onDelta: () => {},
    });
    expect(result).toEqual({ ok: false, status: 499 });
    expect(global.fetch).not.toHaveBeenCalled();
  });
});
