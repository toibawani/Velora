// Measures every control a person can click, at 1440 and 375, and reports the
// ones with no accessible name and the decorative icons that are wrongly
// exposed to the screen reader.
//
// Runs against the BUILT app: axe in jsdom cannot see the page as rendered.
// The pages come from src/navigation.js, so a new route is measured without
// editing this file.
const fs = require('fs');
const path = require('path');
const http = require('http');

const puppeteer = require('puppeteer-core');
const { installFixture } = require('./lib/fixtureBackend');

const { stripBase, basePath } = require('./auditServe');
const { requireChrome } = require('./chrome');

const PORT = Number(process.env.PORT || 4174);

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

const audit = (page) =>
  page.evaluate(() => {
    const accessibleName = (el) => {
      const aria = el.getAttribute('aria-label');
      if (aria && aria.trim()) return aria.trim();
      const labelledBy = el.getAttribute('aria-labelledby');
      if (labelledBy) {
        const text = labelledBy
          .split(/\s+/)
          .map((id) => document.getElementById(id))
          .filter(Boolean)
          .map((n) => n.textContent.trim())
          .join(' ');
        if (text) return text;
      }
      if (el.title && el.title.trim()) return el.title.trim();
      return (el.innerText || el.textContent || '').trim();
    };

    const unnamed = [];
    for (const el of document.querySelectorAll('button, a[href], [role="button"]')) {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;
      if (el.closest('[aria-hidden="true"]')) continue;
      if (!accessibleName(el)) {
        unnamed.push({
          tag: el.tagName.toLowerCase(),
          cls: String(el.className || '').slice(0, 60),
          html: el.outerHTML.slice(0, 90),
        });
      }
    }

    // A decorative icon must be hidden from assistive tech. An svg inside a
    // link with no aria-hidden and no title is announced as "graphic".
    const exposedIcons = [];
    for (const svg of document.querySelectorAll('a svg, button svg')) {
      if (svg.getAttribute('aria-hidden') === 'true') continue;
      if (svg.querySelector('title')) continue;
      exposedIcons.push(svg.parentElement.outerHTML.slice(0, 90));
    }

    return { unnamed, exposedIcons: exposedIcons.slice(0, 10), unnamedCount: unnamed.length };
  });

const languagesEnabled = /languages:\s*true/.test(
  fs.readFileSync(path.join(__dirname, '..', 'src', 'config', 'features.js'), 'utf8')
);

const readRoutes = () => {
  const source = fs.readFileSync(path.join(__dirname, '..', 'src', 'navigation.js'), 'utf8');
  const start = source.indexOf('export const ROUTES = [');
  const body = source.slice(start, source.indexOf('];', start));
  return [...body.matchAll(/\{\s*id:\s*'([^']+)',\s*name:\s*'([^']+)',\s*path:\s*'([^']+)'/g)].map(
    ([, id, name, routePath]) => ({ id, name, path: routePath })
  );
};

const ROUTES = readRoutes();
if (ROUTES.length < 20) {
  console.error(`navigation.js parsed as ${ROUTES.length} routes, expected at least 20. The parser is out of date.`);
  process.exit(2);
}

const BASE = basePath();
const SKIP = new Set(['landing', 'login', 'signup', 'forgot-password', 'reset-password', 'verify-email']);

const SEED = {
  velora_onboarding_done: 'true',
  velora_local_profile: JSON.stringify({ name: 'Ada Lovelace', createdAt: '2026-01-01T00:00:00.000Z' }),
};

const main = async () => {
  const buildDir = path.join(__dirname, '..', 'build');
  if (!fs.existsSync(buildDir)) {
    console.error('build/ not found. Run npm run build first.');
    process.exit(2);
  }
  const server = await serve(buildDir);
  const url = `http://127.0.0.1:${server.address().port}`;
  const chromePath = requireChrome();
  if (!chromePath) {
    console.error('No Chrome binary found. Set CHROME_PATH.');
    process.exit(2);
  }
  const browser = await puppeteer.launch({
    executablePath: chromePath,
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  });

  const failures = [];
  for (const width of [1440, 375]) {
    const page = await browser.newPage();
  if (process.env.VELORA_FIXTURE === '1') await installFixture(page, { mode: process.env.VELORA_FIXTURE_MODE || 'signed-in' });
    await page.setViewport({ width, height: 900 });
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.evaluate((seed) => {
      localStorage.clear();
      for (const [key, value] of Object.entries(seed)) localStorage.setItem(key, value);
    }, SEED);

    for (const route of ROUTES.filter(
      (item) =>
        !SKIP.has(item.id) &&
        (languagesEnabled || (item.id !== 'languages' && !item.id.startsWith('language-')))
    )) {
      await page.goto(`${url}${BASE}${route.path}`, { waitUntil: 'domcontentloaded' });
      await page.waitForSelector('main h1', { timeout: 20000 }).catch(() => {});
      const result = await audit(page);
      console.log(`${width}px ${route.name.padEnd(18)} unnamed=${result.unnamedCount} exposed-icons=${result.exposedIcons.length}`);
      if (result.unnamedCount) {
        failures.push({ width, route: route.name, reason: 'controls with no accessible name', unnamed: result.unnamed });
      }
      if (result.exposedIcons.length) {
        failures.push({ width, route: route.name, reason: 'decorative icons exposed', icons: result.exposedIcons });
      }
    }
    await page.close();
  }

  await browser.close();
  server.close();
  if (failures.length) {
    console.error('\nFAILURES:');
    for (const failure of failures) console.error(JSON.stringify(failure));
    process.exit(1);
  }
  console.log('\nnaming check passed: every control has an accessible name');
};

main().catch((err) => {
  console.error(err);
  process.exit(2);
});
