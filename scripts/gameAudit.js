// Every game and simulation is reachable on its own route and renders
// something a person can act on.
//
// The old audit lived inside the games hub and clicked tabs. Games now have URLs
// (/practice/games/:id), so this opens each one directly, checks the page did
// not fall through to "That game is not here", looks for interactive controls,
// and fails on a console error.
const fs = require('fs');
const path = require('path');
const http = require('http');

const puppeteer = require('puppeteer-core');
const { installFixture } = require('./lib/fixtureBackend');

const { stripBase, basePath } = require('./auditServe');
const { requireChrome } = require('./chrome');

const PORT = Number(process.env.PORT || 4175);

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
      const urlPath = stripBase(req.url);
      let filePath = path.join(root, urlPath);
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(root, 'index.html');
      }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream' });
      res.end(fs.readFileSync(filePath));
    });
    server.listen(PORT, () => resolve(server));
  });

const GAMES = ['quiz', 'scrabble', 'chain', 'duel', 'puzzle', 'relativity', 'brain'];
const SIMULATIONS = ['newton', 'projectile', 'freefall', 'waves', 'orbit'];

const main = async () => {
  const buildDir = path.join(__dirname, '..', 'build');
  if (!fs.existsSync(buildDir)) {
    console.error('build/ not found. Run npm run build first.');
    process.exit(2);
  }
  const chrome = requireChrome();
  if (!chrome) {
    console.error('No Chrome binary found. Set CHROME_PATH.');
    process.exit(2);
  }
  const server = await serve(buildDir);
  const url = `http://127.0.0.1:${server.address().port}`;
  const browser = await puppeteer.launch({
    executablePath: chrome,
    headless: 'new',
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  });
  const failures = [];
  const BASE = basePath();

  // The index must list every game and simulation, or the route is orphaned.
  const index = await browser.newPage();
  if (process.env.VELORA_FIXTURE === '1') await installFixture(index, { mode: process.env.VELORA_FIXTURE_MODE || 'signed-in' });
  await index.goto(`${url}${BASE}/practice`, { waitUntil: 'domcontentloaded' });
  await index.waitForSelector('main h1', { timeout: 20000 });
  const links = (await index.evaluate(() =>
    [...document.querySelectorAll('a.ui-row')].map((row) => row.getAttribute('href')).filter(Boolean)
  )).map((href) => href.replace(BASE, ''));
  GAMES.forEach((game) => {
    if (!links.includes(`/practice/games/${game}`)) failures.push({ game, reason: 'not listed on Practice' });
  });
  SIMULATIONS.forEach((sim) => {
    if (!links.includes(`/practice/games/sim-${sim}`)) failures.push({ sim, reason: 'simulation not listed on Practice' });
  });
  await index.close();

  for (const [label, route] of [
    ...GAMES.map((game) => [game, `/practice/games/${game}`]),
    ...SIMULATIONS.map((sim) => [`sim-${sim}`, `/practice/games/sim-${sim}`]),
  ]) {
    const page = await browser.newPage();
  if (process.env.VELORA_FIXTURE === '1') await installFixture(page, { mode: process.env.VELORA_FIXTURE_MODE || 'signed-in' });
    await page.setViewport({ width: 1280, height: 900 });
    const errors = [];
    page.on('pageerror', (err) => errors.push(String(err.message || err)));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text().slice(0, 300));
    });
    await page.goto(`${url}${BASE}${route}`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('main h1', { timeout: 20000 });
    const report = await page.evaluate(() => ({
      heading: document.querySelector('main h1')?.textContent.trim() || null,
      missing: /not here/i.test(document.body.innerText),
      controls: document.querySelectorAll('button, input, select, textarea').length,
      text: document.body.innerText.length,
    }));

    console.log(`${label.padEnd(14)} h1=${String(report.heading).slice(0, 24).padEnd(24)} controls=${report.controls}`);

    if (report.missing) failures.push({ game: label, reason: 'route fell through to "not here"' });
    if (!report.heading) failures.push({ game: label, reason: 'no heading' });
    if (report.text < 200) failures.push({ game: label, reason: 'page has almost no text' });
    if (report.text > 200 && report.controls === 0) failures.push({ game: label, reason: 'no interactive control' });
    if (errors.length) failures.push({ game: label, reason: 'console error', errors: errors.slice(0, 4) });
    await page.close();
  }

  await browser.close();
  server.close();
  if (failures.length) {
    console.error('\nFAILURES:');
    failures.forEach((failure) => console.error(JSON.stringify(failure)));
    process.exit(1);
  }
  console.log('\ngame audit passed: every game and simulation is reachable and interactive');
};

main().catch((err) => {
  console.error(err);
  process.exit(2);
});
