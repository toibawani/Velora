/**
 * shots-redesign.js
 *
 * Screenshot one screen at 1440 and 375 into docs/redesign, for the before /
 * after pair every redesign item has to produce. jsdom cannot tell you whether
 * a page looks calm, so the only honest check is a real browser.
 *
 * Usage:
 *   node scripts/shots-redesign.js --label home-before --screen home
 *   node scripts/shots-redesign.js --label home-after  --screen home
 *
 * Options:
 *   --url    base URL of a running dev server (default http://localhost:3111)
 *   --out    output directory (default docs/redesign)
 *   --label  file prefix, e.g. home-before
 *   --screen home | lab | lab-mechanics | learn | lesson | atlas | domain
 */
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');
const { requireChrome } = require('./chrome');

const arg = (name, fallback) => {
  const i = process.argv.indexOf(name);
  return i === -1 ? fallback : process.argv[i + 1];
};

const URL = arg('--url', 'http://localhost:3111');
const OUT = path.resolve(arg('--out', 'docs/redesign'));
const LABEL = arg('--label', 'screen');
const SCREEN = arg('--screen', 'home');
// Paper is the intended reading ground; the app's auto theme follows the OS,
// and a headless browser reports dark, which would show a different design.
const THEME = arg('--theme', 'light');
const WIDTHS = [1440, 375];

const settle = (ms = 900) => new Promise((r) => setTimeout(r, ms));

/** The same real entry flow as scripts/shots.js: no faked session. */
const signIn = async (page) => {
  await page.goto(URL, { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => localStorage.setItem('velora_onboarding_done', '1'));
  await page.goto(URL, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('button', { timeout: 30000 });
  // A second page in the same browser profile already has the name from the
  // first width, so the form is not there to type into. Returning here is what
  // keeps 375 from timing out behind a 1440 that already signed in.
  const alreadyIn = await page
    .waitForSelector('.mobile-bottom-nav button', { timeout: 6000 })
    .then(() => true)
    .catch(() => false);
  if (alreadyIn) {
    await settle(800);
    return;
  }
  for (let i = 0; i < 20; i += 1) {
    const moved = await page.evaluate(() => {
      const b = [...document.querySelectorAll('button, a')].find((x) =>
        /start learning|look around|begin your exploration/i.test(x.textContent.trim())
      );
      if (!b) return false;
      b.click();
      return true;
    });
    if (moved) break;
    await settle(400);
  }
  await page.waitForSelector('#profile-name', { timeout: 30000 });
  await page.type('#profile-name', 'Ada Lovelace');
  await page.click('button[type="submit"]');
  const interests = await page.$('.subject-selection-grid');
  if (interests) {
    await page.evaluate(() => {
      const b = [...document.querySelectorAll('button[type="submit"]')].pop();
      if (b) b.click();
    });
    await settle(800);
  }
  await page.waitForSelector('.mobile-bottom-nav button', { timeout: 30000 });
  await settle(800);
};

/** The welcome toast sits over the doors while it is on screen. */
const dismissToast = (page) =>
  page.evaluate(() => {
    const close = [...document.querySelectorAll('button')].find(
      (b) => /^(close|dismiss)/i.test((b.getAttribute('aria-label') || b.textContent || '').trim())
    );
    if (close) close.click();
  });

const clickBar = (page, label) =>
  page.evaluate((t) => {
    const bars = [...document.querySelectorAll('.mobile-bottom-nav')];
    const target = bars
      .flatMap((bar) => [...bar.querySelectorAll('button, a')])
      .find((b) => b.textContent.trim() === t);
    if (!target) return false;
    target.click();
    return true;
  }, label);

const clickText = (page, src) =>
  page.evaluate((s) => {
    const target = [...document.querySelectorAll('button, a [role="button"]')].find(
      (b) => new RegExp(s, 'i').test(b.textContent.trim()) && b.offsetParent !== null
    );
    if (!target) return false;
    target.click();
    return true;
  }, src);

const walk = async (page, screen = SCREEN) => {
  if (screen === 'home') return true;
  // The reader itself: Learn, then the first written topic in the list.
  if (SCREEN === 'lesson') {
    if (!(await clickBar(page, 'Learn'))) return false;
    await settle(1400);
    const opened = await page.evaluate(() => {
      const name = (b) => (b.querySelector('.topic-name')?.textContent || '').trim();
      const buttons = [...document.querySelectorAll('.topic-btn')];
      const target = buttons.find((b) => name(b) === 'Motion') || buttons[0];
      if (!target) return false;
      target.click();
      return true;
    });
    await settle(1800);
    return opened;
  }
  if (SCREEN === 'learn') return clickBar(page, 'Learn');
  if (screen === 'lab') return clickBar(page, 'Simulate');
  if (SCREEN === 'lab-mechanics') {
    if (!(await clickBar(page, 'Simulate'))) return false;
    await settle(900);
    return clickText(page, 'open the mechanics lab');
  }
  if (screen === 'atlas') {
    await page.evaluate(() => document.querySelector('.mobile-nav-toggle')?.click());
    await settle(500);
    const opened = await page.evaluate(() => {
      const item = [...document.querySelectorAll('.mobile-nav-item')].find(
        (b) => b.textContent.trim() === 'The atlas'
      );
      if (!item) return false;
      item.click();
      return true;
    });
    await settle(1400);
    return opened;
  }
  if (SCREEN === 'domain') {
    if (!(await walk(page, 'atlas'))) return false;
    const opened = await page.evaluate(() => {
      const link = [...document.querySelectorAll('button')].find((b) =>
        /^Open the Physics page/.test(b.textContent.trim())
      );
      if (!link) return false;
      link.click();
      return true;
    });
    await settle(1400);
    return opened;
  }
  throw new Error(`unknown --screen ${SCREEN}`);
};

const main = async () => {
  const chromePath = requireChrome();
  if (!chromePath) {
    console.error('No Chrome binary found. Set CHROME_PATH.');
    process.exit(2);
  }
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await puppeteer.launch({
    executablePath: chromePath,
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  });

  const problems = [];
  for (const width of WIDTHS) {
    const page = await browser.newPage();
    await page.emulateMediaFeatures([
      { name: 'prefers-color-scheme', value: THEME === 'dark' ? 'dark' : 'light' },
    ]);
    await page.setViewport({ width, height: 900, deviceScaleFactor: 1 });
    page.on('console', (m) => m.type() === 'error' && problems.push(`${width} console: ${m.text()}`));
    page.on('pageerror', (e) => problems.push(`${width} pageerror: ${e.message}`));

    await signIn(page);
    const reached = await walk(page);
    if (reached === false) {
      problems.push(`${width}: could not reach ${SCREEN}`);
    }
    await settle(2200);
    await dismissToast(page);
    await settle(400);
    // The whole first screen at 1440; the first viewport at 375, because a
    // full-page shot there draws the fixed bottom bar across the middle of the
    // page and makes a working screen look broken.
    const fullPage = width === 1440;
    await page.screenshot({ path: path.join(OUT, `${LABEL}-${width}.png`), fullPage });
    console.log(`wrote ${path.join(OUT, `${LABEL}-${width}.png`)} at ${width}px`);
    await page.close();
  }

  await browser.close();
  if (problems.length) {
    problems.forEach((p) => console.error(p));
    process.exitCode = 1;
  }
};

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
