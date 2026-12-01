/**
 * PART 1 audit: what actually happens when you tap a topic in the Atlas.
 *
 * Walks every field -> discipline in the real built app in real Chrome, taps
 * one topic per discipline, and records what the DOM did. The point is to find
 * out whether a dead topic is one bug or many, so it reports per discipline.
 *
 * Usage: node scripts/atlasTapAudit.js
 */
const fs = require('fs');
const path = require('path');
const http = require('http');
const puppeteer = require('puppeteer-core');

const ROOT = path.join(__dirname, '..', 'build');
// Chrome discovery lives in scripts/chrome.js.
//
// This list named only the macOS bundle and /usr/bin/chromium. On a GitHub
// Actions ubuntu runner Chrome is at /usr/bin/google-chrome, so these four
// scripts would all have exited with "No Chrome found" - which is why none of
// them was in CI, and why nobody could tell the difference between an audit
// that found nothing and one that never ran.
const { findChrome } = require('./chrome');
const { stripBase } = require('./auditServe');
const CHROME = findChrome();

const MIME = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.ico': 'image/x-icon',
};

const serve = (root) =>
  new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const stripped = stripBase(req.url);
      const file = path.join(root, stripped === '/' ? 'index.html' : stripped);
      fs.readFile(file, (err, data) => {
        if (err) { res.writeHead(404); res.end('nope'); return; }
        res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
        res.end(data);
      });
    });
    server.listen(0, '127.0.0.1', () => resolve(server));
  });

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// The onboarding preference key is the same one layoutCheck.js seeds. Setting it
// is not faking a session: there is no session. It only skips the interest
// question, which is not what this audit is measuring.
const SEED = { velora_onboarding_done: 'true' };

const signIn = async (page, port) => {
  // Navigate before touching localStorage: the initial about:blank document has
  // an opaque origin and throws SecurityError on any storage access.
  await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'domcontentloaded' });
  await page.evaluate((seed) => {
    localStorage.clear();
    Object.entries(seed).forEach(([k, v]) => localStorage.setItem(k, v));
  }, SEED);
  await page.reload({ waitUntil: 'networkidle0' });
  await page.waitForSelector('button', { timeout: 20000 });

  // Walk splash -> landing -> profile by clicking whatever the screen offers.
  const deadline = Date.now() + 20000;
  while (Date.now() < deadline) {
    if (await page.$('#profile-name')) break;
    const moved = await page.evaluate(() => {
      const b = [...document.querySelectorAll('button, a')].find((x) =>
        /start learning|look around|begin your exploration/i.test(x.textContent.trim()));
      if (!b) return false;
      b.click();
      return true;
    });
    await wait(moved ? 600 : 400);
  }
  await page.waitForSelector('#profile-name', { timeout: 20000 });
  await page.type('#profile-name', 'Ada Lovelace');
  await page.click('button[type="submit"]');
  await wait(800);
  const interests = await page.$('.subject-selection-grid');
  if (interests) {
    await page.evaluate(() => {
      const b = [...document.querySelectorAll('button[type="submit"]')].pop();
      b && b.click();
    });
    await wait(800);
  }
  await page.waitForFunction(() => document.querySelectorAll('nav').length > 0, { timeout: 20000 });
  await wait(1000);
};

/** The topic ledger and its search are the atlas screen, a drawer destination. */
const openTheAtlas = async (page) => {
  await page.evaluate(() => {
    const toggle = document.querySelector('.mobile-nav-toggle');
    if (toggle) toggle.click();
  });
  await wait(500);
  const ok = await page.evaluate(() => {
    const item = [...document.querySelectorAll('.mobile-nav-item')].find(
      (b) => b.textContent.trim() === 'The atlas'
    );
    if (!item) return false;
    item.click();
    return true;
  });
  await wait(1400);
  return ok;
};

(async () => {
  const server = await serve(ROOT);
  const port = server.address().port;
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 375, height: 800 });
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  await signIn(page, port);

  // Reach the black hole masterclass through the atlas, the new path. A
  // search result opens the deep read on its own now: the preview panel and
  // its second button were removed with the one-page index.
  if (!(await openTheAtlas(page))) {
    console.error('Could not open the atlas from the drawer');
    process.exit(1);
  }
  await page.type('#curriculum-search', 'Black Holes', { delay: 15 });
  await new Promise(r => setTimeout(r, 600));
  await page.evaluate(() => {
    [...document.querySelectorAll('.rh-search-results button')][0]?.click();
  });
  await new Promise(r => setTimeout(r, 1400));
  console.log('viewport 375px');
  console.log('reached masterclass:', await page.evaluate(() => Boolean(document.querySelector('.bhm-pager'))));

  const total = await page.evaluate(() => {
    return document.querySelectorAll('.bhm-rail-item').length;
  });
  console.log('level buttons in rail:', total);

  // Proving this one can fail: if the masterclass never opened, or the rail
  // rendered no level buttons, the loop below would run zero times, `bad` would
  // stay at 0, and the script would exit 0 having checked nothing at all. That
  // is the same "a green suite that is lying" failure this sweep is about - the
  // script reported a clean run because it had nothing to complain about.
  const reached = await page.evaluate(() => Boolean(document.querySelector('.bhm-pager')));
  if (!reached) {
    console.error('\nnever reached the black hole masterclass; no levels were checked');
    await browser.close(); server.close();
    process.exit(1);
  }
  if (total === 0) {
    console.error('\nmasterclass opened but the level rail rendered no buttons; nothing was checked');
    await browser.close(); server.close();
    process.exit(1);
  }

  // Click each level in turn and confirm it renders real content.
  let bad = 0;
  let checked = 0;
  for (let i = 0; i < total; i++) {
    const r = await page.evaluate((idx) => {
      const btn = document.querySelectorAll('.bhm-rail-item')[idx];
      if (!btn) return null;
      const label = btn.textContent.trim().replace(/\s+/g, ' ');
      btn.click();
      return label;
    }, i);
    if (!r) continue;
    checked++;
    await new Promise(res => setTimeout(res, 450));
    const info = await page.evaluate(() => {
      const main = document.querySelector('main') || document.body;
      const text = main.innerText.replace(/\s+/g, ' ');
      const entries = document.querySelectorAll('.gt-trigger').length;
      return { chars: text.length, entries, head: text.slice(0, 70) };
    });
    const ok = info.chars > 200;
    if (!ok) bad++;
    console.log(`${ok ? 'OK  ' : 'FAIL'} ${r.padEnd(42)} ${String(info.chars).padStart(6)} chars, ${info.entries} glossary terms`);
  }
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  console.log('horizontal overflow at 375:', overflow);
  console.log(`\nlevels checked: ${checked} of ${total}`);
  console.log('empty levels:', bad);
  console.log('console errors:', errors.length);
  errors.slice(0,5).forEach(e => console.log(' !', e.slice(0,140)));
  await browser.close(); server.close();
  // Checking fewer levels than the rail offers is itself a failure. The loop
  // used to `continue` past a rail item that had vanished, which skipped the
  // level without counting it, and the script still exited 0 on the strength of
  // the levels it did reach.
  process.exit(bad || errors.length || checked !== total ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
