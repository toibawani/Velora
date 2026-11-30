// Each test loads the module fresh with require, because `backendEnabled` is
// computed once at import time from the env vars.
const originalUrl = process.env.REACT_APP_SUPABASE_URL;
const originalKey = process.env.REACT_APP_SUPABASE_ANON_KEY;

afterEach(() => {
  process.env.REACT_APP_SUPABASE_URL = originalUrl;
  process.env.REACT_APP_SUPABASE_ANON_KEY = originalKey;
  delete require.cache[require.resolve('./supabaseClient')];
});

test('does not throw when both env vars are unset', () => {
  delete process.env.REACT_APP_SUPABASE_URL;
  delete process.env.REACT_APP_SUPABASE_ANON_KEY;
  jest.resetModules();
  const mod = require('./supabaseClient');
  expect(mod.backendEnabled).toBe(false);
  expect(mod.supabase).toBeNull();
});

test('does not throw when both env vars are blank', () => {
  process.env.REACT_APP_SUPABASE_URL = '';
  process.env.REACT_APP_SUPABASE_ANON_KEY = '';
  jest.resetModules();
  const mod = require('./supabaseClient');
  expect(mod.backendEnabled).toBe(false);
  expect(mod.supabase).toBeNull();
});

test('does not throw when the URL is not http/https', () => {
  process.env.REACT_APP_SUPABASE_URL = 'ftp://example.com';
  process.env.REACT_APP_SUPABASE_ANON_KEY = 'some-key';
  jest.resetModules();
  const mod = require('./supabaseClient');
  expect(mod.backendEnabled).toBe(false);
  expect(mod.supabase).toBeNull();
});

test('does not throw when the URL is garbage', () => {
  process.env.REACT_APP_SUPABASE_URL = 'not-a-url';
  process.env.REACT_APP_SUPABASE_ANON_KEY = 'some-key';
  jest.resetModules();
  const mod = require('./supabaseClient');
  expect(mod.backendEnabled).toBe(false);
  expect(mod.supabase).toBeNull();
});

test('does not throw when only the URL is set', () => {
  process.env.REACT_APP_SUPABASE_URL = 'https://example.supabase.co';
  delete process.env.REACT_APP_SUPABASE_ANON_KEY;
  jest.resetModules();
  const mod = require('./supabaseClient');
  expect(mod.backendEnabled).toBe(false);
  expect(mod.supabase).toBeNull();
});

test('does not throw when only the key is set', () => {
  delete process.env.REACT_APP_SUPABASE_URL;
  process.env.REACT_APP_SUPABASE_ANON_KEY = 'some-key';
  jest.resetModules();
  const mod = require('./supabaseClient');
  expect(mod.backendEnabled).toBe(false);
  expect(mod.supabase).toBeNull();
});

// The deployed site went blank on this exact class of value: a secret that is
// present but half-set. createClient() throws on a bad URL at module load,
// which is before any error boundary can catch it, so the guard is the only
// thing between a bad secret and a white page.
test('a half-set secret disables the backend instead of throwing', () => {
  const cases = [
    ['   ', 'short'],
    ['https://', 'short'],
    ['https://your-project-url', 'short'],
    ['https://example.supabase.co', 'too-short-key'],
    ['example.supabase.co', 'sb_publishable_' + 'x'.repeat(30)],
  ];

  cases.forEach(([url, key]) => {
    process.env.REACT_APP_SUPABASE_URL = url;
    process.env.REACT_APP_SUPABASE_ANON_KEY = key;
    jest.resetModules();
    expect(() => require('./supabaseClient')).not.toThrow();
    const mod = require('./supabaseClient');
    expect(mod.backendEnabled).toBe(false);
    expect(mod.supabase).toBeNull();
  });
});

test('a complete configuration still builds a client', () => {
  process.env.REACT_APP_SUPABASE_URL = 'https://abcdefghijklmno.supabase.co';
  process.env.REACT_APP_SUPABASE_ANON_KEY = 'sb_publishable_' + 'x'.repeat(30);
  jest.resetModules();
  const mod = require('./supabaseClient');
  expect(mod.backendEnabled).toBe(true);
  expect(mod.supabase).not.toBeNull();
});

test('localhost is allowed, because that is where a local project runs', () => {
  process.env.REACT_APP_SUPABASE_URL = 'http://localhost:54321';
  process.env.REACT_APP_SUPABASE_ANON_KEY = 'sb_publishable_' + 'x'.repeat(30);
  jest.resetModules();
  const mod = require('./supabaseClient');
  expect(mod.backendEnabled).toBe(true);
});
