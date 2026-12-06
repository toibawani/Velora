/**
 * A stalled Supabase verification must not hold a request open, and it must
 * fail closed: the caller gets a timeout reason, never a user.
 */
jest.mock('@supabase/supabase-js', () => ({
  createClient: jest.fn(() => ({
    auth: {
      // Never resolves: the endpoint's verification call has stalled.
      getUser: jest.fn(() => new Promise(() => {})),
    },
  })),
}));

const loadAuth = () => {
  jest.resetModules();
  // eslint-disable-next-line global-require
  return require('../api/lib/auth');
};

beforeEach(() => {
  jest.useFakeTimers();
  process.env.SUPABASE_URL = 'https://example.supabase.co';
  process.env.SUPABASE_ANON_KEY = 'anon-test-key';
});

afterEach(() => {
  jest.useRealTimers();
  delete process.env.SUPABASE_URL;
  delete process.env.SUPABASE_ANON_KEY;
});

test('a verification that never answers fails closed after 5 seconds', async () => {
  const { requireUser } = loadAuth();
  const pending = requireUser({ headers: { authorization: 'Bearer a-real-looking-token' } });

  jest.advanceTimersByTime(4999);
  let settled = false;
  pending.then(() => { settled = true; });
  await Promise.resolve();
  expect(settled).toBe(false);

  jest.advanceTimersByTime(1);
  await expect(pending).resolves.toEqual({ reason: 'timeout' });
});

test('a missing token is refused without calling the network', async () => {
  const { requireUser } = loadAuth();
  await expect(requireUser({ headers: {} })).resolves.toEqual({ reason: 'missing' });
});
