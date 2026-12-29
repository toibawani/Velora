#!/usr/bin/env node
/**
 * npm run test:journey — one account, from sign-up to deletion, in one browser.
 *
 * This is the only test that walks the whole product in order: sign up, confirm
 * the email through the real callback page, sign in, drill down Learn (field →
 * discipline → topic → lesson), open a simulation, play a game to its result,
 * talk to a Mind, export the data, delete the account, then prove the account is
 * gone (the same credentials fail and the fixture holds no rows for that user).
 *
 * It runs the real api/*.js handlers, not a stub: /api/minds-chat streams (the
 * model module is replaced in-process, so no key and no network), and
 * /api/data-export and /api/delete-account do their real work. Their Supabase
 * calls go to scripts/lib/fixtureBackend.js through a Node fetch shim, so the
 * fixture is the database for both the browser and the handlers.
 *
 * What this proves: the app plus the API handlers against a model. It does not
 * prove real Supabase, real RLS, real email or a live model. docs/LIMITATIONS.md
 * says so.
 *
 * Requires a build made with the fixture origin:
 *   REACT_APP_SUPABASE_URL=https://ci-fixture.supabase.co \
 *   REACT_APP_SUPABASE_ANON_KEY=ci-fixture-anon-key npm run build
 */
const fs = require('fs');
const http = require('http');
const path = require('path');
/* global globalThis */
const puppeteer = require('puppeteer-core');
const { requireChrome } = require('./chrome');
const { stripBase, basePath } = require('./auditServe');
const fixture = require('./lib/fixtureBackend');

const ROOT = path.resolve(__dirname, '..');
const PORT = Number(process.env.JOURNEY_PORT || 4193);
const BASE = `http://127.0.0.1:${PORT}${basePath()}`;
const EMAIL = 'journey-reader@example.com';
const PASSWORD = 'a-good-journey-password';
const NOTE = 'Journey note: inertia is not a force.';
const MIND_REPLY = 'Motion is measured against a frame you choose, not against nothing.';

const MIME = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.ico': 'image/x-icon',
};

/* ------------------------------------------------------ the fixture as DB -- */

process.env.SUPABASE_URL = fixture.ORIGIN;
process.env.SUPABASE_ANON_KEY = fixture.ANON_KEY;
process.env.SUPABASE_SERVICE_ROLE_KEY = fixture.SERVICE_KEY;
// Not a key: it only stops config.js from answering 503 before the model module
// below is replaced. Nothing leaves this process.
process.env.ANTHROPIC_API_KEY = 'fixture-model-key';
process.env.NODE_ENV = process.env.NODE_ENV || 'test';

const realFetch = globalThis.fetch;
globalThis.fetch = async (input, init = {}) => {
  const url = typeof input === 'string' ? input : input.url;
  if (!String(url).startsWith(fixture.ORIGIN)) return realFetch(input, init);
  const headers = {};
  const given = init.headers || {};
  if (typeof given.forEach === 'function' && !Array.isArray(given)) {
    given.forEach((value, key) => {
      headers[key.toLowerCase()] = value;
    });
  } else {
    Object.entries(given).forEach(([key, value]) => {
      headers[key.toLowerCase()] = value;
    });
  }
  let body = init.body;
  if (body && typeof body !== 'string') body = JSON.stringify(body);
  const answer = fixture.handle({ method: init.method || 'GET', url, headers, body });
  return new Response(answer.body === null || answer.body === undefined ? null : JSON.stringify(answer.body), {
    status: answer.status,
    headers: { 'Content-Type': 'application/json', ...answer.headers },
  });
};

// The one non-fixture dependency: the model. Replace before the handler loads.
const modelPath = require.resolve('../api/lib/model');
const realModel = require(modelPath);
require.cache[modelPath].exports = {
  ...realModel,
  streamChat: async ({ onDelta }) => {
    onDelta(MIND_REPLY);
    return { ok: true, status: 200 };
  },
  completeText: async () => '',
};

const HANDLERS = {
  '/api/data-export': require('../api/data-export'),
  '/api/delete-account': require('../api/delete-account'),
  '/api/minds-chat': require('../api/minds-chat'),
};

/* ------------------------------------------------------------------ server -- */

const readBody = (req) =>
  new Promise((resolve) => {
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
  });

const serve = (root) =>
  new Promise((resolve) => {
    const server = http.createServer(async (req, res) => {
      const pathname = (req.url || '/').split('?')[0];
      if (pathname.startsWith('/api/')) {
        const handler = HANDLERS[pathname];
        if (!handler) {
          res.writeHead(404, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'No such API route' }));
          return;
        }
        const raw = await readBody(req);
        if (raw) {
          try {
            req.body = JSON.parse(raw);
          } catch {
            req.body = raw;
          }
        }
        try {
          await handler(req, res);
        } catch (error) {
          console.error('[journey] handler failed', pathname, error?.message || error);
          if (!res.headersSent) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'The request failed.' }));
          }
        }
        return;
      }

      let filePath = path.join(root, stripBase(req.url || '/'));
      if (!filePath.startsWith(root) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(root, 'index.html');
      }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream' });
      res.end(fs.readFileSync(filePath));
    });
    server.listen(PORT, '127.0.0.1', () => resolve(server));
  });

/* ------------------------------------------------------------------ checks -- */

const results = [];
const check = (name, ok, detail = '') => {
  results.push({ name, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`);
};

const waitForText = (page, text, timeout = 10000) =>
  page.waitForFunction((needle) => document.body.innerText.includes(needle), { timeout }, text);

const waitForPath = (page, suffix, timeout = 15000) =>
  page.waitForFunction((end) => window.location.pathname.endsWith(end), { timeout }, suffix);

/** Wait until the fixture holds at least one row for a table and user. */
const waitForRow = async (table, userId, timeout = 8000) => {
  const end = Date.now() + timeout;
  while (Date.now() < end) {
    if (fixture.rowsFor(table, userId).length > 0) return true;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  return false;
};

const clickButton = (page, pattern) =>
  page.evaluate((source) => {
    const re = new RegExp(source, 'i');
    const target = [...document.querySelectorAll('button')].find((button) => re.test(button.textContent.trim()));
    if (target) target.click();
    return Boolean(target);
  }, pattern.source);

const stepGame = () =>
  new Promise((resolve) => {
    const skip = /back|hint|pause|resume|restart|play again|share|settings|mute|sound|skip/i;
    const visible = (el) => {
      const rect = el.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0;
    };
    const buttons = [...document.querySelectorAll('main button, .game-screen button')].filter(
      (button) =>
        visible(button) &&
        !button.disabled &&
        !skip.test(`${button.textContent} ${button.getAttribute('aria-label') || ''}`)
    );
    const advance = buttons.find((button) =>
      /^(next|continue|check|submit|finish|start|begin|reveal|see result)/i.test(button.textContent.trim())
    );
    if (advance) {
      advance.click();
      resolve(true);
      return;
    }
    const preferred = buttons.filter((button) =>
      button.closest('.quiz-options, .chain-pool, .chain-choices, [class*="option"], [class*="choice"], [class*="rack"], [class*="letter"]')
    );
    const target = (preferred.length ? preferred : buttons).find(
      (button) => !button.textContent.trim().startsWith('←')
    );
    if (target) {
      target.click();
      resolve(true);
      return;
    }
    resolve(false);
  });

/* -------------------------------------------------------------------- main -- */

(async () => {
  if (!fs.existsSync(path.join(ROOT, 'build', 'index.html'))) {
    console.error('No build/ — run npm run build first.');
    process.exit(1);
  }

  fixture.resetState();
  const server = await serve(path.join(ROOT, 'build'));
  const browser = await puppeteer.launch({
    executablePath: requireChrome(),
    args: ['--no-sandbox', '--font-render-hinting=none', '--disable-dev-shm-usage'],
  });

  const consoleErrors = [];
  const started = Date.now();

  try {
    const page = await browser.newPage();
    await fixture.installFixture(page, { mode: 'signed-out', verifier: 'journey-pkce-verifier' });
    await page.setViewport({ width: 1280, height: 900 });
    page.on('pageerror', (error) => consoleErrors.push(String(error.message || error)));
    page.on('console', (message) => {
      if (message.type() !== 'error') return;
      const text = message.text().slice(0, 240);
      // Chrome reports every non-2xx response as a console error. Two are this
      // test's own deliberate paths: the signed-out tab reads topic_notes once
      // before it is redirected (401), and the final sign-in with a deleted
      // account is meant to fail (400). Any other error, including a 404 or a
      // 500, still fails the journey.
      if (/Failed to load resource.*status of (400|401)/.test(text)) return;
      consoleErrors.push(text);
    });

    /* 1. Sign up. */
    await page.goto(`${BASE}/signup`, { waitUntil: 'networkidle2' });
    await page.waitForSelector('#signup-name', { timeout: 15000 });
    await page.type('#signup-name', 'Journey Reader');
    await page.type('#signup-email', EMAIL);
    await page.type('#signup-password', PASSWORD);
    await page.type('#signup-confirm', PASSWORD);
    await clickButton(page, /^Create account$/);
    await waitForPath(page, '/verify-email');
    const created = fixture.findUserByEmail(EMAIL);
    check('sign up creates an unconfirmed account and asks for the email', Boolean(created) && !created.confirmed);

    /* 2. Confirm through the real callback page. */
    const code = fixture.issueCode({ email: EMAIL, type: 'signup' });
    await page.goto(`${BASE}/auth/callback?code=${code}`, { waitUntil: 'networkidle2' });
    await waitForPath(page, '/home', 15000);
    const confirmed = fixture.findUserByEmail(EMAIL);
    check('the confirmation link confirms the address and lands on Home', Boolean(confirmed?.confirmed));

    /* 3. Sign in again with the same credentials. */
    await page.evaluate((key) => window.localStorage.removeItem(key), fixture.STORAGE_KEY);
    await page.goto(`${BASE}/login`, { waitUntil: 'networkidle2' });
    await page.waitForSelector('#login-email', { timeout: 10000 });
    await page.type('#login-email', EMAIL);
    await page.type('#login-password', PASSWORD);
    await clickButton(page, /^Sign in$/);
    await waitForPath(page, '/home');
    const user = fixture.findUserByEmail(EMAIL);
    check('the confirmed account can sign in', true);

    /* 4. Learn drill-down: field → discipline → topic → lesson. */
    await page.goto(`${BASE}/learn`, { waitUntil: 'networkidle2' });
    await page.waitForSelector('.learn-index-row', { timeout: 10000 });
    await page.click('.learn-index-row');
    await page.waitForSelector('.discipline-row', { timeout: 10000 });
    const fieldUrl = page.url();
    await page.click('.discipline-row');
    await page.waitForSelector('.topic-row', { timeout: 10000 });
    const disciplineUrl = page.url();
    await page.click('.topic-row');
    await page.waitForSelector('article.ui-lesson', { timeout: 10000 });
    const lessonTitle = await page.$eval('article.ui-lesson h1', (node) => node.textContent.trim());
    check(
      'Learn opens field, discipline, topic and a written lesson',
      fieldUrl.includes('/learn/') && disciplineUrl.split('/').length > fieldUrl.split('/').length && lessonTitle.length > 2,
      lessonTitle
    );

    // Read to the end: the sentinel marks the lesson read and writes progress.
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForFunction(
      () => [...document.querySelectorAll('.ui-lesson-body h2')].length > 0,
      { timeout: 10000 }
    );
    const progressWritten = await waitForRow('progress_events', user.id);
    check('the finished lesson writes a progress event to the account', progressWritten);

    /* 5. A note against the topic. */
    await clickButton(page, /^Notes$/);
    await page.waitForSelector('#note-body', { timeout: 10000 });
    await page.type('#note-body', NOTE);
    await clickButton(page, /^Save note$/);
    await waitForText(page, NOTE);
    const noteSaved = await page.evaluate((text) => document.body.innerText.includes(text), NOTE);
    check('a note is written and shown on the lesson', noteSaved);

    /* 6. Open a simulation. */
    await page.goto(`${BASE}/practice/games/sim-newton`, { waitUntil: 'networkidle2' });
    await page.waitForSelector('main h1', { timeout: 10000 });
    const simTitle = await page.$eval('main h1', (node) => node.textContent.trim());
    const simControls = await page.$$eval('input[type="range"]', (nodes) => nodes.length);
    check('a simulation opens with live controls', /newton/i.test(simTitle) && simControls > 0, `${simTitle}, ${simControls} controls`);

    /* 7. Play one game to a result. */
    await page.goto(`${BASE}/practice/games/quiz`, { waitUntil: 'networkidle2' });
    await page.waitForSelector('main h1', { timeout: 10000 });
    let steps = 0;
    let over = false;
    while (steps < 240 && !over) {
      const acted = await page.evaluate(stepGame);
      if (!acted) break;
      steps += 1;
      await new Promise((resolve) => setTimeout(resolve, 40));
      over = await page.evaluate(() => Boolean(document.querySelector('.game-over-screen')));
    }
    const gameText = await page.evaluate(() => document.body.innerText);
    check('a game plays to its result screen', over, `${steps} interactions${over ? '' : ` :: ${gameText.slice(0, 120)}`}`);
    await page.evaluate(() => {
      const more = [...document.querySelectorAll('button')].find((button) => /see result|finish/i.test(button.textContent));
      if (more) more.click();
      window.scrollTo(0, document.body.scrollHeight);
    });
    await new Promise((resolve) => setTimeout(resolve, 900));

    /* 8. Minds: one message, model mocked, quota ticks. */
    await page.goto(`${BASE}/minds/einstein`, { waitUntil: 'networkidle2' });
    await page.waitForSelector('textarea', { timeout: 15000 });
    await page.type('textarea', 'What is motion, really?');
    await page.keyboard.press('Enter');
    await waitForText(page, MIND_REPLY, 20000);
    // The transcript is saved 600 ms after the answer settles; wait for the row
    // rather than reloading into an empty room and skipping that write.
    const chatSaved = await waitForRow('mind_chats', user.id, 6000);
    check('the Mind conversation is saved to the account', chatSaved);
    // The counter is read once when the room opens; it is not live-updated by
    // the send. Reloading proves the database counted exactly one message.
    await page.goto(`${BASE}/minds/einstein`, { waitUntil: 'networkidle2' });
    await waitForText(page, 'messages left today', 15000);
    const quotaText = await page.evaluate(() => {
      const line = [...document.querySelectorAll('.minds-quota')][0];
      return line ? line.textContent.trim() : '';
    });
    check('a Minds message gets a reply and the daily counter moves', /39 of 40/.test(quotaText), quotaText);

    // The chat is saved 600 ms after it settles.
    await new Promise((resolve) => setTimeout(resolve, 1200));

    /* 9. Export the account's data. */
    await page.goto(`${BASE}/me/account`, { waitUntil: 'networkidle2' });
    await page.waitForSelector('#account-current-password', { timeout: 10000 });
    await clickButton(page, /^Export my data$/);
    await waitForText(page, 'Your data is downloaded.');
    const exportPayload = await page.evaluate(async () => {
      const key = Object.keys(window.localStorage).find((item) => item.startsWith('sb-') && item.endsWith('-auth-token'));
      const session = JSON.parse(window.localStorage.getItem(key));
      const token = session.access_token || session[0]?.access_token;
      const response = await fetch('/api/data-export', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      return { status: response.status, body: await response.json() };
    });

    const exportText = JSON.stringify(exportPayload.body);
    const tables = exportPayload.body.tables || {};
    const ownNote = (tables.topic_notes || []).some((row) => row.body === NOTE);
    const ownGame = (tables.game_results || []).length > 0;
    const ownChat = (tables.mind_chats || []).some((row) => row.mind_slug === 'einstein');
    const ownProgress = (tables.progress_events || []).length > 0;
    const ownProfile = (tables.profiles || []).length === 1;
    const otherRows = [
      ...(tables.topic_notes || []),
      ...(tables.game_results || []),
      ...(tables.mind_chats || []),
      ...(tables.progress_events || []),
    ].some((row) => row.user_id && row.user_id !== user.id && row.id !== user.id);
    const ownEvents = (tables.events || []).length > 0;
    const noSecrets = !/fixture-password|a-good-journey-password|access_token|refresh_token|service_role|fixture-service-role-key/i.test(exportText);
    const everyTable = Object.keys(fixture.OWNER_COLUMN).every((table) => table in tables);

    check('the export succeeds for the signed-in account', exportPayload.status === 200);
    check(
      'the export holds the note, game, chat, progress, events and profile',
      ownNote && ownGame && ownChat && ownProgress && ownProfile && ownEvents,
      `note=${ownNote} game=${ownGame} chat=${ownChat} progress=${ownProgress} events=${ownEvents} profile=${ownProfile}`
    );
    check('the export holds no rows that belong to another account', !otherRows);
    check('the export holds no password, token or key', noSecrets);
    check('the export names every account-owned table', everyTable);

    /* 10. Logged out: protected routes redirect and return after sign-in. */
    const context = await browser.createBrowserContext();
    const loggedOut = await context.newPage();
    await fixture.installFixture(loggedOut, { mode: 'signed-out' });
    await loggedOut.goto(`${BASE}/learn`, { waitUntil: 'networkidle2' });
    await waitForPath(loggedOut, '/login');
    const remembersLearn = await loggedOut.evaluate(() => Boolean(window.history.state?.usr?.from));
    await loggedOut.waitForSelector('#login-email', { timeout: 10000 });
    await loggedOut.type('#login-email', EMAIL);
    await loggedOut.type('#login-password', PASSWORD);
    await clickButton(loggedOut, /^Sign in$/);
    await waitForPath(loggedOut, '/learn');
    check('a protected route redirects to login and returns to the same page', remembersLearn);

    await context.close();

    // A second route, in its own tab: the first tab is signed in by now, so it
    // would not be redirected at all.
    const secondContext = await browser.createBrowserContext();
    const secondPage = await secondContext.newPage();
    await fixture.installFixture(secondPage, { mode: 'signed-out' });
    await secondPage.goto(`${BASE}/dictionary/momentum`, { waitUntil: 'networkidle2' });
    await waitForPath(secondPage, '/login');
    await secondPage.waitForSelector('#login-email', { timeout: 10000 });
    await secondPage.type('#login-email', EMAIL);
    await secondPage.type('#login-password', PASSWORD);
    await clickButton(secondPage, /^Sign in$/);
    await waitForPath(secondPage, '/dictionary/momentum');
    check('a second protected route also returns to where it was asked for', true);
    await secondContext.close();

    /* 11. Delete the account. */
    await page.goto(`${BASE}/me/account`, { waitUntil: 'networkidle2' });
    await page.waitForSelector('#account-delete-email', { timeout: 10000 });
    await page.type('#account-delete-email', EMAIL);
    await page.type('#account-delete-password', 'wrong-password');
    await clickButton(page, /^Delete account$/);
    await waitForText(page, 'Current password is wrong.', 10000);
    const survivedWrongPassword = fixture.getState().users.has(user.id);
    check('deletion with a wrong password is refused and the account stays', survivedWrongPassword);

    await page.click('#account-delete-password', { clickCount: 3 });
    await page.type('#account-delete-password', PASSWORD);
    // Two clicks in one tick: the button must not send two delete requests.
    await page.evaluate(() => {
      const button = [...document.querySelectorAll('button')].find((item) =>
        /^Delete account$/.test(item.textContent.trim())
      );
      if (button) {
        button.click();
        button.click();
      }
    });
    await waitForPath(page, '/login', 15000);
    const deleteCalls = fixture
      .getState()
      .requests.filter((entry) => entry === `DELETE /auth/v1/admin/users/${user.id}`)
      .length;
    check(
      'double-clicking delete removes the account once',
      deleteCalls === 1,
      `DELETE calls: ${deleteCalls}`
    );
    const stillThere = fixture.getState().users.has(user.id);
    const leftover = Object.keys(fixture.OWNER_COLUMN).filter(
      (table) => fixture.rowsFor(table, user.id).length > 0
    );
    check('delete account removes the auth user', !stillThere);
    check(
      'delete account removes every row the account owned',
      leftover.length === 0,
      leftover.map((table) => `${table}:${fixture.rowsFor(table, user.id).length}`).join(', ')
    );

    /* 12. Prove the account is gone: the same credentials fail. */
    await page.waitForSelector('#login-email', { timeout: 10000 });
    await page.type('#login-email', EMAIL);
    await page.type('#login-password', PASSWORD);
    await clickButton(page, /^Sign in$/);
    await waitForText(page, 'Email or password is wrong.', 10000);
    const notBackIn = page.url().includes('/login');
    check('the deleted account cannot sign in again', notBackIn);

    /* 13. No console error and no unanswered fixture request. */
    fixture.assertNoUnmatched();
    check('the browser logged no error during the journey', consoleErrors.length === 0, consoleErrors.slice(0, 3).join(' | '));
  } catch (error) {
    let detail = error.message.split('\n')[0];
    try {
      const pages = await browser.pages();
      const page = pages[pages.length - 1];
      detail += ` at ${page.url()} :: ${(await page.evaluate(() => document.body.innerText.slice(0, 180))).replace(/\s+/g, ' ')}`;
    } catch {
      // The browser may already be closed.
    }
    check('the journey ran to the end', false, detail);
  } finally {
    await browser.close();
    server.close();
  }

  const failed = results.filter((entry) => !entry.ok);
  const seconds = ((Date.now() - started) / 1000).toFixed(1);
  console.log(`\n${results.length - failed.length} of ${results.length} checks passed in ${seconds}s`);
  process.exitCode = failed.length ? 1 : 0;
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
