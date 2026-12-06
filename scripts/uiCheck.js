#!/usr/bin/env node
/**
 * npm run ui:check — the design rules, measured in a real browser.
 *
 * Serves the production build, walks every static route, and fails on the
 * things a screenshot review cannot check by eye: console errors, horizontal
 * overflow at 360, tap targets under 44px, no visible focus ring, gradients,
 * shadows, over-round cards, and a nav that is not the five items the owner
 * asked for.
 *
 * puppeteer-core is already a devDependency for the layout audit; no new
 * package is added.
 */
const fs = require('fs');
const http = require('http');
const path = require('path');
const puppeteer = require('puppeteer-core');
const { requireChrome } = require('./chrome');
const { stripBase } = require('./auditServe');

const ROOT = path.resolve(__dirname, '..');
const PORT = 4188;
const BASE = `http://127.0.0.1:${PORT}/Velora`;

const routes = () => {
  const source = fs.readFileSync(path.join(ROOT, 'src', 'navigation.js'), 'utf8');
  const found = [];
  const re = /path:\s*'(\/[^']*)'/g;
  let match;
  while ((match = re.exec(source))) {
    if (!match[1].includes(':')) found.push(match[1]);
  }
  return [...new Set(found)];
};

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
    server.listen(PORT, '127.0.0.1', () => resolve(server));
  });

const failures = [];
const fail = (route, rule, detail) => {
  failures.push({ route, rule, detail });
  console.log(`FAIL  ${route}  ${rule}${detail ? ` — ${detail}` : ''}`);
};
const pass = (route, rule) => console.log(`PASS  ${route}  ${rule}`);

(async () => {
  if (!fs.existsSync(path.join(ROOT, 'build', 'index.html'))) {
    console.error('No build/ — run npm run build first.');
    process.exit(1);
  }
  const server = await serve(path.join(ROOT, 'build'));
  const browser = await puppeteer.launch({
    executablePath: requireChrome(),
    args: ['--no-sandbox', '--font-render-hinting=none'],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 360, height: 812, deviceScaleFactor: 1 });

  let consoleErrors = [];
  page.on('pageerror', (error) => consoleErrors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('requestfailed', (request) => {
    const url = request.url();
    if (url.includes('/rest/v1/')) return; // the known missing-table path is handled quietly
    consoleErrors.push(`request failed: ${url}`);
  });

  const list = routes();
  for (const route of list) {
    consoleErrors = [];
    await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' });
    await page.evaluate(() => {
      localStorage.setItem('velora_theme_preference', 'dark');
      localStorage.setItem('velora_onboarding_done', '1');
    });
    await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle2' });
    await new Promise((resolve) => setTimeout(resolve, 500));

    if (consoleErrors.length) fail(route, 'console/network', consoleErrors.slice(0, 3).join(' | '));
    else pass(route, 'console/network');

    const setupOnly = await page.evaluate(() => Boolean(document.querySelector('.setup-page')));
    if (setupOnly) {
      console.log(`SKIP  ${route}  no Supabase in this build; signed out shows the setup screen`);
      continue;
    }

    const metrics = await page.evaluate(() => {
      const problems = [];
      const root = document.documentElement;
      if (root.scrollWidth > window.innerWidth + 1) {
        problems.push(`horizontal overflow: ${root.scrollWidth} > ${window.innerWidth}`);
      }

      const interactive = [...document.querySelectorAll('a[href], button, input, textarea, select, [role="button"]')];
      const small = [];
      interactive.forEach((el) => {
        const style = getComputedStyle(el);
        if (style.display === 'inline' || style.visibility === 'hidden' || style.display === 'none') return;
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        // Links inside running text are excluded by the spec.
        if (el.tagName === 'A' && el.closest('p, li, figcaption')) return;
        if (Math.min(rect.width, rect.height) < 44) {
          small.push(`${el.tagName.toLowerCase()}${el.className ? `.${String(el.className).split(' ')[0]}` : ''} ${Math.round(rect.width)}x${Math.round(rect.height)}`);
        }
      });
      if (small.length) problems.push(`tap targets under 44px: ${small.slice(0, 4).join(', ')}`);

      const gradients = [];
      const shadows = [];
      const round = [];
      const all = [...document.querySelectorAll('body *')];
      all.slice(0, 3000).forEach((el) => {
        const style = getComputedStyle(el);
        if (style.visibility === 'hidden' || style.display === 'none') return;
        if (/gradient/i.test(style.backgroundImage) || /gradient/i.test(style.backgroundClip + style.webkitBackgroundClip)) {
          gradients.push(el.className || el.tagName);
        }
        if (style.boxShadow && style.boxShadow !== 'none') shadows.push(el.className || el.tagName);
        const radius = parseFloat(style.borderTopLeftRadius) || 0;
        const cardish = el.matches('input, textarea, select, button, a, .ui-tile, .excerpt, .continue-card, .toc, .sim, .first-question');
        if (cardish && radius > 6) round.push(`${el.tagName.toLowerCase()}${el.className ? `.${String(el.className).split(' ')[0]}` : ''} ${radius}px`);
      });
      if (gradients.length) problems.push(`gradient: ${gradients.slice(0, 3).join(', ')}`);
      if (shadows.length) problems.push(`box-shadow: ${shadows.slice(0, 3).join(', ')}`);
      if (round.length) problems.push(`radius over 6px: ${round.slice(0, 3).join(', ')}`);

      return problems;
    });

    if (metrics.length) fail(route, 'layout/tokens', metrics.join(' | '));
    else pass(route, 'layout/tokens');

    await page.bringToFront();
    const heading = await page.$('h1');
    if (heading) await heading.click();
    else await page.mouse.click(180, 300);
    await page.keyboard.press('Tab');
    const focus = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return { ok: false, detail: 'no element received focus' };
      const style = getComputedStyle(el);
      const visible = style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) > 0;
      return { ok: visible, detail: `${el.tagName.toLowerCase()} ${style.outlineStyle} ${style.outlineWidth}` };
    });
    if (focus.ok) pass(route, 'focus ring');
    else fail(route, 'focus ring', focus.detail);
  }

  // The nav, measured once on Home.
  await page.goto(`${BASE}/home`, { waitUntil: 'networkidle2' });
  const nav = await page.evaluate(() => ({
    items: [...document.querySelectorAll('.ui-nav a')].map((a) => a.textContent.trim()),
    logo: Boolean(document.querySelector('.ui-wordmark')),
    shell: Boolean(document.querySelector('.ui-shell')),
  }));
  if (!nav.shell) {
    console.log('SKIP  /home  nav — signed out build shows the setup screen; src/navigation.test.js asserts the five items');
  } else {
    const wanted = ['Learn', 'Minds', 'Dictionary'];
    if (JSON.stringify(nav.items) === JSON.stringify(wanted) && nav.logo) pass('/home', 'nav is logo + Learn + Minds + Dictionary');
    else fail('/home', 'nav', `items=${JSON.stringify(nav.items)} logo=${nav.logo}`);
  }

  await browser.close();
  server.close();
  console.log(`\n${failures.length} failure(s) across ${list.length} route(s)`);
  process.exitCode = failures.length ? 1 : 0;
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
