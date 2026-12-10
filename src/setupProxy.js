/* eslint-env node */
/**
 * Development only: send /api/* to the local function server.
 *
 * The obvious shortcut is `"proxy": "http://localhost:3001"` in package.json,
 * and it is wrong here. That field proxies every path, so a deep link like
 * /minds is forwarded to the API server instead of being answered by the app —
 * the route 500s while the API is not running. This scopes the proxy to the one
 * prefix that belongs to the functions and lets the app keep its own routes.
 *
 * Used by `npm start` (and therefore `npm run dev`). Never part of a build.
 */
const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function setupProxy(app) {
  const port = process.env.DEV_API_PORT || 3001;
  app.use(
    '/api',
    createProxyMiddleware({
      target: `http://127.0.0.1:${port}`,
      changeOrigin: false,
      logLevel: 'warn',
    })
  );
};
