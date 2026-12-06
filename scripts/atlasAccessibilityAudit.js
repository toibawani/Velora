// Learn search and field tiles, measured in real Chrome at 1440 and 375.
//
// The old atlas had a search box whose label was assumed to come from Tailwind,
// so it printed twice. This is the replacement: the label must exist, be
// associated with the input, and be visually hidden; the tiles must have
// accessible names; a query must return results that say where each result
// lives; and neither width may push the page past the right edge.
const fs = require('fs');
const path = require('path');
const http = require('http');

const puppeteer = require('puppeteer-core');
const { installFixture, assertNoUnmatched } = require('./lib/fixtureBackend');

const ROOT = path.join(__dirname, '..', 'build');
const PORT = Number(process.env.PORT || 4176);
const { findChrome } = require('./chrome');
const { stripBase, basePath } = require('./auditServe');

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
      const stripped = stripBase(req.url);
      const file = path.join(root, stripped === '/' ? 'index.html' : stripped);
      const target = !fs.existsSync(file) || fs.statSync(file).isDirectory() ? path.join(root, 'index.html') : file;
      res.writeHead(200, { 'Content-Type': MIME[path.extname(target)] || 'application/octet-stream' });
      res.end(fs.readFileSync(target));
    });
    server.listen(PORT, () => resolve(server));
  });

const main = async () => {
  if (!fs.existsSync(ROOT)) {
    console.error('build/ not found. Run npm run build first.');
    process.exit(2);
  }
  const chrome = findChrome();
  if (!chrome) {
    console.error('No Chrome found. Set CHROME_PATH.');
    process.exit(1);
  }
  const server = await serve(ROOT);
  const url = `http://127.0.0.1:${server.address().port}`;
  const browser = await puppeteer.launch({ executablePath: chrome, headless: 'new', args: ['--no-sandbox'] });
  const failures = [];
  const BASE = basePath();

  for (const width of [1440, 375]) {
    const page = await browser.newPage();
  if (process.env.VELORA_FIXTURE === '1') await installFixture(page, { mode: process.env.VELORA_FIXTURE_MODE || 'signed-in' });
    await page.setViewport({ width, height: 900 });
    const errors = [];
    page.on('pageerror', (err) => errors.push(String(err.message || err)));
    await page.goto(`${url}${BASE}/learn`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.learn-index-row, .ui-tile', { timeout: 20000 });

    const report = await page.evaluate(() => {
      const input = document.querySelector('#learn-search');
      const label = input ? document.querySelector(`label[for="${input.id}"]`) : null;
      const labelRect = label ? label.getBoundingClientRect() : null;
      const tiles = [...document.querySelectorAll('.learn-index-row, .ui-tile')];
      return {
        input: Boolean(input),
        labelText: label ? label.textContent.trim() : null,
        labelClipped: labelRect ? labelRect.width <= 2 && labelRect.height <= 2 : false,
        tileCount: tiles.length,
        tileNames: tiles.map((tile) => tile.textContent.trim().slice(0, 40)),
        tilesPast: tiles.filter((tile) => tile.getBoundingClientRect().right > document.documentElement.clientWidth + 1).length,
      };
    });

    if (!report.input) failures.push({ width, reason: 'search input missing' });
    if (!report.labelText) failures.push({ width, reason: 'search input has no label' });
    if (!report.labelClipped) failures.push({ width, reason: 'search label is not visually hidden' });
    if (report.tileCount !== 6) failures.push({ width, reason: `expected 6 field tiles, found ${report.tileCount}` });
    if (report.tilesPast > 0) failures.push({ width, reason: 'a field tile is past the right edge' });

    await page.type('#learn-search', 'motion');
    await page.waitForFunction(() => document.querySelectorAll('main .ui-row').length > 0, { timeout: 10000 }).catch(() => {});
    const results = await page.evaluate(() =>
      [...document.querySelectorAll('main .ui-row')].slice(0, 20).map((row) => ({
        text: row.innerText.replace(/\n+/g, ' | ').trim(),
        href: row.getAttribute('href'),
      }))
    );
    if (results.length === 0) failures.push({ width, reason: 'search returned nothing for "motion"' });
    if (results.some((row) => !row.href || !row.href.includes('/learn/'))) {
      failures.push({ width, reason: 'a search result does not link into Learn' });
    }
    if (results.some((row) => !row.text.includes('/'))) {
      failures.push({ width, reason: 'a search result does not show its full path' });
    }
    if (errors.length) failures.push({ width, reason: 'page error', errors });

    console.log(`${width}px learn-search tiles=${report.tileCount} results=${results.length} pageErrors=${errors.length}`);
    await page.close();
  }

  await browser.close();
  server.close();
  if (failures.length) {
    console.error('\nFAILURES:');
    failures.forEach((failure) => console.error(JSON.stringify(failure)));
    process.exit(1);
  }
  console.log('\nLearn search and tiles pass at both widths');
};

main().catch((err) => {
  console.error(err);
  process.exit(2);
});
