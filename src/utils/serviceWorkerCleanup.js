/**
 * Make sure this tab is running the build it was served, not one from last week.
 *
 * This app registers no service worker, and it ships none. But a browser that
 * ever loaded a version of it that did — an experiment, an older template, a
 * workbox build from another branch on the same localhost port — keeps that
 * worker installed, and the worker answers from its cache before the network is
 * asked. The symptom is the worst kind: the server is serving the new app, and
 * the browser is showing the old one, with no error anywhere.
 *
 * So at startup: unregister any worker on this origin and drop the caches this
 * app could have written. Only caches whose names look like this app's are
 * touched, because localStorage, IndexedDB and other apps on the origin are not
 * ours to delete.
 *
 * If offline support is ever added deliberately, this function is the thing to
 * remove, and the worker's update strategy becomes the thing to design.
 */

const CACHE_LOOKS_LIKE_OURS = /(^|[-_])(velora|workbox|precache)/i;

export async function removeStaleServiceWorkers(options = {}) {
  const nav = options.navigator || (typeof navigator !== 'undefined' ? navigator : null);
  const cacheStorage = options.caches || (typeof caches !== 'undefined' ? caches : null);
  const result = { unregistered: 0, cachesDeleted: 0 };

  if (nav?.serviceWorker?.getRegistrations) {
    try {
      const registrations = await nav.serviceWorker.getRegistrations();
      await Promise.all(
        registrations.map(async (registration) => {
          try {
            const removed = await registration.unregister();
            if (removed) result.unregistered += 1;
          } catch {
            // A worker mid-update can refuse; the next load will try again.
          }
        })
      );
    } catch {
      // No service worker support, or a browser that blocks the query.
    }
  }

  if (cacheStorage?.keys) {
    try {
      const keys = await cacheStorage.keys();
      await Promise.all(
        keys
          .filter((name) => CACHE_LOOKS_LIKE_OURS.test(name))
          .map(async (name) => {
            try {
              const deleted = await cacheStorage.delete(name);
              if (deleted) result.cachesDeleted += 1;
            } catch {
              // Leave it; it is only a cache.
            }
          })
      );
    } catch {
      // Storage access can throw in private modes; nothing to do.
    }
  }

  return result;
}
