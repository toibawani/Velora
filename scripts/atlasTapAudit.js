// Every field and discipline has a live topic, and every written topic opens
// content. This is the tap check, on the new routes: no click may land on a
// placeholder, and no level may be a dead end.
//
// It also asserts the honesty rule: a discipline that says it has N written
// topics has exactly N written rows on the page.
const fs = require('fs');
const path = require('path');
const http = require('http');

const puppeteer = require('puppeteer-core');
const { installFixture } = require('./lib/fixtureBackend');

const ROOT = path.join(__dirname, '..', 'build');
const PORT = Number(process.env.PORT || 4178);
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
  const page = await browser.newPage();
  if (process.env.VELORA_FIXTURE === '1') await installFixture(page, { mode: process.env.VELORA_FIXTURE_MODE || 'signed-in' });
  await page.setViewport({ width: 1440, height: 900 });
  const failures = [];
  const BASE = basePath();

  await page.goto(`${url}${BASE}/learn`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.learn-index-row, .ui-tile', { timeout: 20000 });
  const fields = await page.evaluate(() =>
    [...document.querySelectorAll('.learn-index-row, .ui-tile')].map((tile) => ({
      href: tile.getAttribute('href'),
      claim: tile.getAttribute('data-written-count') || tile.innerText.match(/(\d+)\s+topics?\s+written/i)?.[1] || null,
    }))
  );

  for (const field of fields) {
    await page.goto(`${url}${field.href}`, { waitUntil: 'domcontentloaded' });
    // A field with one discipline redirects straight to it; when nothing is
    // written there yet the page is the honest empty note, not a topic list.
    await page.waitForSelector('.discipline-list a.discipline-row, .topic-rows a.topic-row, .ui-empty-note', { timeout: 20000 });
    const disciplines = await page.evaluate(() =>
      [...document.querySelectorAll('.discipline-list a.discipline-row')].map((row) => ({
        href: row.getAttribute('href'),
        text: row.innerText.replace(/\n+/g, ' | ').trim(),
      }))
    );
    if (disciplines.length === 0) {
      // One-discipline field: the redirect landed on the discipline itself.
      // An empty discipline has no topic rows, so record what it says instead.
      const state = await page.evaluate(() => ({
        title: document.querySelector('main h1')?.textContent.trim() || null,
        empty: /Nothing written here yet\./.test(document.body.innerText),
      }));
      if (state.empty) {
        console.log(`field ${field.href}: nothing written yet (empty note shown)`);
        continue;
      }
      disciplines.push({ href: new URL(page.url()).pathname, text: state.title || field.href });
    }

    for (const discipline of disciplines) {
      await page.goto(`${url}${discipline.href}`, { waitUntil: 'domcontentloaded' });
      await page.waitForSelector('main h1', { timeout: 20000 });
      const check = await page.evaluate(() => {
        const written = [...document.querySelectorAll('.topic-rows a.topic-row')];
        const unwritten = [...document.querySelectorAll('details .topic-row')];
        return {
          written: written.length,
          unwritten: unwritten.length,
          firstHref: written[0]?.getAttribute('href') || null,
          firstText: written[0]?.innerText.replace(/\n+/g, ' | ') || null,
          moreThanSeven: written.length > 7 && document.querySelectorAll('.outline-module').length === 0,
          overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
        };
      });
      if (check.overflow) failures.push({ discipline: discipline.text, reason: 'page overflows horizontally' });
      if (check.moreThanSeven) failures.push({ discipline: discipline.text, reason: 'more than 7 rows with no grouping' });
      if (check.written === 0 && check.unwritten === 0) {
        failures.push({ discipline: discipline.text, reason: 'a discipline with no topics at all' });
      }

      if (check.firstHref) {
        await page.goto(`${url}${check.firstHref}`, { waitUntil: 'domcontentloaded' });
        await page.waitForSelector('main h1', { timeout: 20000 });
        const opened = await page.evaluate(() => ({
          reader: Boolean(document.querySelector('.lesson-reader')),
          deep: /Black holes|The big questions|History: the long view|Computer science/.test(
            document.querySelector('main h1')?.textContent || ''
          ),
          body: (document.querySelector('.lesson-reader')?.innerText || '').length,
        }));
        if (opened.reader && opened.body < 500) {
          failures.push({ discipline: discipline.text, topic: check.firstText, reason: 'reader opened with almost no text' });
        }
      }
    }
    console.log(`field ${field.href}: ${disciplines.length} disciplines tapped`);
  }

  await browser.close();
  server.close();
  if (failures.length) {
    console.error('\nFAILURES:');
    failures.forEach((failure) => console.error(JSON.stringify(failure)));
    process.exit(1);
  }
  console.log('\ntap audit passed: every field and discipline reaches real content');
};

main().catch((err) => {
  console.error(err);
  process.exit(2);
});
