// The module is loaded through require() below so each test can reset it with a
// fresh environment; the named imports here would be the pre-reset bindings and
// were never read, which lint:all counts as two unused-variable warnings.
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
