#!/usr/bin/env node
/**
 * npm run doctor — prove the app you are looking at is the code you committed.
 *
 * Prints PASS, WARN or FAIL for each check. A WARN is a missing optional
 * capability (Minds has no key); a FAIL is something broken. For every WARN and
 * FAIL it prints the single command or action that fixes it. It never kills,
 * restarts or writes anything.
 *
 * Node built-ins only, so it runs before `npm install` if it has to.
 */
const fs = require('fs');
const path = require('path');
const http = require('http');
const { execSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const results = [];

const record = (ok, label, detail, action) => {
  results.push({ ok, label, detail, action });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}${detail ? ` — ${detail}` : ''}`);
  if (!ok && action) console.log(`      fix: ${action}`);
};

/** Optional capability missing: not broken, but the feature is off. */
const warn = (label, detail, action) => {
  results.push({ ok: true, state: 'warn', label, detail, action });
  console.log(`WARN  ${label}${detail ? ` — ${detail}` : ''}`);
  if (action) console.log(`      fix: ${action}`);
};

const sh = (command) => {
  try {
    return execSync(command, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return '';
  }
};

const readEnv = () => {
  const file = path.join(ROOT, '.env');
  if (!fs.existsSync(file)) return {};
  const env = {};
  fs.readFileSync(file, 'utf8')
    .split(/\r?\n/)
    .forEach((line) => {
      const match = /^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/.exec(line);
      if (match) env[match[1]] = match[2].replace(/^["']|["']$/g, '');
    });
  return env;
};

const request = async (url, headers = {}, timeout = 5000) => {
  try {
    const response = await fetch(url, { headers, signal: AbortSignal.timeout(timeout) });
    const body = await response.text();
    let json = null;
    try { json = JSON.parse(body); } catch { /* not json */ }
    return { status: response.status, body, json };
  } catch (error) {
    return { status: 0, body: '', error: error.message };
  }
};

const getJson = (url, headers = {}, timeout = 5000) => request(url, headers, timeout);
const getText = (url, timeout = 5000) => request(url, {}, timeout);

const listening = (port) => {
  const out = sh(`lsof -nP -iTCP:${port} -sTCP:LISTEN`);
  if (!out) return null;
  const lines = out.split('\n').filter(Boolean);
  if (lines.length < 2) return null;
  const parts = lines[1].split(/\s+/);
  return { command: parts[0], pid: parts[1], socket: parts[8] };
};

const cwdOf = (pid) => {
  const out = sh(`lsof -a -p ${pid} -d cwd -Fn`);
  const line = out.split('\n').find((entry) => entry.startsWith('n'));
  return line ? line.slice(1) : '';
};

const tablesInMigrations = () => {
  const dir = path.join(ROOT, 'supabase', 'migrations');
  if (!fs.existsSync(dir)) return [];
  const names = new Set();
  fs.readdirSync(dir)
    .filter((file) => file.endsWith('.sql'))
    .forEach((file) => {
      const sql = fs.readFileSync(path.join(dir, file), 'utf8');
      const re = /create\s+table\s+(?:if\s+not\s+exists\s+)?(?:public\.)?["']?([a-z0-9_]+)["']?/gi;
      let match;
      while ((match = re.exec(sql))) names.add(match[1].toLowerCase());
    });
  return [...names].sort();
};

(async () => {
  const branch = sh('git branch --show-current') || '(detached)';
  const sha = sh('git rev-parse --short HEAD') || '(no git)';
  const dirty = sh('git status --porcelain');
  record(Boolean(sha && sha !== '(no git)'), 'checked out', `${branch} @ ${sha}`, 'run git status');
  if (dirty) {
    console.log(`NOTE  working tree has ${dirty.split('\n').length} uncommitted file(s); the stamp follows HEAD, not them.`);
  }

  for (const port of [3000, 3001]) {
    const listener = listening(port);
    if (!listener) {
      record(false, `port ${port}`, 'nothing listening', port === 3000 ? 'cd /Users/apple/velora && npm run dev' : 'npm run dev also starts the api on 3001');
      continue;
    }
    const cwd = cwdOf(listener.pid);
    const same = cwd === ROOT;
    record(same, `port ${port}`, `pid ${listener.pid} (${listener.command}) in ${cwd || 'unknown'}`, same ? null : `something else owns :${port}; stop it and run npm run dev from ${ROOT}`);
  }

  const index = await getText('http://127.0.0.1:3000/');
  if (index.status !== 200) {
    record(false, 'served page', `GET / -> ${index.status || index.error}`, 'cd /Users/apple/velora && npm run dev');
  } else {
    const bundlePath = (/src="([^"]*bundle\.js)"/.exec(index.body) || [])[1];
    record(Boolean(bundlePath), 'served page', bundlePath ? `index loads ${bundlePath}` : 'index has no bundle', 'restart npm run dev');
    if (bundlePath) {
      const bundle = await getText(`http://127.0.0.1:3000${bundlePath}`, 10000);
      const stamped = bundle.status === 200 && bundle.body.includes(sha);
      record(stamped, 'served bundle is this commit', stamped ? `${bundlePath} contains ${sha}` : `${bundlePath} does not contain ${sha}`, stamped ? null : 'the dev server started before this commit; stop its pid and run npm run dev again');
    }
  }

  const health = await getJson('http://127.0.0.1:3001/api/health');
  if (health.status !== 200 || !health.json) {
    record(false, '/api/health', `status ${health.status || health.error}`, 'cd /Users/apple/velora && npm run dev');
  } else {
    record(true, '/api/health', `ok=${health.json.ok}`);
    const env = health.json.env || {};
    const presence = Object.entries(env).map(([key, value]) => `${key}=${Boolean(value)}`).join(' ');
    record(true, 'api env presence', presence);
  }

  const localEnv = readEnv();
  const hasAnthropic = Boolean(localEnv.ANTHROPIC_API_KEY || process.env.ANTHROPIC_API_KEY);
  if (hasAnthropic) {
    record(true, 'ANTHROPIC_API_KEY in .env', 'present');
  } else {
    warn(
      'ANTHROPIC_API_KEY in .env',
      'absent, so Minds replies are disabled',
      'add ANTHROPIC_API_KEY to .env (never commit it) and restart npm run dev'
    );
  }

  const url = (localEnv.SUPABASE_URL || localEnv.REACT_APP_SUPABASE_URL || '').replace(/\/$/, '');
  const anon = localEnv.SUPABASE_ANON_KEY || localEnv.REACT_APP_SUPABASE_ANON_KEY || '';
  if (!url || !anon) {
    record(false, 'supabase tables', 'no SUPABASE_URL / anon key in .env', 'add SUPABASE_URL and SUPABASE_ANON_KEY to .env');
  } else {
    const tables = tablesInMigrations();
    record(tables.length > 0, 'migration tables found', `${tables.length} table(s): ${tables.join(', ')}`);
    for (const table of tables) {
      const probe = await getJson(`${url}/rest/v1/${table}?limit=0`, { apikey: anon, Authorization: `Bearer ${anon}` });
      const missing = probe.status === 404 || (probe.body || '').includes('PGRST205');
      record(!missing, `table ${table}`, missing ? 'missing' : `exists (${probe.status})`, missing ? `paste supabase/apply_all.sql into the Supabase SQL editor (see docs/OWNER_STEPS.md)` : null);
      if (!missing && probe.status === 200) {
        const rows = await getJson(`${url}/rest/v1/${table}?limit=1`, { apikey: anon, Authorization: `Bearer ${anon}` });
        const readable = Array.isArray(rows.json) && rows.json.length > 0;
        record(!readable, `anon cannot read ${table}`, readable ? 'anon read a row' : 'anon reads nothing', readable ? 'turn on row level security and add a policy that scopes rows to auth.uid()' : null);
      }
    }
  }

  const failed = results.filter((entry) => entry.ok === false);
  const warned = results.filter((entry) => entry.state === 'warn');
  const passed = results.length - failed.length - warned.length;
  console.log(`\n${passed} passed, ${warned.length} warned, ${failed.length} failed`);
  process.exitCode = failed.length ? 1 : 0;
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
