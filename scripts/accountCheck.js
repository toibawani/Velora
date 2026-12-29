#!/usr/bin/env node
/**
 * npm run test:account — the account flows, in a real browser, with no network.
 *
 * Every Supabase call is answered by scripts/lib/fixtureBackend.js. The fixture
 * knows one password ('fixture-password'), creates users, confirms email links
 * and remembers what was written, so this proves both halves of each rule:
 * a correct current password is accepted and a wrong one is refused; a pending
 * email keeps the current address; a confirmation link in each of its three
 * states ends on a screen a person can read.
 *
 * This is not a substitute for the unit tests in src/pages/accountPage.test.js.
 * It catches what jsdom cannot: a real form submit, a real React Router
 * navigation, a real PKCE exchange and a real redirect.
 */
const fs = require('fs');
const http = require('http');
const path = require('path');
const puppeteer = require('puppeteer-core');
const { requireChrome } = require('./chrome');
const { stripBase, basePath } = require('./auditServe');
const fixture = require('./lib/fixtureBackend');

const ROOT = path.resolve(__dirname, '..');
const PORT = 4192;
const BASE = `http://127.0.0.1:${PORT}${basePath()}`;
const MIME = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
};

const serve = (root) =>
  new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = stripBase(req.url);
      let filePath = path.join(root, urlPath);
      if (!filePath.startsWith(root)) {
        res.writeHead(403).end();
        return;
      }
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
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

const waitForText = async (page, text, timeout = 8000) => {
  await page.waitForFunction(
    (needle) => document.body.innerText.includes(needle),
    { timeout },
    text
  );
};

/** The screen must explain itself: no white page, no raw provider error, no spinner. */
const readableScreen = async (page) => {
  const text = await page.evaluate(() => document.body.innerText);
  const clean = text.replace(/\s+/g, ' ').trim();
  const raw = /fixture has no answer|invalid claim|error_description|PGRST|JSON object requested|AuthApiError|stack/i.test(clean);
  const stuck = /Checking the link|Checking your session|Loading the page|Finishing sign-in/i.test(clean);
  return { ok: clean.length > 20 && !raw && !stuck, text: clean.slice(0, 160) };
};

(async () => {
  if (!fs.existsSync(path.join(ROOT, 'build', 'index.html'))) {
    console.error('No build/ — run npm run build first.');
    process.exit(1);
  }
  const server = await serve(path.join(ROOT, 'build'));
  const browser = await puppeteer.launch({
    executablePath: requireChrome(),
    args: ['--no-sandbox', '--font-render-hinting=none'],
  });

  const openPage = async (options = {}) => {
    const context = await browser.createBrowserContext();
    const page = await context.newPage();
    await fixture.installFixture(page, options);
    await page.setViewport({ width: 1280, height: 900 });
    return page;
  };

  try {
    /* ---------------------------------------------- the four original flows -- */
    fixture.resetState();
    const page = await openPage({ mode: 'signed-in' });
    await page.goto(`${BASE}/me/account`, { waitUntil: 'networkidle2' });
    await page.waitForSelector('#account-current-password', { timeout: 10000 });

    // 1. A wrong current password is refused in the password form.
    await page.type('#account-current-password', 'wrong-one');
    await page.type('#account-password', 'a-good-password');
    await page.type('#account-confirm-password', 'a-good-password');
    await page.evaluate(() => {
      const target = [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Change password');
      if (target) target.click();
    });
    await waitForText(page, 'Current password is wrong.');
    check('a wrong current password is refused', true);

    // 2. The correct current password (fixture) changes it. Triple click selects
    // the field's text so typing replaces it through React's own handler.
    await page.click('#account-current-password', { clickCount: 3 });
    await page.type('#account-current-password', 'fixture-password');
    await page.evaluate(() => {
      const target = [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Change password');
      if (target) target.click();
    });
    await waitForText(page, 'Your password is changed.');
    check('a correct current password is accepted', true);

    // 3. An email change names the new address and keeps the current one. The
    // current password is the one check 2 just set; the fixture now remembers
    // it, where the old one accepted any request and hid this coupling.
    await page.type('#account-email-current', 'a-good-password');
    await page.type('#account-email', 'new-fixture@example.com');
    await page.evaluate(() => {
      const target = [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Change email');
      if (target) target.click();
    });
    await waitForText(page, 'Check new-fixture@example.com to confirm');
    const stillOld = await page.evaluate(() => document.body.innerText.includes('fixture-reader@example.com'));
    check('a pending email does not replace the current address', stillOld);

    // 4. A reset request answers without saying whether the account exists.
    await page.goto(`${BASE}/forgot-password`, { waitUntil: 'networkidle2' });
    await page.type('#forgot-email', 'fixture-reader@example.com');
    await page.evaluate(() => {
      const target = [...document.querySelectorAll('button')].find((b) => b.textContent.includes('Send reset link'));
      if (target) target.click();
    });
    await waitForText(page, 'If an account exists for that email');
    check('a reset request gives the same answer for any address', true);
    fixture.assertNoUnmatched();

    /* ------------------------------------------------------ 5. resend email -- */
    fixture.resetState();
    const unconfirmed = fixture.addUser({
      email: 'pending-reader@example.com',
      password: 'a-good-password',
      displayName: 'Pending Reader',
      confirmed: false,
    });
    const pendingPage = await openPage({ mode: 'signed-out' });
    await pendingPage.evaluateOnNewDocument(
      (key, value) => {
        try {
          window.localStorage.setItem(key, JSON.stringify(value));
        } catch {
          // The page will redirect to login and the check will fail there.
        }
      },
      fixture.STORAGE_KEY,
      fixture.sessionFor(unconfirmed.id, 'pending')
    );
    await pendingPage.goto(`${BASE}/verify-email`, { waitUntil: 'networkidle2' });
    await pendingPage.waitForSelector('button[type="button"].auth-submit', { timeout: 10000 });
    await pendingPage.evaluate(() => {
      const target = [...document.querySelectorAll('button')].find((b) =>
        /Send the link again/i.test(b.textContent)
      );
      if (target) target.click();
    });
    await waitForText(pendingPage, 'Another link is on its way');
    const resendScreen = await readableScreen(pendingPage);
    check('an unconfirmed account can resend the link', resendScreen.ok, resendScreen.ok ? '' : resendScreen.text);
    fixture.assertNoUnmatched();

    /* --------------------------------- 6. callback, the link worked (ok) ----- */
    fixture.resetState();
    const newReader = fixture.addUser({
      email: 'journey-reader@example.com',
      password: 'a-good-password',
      displayName: 'Journey Reader',
      confirmed: false,
    });
    const okCode = fixture.issueCode({ email: newReader.email, type: 'signup' });
    const okPage = await openPage({ mode: 'signed-out', verifier: 'fixture-pkce-verifier-ok' });
    await okPage.goto(`${BASE}/auth/callback?code=${okCode}`, { waitUntil: 'networkidle2' });
    await okPage.waitForFunction(() => window.location.pathname.endsWith('/home'), { timeout: 12000 });
    const okScreen = await readableScreen(okPage);
    const confirmedNow = fixture.getState().users.get(newReader.id).confirmed;
    check(
      'a valid confirmation link signs the reader in and confirms the email',
      confirmedNow && okScreen.ok,
      okScreen.ok ? '' : okScreen.text
    );
    fixture.assertNoUnmatched();

    /* ----------------------------------------- 7. callback, the link expired - */
    const expiredPage = await openPage({ mode: 'signed-out' });
    await expiredPage.goto(
      `${BASE}/auth/callback?error=access_denied&error_code=otp_expired&error_description=Email+link+is+invalid+or+has+expired`,
      { waitUntil: 'networkidle2' }
    );
    await waitForText(expiredPage, 'That link did not work', 12000);
    const expiredScreen = await readableScreen(expiredPage);
    const hasNewLink = await expiredPage.evaluate(() => document.body.innerText.includes('Send a new link'));
    check('an expired confirmation link explains itself and offers a new one', expiredScreen.ok && hasNewLink, expiredScreen.text);

    /* ----------------------------------------- 8. callback, the link invalid - */
    const invalidPage = await openPage({ mode: 'signed-out', verifier: 'fixture-pkce-verifier-invalid' });
    await invalidPage.goto(`${BASE}/auth/callback?code=not-a-real-code`, { waitUntil: 'networkidle2' });
    await waitForText(invalidPage, 'That link did not work', 12000);
    const invalidScreen = await readableScreen(invalidPage);
    check('an invalid confirmation code explains itself', invalidScreen.ok, invalidScreen.ok ? '' : invalidScreen.text);

    /* ---------------------------- 9. an expired recovery link landing page --- */
    const recoveryPage = await openPage({ mode: 'signed-out' });
    await recoveryPage.goto(
      `${BASE}/reset-password?error=access_denied&error_code=otp_expired&error_description=Email+link+is+invalid+or+has+expired`,
      { waitUntil: 'networkidle2' }
    );
    await waitForText(recoveryPage, 'This page only works from the link in your email', 10000);
    const recoveryScreen = await readableScreen(recoveryPage);
    const recoveryLink = await recoveryPage.evaluate(() => document.body.innerText.includes('Send a new link'));
    check('an expired recovery link explains itself and offers a new one', recoveryScreen.ok && recoveryLink, recoveryScreen.text);
    fixture.assertNoUnmatched();
  } catch (error) {
    const page = (await browser.pages()).slice(-1)[0];
    let where = '';
    let text = '';
    try {
      where = page.url();
      text = await page.evaluate(() => document.body.innerText.slice(0, 200));
    } catch {
      // The page may already be closed.
    }
    check('the account flow ran to the end', false, `${error.message.split('\n')[0]} at ${where} :: ${text.replace(/\s+/g, ' ')}`);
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
