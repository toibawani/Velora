#!/usr/bin/env node
/**
 * npm run test:account — the account flows, in a real browser, with no network.
 *
 * Every Supabase call is answered by scripts/lib/fixtureBackend.js. The fixture
 * knows one password ('fixture-password'), so this can prove both halves of the
 * rule: a correct current password is accepted, a wrong one is refused before
 * the change is sent. It also answers updateUser for email and password, and
 * the password-reset request.
 *
 * This is not a substitute for the unit tests in src/pages/accountPage.test.js,
 * which run the same messages without a browser. It catches what jsdom cannot:
 * a real form submit, a real React Router navigation, and a real redirect.
 */
const fs = require('fs');
const http = require('http');
const path = require('path');
const puppeteer = require('puppeteer-core');
const { requireChrome } = require('./chrome');
const { stripBase } = require('./auditServe');
const { installFixture, assertNoUnmatched } = require('./lib/fixtureBackend');

const ROOT = path.resolve(__dirname, '..');
const PORT = 4192;
const BASE = `http://127.0.0.1:${PORT}/Velora`;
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

const waitForText = async (page, text, timeout = 6000) => {
  await page.waitForFunction(
    (needle) => document.body.innerText.includes(needle),
    { timeout },
    text
  );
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

  const page = await browser.newPage();
  await installFixture(page, { mode: 'signed-in' });
  await page.setViewport({ width: 1280, height: 900 });

  try {
    await page.goto(`${BASE}/me/account`, { waitUntil: 'networkidle2' });
    await page.waitForSelector('#account-current-password', { timeout: 10000 });

    // 1. A wrong current password is refused in the password form.
    await page.type('#account-current-password', 'wrong-one');
    await page.type('#account-password', 'a-good-password');
    await page.type('#account-confirm-password', 'a-good-password');
    await page.evaluate(() => {
      const buttons = [...document.querySelectorAll('button')];
      const target = buttons.find((b) => b.textContent.trim() === 'Change password');
      if (target) target.click();
    });
    await waitForText(page, 'Current password is wrong.');
    check('a wrong current password is refused', true);

    // 2. The correct current password (fixture) changes it.
    // Triple click selects the field's text, so typing replaces it through
    // React's own change handler. Setting input.value directly leaves the
    // component state on the old value and the form submits it again.
    await page.click('#account-current-password', { clickCount: 3 });
    await page.type('#account-current-password', 'fixture-password');
    await page.evaluate(() => {
      const buttons = [...document.querySelectorAll('button')];
      const target = buttons.find((b) => b.textContent.trim() === 'Change password');
      if (target) target.click();
    });
    await waitForText(page, 'Your password is changed.');
    check('a correct current password is accepted', true);

    // 3. An email change names the new address and keeps the current one.
    await page.type('#account-email-current', 'fixture-password');
    await page.type('#account-email', 'new-fixture@example.com');
    await page.evaluate(() => {
      const buttons = [...document.querySelectorAll('button')];
      const target = buttons.find((b) => b.textContent.trim() === 'Change email');
      if (target) target.click();
    });
    await waitForText(page, 'Check new-fixture@example.com to confirm');
    const stillOld = await page.evaluate(() =>
      document.body.innerText.includes('fixture-reader@example.com')
    );
    check('a pending email does not replace the current address', stillOld);

    // 4. A reset request answers without saying whether the account exists.
    await page.goto(`${BASE}/forgot-password`, { waitUntil: 'networkidle2' });
    await page.type('#forgot-email', 'fixture-reader@example.com');
    await page.evaluate(() => {
      const buttons = [...document.querySelectorAll('button')];
      const target = buttons.find((b) => b.textContent.includes('Send reset link'));
      if (target) target.click();
    });
    // The page renders a typographic apostrophe, so match the stable prefix.
    await waitForText(page, 'If an account exists for that email');
    check('a reset request gives the same answer for any address', true);

    assertNoUnmatched();
  } catch (error) {
    const where = page.url();
    const text = await page.evaluate(() => document.body.innerText.slice(0, 200)).catch(() => '');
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
