#!/usr/bin/env node
/**
 * npm run ui:check — the design rules, measured in a real browser.
 *
 * Runs every static route twice: signed out (the app's real gate) and signed
 * in through the fixture backend (scripts/lib/fixtureBackend.js, network
 * interception only; no test branch in src/). Prints how many routes each mode
 * checked and why anything was skipped.
 *
 * puppeteer-core is already a devDependency for the layout audit.
 */
const fs = require('fs');
const http = require('http');
const path = require('path');
const puppeteer = require('puppeteer-core');
const { requireChrome } = require('./chrome');
const { stripBase, basePath } = require('./auditServe');
const { installFixture, assertNoUnmatched } = require('./lib/fixtureBackend');

const ROOT = path.resolve(__dirname, '..');
const PORT = 4188;
const BASE = `http://127.0.0.1:${PORT}${basePath()}`;
const MODES = (process.env.UI_MODES || 'signed-out,signed-in').split(',').filter(Boolean);

const languagesEnabled = /languages:\s*true/.test(
  fs.readFileSync(path.join(ROOT, 'src', 'config', 'features.js'), 'utf8')
);

const routes = () => {
  const source = fs.readFileSync(path.join(ROOT, 'src', 'navigation.js'), 'utf8');
  const found = [];
  const re = /path:\s*'(\/[^']*)'/g;
  let match;
  while ((match = re.exec(source))) {
    if (!match[1].includes(':')) found.push(match[1]);
  }
  return [...new Set(found)].filter(
    (route) => languagesEnabled || !route.startsWith('/languages')
  );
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
const counts = { 'signed-out': 0, 'signed-in': 0 };
const skips = [];
const fail = (route, rule, detail) => {
  failures.push({ route, rule, detail });
  console.log(`FAIL  ${route}  ${rule}${detail ? ` — ${detail}` : ''}`);
};
const pass = (route, rule) => console.log(`PASS  ${route}  ${rule}`);


const PUBLIC = new Set(['/', '/login', '/signup', '/forgot-password', '/reset-password', '/auth/callback', '/privacy', '/terms']);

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

  const list = routes();
  for (const mode of MODES) {
    console.log(`\n=== ${mode} ===`);
    const page = await browser.newPage();
    if (process.env.VELORA_FIXTURE === '1') await installFixture(page, { mode });
    await page.setViewport({ width: 360, height: 812, deviceScaleFactor: 1 });

    let consoleErrors = [];
    page.on('pageerror', (error) => consoleErrors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') consoleErrors.push(message.text());
    });
    page.on('requestfailed', (request) => {
      const url = request.url();
      if (url.includes('/rest/v1/')) return;
      consoleErrors.push(`request failed: ${url}`);
    });

    for (const route of list) {
      consoleErrors = [];
      const requested = `${BASE}${route}`;
      await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' });
      await page.evaluate(() => {
        localStorage.setItem('velora_theme_preference', 'dark');
        localStorage.setItem('velora_onboarding_done', '1');
      });
      await page.goto(requested, { waitUntil: 'networkidle2' });
      await new Promise((resolve) => setTimeout(resolve, 400));
      const finalUrl = page.url();

      if (mode === 'signed-in' && !PUBLIC.has(route) && finalUrl.includes('/login')) {
        fail(route, 'signed-in redirect', `asked ${requested}, landed ${finalUrl}`);
        continue;
      }
      if (mode === 'signed-out' && !PUBLIC.has(route)) {
        counts[mode] += 1;
        if (!finalUrl.includes('/login')) {
          fail(route, 'signed-out gate', `asked ${requested}, landed ${finalUrl} instead of /login`);
          continue;
        }
        /* React Router keeps navigate state in history.state.usr, so the page
         * that was asked for can be read without trusting the URL. */
        const state = await page.evaluate(() => window.history.state);
        const from = state && state.usr ? state.usr.from : null;
        if (from === route) {
          pass(route, 'signed-out gate redirects to /login and keeps the return path');
        } else {
          fail(route, 'signed-out gate keeps the return path', `asked ${route}, /login got from=${JSON.stringify(from)}`);
        }
        continue;
      }

      counts[mode] += 1;

      if (consoleErrors.length) fail(route, 'console/network', consoleErrors.slice(0, 3).join(' | '));
      else pass(route, 'console/network');

      const setupOnly = await page.evaluate(() => Boolean(document.querySelector('.setup-page')));
      if (setupOnly) {
        /* Not a skip: this audit can only judge a build that has a Supabase
         * origin. The fixture build supplies one. */
        fail(route, 'layout/tokens',
          'the build has no Supabase URL/key, so every page shows the setup screen. '
          + 'Rebuild with REACT_APP_SUPABASE_URL=https://ci-fixture.supabase.co '
          + 'REACT_APP_SUPABASE_ANON_KEY=ci-fixture-anon-key npm run build');
        continue;
      }

      const metrics = await page.evaluate(() => {
        const problems = [];
        const root = document.documentElement;
        if (root.scrollWidth > window.innerWidth + 1) {
          const wide = [...document.querySelectorAll('body *')]
            .map((el) => ({ el, rect: el.getBoundingClientRect() }))
            .filter(({ el, rect }) => {
              if (rect.right <= window.innerWidth + 1 || rect.width === 0) return false;
              for (let p = el.parentElement; p && p !== document.documentElement; p = p.parentElement) {
                const overflow = getComputedStyle(p).overflowX;
                if (overflow === 'auto' || overflow === 'scroll') return false;
              }
              return true;
            })
            .slice(0, 3)
            .map(({ el, rect }) => `${el.tagName.toLowerCase()}${el.className ? `.${String(el.className).split(' ')[0]}` : ''}@${Math.round(rect.right)}${/^(A|BUTTON)$/.test(el.tagName) ? `(${el.textContent.trim().slice(0, 24)})` : ''}`);
          problems.push(`horizontal overflow: ${root.scrollWidth} > ${window.innerWidth}${wide.length ? ` (${wide.join(', ')})` : ''}`);
        }

        const interactive = [...document.querySelectorAll('a[role="button"], a.ui-btn, button, input, textarea, select')];
        const small = [];
        interactive.forEach((el) => {
          const style = getComputedStyle(el);
          if (style.display === 'inline' || style.visibility === 'hidden' || style.display === 'none') return;
          const rect = el.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) return;
          if (el.tagName === 'A' && el.closest('p, li, figcaption')) return;
          // Inline glossary words sit in prose like a link, and their hit area
          // is extended by the pseudo-element in GlossaryTerm.css. WCAG 2.2
          // exempts inline text targets; a short word cannot be 44px wide
          // without breaking the line.
          if (el.classList.contains('gt-trigger') && el.closest('p, li, figcaption')) return;
          if (Math.min(rect.width, rect.height) < 44) {
            small.push(`${el.tagName.toLowerCase()}${el.className ? `.${String(el.className).split(' ')[0]}` : ''} ${Math.round(rect.width)}x${Math.round(rect.height)}`);
          }
        });
        if (small.length) problems.push(`tap targets under 44px: ${small.slice(0, 4).join(', ')}`);

        const gradients = [];
        const shadows = [];
        const round = [];
        [...document.querySelectorAll('body *')].slice(0, 3000).forEach((el) => {
          const style = getComputedStyle(el);
          if (style.visibility === 'hidden' || style.display === 'none') return;
          if (/gradient/i.test(style.backgroundImage) || /gradient/i.test(`${style.backgroundClip}${style.webkitBackgroundClip}`)) {
            gradients.push(el.className || el.tagName);
          }
          if (style.boxShadow && style.boxShadow !== 'none') shadows.push(el.className || el.tagName);
          const radius = parseFloat(style.borderTopLeftRadius) || 0;
          const cardish = el.matches('input, textarea, select, button, a, .ui-tile, .excerpt, .continue-card, .toc, .sim, .first-question');
          // A round avatar is a deliberate persona mark, not a pill-shaped card.
          if (cardish && !el.matches('.ui-avatar') && radius > 6) round.push(`${el.tagName.toLowerCase()}${el.className ? `.${String(el.className).split(' ')[0]}` : ''} ${radius}px`);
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

    /* Chrome, per mode. A signed-out visitor never sees the app shell, so the
     * assertion is what is actually true: /login and /signup carry their own
     * frame, no app nav, and their own heading. */
    if (mode === 'signed-out') {
      for (const [route, wantedTitle] of [['/login', 'Sign in'], ['/signup', 'Create account']]) {
        await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle2' });
        await new Promise((resolve) => setTimeout(resolve, 250));
        const chrome = await page.evaluate(() => ({
          page: Boolean(document.querySelector('.auth-page')),
          wordmark: Boolean(document.querySelector('.auth-wordmark')),
          title: (document.querySelector('.auth-title') || {}).textContent || '',
          form: Boolean(document.querySelector('form')),
          nav: Boolean(document.querySelector('.ui-nav')),
          topbar: Boolean(document.querySelector('.ui-topbar')),
        }));
        const right = chrome.page && chrome.wordmark && chrome.form && !chrome.nav && !chrome.topbar;
        if (right && chrome.title.trim() === wantedTitle) {
          pass(route, `auth chrome: wordmark + "${chrome.title.trim()}" + form, no app nav`);
        } else {
          fail(route, 'auth chrome',
            `page=${chrome.page} wordmark=${chrome.wordmark} form=${chrome.form} nav=${chrome.nav} `
            + `topbar=${chrome.topbar} title=${JSON.stringify(chrome.title.trim())} wanted=${JSON.stringify(wantedTitle)}`);
        }
      }
    } else {
      await page.goto(`${BASE}/home`, { waitUntil: 'networkidle2' });
      await new Promise((resolve) => setTimeout(resolve, 300));
      const nav = await page.evaluate(() => ({
        items: [...document.querySelectorAll('.ui-nav a')].map((a) => a.textContent.trim()),
        logo: Boolean(document.querySelector('.ui-wordmark')),
        shell: Boolean(document.querySelector('.ui-shell')),
        account: Boolean(document.querySelector('.ui-topbar-actions')),
      }));
      const wanted = languagesEnabled
        ? ['Learn', 'Courses', 'Minds', 'Dictionary', 'Languages']
        : ['Learn', 'Courses', 'Minds', 'Dictionary'];
      if (nav.shell && JSON.stringify(nav.items) === JSON.stringify(wanted) && nav.logo && nav.account) {
        pass('/home', `nav (signed-in) is logo + ${wanted.join(' + ')} + account`);
      } else {
        fail('/home', 'nav (signed-in)',
          `shell=${nav.shell} items=${JSON.stringify(nav.items)} logo=${nav.logo} account=${nav.account}`);
      }
    }

    await page.close();
    if (process.env.VELORA_FIXTURE === '1') assertNoUnmatched();
  }

  await browser.close();
  server.close();
  console.log(`\nchecked signed-out: ${counts['signed-out']} route(s)`);
  console.log(`checked signed-in:  ${counts['signed-in']} route(s)`);
  console.log(`skips: ${skips.length}`);
  skips.forEach((entry) => console.log(`  SKIP ${entry.route} ${entry.rule} — ${entry.why}`));
  console.log(`\n${failures.length} failure(s)`);
  process.exitCode = failures.length ? 1 : 0;
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
