/**
 * The path the app is served from.
 *
 * package.json's `homepage` is https://toibawani.github.io/Velora, and Create
 * React App turns that into `process.env.PUBLIC_URL` = "/Velora" for a build
 * and "" for `npm start`. BrowserRouter needs exactly that value as its
 * basename: hard-coding "/Velora" would break localhost, and omitting it would
 * make every deep link 404 on Pages.
 *
 * Computed once at module load so the router and the share links cannot drift.
 */
const raw = process.env.PUBLIC_URL || '';

/** Always starts with a slash and never ends with one, or "/" when empty. */
export const BASENAME = raw && raw !== '/' ? `/${raw.replace(/^\/+|\/+$/g, '')}` : '/';

/** An absolute app URL for a route path, respecting the basename. */
export const appUrl = (path = '/') => {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (BASENAME === '/') return clean;
  return `${BASENAME}${clean === '/' ? '/' : clean}`;
};
