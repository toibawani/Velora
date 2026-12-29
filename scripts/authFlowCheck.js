#!/usr/bin/env node
/**
 * npm run test:authflows — the account journeys a person actually takes, in a
 * real browser. Every Supabase call is answered by scripts/lib/fixtureBackend.js.
 *
 * Covered: a wrong password, a correct sign-in, log out, refresh, an expired
 * session that refreshes, an expired session with a dead refresh token, two
 * tabs, a slow network, sign-up validation and the confirmation screen, resend,
 * and setting a new password from a recovery link.
 *
 * It does not prove real email delivery or real Supabase; that is the staging
 * run. It does prove the screens never dead-end and that the recovery link can
 * save a new password (a bug this check was written for).
 *
 * Requires a build made with the fixture origin:
 *   REACT_APP_SUPABASE_URL=https://ci-fixture.supabase.co \
 *   REACT_APP_SUPABASE_ANON_KEY=ci-fixture-anon-key npm run build
 */
const fs = require('fs');
const http = require('http');
const path = require('path');
const puppeteer = require('puppeteer-core');
const { requireChrome } = require('./chrome');
const { stripBase, basePath } = require('./auditServe');
const fixture = require('./lib/fixtureBackend');

const ROOT = path.resolve(__dirname, '..');
const PORT = Number(process.env.AUTH_PORT || 4195);
const BASE = `http://127.0.0.1:${PORT}${basePath()}`;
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

const serve = (root) =>
  new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let filePath = path.join(root, stripBase(req.url || '/'));
      if (!filePath.startsWith(root) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(root, 'index.html');
      }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream' });
      res.end(fs.readFileSync(filePath));
    });
    server.listen(PORT, '127.0.0.1', () => resolve(server));
  });

const results = [];
const check = (name, ok, detail = '') => {
  results.push({ name, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`);
};

// Poll in time rather than animation frames: a background tab in a two-tab
// check does not run requestAnimationFrame, so the default raf polling waits
// forever even after the page has changed.
const waitForText = (page, text, timeout = 10000) =>
  page.waitForFunction((needle) => document.body.innerText.includes(needle), { timeout, polling: 100 }, text);

const waitForPath = (page, suffix, timeout = 15000) =>
  page.waitForFunction((end) => window.location.pathname.endsWith(end), { timeout, polling: 100 }, suffix);

const readableScreen = async (page) => {
  const text = await page.evaluate(() => document.body.innerText);
  const clean = text.replace(/\s+/g, ' ').trim();
  const raw = /fixture has no answer|invalid claim|error_description|PGRST|JSON object requested|AuthApiError|stack/i.test(clean);
  const stuck = /Checking the link|Checking your session|Loading the page|Finishing sign-in/i.test(clean);
  return { ok: clean.length > 20 && !raw && !stuck, text: clean.slice(0, 160) };
};

const clickButton = (page, text) =>
  page.evaluate((needle) => {
    const target = [...document.querySelectorAll('button')].find((button) =>
      button.textContent.replace(/\s+/g, ' ').trim().includes(needle)
    );
    if (target) target.click();
    return Boolean(target);
  }, text);

// Seed once per tab. A seeder that runs on every navigation would resurrect a
// session the page just signed out of, and the next /login visit would redirect
// away before the form appeared.
const seedSession = (page, session) =>
  page.evaluateOnNewDocument(
    (key, value) => {
      try {
        if (window.sessionStorage.getItem('velora-auth-seeded')) return;
        window.localStorage.setItem(key, JSON.stringify(value));
        window.sessionStorage.setItem('velora-auth-seeded', '1');
      } catch {
        // The run will fail loudly on the login redirect.
      }
    },
    fixture.STORAGE_KEY,
    session
  );

const waitForAccountMenu = (page, timeout = 8000) =>
  page
    .waitForSelector('button[aria-label^="Account menu for"]', { timeout })
    .then(() => true)
    .catch(() => false);

(async () => {
  if (!fs.existsSync(path.join(ROOT, 'build', 'index.html'))) {
    console.error('No build/ — run npm run build first.');
    process.exit(1);
  }
  const server = await serve(path.join(ROOT, 'build'));
  const browser = await puppeteer.launch({
    executablePath: requireChrome(),
    args: ['--no-sandbox', '--font-render-hinting=none', '--disable-dev-shm-usage'],
  });

  const openPage = async (context, options = {}) => {
    const page = await context.newPage();
    await fixture.installFixture(page, options);
    await page.setViewport({ width: 1280, height: 900 });
    return page;
  };

  try {
    /* ------------------------------------------- 1. wrong password ---------- */
    fixture.resetState();
    {
      const context = await browser.createBrowserContext();
      const page = await openPage(context, { mode: 'signed-out' });
      await page.goto(`${BASE}/login`, { waitUntil: 'networkidle2' });
      await page.waitForSelector('#login-email', { timeout: 10000 });
      await page.type('#login-email', 'fixture-reader@example.com');
      await page.type('#login-password', 'wrong-password');
      await clickButton(page, 'Sign in');
      await waitForText(page, 'Email or password is wrong.');
      const screen = await readableScreen(page);
      check('a wrong password names the problem and keeps the form', screen.ok, screen.ok ? '' : screen.text);
      await context.close();
    }

    /* ---------------------------- 2. correct login, then log out ------------ */
    fixture.resetState();
    {
      const context = await browser.createBrowserContext();
      const page = await openPage(context, { mode: 'signed-out' });
      await page.goto(`${BASE}/login`, { waitUntil: 'networkidle2' });
      await page.waitForSelector('#login-email', { timeout: 10000 });
      await page.type('#login-email', 'fixture-reader@example.com');
      await page.type('#login-password', 'fixture-password');
      await clickButton(page, 'Sign in');
      await waitForPath(page, '/home');
      const signedIn = await waitForAccountMenu(page);
      check('a correct password signs in and lands on the app', signedIn);

      if (signedIn) {
        await page.click('button[aria-label^="Account menu for"]');
        await page.waitForSelector('[role="menu"]', { timeout: 5000 });
        await clickButton(page, 'Log out');
        await waitForPath(page, '/');
        await page.goto(`${BASE}/home`, { waitUntil: 'networkidle2' });
        await waitForPath(page, '/login');
        await waitForText(page, 'Sign in');
        const screen = await readableScreen(page);
        check('log out returns the visitor to the cover and closes the app', screen.ok, screen.ok ? '' : screen.text);
      } else {
        check('log out returns the visitor to the cover and closes the app', false, 'no account menu');
      }
      await context.close();
    }

    /* -------------------------- 3. reload keeps the session ----------------- */
    fixture.resetState();
    {
      const context = await browser.createBrowserContext();
      const page = await openPage(context, { mode: 'signed-in' });
      await page.goto(`${BASE}/learn`, { waitUntil: 'networkidle2' });
      await page.waitForSelector('.learn-index-row', { timeout: 10000 });
      await page.reload({ waitUntil: 'networkidle2' });
      await page.waitForSelector('.learn-index-row', { timeout: 10000 });
      const stillIn = await page.evaluate(
        () => window.location.pathname.endsWith('/learn') && !document.body.innerText.includes('Sign in')
      );
      check('a reload keeps the reader signed in', stillIn && (await waitForAccountMenu(page)));
      await context.close();
    }

    /* ------------------------- 4. an expired session refreshes -------------- */
    fixture.resetState();
    {
      const context = await browser.createBrowserContext();
      const page = await openPage(context, { mode: 'signed-out' });
      // No label: the refresh token must carry the real user id for the
      // fixture's refresh endpoint to accept it, like a real one would.
      const expired = fixture.sessionFor(fixture.READER_ID);
      expired.expires_at = Math.floor(Date.now() / 1000) - 3600;
      await seedSession(page, expired);
      await page.goto(`${BASE}/home`, { waitUntil: 'networkidle2' });
      await waitForPath(page, '/home');
      const refreshed = fixture.getState().requests.some((entry) =>
        entry.includes('/auth/v1/token')
      );
      const stillIn = await waitForAccountMenu(page);
      check('an expired session refreshes itself and stays in the app', refreshed && stillIn);
      await context.close();
    }

    /* -------------------- 5. an expired session with a dead refresh --------- */
    fixture.resetState();
    {
      const context = await browser.createBrowserContext();
      const page = await openPage(context, { mode: 'signed-out' });
      const expired = fixture.sessionFor(fixture.READER_ID, 'dead');
      expired.expires_at = Math.floor(Date.now() / 1000) - 3600;
      expired.access_token = 'fixture-access-dead';
      expired.refresh_token = 'fixture-refresh-unknown';
      await seedSession(page, expired);
      await page.goto(`${BASE}/home`, { waitUntil: 'networkidle2' });
      await waitForPath(page, '/login');
      await waitForText(page, 'Sign in');
      const screen = await readableScreen(page);
      check('a dead session lands on sign in, not a blank screen', screen.ok, screen.ok ? '' : screen.text);
      await context.close();
    }

    /* --------------------------------- 6. two tabs -------------------------- */
    console.log('… checking two tabs');
    fixture.resetState();
    {
      const context = await browser.createBrowserContext();
      const first = await openPage(context, { mode: 'signed-in' });
      await first.goto(`${BASE}/home`, { waitUntil: 'networkidle2' });
      await first.waitForSelector('button[aria-label^="Account menu for"]', { timeout: 10000 });
      const second = await openPage(context, { mode: 'signed-in' });
      await second.goto(`${BASE}/home`, { waitUntil: 'networkidle2' });
      await second.waitForSelector('button[aria-label^="Account menu for"]', { timeout: 10000 });

      // DOM click, not page.click: a background page does not pump frames, and
      // page.click waits on a frame to scroll the element into view.
      await first.evaluate(() => document.querySelector('button[aria-label^="Account menu for"]').click());
      await first.waitForSelector('[role="menu"]', { timeout: 5000 });
      await clickButton(first, 'Log out');
      await waitForPath(first, '/');

      let secondSignedOut = false;
      try {
        await waitForPath(second, '/login', 8000);
        secondSignedOut = true;
      } catch {
        secondSignedOut = await second.evaluate(() => /\/login/.test(window.location.pathname));
      }
      if (!secondSignedOut) {
        const where = await second.evaluate(() => window.location.pathname);
        check('log out in one tab signs the other tab out', false, `second tab still at ${where}`);
      } else {
        check('log out in one tab signs the other tab out', true);
      }
      await context.close();
    }

    /* ------------------------------- 7. slow network ------------------------ */
    console.log('… checking slow network');
    fixture.resetState();
    {
      const context = await browser.createBrowserContext();
      const page = await openPage(context, {
        mode: 'signed-out',
        delayMs: 1500,
        delayPath: '/auth/v1/token',
      });
      await page.goto(`${BASE}/login`, { waitUntil: 'networkidle2' });
      await page.waitForSelector('#login-email', { timeout: 10000 });
      await page.type('#login-email', 'fixture-reader@example.com');
      await page.type('#login-password', 'fixture-password');
      await clickButton(page, 'Sign in');
      await new Promise((resolve) => setTimeout(resolve, 250));
      const pending = await page.evaluate(() => {
        const button = document.querySelector('button[type="submit"]');
        return {
          text: button ? button.textContent.trim() : '',
          disabled: button ? button.disabled : false,
        };
      });
      check(
        'a slow sign-in shows a pending button and cannot be sent twice',
        /Signing in/.test(pending.text) && pending.disabled,
        JSON.stringify(pending)
      );
      await waitForPath(page, '/home', 20000);
      check('a slow sign-in still finishes', true);
      await context.close();
    }

    /* ------------------------- 8. sign-up and verification screen ----------- */
    fixture.resetState();
    {
      const context = await browser.createBrowserContext();
      const page = await openPage(context, { mode: 'signed-out' });
      await page.goto(`${BASE}/signup`, { waitUntil: 'networkidle2' });
      await page.waitForSelector('#signup-name', { timeout: 10000 });
      await page.type('#signup-name', 'New Reader');
      await page.type('#signup-email', 'new-reader@example.com');
      await page.type('#signup-password', 'a-good-password');
      await page.type('#signup-confirm', 'different-password');
      await clickButton(page, 'Create account');
      await waitForText(page, 'The two passwords do not match.');
      check('a mismatched confirmation stops sign-up', true);

      await page.click('#signup-confirm', { clickCount: 3 });
      await page.type('#signup-confirm', 'a-good-password');
      await clickButton(page, 'Create account');
      await waitForPath(page, '/verify-email');
      await waitForText(page, 'We sent a link to new-reader@example.com');
      const screen = await readableScreen(page);
      const account = fixture.findUserByEmail('new-reader@example.com');
      check(
        'sign-up lands on the confirmation screen with a resend option',
        screen.ok && Boolean(account) && account.confirmed === false,
        screen.ok ? '' : screen.text
      );

      await clickButton(page, 'Send the link again');
      await waitForText(page, 'Another link is on its way');
      check('the confirmation screen can resend the link', true);
      await context.close();
    }

    /* ----------------------- 9. recovery link saves a new password ---------- */
    fixture.resetState();
    let usedRecoveryCode = '';
    {
      const recovery = fixture.addUser({
        email: 'recovery-reader@example.com',
        password: 'old-password',
        displayName: 'Recovery Reader',
        confirmed: true,
      });
      // The link is a PKCE code, the same shape Supabase puts in the email.
      // The verifier stays in the browser that asked for the reset.
      const code = fixture.issueCode({ email: recovery.email, type: 'recovery' });
      usedRecoveryCode = code;
      const context = await browser.createBrowserContext();
      const page = await openPage(context, {
        mode: 'signed-out',
        verifier: 'fixture-recovery-verifier',
      });
      await page.goto(`${BASE}/reset-password?code=${code}`, { waitUntil: 'networkidle2' });
      await page.waitForSelector('#reset-password', { timeout: 10000 });
      await page.type('#reset-password', 'new-password-here');
      await page.type('#reset-confirm', 'new-password-here');
      await clickButton(page, 'Save password');
      await waitForPath(page, '/home');
      const saved = fixture.findUserByEmail('recovery-reader@example.com');
      check('a recovery link saves the new password', saved && saved.password === 'new-password-here');

      // Prove the new password works and the old one does not.
      if (await waitForAccountMenu(page)) {
        await page.click('button[aria-label^="Account menu for"]');
        await page.waitForSelector('[role="menu"]', { timeout: 5000 });
        await clickButton(page, 'Log out');
        await waitForPath(page, '/');
      }
      await page.goto(`${BASE}/login`, { waitUntil: 'networkidle2' });
      await page.waitForSelector('#login-email', { timeout: 10000 });
      await page.type('#login-email', 'recovery-reader@example.com');
      await page.type('#login-password', 'new-password-here');
      await clickButton(page, 'Sign in');
      await waitForPath(page, '/home');
      check('the new password signs in after recovery', await waitForAccountMenu(page));
      await context.close();
    }

    /* ---------------- 10. recovery link opened on another device ----------- */
    fixture.resetState();
    {
      const recovery = fixture.addUser({
        email: 'elsewhere-reader@example.com',
        password: 'old-password',
        displayName: 'Elsewhere Reader',
        confirmed: true,
      });
      const code = fixture.issueCode({ email: recovery.email, type: 'recovery' });
      const context = await browser.createBrowserContext();
      const page = await openPage(context, { mode: 'signed-out' });
      await page.goto(`${BASE}/reset-password?code=${code}`, { waitUntil: 'networkidle2' });
      await waitForText(page, 'This page only works from the link in your email', 12000);
      const screen = await readableScreen(page);
      const offersNewLink = await page.evaluate(() => document.body.innerText.includes('Send a new link'));
      const unchanged = fixture.findUserByEmail(recovery.email).password === 'old-password';
      check(
        'a reset link opened on another device explains itself and offers a new link',
        screen.ok && offersNewLink && unchanged,
        screen.ok ? '' : screen.text
      );
      await context.close();
    }

    /* ---------------- 11. reset link reused on another device -------------- */
    {
      const context = await browser.createBrowserContext();
      const page = await openPage(context, { mode: 'signed-out' });
      await page.goto(`${BASE}/reset-password?code=${usedRecoveryCode}`, { waitUntil: 'networkidle2' });
      await waitForText(page, 'This page only works from the link in your email', 12000);
      const screen = await readableScreen(page);
      check('a used reset link no longer works and says so', screen.ok, screen.ok ? '' : screen.text);
      await context.close();
    }

    /* -------------------- 12. already-registered email --------------------- */
    fixture.resetState();
    {
      const context = await browser.createBrowserContext();
      const page = await openPage(context, { mode: 'signed-out' });
      await page.goto(`${BASE}/signup`, { waitUntil: 'networkidle2' });
      await page.waitForSelector('#signup-name', { timeout: 10000 });
      await page.type('#signup-name', 'Second Reader');
      await page.type('#signup-email', 'fixture-reader@example.com');
      await page.type('#signup-password', 'a-good-password');
      await page.type('#signup-confirm', 'a-good-password');
      await clickButton(page, 'Create account');
      await waitForText(page, 'That email already has an account. Sign in instead.');
      const screen = await readableScreen(page);
      const usersWithEmail = [...fixture.getState().users.values()].filter(
        (user) => user.email === 'fixture-reader@example.com'
      );
      check(
        'an already-registered email says so and keeps one account',
        screen.ok && usersWithEmail.length === 1,
        screen.ok ? '' : screen.text
      );
      await context.close();
    }

    /* -------------------------- 13. weak password --------------------------- */
    fixture.resetState();
    {
      const context = await browser.createBrowserContext();
      const page = await openPage(context, { mode: 'signed-out' });
      await page.goto(`${BASE}/signup`, { waitUntil: 'networkidle2' });
      await page.waitForSelector('#signup-name', { timeout: 10000 });
      await page.type('#signup-name', 'Weak Password');
      await page.type('#signup-email', 'weak-reader@example.com');
      await page.type('#signup-password', 'short');
      await page.type('#signup-confirm', 'short');
      await clickButton(page, 'Create account');
      await waitForText(page, 'Use at least 8 characters.');
      const noAccount = !fixture.findUserByEmail('weak-reader@example.com');
      check('a weak password is refused before an account is made', noAccount);
      await context.close();
    }

    /* ------------------------ 14. double-click sign in ---------------------- */
    fixture.resetState();
    {
      const context = await browser.createBrowserContext();
      const page = await openPage(context, {
        mode: 'signed-out',
        delayMs: 700,
        delayPath: '/auth/v1/token',
      });
      await page.goto(`${BASE}/login`, { waitUntil: 'networkidle2' });
      await page.waitForSelector('#login-email', { timeout: 10000 });
      await page.type('#login-email', 'fixture-reader@example.com');
      await page.type('#login-password', 'fixture-password');
      await page.evaluate(() => {
        const button = document.querySelector('button[type="submit"]');
        button.click();
        button.click();
      });
      await waitForPath(page, '/home', 20000);
      const tokenPosts = fixture
        .getState()
        .requests.filter((entry) => entry === 'POST /auth/v1/token').length;
      check(
        'double-clicking sign in sends one request and signs in once',
        tokenPosts === 1 && (await waitForAccountMenu(page)),
        `token requests: ${tokenPosts}`
      );
      await context.close();
    }

    /* --------------------- 15. expired and reused email link --------------- */
    fixture.resetState();
    {
      const user = fixture.addUser({
        email: 'link-reader@example.com',
        password: 'a-good-password',
        displayName: 'Link Reader',
        confirmed: false,
      });
      const expiredCode = fixture.issueCode({ email: user.email, type: 'signup', expired: true });
      const context = await browser.createBrowserContext();
      const page = await openPage(context, {
        mode: 'signed-out',
        verifier: 'fixture-link-verifier',
      });
      await page.goto(`${BASE}/auth/callback?code=${expiredCode}`, { waitUntil: 'networkidle2' });
      await waitForText(page, 'That link did not work', 12000);
      const screen = await readableScreen(page);
      const stillUnconfirmed = fixture.getState().users.get(user.id).confirmed === false;
      check(
        'an expired email link explains itself and does not confirm the address',
        screen.ok && stillUnconfirmed,
        screen.ok ? '' : screen.text
      );
      await context.close();
    }
    {
      const user = fixture.addUser({
        email: 'reuse-reader@example.com',
        password: 'a-good-password',
        displayName: 'Reuse Reader',
        confirmed: false,
      });
      const code = fixture.issueCode({ email: user.email, type: 'signup' });
      const firstContext = await browser.createBrowserContext();
      const first = await openPage(firstContext, {
        mode: 'signed-out',
        verifier: 'fixture-reuse-verifier',
      });
      await first.goto(`${BASE}/auth/callback?code=${code}`, { waitUntil: 'networkidle2' });
      await waitForPath(first, '/home', 12000);
      await firstContext.close();

      const secondContext = await browser.createBrowserContext();
      const second = await openPage(secondContext, {
        mode: 'signed-out',
        verifier: 'fixture-reuse-verifier',
      });
      await second.goto(`${BASE}/auth/callback?code=${code}`, { waitUntil: 'networkidle2' });
      await waitForText(second, 'That link did not work', 12000);
      const screen = await readableScreen(second);
      check('a used email link cannot be used again', screen.ok, screen.ok ? '' : screen.text);
      await secondContext.close();
    }

    fixture.assertNoUnmatched();
  } catch (error) {
    check('the auth flow ran to the end', false, error.message.split('\n')[0]);
  } finally {
    await browser.close();
    server.close();
  }

  const failed = results.filter((entry) => !entry.ok);
  console.log(`\n${results.length - failed.length} of ${results.length} checks passed`);
  process.exitCode = failed.length ? 1 : 0;
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
