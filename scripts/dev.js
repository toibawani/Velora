#!/usr/bin/env node
/**
 * `npm run dev` — the app and the /api functions, side by side.
 *
 * The app keeps port 3000 and its usual hot reload; the functions listen on
 * 3001 and package.json's `proxy` forwards /api/* to them. Nothing is
 * rewritten in the client, so what runs here is what runs on the host.
 *
 * Ctrl-C stops both.
 */

const { spawn } = require('child_process');

const children = [];
let shuttingDown = false;

const start = (label, command, args) => {
  const child = spawn(command, args, { stdio: 'inherit', shell: process.platform === 'win32' });
  children.push(child);
  child.on('exit', (code) => {
    if (shuttingDown) return;
    if (code !== 0 && code !== null) {
      // eslint-disable-next-line no-console
      console.error(`[dev] ${label} stopped with code ${code}.`);
    }
    shutdown(code ?? 0);
  });
  return child;
};

function shutdown(code) {
  if (shuttingDown) return;
  shuttingDown = true;
  children.forEach((child) => {
    if (!child.killed) child.kill('SIGTERM');
  });
  process.exit(code);
}

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));

const nodeArgs = ['--env-file-if-exists=.env'];

start('api', process.execPath, [...nodeArgs, 'scripts/dev-api.js']);
start('app', 'npm', ['start']);
