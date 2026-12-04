/**
 * What to do when a lazy route's JavaScript file is not there any more.
 *
 * Every page is a separate chunk. A deploy replaces those files with new
 * hashed names, so a tab that has been open since before the deploy asks for a
 * chunk that no longer exists and React Router throws `ChunkLoadError`. The
 * page is fine; its code moved.
 *
 * One reload is enough to pick up the new build, so that is what this does.
 * The reload is guarded by a timestamp in sessionStorage: if the same error
 * happens again within ten seconds, the reload did not help and the person gets
 * a plain message and a button instead of a refresh loop.
 *
 * The guard is cleared a few seconds after a successful load, so a later deploy
 * can trigger its own reload.
 */

import { KEYS } from './storage';

const GUARD_KEY = KEYS.CHUNK_RECOVERY;
const GUARD_MS = 10000;
const CHUNK_ERROR = /loading chunk [\w.-]+ failed|chunkloaderror|loading css chunk|importing a module script failed|failed to fetch dynamically imported module/i;

const readTime = (storage) => {
  try {
    return Number(storage.getItem(GUARD_KEY)) || 0;
  } catch (error) {
    return 0;
  }
};

const writeTime = (storage, value) => {
  try {
    storage.setItem(GUARD_KEY, String(value));
  } catch (error) {
    // A browser that refuses sessionStorage still gets the reload; it just
    // loses the loop guard, which is why the give-up path also exists.
  }
};

/**
 * Render a last-resort message into #root.
 *
 * Inline styles on purpose: the stylesheet may be the thing that failed to
 * load, and a recovery screen that depends on it can arrive unstyled.
 */
const showGiveUp = (doc) => {
  const root = doc.getElementById('root');
  if (!root || root.dataset.chunkRecovery === 'shown') return;
  root.dataset.chunkRecovery = 'shown';
  root.innerHTML = '';

  const wrap = doc.createElement('div');
  wrap.setAttribute('role', 'alert');
  wrap.style.cssText = [
    'max-width:34rem',
    'margin:12vh auto 0',
    'padding:0 1.5rem',
    'font-family:Georgia,serif',
    'color:#1B1A17',
    'background:#F6F4EF',
    'line-height:1.6',
  ].join(';');

  const title = doc.createElement('h1');
  title.textContent = 'This page needs a fresh copy';
  title.style.cssText = 'font-size:1.75rem;font-weight:500;margin:0 0 0.75rem;line-height:1.2';

  const body = doc.createElement('p');
  body.textContent =
    'A new version of Velora was published while this tab was open, so part of the page is out of date. Reloading fetches it.';

  const button = doc.createElement('button');
  button.type = 'button';
  button.textContent = 'Reload the page';
  button.style.cssText = [
    'margin-top:1.5rem',
    'padding:0.625rem 1rem',
    'border:1px solid #B1431A',
    'border-radius:4px',
    'background:#B1431A',
    'color:#FBFAF7',
    'font:inherit',
    'font-family:system-ui,sans-serif',
    'font-size:0.9375rem',
    'cursor:pointer',
  ].join(';');
  button.addEventListener('click', () => doc.defaultView?.location.reload());

  wrap.append(title, body, button);
  root.append(wrap);
};

/** Does this message describe a missing lazy chunk? */
export const isChunkError = (message) => CHUNK_ERROR.test(String(message || ''));

/**
 * Try the guarded reload. Returns 'reloaded' when a reload was started and
 * 'give-up' when it already happened too recently, so the caller can show its
 * own message instead.
 */
export function recoverFromChunkError(options = {}) {
  const storage = options.storage || (typeof window !== 'undefined' ? window.sessionStorage : null);
  const now = options.now || (() => Date.now());
  const reload = options.reload || (() => window.location.reload());
  if (!storage) return 'give-up';
  const last = readTime(storage);
  if (now() - last > GUARD_MS) {
    writeTime(storage, now());
    reload();
    return 'reloaded';
  }
  return 'give-up';
}

const messageOf = (event) => {
  if (!event) return '';
  const fromError = event.error && event.error.message;
  return String(event.message || fromError || '');
};

/**
 * Install the handler. Returns a function that removes it, which is what the
 * tests use; the app itself installs it once and forgets it.
 */
export function installChunkRecovery(options = {}) {
  const win = options.window || (typeof window !== 'undefined' ? window : null);
  if (!win) return () => {};

  const doc = options.document || win.document;
  const storage = options.storage || win.sessionStorage;
  const now = options.now || (() => Date.now());
  const reload = options.reload || (() => win.location.reload());
  const onGiveUp = options.onGiveUp || (() => showGiveUp(doc));

  const recover = (message) => {
    if (!isChunkError(message)) return false;
    if (recoverFromChunkError({ storage, now, reload }) === 'give-up') onGiveUp();
    return true;
  };

  const onError = (event) => {
    if (recover(messageOf(event))) {
      // Keep the console clean; this is handled.
      if (typeof event.preventDefault === 'function') event.preventDefault();
    }
  };

  const onRejection = (event) => {
    const reason = event && event.reason;
    const message = typeof reason === 'string' ? reason : reason && reason.message;
    if (recover(String(message || ''))) {
      if (typeof event.preventDefault === 'function') event.preventDefault();
    }
  };

  win.addEventListener('error', onError, true);
  win.addEventListener('unhandledrejection', onRejection);

  // A load this long after mount means the app is running; forget the guard so
  // the next deploy can reload too.
  const clearGuard = () => win.setTimeout(() => {
    try {
      storage.removeItem(GUARD_KEY);
    } catch (error) {
      // Nothing to clear.
    }
  }, 5000);
  win.addEventListener('load', clearGuard);

  return () => {
    win.removeEventListener('error', onError, true);
    win.removeEventListener('unhandledrejection', onRejection);
    win.removeEventListener('load', clearGuard);
  };
}

export default installChunkRecovery;
