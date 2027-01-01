#!/usr/bin/env node
/**
 * Real-Chrome crawler driven by docs/FEATURE_MAP.md.
 *
 * Visits every route and lesson listed in the map at one viewport width
 * (CRAWL_WIDTH=1440 or 360), clicks safe controls, and fails on:
 *   - console error, page error, unhandled rejection, failed request
 *   - error boundary text or blank screen
 *   - horizontal overflow
 *   - dead control (button with no click handler, link with no destination)
 *   - crash after clicking a control
 *
 * Requires the fixture build:
 *   REACT_APP_SUPABASE_URL=https://ci-fixture.supabase.co \
 *   REACT_APP_SUPABASE_ANON_KEY=ci-fixture-anon-key npm run build
 */
const fs = require('fs');
const http = require('http');
const path = require('path');
const puppeteer = require('puppeteer-core');
const { requireChrome } = require('./chrome');
const { stripBase, basePath } = require('./auditServe');
const fixture = require('./lib/fixtureBackend');

const ROOT = path.resolve(__dirname, '..');
const WIDTH = Number(process.env.CRAWL_WIDTH || 1440);
const HEIGHT = WIDTH <= 500 ? 812 : 900;
const PORT = Number(process.env.CRAWL_PORT || (WIDTH <= 500 ? 4203 : 4202));
const BASE = `http://127.0.0.1:${PORT}${basePath()}`;
const MAX_LESSON_CLICKS = Number(process.env.CRAWL_LESSON_CLICKS || 1);
const EVIDENCE = path.join(ROOT, 'docs', 'evidence');
fs.mkdirSync(EVIDENCE, { recursive: true });

const MIME = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.ico': 'image/x-icon',
};

const routesFromMap = () => {
  const markdown = fs.readFileSync(path.join(ROOT, 'docs', 'FEATURE_MAP.md'), 'utf8');
  const found = [];
  const add = (route, section) => {
    if (!route || !route.startsWith('/')) return;
    if (route.includes(':')) return;
    if (route === '/dev/reset') return;
    if (found.some((item) => item.route === route)) return;
    found.push({ route, section });
  };
  let section = '';
  for (const line of markdown.split('\n')) {
    if (line.startsWith('## ')) section = line.replace(/^##\s*/, '').trim();
    if (line.startsWith('### ')) section = line.replace(/^###\s*/, '').trim();
    if (!line.startsWith('| `')) continue;
    const cell = line.split('|')[1].trim().replace(/^`|`$/g, '');
    if (section === 'Routes' || section === 'Dynamic route examples' ||
        section === 'Games and simulations' || section === 'Lessons' ||
        section === 'Live Mind routes' || section === 'Course routes') {
      add(cell, section);
    }
  }
  return found;
};

const serve = (root) =>
  new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let filePath = path.join(root, stripBase(req.url || '/'));
      if (!filePath.startsWith(root) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(root, 'index.html');
      }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream' });
      res.end(fs.readFileSync(filePath));
    });
    server.listen(PORT, '127.0.0.1', () => resolve(server));
  });

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  if (!fs.existsSync(path.join(ROOT, 'build', 'index.html'))) {
    console.error('No build/ — run npm run build first.');
    process.exit(1);
  }
  const routes = routesFromMap();
  if (routes.length < 20) {
    console.error(`FEATURE_MAP.md parsed as ${routes.length} routes; expected at least 20.`);
    process.exit(1);
  }
  fixture.resetState();
  const server = await serve(path.join(ROOT, 'build'));
  const browser = await puppeteer.launch({
    executablePath: requireChrome(),
    args: ['--no-sandbox', '--font-render-hinting=none', '--disable-dev-shm-usage'],
  });

  const failures = [];
  const counts = { routes: 0, controlsClicked: 0, buttonsSeen: 0, linksSeen: 0 };
  const fail = (route, rule, detail) => {
    failures.push({ route, rule, detail });
    console.log(`FAIL  ${route}  ${rule} — ${detail}`);
  };

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: WIDTH, height: HEIGHT });
    await fixture.installFixture(page, { mode: 'signed-in' });

    let consoleErrors = [];
    let requestFailures = [];
    page.on('pageerror', (error) => consoleErrors.push(`pageerror: ${String(error.message || error)}`));
    page.on('console', (message) => {
      if (message.type() === 'error') consoleErrors.push(`console: ${message.text().slice(0, 240)}`);
    });
    page.on('requestfailed', (request) => {
      const url = request.url();
      if (url.startsWith('data:') || url.startsWith('blob:')) return;
      requestFailures.push(`requestfailed: ${url} (${request.failure()?.errorText || 'failed'})`);
    });

    for (const { route, section } of routes) {
      consoleErrors = [];
      requestFailures = [];
      const isLesson = section === 'Lessons';
      try {
        await page.goto(`${BASE}${route}`, { waitUntil: 'domcontentloaded', timeout: 30000 });
        await page.waitForFunction(
          () => {
            const text = (document.body && document.body.innerText || '').trim();
            return text.length > 0 && !/Loading the page/i.test(text);
          },
          { timeout: 5000, polling: 50 }
        ).catch(() => {});
        await sleep(isLesson ? 30 : 160);
        counts.routes += 1;

        const readState = () => page.evaluate(() => {
          const text = (document.body?.innerText || '').replace(/\s+/g, ' ').trim();
          const boundary = Boolean(document.querySelector('.error-boundary')) || /VELORA encountered an unexpected error/i.test(text);
          const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
          let overflowDetail = '';
          if (overflow) {
            const offenders = [];
            for (const el of document.querySelectorAll('body *')) {
              const rect = el.getBoundingClientRect();
              if (rect.width === 0 || rect.right <= window.innerWidth + 1) continue;
              let clipped = false;
              for (let p = el.parentElement; p && p !== document.documentElement; p = p.parentElement) {
                const fx = getComputedStyle(p).overflowX;
                if (fx === 'auto' || fx === 'scroll' || fx === 'hidden') { clipped = true; break; }
              }
              if (clipped) continue;
              offenders.push(`${el.tagName.toLowerCase()}.${String(el.className).split(' ').slice(0, 2).join('.')}@${Math.round(rect.right)}`);
              if (offenders.length >= 3) break;
            }
            overflowDetail = offenders.join(', ');
          }
          const buttons = [...document.querySelectorAll('button')].filter((el) => {
            const rect = el.getBoundingClientRect();
            const style = getComputedStyle(el);
            return rect.width > 0 && rect.height > 0 && style.visibility !== 'hidden' && style.display !== 'none';
          });
          const deadButtons = [];
          for (const button of buttons) {
            if (button.disabled) continue;
            const key = Object.keys(button).find((name) => name.startsWith('__reactProps$'));
            const props = key ? button[key] : null;
            const hasHandler = Boolean(
              props && (props.onClick || props.onMouseDown || props.onPointerDown || button.type === 'submit')
            );
            if (!hasHandler) deadButtons.push((button.textContent || button.getAttribute('aria-label') || 'button').trim().slice(0, 40));
          }
          const links = [...document.querySelectorAll('a[href]')];
          const deadLinks = links
            .filter((a) => {
              const href = a.getAttribute('href') || '';
              return href === '#' || href === '' || /^javascript:/i.test(href);
            })
            .map((a) => (a.textContent || 'link').trim().slice(0, 40));
          return {
            text: text.slice(0, 200),
            boundary,
            overflow,
            overflowDetail,
            scrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
            buttons: buttons.length,
            links: links.length,
            deadButtons,
            deadLinks,
          };
        });
        let state = await readState();
        // A deep-read topic redirects through Suspense, which briefly has an
        // empty visible text. Give it one short retry before calling it blank.
        if (state.text.length < 12) {
          // Lazy route chunks can take a moment on a loaded machine. Wait for
          // real text before calling it blank; 5 s is still a clear failure.
          await page.waitForFunction(
            () => ((document.body && document.body.innerText) || '').trim().length >= 12,
            { timeout: 5000, polling: 100 }
          ).catch(() => {});
          await sleep(100);
          state = await readState();
        }

        counts.buttonsSeen += state.buttons;
        counts.linksSeen += state.links;
        if (consoleErrors.length) fail(route, 'console/page error', consoleErrors.slice(0, 3).join(' | '));
        if (requestFailures.length) fail(route, 'failed request', requestFailures.slice(0, 3).join(' | '));
        if (state.boundary) fail(route, 'error boundary', state.text);
        if (state.text.length < 12) fail(route, 'blank screen', JSON.stringify(state.text));
        if (state.overflow) fail(route, 'horizontal overflow', `${state.scrollWidth} > ${state.innerWidth}${state.overflowDetail ? ` (${state.overflowDetail})` : ''}`);
        if (state.deadButtons.length) fail(route, 'dead button', state.deadButtons.slice(0, 4).join(', '));
        if (state.deadLinks.length) fail(route, 'dead link', state.deadLinks.slice(0, 4).join(', '));

        // Click safe controls. Lesson pages have many glossary words; cap those
        // so the crawl stays bounded while still opening several definitions.
        const clickLimit = isLesson ? MAX_LESSON_CLICKS : 18;
        const destructive = /sign out|log out|delete|remove|clear|reset|export|download|share|buy|upgrade/i;
        const targets = await page.evaluate((regexSource, limit) => {
          const re = new RegExp(regexSource, 'i');
          const buttons = [...document.querySelectorAll('button')].filter((el) => {
            const rect = el.getBoundingClientRect();
            const style = getComputedStyle(el);
            if (rect.width === 0 || rect.height === 0 || style.display === 'none' || style.visibility === 'hidden') return false;
            if (el.disabled) return false;
            const label = `${el.textContent || ''} ${el.getAttribute('aria-label') || ''}`.trim();
            if (re.test(label)) return false;
            return true;
          });
          return buttons.slice(0, limit).map((el, index) => {
            el.setAttribute('data-crawl-id', `c${index}`);
            return (el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 40);
          });
        }, destructive.source, clickLimit);

        for (let index = 0; index < targets.length; index += 1) {
          consoleErrors = [];
          requestFailures = [];
          const beforeUrl = page.url();
          await page.evaluate((id) => {
            const el = document.querySelector(`[data-crawl-id="${id}"]`);
            if (el) el.click();
          }, `c${index}`);
          await sleep(isLesson ? 25 : 60);
          counts.controlsClicked += 1;
          let after;
          try {
            after = await page.evaluate(() => {
              const text = (document.body?.innerText || '').replace(/\s+/g, ' ').trim();
              return {
                boundary: Boolean(document.querySelector('.error-boundary')) || /VELORA encountered an unexpected error/i.test(text),
                url: window.location.pathname,
              };
            });
          } catch (error) {
            // A control can start a real navigation; the old document is gone.
            // Wait for the new page, then check that it is not a crash screen.
            if (!/Execution context|detached|navigation/i.test(String(error.message || ''))) throw error;
            await sleep(120);
            after = await page.evaluate(() => {
              const text = (document.body?.innerText || '').replace(/\s+/g, ' ').trim();
              return {
                boundary: Boolean(document.querySelector('.error-boundary')) || /VELORA encountered an unexpected error/i.test(text),
                url: window.location.pathname,
              };
            }).catch(() => ({ boundary: false, url: new URL(page.url()).pathname }));
          }
          const badConsole = consoleErrors.filter((line) => !/Failed to load resource.*(400|401).*fixture/i.test(line));
          if (badConsole.length) fail(route, `click "${targets[index]}" console`, badConsole.slice(0, 2).join(' | '));
          if (requestFailures.length) fail(route, `click "${targets[index]}" request`, requestFailures.slice(0, 2).join(' | '));
          if (after.boundary) fail(route, `click "${targets[index]}" error boundary`, 'fallback shown');
          await page.keyboard.press('Escape').catch(() => {});
          if (page.url() !== beforeUrl) {
            await page.goto(`${BASE}${route}`, { waitUntil: 'domcontentloaded', timeout: 30000 }).catch(() => {});
            await sleep(isLesson ? 30 : 80);
          }
        }
      } catch (error) {
        fail(route, 'crawl exception', String(error.message || error).split('\n')[0].slice(0, 220));
      }
      if (counts.routes % 50 === 0) console.log(`... ${counts.routes}/${routes.length} routes`);
    }

    // Unknown route check.
    await page.goto(`${BASE}/this-page-does-not-exist`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => /not here/i.test(document.body.innerText || ''), { timeout: 6000, polling: 100 }).catch(() => {});
    const notFound = await page.evaluate(() => document.body.innerText);
    if (!/not here/i.test(notFound)) fail('/this-page-does-not-exist', '404 page', notFound.slice(0, 120));

    fixture.assertNoUnmatched();
  } finally {
    await browser.close();
    server.close();
  }

  const summary = [
    `crawler width=${WIDTH}px routes=${counts.routes} buttons=${counts.buttonsSeen} links=${counts.linksSeen} clicks=${counts.controlsClicked}`,
    `failures=${failures.length}`,
  ].join(' ');
  console.log(`\n${summary}`);
  const evidencePath = path.join(EVIDENCE, `crawl-${WIDTH}.log`);
  fs.writeFileSync(
    evidencePath,
    `${summary}\n\n${failures.map((f) => `FAIL ${f.route} ${f.rule} — ${f.detail}`).join('\n')}\n`,
    'utf8'
  );
  process.exit(failures.length ? 1 : 0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
