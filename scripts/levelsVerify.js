// Multi-level reads still render every level.
//
// Black holes is the read with the most levels; the philosophy, history and
// computer science reads share the same component. This opens each deep read on
// its own route and checks the level rail has real entries and every entry
// renders a titled level rather than an empty panel.
const fs = require('fs');
const path = require('path');
const http = require('http');

const puppeteer = require('puppeteer-core');
const { installFixture } = require('./lib/fixtureBackend');

const ROOT = path.join(__dirname, '..', 'build');
const PORT = Number(process.env.PORT || 4179);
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

const READS = ['black-holes', 'philosophy-core', 'history-core', 'cs-core'];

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
  const page = await browser.newPage();
  if (process.env.VELORA_FIXTURE === '1') await installFixture(page, { mode: process.env.VELORA_FIXTURE_MODE || 'signed-in' });
  await page.setViewport({ width: 1440, height: 900 });
  const errors = [];
  page.on('pageerror', (err) => errors.push(String(err.message || err)));
  const failures = [];
  const BASE = basePath();

  for (const read of READS) {
    await page.goto(`${url}${BASE}/deep/${read}`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.deep-read-container', { timeout: 20000 }).catch(() => {});
    const levels = await page.evaluate(() =>
      [...document.querySelectorAll('.bhm-rail-list li')].map((item) => item.innerText.trim()).filter(Boolean)
    );
    if (levels.length === 0) {
      failures.push({ read, reason: 'no levels in the rail' });
      continue;
    }
    for (let index = 0; index < levels.length; index += 1) {
      const clicked = await page.evaluate((i) => {
        const button = document.querySelectorAll('.bhm-rail-list li button, .bhm-rail-list li a')[i];
        if (!button) return false;
        button.click();
        return true;
      }, index);
      if (!clicked) {
        failures.push({ read, level: index, reason: 'level is not clickable' });
        continue;
      }
      await new Promise((resolve) => setTimeout(resolve, 250));
      const state = await page.evaluate(() => ({
        title: document.querySelector('.bhm-level-title')?.textContent.trim() || null,
        text: (document.querySelector('.bhm-content')?.innerText || '').length,
      }));
      if (!state.title) failures.push({ read, level: index, reason: 'level has no title' });
      if (state.text < 200) failures.push({ read, level: index, reason: 'level has almost no content' });
    }
    console.log(`${read}: ${levels.length} levels rendered`);
  }

  if (errors.length) failures.push({ reason: 'page error', errors: errors.slice(0, 5) });

  await browser.close();
  server.close();
  if (failures.length) {
    console.error('\nFAILURES:');
    failures.forEach((failure) => console.error(JSON.stringify(failure)));
    process.exit(1);
  }
  console.log('\ndeep reads verified: every level renders real content');
};

main().catch((err) => {
  console.error(err);
  process.exit(2);
});
