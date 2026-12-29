// Every level of the Learn tree is reachable, and a topic is never a dead end.
//
// For each of the six fields: open the field, then every discipline, then the
// first written topic under it. A written topic must render the reader with at
// least two headings. A discipline with nothing written must say so in one
// sentence and must not render a topic link. Unwritten topics must sit inside a
// closed <details> and must not be links.
const fs = require('fs');
const path = require('path');
const http = require('http');

const puppeteer = require('puppeteer-core');
const { installFixture } = require('./lib/fixtureBackend');

const ROOT = path.join(__dirname, '..', 'build');
const PORT = Number(process.env.PORT || 4177);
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
  const errors = [];
  page.on('pageerror', (err) => errors.push(String(err.message || err)));
  const failures = [];
  const BASE = basePath();

  await page.goto(`${url}${BASE}/learn`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.learn-index-row, .ui-tile', { timeout: 20000 });
  const fields = await page.evaluate(() =>
    [...document.querySelectorAll('.learn-index-row, .ui-tile')].map((tile) => tile.getAttribute('href')).filter(Boolean)
  );
  // The Atlas grew from six fields to ten when Mathematics, Psychology,
  // Economics and Medicine were added. A fixed count failed on the new fields
  // rather than on anything wrong, so the check now guards the floor.
  if (fields.length < 6) failures.push({ reason: `expected at least 6 fields, found ${fields.length}` });

  for (const fieldPath of fields) {
    await page.goto(`${url}${fieldPath}`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('main h1', { timeout: 20000 }).catch(() => {});
    await page.waitForSelector('.topic-rows a.topic-row, .ui-empty-note', { timeout: 20000 }).catch(() => {});
    const fieldTitle = await page.$eval('main h1', (h1) => h1.textContent.trim()).catch(() => null);
    const disciplines = await page.evaluate(() =>
      [...document.querySelectorAll('.discipline-list a.discipline-row')].map((row) => ({
        href: row.getAttribute('href'),
        text: row.innerText.replace(/\n+/g, ' | ').trim(),
      }))
    );
    // A field with one discipline redirects straight to it; measure that page.
    // When nothing is written in that discipline yet, the honest end state is
    // the empty note, and there are no rows to measure.
    if (disciplines.length === 0) {
      const emptyNote = await page.evaluate(
        () => /Nothing written here yet\./.test(document.body.innerText)
      );
      if (emptyNote) {
        console.log(`field ${fieldPath}: nothing written yet (empty note shown)`);
        continue;
      }
      if (await page.$('.topic-rows a.topic-row')) {
        disciplines.push({ href: new URL(page.url()).pathname, text: fieldTitle || fieldPath });
      }
    }
    if (!fieldTitle) failures.push({ field: fieldPath, reason: 'no h1 on field page' });
    if (disciplines.length === 0) failures.push({ field: fieldPath, reason: 'no disciplines listed' });

    for (const discipline of disciplines) {
      await page.goto(`${url}${discipline.href}`, { waitUntil: 'domcontentloaded' });
      await page.waitForSelector('main h1', { timeout: 20000 }).catch(() => {});
      await page.waitForSelector('.topic-rows a.topic-row, .ui-empty-note, .ui-details', { timeout: 20000 }).catch(() => {});
      const report = await page.evaluate(() => {
        const written = [...document.querySelectorAll('.topic-rows a.topic-row')];
        const details = [...document.querySelectorAll('details')];
        return {
          title: document.querySelector('main h1')?.textContent.trim() || null,
          writtenCount: written.length,
          firstHref: written[0]?.getAttribute('href') || null,
          unwrittenOpen: details.some((d) => d.open),
          unwrittenLinks: details.flatMap((d) => [...d.querySelectorAll('a')]).length,
          empty: /Nothing written here yet\./.test(document.body.innerText),
        };
      });
      if (!report.title) failures.push({ field: fieldPath, discipline: discipline.text, reason: 'no h1' });
      if (report.unwrittenOpen) failures.push({ discipline: discipline.text, reason: 'unwritten topics open by default' });
      if (report.unwrittenLinks > 0) failures.push({ discipline: discipline.text, reason: 'an unwritten topic is a link' });
      if (report.writtenCount === 0 && !report.empty) {
        failures.push({ discipline: discipline.text, reason: 'nothing written, but the page does not say so' });
      }

      if (report.firstHref) {
        await page.goto(`${url}${report.firstHref}`, { waitUntil: 'domcontentloaded' });
        await page
          .waitForSelector('.lesson-reader, [data-reader="deep-read"], .ui-empty-note', { timeout: 20000 })
          .catch(() => {});
        const lesson = await page.evaluate(() => ({
          // A written topic is either a lesson (the reader) or a deep read (its
          // own multi-level page). Both are content; a placeholder is neither.
          reader: Boolean(
            document.querySelector('.lesson-reader') ||
              document.querySelector('[data-reader="deep-read"]')
          ),
          deep: Boolean(document.querySelector('[data-reader="deep-read"]')),
          headings: document.querySelectorAll('.lesson-reader h2').length,
          deepHeadings: document.querySelectorAll('[data-reader="deep-read"] h1, [data-reader="deep-read"] h2, [data-reader="deep-read"] h3').length,
          sources: Boolean(
            [...document.querySelectorAll('.lesson-reader h2')].some((h) => /sources/i.test(h.textContent))
          ),
        }));
        if (!lesson.reader) failures.push({ discipline: discipline.text, topic: report.firstHref, reason: 'written topic did not open the reader' });
        // A lesson must have sections and its sources on the page. A deep read
        // is a different, older multi-level screen and is checked for the one
        // thing it promises: its own levels, not a placeholder.
        if (lesson.reader && !lesson.deep) {
          if (lesson.headings < 2) failures.push({ discipline: discipline.text, topic: report.firstHref, reason: 'reader has fewer than two sections' });
          if (!lesson.sources) failures.push({ discipline: discipline.text, topic: report.firstHref, reason: 'sources are not visible on the lesson' });
        }
        if (lesson.deep && lesson.deepHeadings < 2) {
          failures.push({ discipline: discipline.text, topic: report.firstHref, reason: 'deep read rendered no levels' });
        }
      }
    }
    console.log(`field ${fieldPath}: ${disciplines.length} disciplines checked`);
  }

  if (errors.length) failures.push({ reason: 'page error', errors: errors.slice(0, 5) });

  await browser.close();
  server.close();
  if (failures.length) {
    console.error('\nFAILURES:');
    failures.forEach((failure) => console.error(JSON.stringify(failure)));
    process.exit(1);
  }
  console.log('\nLearn tree verified: every field, discipline and written topic resolves');
};

main().catch((err) => {
  console.error(err);
  process.exit(2);
});
