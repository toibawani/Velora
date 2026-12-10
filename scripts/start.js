#!/usr/bin/env node
/**
 * `npm start` — the app, on http://localhost:3000/, served from the root.
 *
 * Two things this wrapper exists for:
 *
 *   1. `homepage` in package.json makes Create React App mount the dev server
 *      at /Velora, so `localhost:3000/minds` matches nothing and the browser
 *      sits on a 404 while the app is running fine somewhere else. PUBLIC_URL=/
 *      is set here, for development only; the production build still uses
 *      `homepage`.
 *   2. Create React App's banner prints a URL derived from `homepage`, which is
 *      not the URL that works. This waits until the server actually answers and
 *      prints the one to open.
 *
 * It is a supervisor, not a second server: react-scripts still owns the build
 * and the hot reload.
 */

const { spawn } = require('child_process');
const http = require('http');

// Some shells export PORT=0 (or an empty PORT) to mean "pick one for me".
// React Scripts treats that as 3000, so this has to as well, or the readiness
// check watches a port nothing is listening on and the banner never appears.
const { execSync } = require('child_process');
const requestedPort = Number(process.env.PORT);
const PORT = Number.isInteger(requestedPort) && requestedPort > 0 ? requestedPort : 3000;
const HOST = '127.0.0.1';
const OPEN_URL = `http://localhost:${PORT}/`;

let buildSha = 'unknown';
let buildBranch = 'unknown';
try {
  buildSha = execSync('git rev-parse --short HEAD', { encoding: 'utf8' }).trim();
  buildBranch = execSync('git rev-parse --abbrev-ref HEAD', { encoding: 'utf8' }).trim();
} catch {
  // Not a git checkout; leave the placeholders.
}
const GIVE_UP_AFTER_MS = 120000;

const env = {
  ...process.env,
  PORT: String(PORT),
  PUBLIC_URL: '/',
  REACT_APP_BUILD_SHA: buildSha,
  REACT_APP_BUILD_BRANCH: buildBranch,
  // Loopback only: the preview is on this computer, and binding every
  // interface makes macOS raise a firewall prompt for a local dev server.
  HOST: process.env.HOST || HOST,
  // Opening a tab twice (once by CRA, once by us) is noise.
  BROWSER: process.env.BROWSER || 'none',
};

const child = spawn(process.execPath, [require.resolve('react-scripts/scripts/start.js')], {
  stdio: 'inherit',
  env,
});

let announced = false;
let closed = false;
const deadline = Date.now() + GIVE_UP_AFTER_MS;

/**
 * One request at a time. The earlier version polled on an interval, so two
 * requests could be in flight when the server came up and both answered —
 * which printed the banner twice.
 */
const attempt = () => {
  if (announced || Date.now() > deadline) return;

  let settled = false;
  const again = () => {
    if (settled) return;
    settled = true;
    setTimeout(attempt, 400);
  };

  const request = http.get({ host: HOST, port: PORT, path: '/' }, (response) => {
    response.resume();
    if (settled) return;
    const status = response.statusCode || 0;
    if (status > 0 && status < 500) {
      settled = true;
      if (announced) return;
      announced = true;
      // eslint-disable-next-line no-console
      console.log(`\n  Velora is running.\n  Open ${OPEN_URL}\n  Branch: ${buildBranch}  Commit: ${buildSha}\n`);
      return;
    }
    again();
  });

  request.on('error', again);
  request.setTimeout(2000, () => {
    request.destroy();
    again();
  });
};

attempt();

const stop = (code) => {
  if (closed) return;
  closed = true;
  if (!child.killed) child.kill('SIGTERM');
  process.exit(code);
};

child.on('exit', (code) => stop(code ?? 0));
process.on('SIGINT', () => stop(0));
process.on('SIGTERM', () => stop(0));
