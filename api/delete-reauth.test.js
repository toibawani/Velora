const mockSignIn = jest.fn();
const mockDelete = jest.fn(async () => ({ error: null }));
let mockUser;

jest.mock('@supabase/supabase-js', () => ({
  createClient: () => ({
    auth: { signInWithPassword: mockSignIn, admin: { deleteUser: mockDelete } },
  }),
}));
jest.mock('./lib/auth', () => ({
  ...jest.requireActual('./lib/auth'),
  requireUser: async () => ({ user: mockUser }),
}));

const handler = require('./delete-account');

const call = async (body) => {
  const res = { statusCode: 0, setHeader() {}, on() {}, end() {} };
  res.writeHead = (status) => {
    res.statusCode = status;
  };
  await handler({ method: 'POST', headers: {}, socket: {}, body }, res);
  return res.statusCode;
};

let n = 0;
beforeEach(() => {
  Object.assign(process.env, {
    SUPABASE_URL: 'https://x.supabase.co',
    SUPABASE_ANON_KEY: 'anon',
    SUPABASE_SERVICE_ROLE_KEY: 'service',
  });
  n += 1;
  mockUser = { id: `u${n}`, email: 'a@b.co' };
  mockSignIn.mockReset();
  mockDelete.mockClear();
});

test('a token without the password deletes nothing', async () => {
  expect(await call(undefined)).toBe(403);
  expect(mockDelete).not.toHaveBeenCalled();
});

test('a wrong password deletes nothing', async () => {
  mockSignIn.mockResolvedValue({ data: {}, error: new Error('bad') });
  expect(await call({ password: 'nope' })).toBe(403);
  expect(mockDelete).not.toHaveBeenCalled();
});

test('the right password deletes the token owner, whatever the body claims', async () => {
  mockSignIn.mockResolvedValue({ data: { user: { id: `u${n}` } }, error: null });
  expect(await call({ password: 'right', userId: 'someone-else' })).toBe(200);
  expect(mockDelete).toHaveBeenCalledWith(`u${n}`);
});

test('an account with no password needs a recent sign-in', async () => {
  mockUser = { ...mockUser, app_metadata: { providers: ['google'] }, last_sign_in_at: '2020-01-01' };
  expect(await call({})).toBe(403);
  mockUser.last_sign_in_at = new Date().toISOString();
  expect(await call({})).toBe(200);
});

test('password guesses are limited', async () => {
  mockSignIn.mockResolvedValue({ data: {}, error: new Error('bad') });
  for (let i = 0; i < 5; i += 1) await call({ password: `guess-${i}` });
  expect(await call({ password: 'guess-6' })).toBe(429);
});
