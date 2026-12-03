import { installChunkRecovery } from './chunkRecovery';

const fakeStorage = () => {
  const values = new Map();
  return {
    getItem: (key) => (values.has(key) ? values.get(key) : null),
    setItem: (key, value) => values.set(key, String(value)),
    removeItem: (key) => values.delete(key),
  };
};

const harness = (overrides = {}) => {
  const win = new EventTarget();
  win.setTimeout = (fn) => setTimeout(fn, 0);
  const state = { reloads: 0, gaveUp: 0, time: 1_000_000 };
  const storage = overrides.storage || fakeStorage();
  const uninstall = installChunkRecovery({
    window: win,
    storage,
    now: () => state.time,
    reload: () => {
      state.reloads += 1;
    },
    onGiveUp: () => {
      state.gaveUp += 1;
    },
  });
  const chunkError = () => {
    const event = new Event('error');
    event.message = 'Loading chunk src_pages_Home_js failed.';
    win.dispatchEvent(event);
  };
  return { win, state, storage, chunkError, uninstall };
};

test('a chunk error reloads once', () => {
  const { state, chunkError } = harness();
  chunkError();
  expect(state.reloads).toBe(1);
  expect(state.gaveUp).toBe(0);
});

test('a second chunk error inside the guard does not loop, it gives up', () => {
  const { state, chunkError } = harness();
  chunkError();
  chunkError();
  expect(state.reloads).toBe(1);
  expect(state.gaveUp).toBe(1);
});

test('a chunk error after the guard reloads again', () => {
  const { state, chunkError } = harness();
  chunkError();
  state.time += 11000;
  chunkError();
  expect(state.reloads).toBe(2);
  expect(state.gaveUp).toBe(0);
});

test('unrelated errors are left alone', () => {
  const { win, state } = harness();
  const event = new Event('error');
  event.message = 'Cannot read properties of undefined';
  win.dispatchEvent(event);
  expect(state.reloads).toBe(0);
  expect(state.gaveUp).toBe(0);
});

test('a rejected dynamic import is treated as a chunk error', () => {
  const { win, state } = harness();
  const event = new Event('unhandledrejection');
  event.reason = new Error('Failed to fetch dynamically imported module: /static/js/Home.chunk.js');
  win.dispatchEvent(event);
  expect(state.reloads).toBe(1);
});

test('uninstalling stops the handler', () => {
  const { state, chunkError, uninstall } = harness();
  uninstall();
  chunkError();
  expect(state.reloads).toBe(0);
});
