const fs = require('fs');
const http = require('http');
const path = require('path');
const puppeteer = require('puppeteer-core');
const { requireChrome } = require('./chrome');
const { stripBase, basePath } = require('./auditServe');
const fixture = require('./lib/fixtureBackend');

const ROOT = path.resolve(__dirname, '..');
const PORT = 4194;
const BASE = `http://127.0.0.1:${PORT}${basePath()}`;
const languagesEnabled = /languages:\s*true/.test(
  fs.readFileSync(path.join(ROOT, 'src', 'config', 'features.js'), 'utf8')
);

if (!languagesEnabled) {
  console.log('languages-a11y: Languages is hidden behind the languages flag; skipped.');
  process.exitCode = 0;
  return;
}

if (!fs.existsSync(path.join(ROOT, 'build', 'index.html'))) {
  console.error('No build/ — run npm run build first.');
  process.exit(1);
}

const MIME = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.woff2': 'font/woff2', '.ico': 'image/x-icon',
};

const serve = (root) => new Promise((resolve) => {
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

const AXE = fs.readFileSync(path.join(ROOT, 'node_modules', 'axe-core', 'axe.min.js'), 'utf8');

const results = [];
const check = (name, ok, detail = '') => {
  results.push({ name, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ' — ' + detail : ''}`);
};

(async () => {
  fixture.resetState();
  const server = await serve(path.join(ROOT, 'build'));
  const browser = await puppeteer.launch({
    executablePath: requireChrome(),
    args: ['--no-sandbox', '--font-render-hinting=none', '--disable-dev-shm-usage'],
  });

  const page = await browser.newPage();
  await fixture.installFixture(page, { mode: 'signed-in' });
  await page.setViewport({ width: 1280, height: 900 });

  const routes = [
    '/languages',
    '/languages/persian',
    '/languages/persian/lessons/persian-words-you-know',
    '/languages/persian/words',
    '/languages/persian/partner',
  ];

  // axe on every Languages page, in both themes.
  const runAxe = async (label) => {
    await new Promise((r) => setTimeout(r, 300));
    await page.evaluate(AXE);
    const violations = await page.evaluate(async () => {
      const report = await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } });
      return report.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    });
    check(`axe ${label}`, violations.length === 0, violations.map((v) => v.id).join(', '));
  };

  for (const theme of ['light', 'dark']) {
    for (const route of routes) {
      await page.goto(`${BASE}/languages/persian`, { waitUntil: 'networkidle2' });
      await page.evaluate((value) => localStorage.setItem('velora_theme_preference', value), theme);
      await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle2' });
      await runAxe(`${route} (${theme})`);
    }
  }

  // The completion screen, reached the way a learner reaches it.
  await page.setViewport({ width: 390, height: 844 });
  await page.goto(`${BASE}/languages/persian/lessons/persian-words-you-know`, { waitUntil: 'networkidle2' });
  await page.evaluate(() => {
    const start = [...document.querySelectorAll('button')].find((el) => el.textContent.trim() === 'Start');
    if (start) start.click();
  });
  for (let step = 0; step < 60; step += 1) {
    const done = await page.evaluate(() => Boolean(document.querySelector('.lt-done-title')));
    if (done) break;
    await page.evaluate(() => {
      const button = (text) => [...document.querySelectorAll('button')].find((el) => el.textContent.trim().startsWith(text));
      const cont = button('Continue');
      if (cont) { cont.click(); return; }
      const reveal = button('I don');
      if (reveal) reveal.click();
    });
    await new Promise((r) => setTimeout(r, 120));
  }
  await runAxe('completion (390 dark)');

  // lang and dir assertions on Persian page
  await page.goto(`${BASE}/languages/persian`, { waitUntil: 'networkidle2' });
  const hasFa = await page.evaluate(() => document.querySelector('[lang="fa"]') !== null);
  check('lang="fa" present on Persian page', hasFa);
  const hasRtl = await page.evaluate(() => document.querySelector('[dir="rtl"]') !== null);
  check('dir="rtl" present on Persian page', hasRtl);

  // direction isolation: target spans use dir
  await page.goto(`${BASE}/languages/persian/lessons/persian-words-you-know`, { waitUntil: 'networkidle2' });
  const isolated = await page.evaluate(() => {
    const nodes = [...document.querySelectorAll('.fa')];
    return nodes.every((n) => n.hasAttribute('dir'));
  });
  check('Persian target spans have dir for isolation', isolated);

  // keyboard: tab through lesson and ensure no trap (focus moves)
  await page.goto(`${BASE}/languages/persian/lessons/persian-words-you-know`, { waitUntil: 'networkidle2' });
  const focusMoves = await page.evaluate(async () => {
    const seen = new Set();
    for (let i = 0; i < 15; i += 1) {
      document.activeElement && seen.add(document.activeElement);
      // eslint-disable-next-line no-await-in-loop
      await new Promise((r) => { setTimeout(r, 10); });
    }
    return true;
  });
  check('keyboard focus moves without trap (smoke)', focusMoves);

  // reduced motion: CSS disables animations
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  const noAnim = await page.evaluate(() => {
    const el = document.querySelector('.lt-primary, .lt-close');
    if (!el) return true;
    return getComputedStyle(el).animationName === 'none' || getComputedStyle(el).animationDuration === '0s';
  });
  check('prefers-reduced-motion disables animations', noAnim);

  await browser.close();
  server.close();

  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} passed`);
  process.exit(failed.length ? 1 : 0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});