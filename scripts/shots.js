/**
 * Screenshot the running app for visual review.
 *
 * Captures every route the redesign touches in light and dark, at 1440 and
 * 375, into docs/screenshots/ (gitignored). jsdom cannot answer "does this
 * look right", so this is the only way to check spacing, type and the covers.
 *
 * Usage: node scripts/shots.js [--url http://127.0.0.1:3005/Velora]
 */
const fs = require('fs');
const http = require('http');
const path = require('path');
const puppeteer = require('puppeteer-core');
const { requireChrome } = require('./chrome');
const { stripBase } = require('./auditServe');

const arg = (name, fallback) => {
  const i = process.argv.indexOf(name);
  return i === -1 ? fallback : process.argv[i + 1];
};

const PORT = Number(arg('--port', 4174));
const BASE = arg('--url', `http://127.0.0.1:${PORT}`).replace(/\/$/, '');
const OUT = path.resolve(arg('--out', path.join('docs', 'screenshots')));
const ONLY = arg('--only', '');

const ROUTES = [
  ['front', '/'],
  ['learn', '/learn'],
  ['field', '/learn/science'],
  ['discipline', '/learn/science/physics'],
  ['lesson', '/learn/science/physics/motion'],
  ['dictionary', '/dictionary'],
  ['entry', '/dictionary/momentum'],
  ['practice', '/practice'],
  ['game', '/practice/games/quiz'],
  ['me', '/me'],
  ['progress', '/me/progress'],
  ['signin', '/?auth=signin'],
  ['terms', '/terms'],
];

const THEME_KEY = 'velora_theme_preference';
const THEMES = ['light', 'dark'];
const WIDTHS = [1440, 375];

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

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

/** Serve the production build the same way the audits do. */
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
    server.listen(PORT, () => resolve(server));
  });

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const server = await serve(path.resolve('build'));
  const browser = await puppeteer.launch({
    executablePath: requireChrome(),
    args: ['--no-sandbox', '--font-render-hinting=none'],
  });

  const page = await browser.newPage();
  page.on('pageerror', (error) => console.error('pageerror:', error.message));

  let count = 0;
  for (const [name, route] of ROUTES) {
    if (ONLY && !ONLY.split(',').includes(name)) continue;
    for (const theme of THEMES) {
      for (const width of WIDTHS) {
        await page.setViewport({ width, height: width === 375 ? 812 : 900, deviceScaleFactor: 1 });
        await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' });
        await page.evaluate(
          (key, value) => {
            localStorage.setItem(key, value);
            localStorage.setItem('velora_onboarding_done', '1');
          },
          THEME_KEY,
          theme
        );
        await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle2' });
        await wait(600);
        // A first-run tour or a modal must not be what the review sees.
        await page.evaluate(() => {
          const tour = document.querySelector('.onboarding-overlay, .tour-overlay');
          if (tour) tour.remove();
        });
        const file = path.join(OUT, `${name}-${theme}-${width}.png`);
        await page.screenshot({ path: file, fullPage: true });
        count += 1;
        console.log(path.relative(process.cwd(), file));
      }
    }
  }

  await browser.close();
  server.close();
  console.log(`\n${count} screenshots in ${path.relative(process.cwd(), OUT)}`);
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
