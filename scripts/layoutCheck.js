// Horizontal-overflow and console-error regression check against the BUILT app.
//
// The app is now a routed product: every page has a URL, so this audit opens
// the registry's real paths instead of clicking a bottom bar that no longer
// carries thirteen screens. A page that only exists behind a click is still
// measured, because each destination contributes at least its root route.
//
// Lessons are measured too. They are the one page with long unbroken source
// URLs and wide tables, and a lesson that fits at 1440 can still push a 375px
// viewport.
//
// Usage: node scripts/layoutCheck.js [--url http://localhost:4173]
// Exits non-zero on overflow or a console error, so CI fails.

const fs = require('fs');
const path = require('path');
const http = require('http');

const puppeteer = require('puppeteer-core');
const { installFixture } = require('./lib/fixtureBackend');

const WIDTHS = (process.env.LAYOUT_WIDTHS || '1440,375').split(',').map(Number);
const PORT = Number(process.env.PORT || 4173);

const { requireChrome } = require('./chrome');
const { attach, dump } = require('./auditDiagnostics');
const { stripBase, basePath } = require('./auditServe');

const MIME = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.ico': 'image/x-icon',
  '.map': 'application/json',
};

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
      res.writeHead(200, {
        'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream',
      });
      res.end(fs.readFileSync(filePath));
    });
    server.listen(PORT, () => resolve(server));
  });

// A returning reader, so Home renders its name and nothing waits for setup.
const SEED = {
  velora_onboarding_done: 'true',
  velora_local_profile: JSON.stringify({ name: 'Ada Lovelace', createdAt: '2026-01-01T00:00:00.000Z' }),
};

/**
 * The routes the app answers, read from src/navigation.js.
 *
 * navigation.js is a module, so it is parsed. The parser is checked below: if a
 * route stops matching this shape the audit fails rather than quietly walking
 * fewer pages and reporting a pass.
 */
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
const BASE = basePath();

if (ROUTES.length < 20) {
  console.error(
    `navigation.js parsed as ${ROUTES.length} routes, expected at least 20. The parser is out of date, not the app.`
  );
  process.exit(2);
}

// Public auth and legal pages are measured once their screens exist. They are
// listed in navigation.js now so a deep link is documented, not so this walk
// reports a 404 as overflow.
const PUBLIC_ONLY = new Set(['landing', 'login', 'signup', 'forgot-password', 'reset-password', 'verify-email']);

const LESSONS = [
  { subject: 'chemistry', field: 'science', discipline: 'chemistry' },
  { subject: 'biology', field: 'science', discipline: 'biology' },
];

const measure = (page) =>
  page.evaluate(() => {
    const de = document.documentElement;
    const limit = de.clientWidth;
    const inScrollRegion = (el) => {
      for (let p = el.parentElement; p && p !== de; p = p.parentElement) {
        const ox = window.getComputedStyle(p).overflowX;
        if (ox === 'auto' || ox === 'scroll') return true;
      }
      return false;
    };
    const offenders = [];
    for (const el of document.querySelectorAll('body *')) {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;
      if (rect.right <= limit + 1) continue;
      const style = window.getComputedStyle(el);
      if (style.position === 'fixed' && style.visibility === 'hidden') continue;
      if (el.closest('[aria-hidden="true"]')) continue;
      if (inScrollRegion(el)) continue;
      const cls =
        el.className && el.className.baseVal !== undefined
          ? el.className.baseVal
          : String(el.className || '');
      offenders.push({ tag: el.tagName.toLowerCase(), cls: cls.slice(0, 60), right: Math.round(rect.right), limit });
    }
    return {
      scrollWidth: de.scrollWidth,
      clientWidth: de.clientWidth,
      offenders: offenders.slice(0, 8),
    };
  });

const settle = (page) => page.waitForSelector('main h1', { timeout: 20000 });

const openLesson = async (page, lesson) => {
  await page.goto(`${page.__base}/learn/${lesson.field}/${lesson.discipline}`, { waitUntil: 'domcontentloaded' });
  await settle(page);
  const opened = await page.evaluate(() => {
    const link = document.querySelector('.topic-rows a.topic-row');
    if (!link) return false;
    link.click();
    return true;
  });
  if (!opened) return false;
  await page.waitForSelector('.lesson-reader', { timeout: 15000 });
  return true;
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
  const routes = ROUTES.filter(
    (route) =>
      !PUBLIC_ONLY.has(route.id) &&
      (languagesEnabled || (route.id !== 'languages' && !route.id.startsWith('language-')))
  );

  for (const width of WIDTHS) {
    const page = await browser.newPage();
  if (process.env.VELORA_FIXTURE === '1') await installFixture(page, { mode: process.env.VELORA_FIXTURE_MODE || 'signed-in' });
    page.__base = `${url}${BASE}`;
    await page.setViewport({ width, height: 900 });
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.evaluate((seed) => {
      // Keep the fixture's Supabase session; clear only the app's own keys.
      Object.keys(localStorage)
        .filter((key) => key.startsWith('velora_'))
        .forEach((key) => localStorage.removeItem(key));
      for (const [key, value] of Object.entries(seed)) localStorage.setItem(key, value);
    }, SEED);

    for (const route of routes) {
      const state = attach(page, `${width}:${route.name}`);
      await page.goto(`${url}${BASE}${route.path}`, { waitUntil: 'domcontentloaded' });
      await settle(page).catch(() => {});
      const metrics = await measure(page);
      const heading = await page.evaluate(() => {
        const h1 = document.querySelector('main h1');
        return h1 ? h1.textContent.trim() : null;
      });
      console.log(
        `${width}px ${route.name.padEnd(18)} h1=${String(heading).slice(0, 24).padEnd(24)} offenders=${metrics.offenders.length}`
      );
      if (!heading) {
        failures.push({ width, route: route.name, reason: 'no h1 on the page' });
      }
      if (metrics.offenders.length > 0) {
        failures.push({ width, route: route.name, reason: 'element past the right edge', offenders: metrics.offenders });
      }
      if (state.consoleErrors.length || state.pageErrors.length) {
        failures.push({
          width,
          route: route.name,
          reason: 'console error',
          errors: [...state.consoleErrors, ...state.pageErrors].slice(0, 5),
        });
        await dump(page, state);
      }
    }

    for (const lesson of LESSONS) {
      const state = attach(page, `${width}:lesson:${lesson.subject}`);
      const opened = await openLesson(page, lesson);
      if (!opened) {
        failures.push({ width, subject: lesson.subject, reason: 'no written topic row opened' });
        await dump(page, state);
        continue;
      }
      const metrics = await measure(page);
      console.log(`${width}px lesson:${lesson.subject.padEnd(11)} offenders=${metrics.offenders.length}`);
      if (metrics.offenders.length > 0) {
        failures.push({ width, subject: lesson.subject, reason: 'lesson past the right edge', offenders: metrics.offenders });
      }
      if (state.consoleErrors.length || state.pageErrors.length) {
        failures.push({ width, subject: lesson.subject, reason: 'console error', errors: state.consoleErrors.slice(0, 5) });
        await dump(page, state);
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
  console.log('\nlayout check passed: every route and two lessons fit both widths');
};

main().catch((err) => {
  console.error(err);
  process.exit(2);
});
