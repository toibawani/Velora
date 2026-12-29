#!/usr/bin/env node
/**
 * npm run test:popover — checks tap-to-define in a real browser.
 *
 * The unit tests prove the parser and the button exist. They cannot prove that
 * a popover fits on a 390px screen, that Escape returns focus to the word, or
 * that opening it does not move the paragraph under the reader's thumb. This
 * script does, against the built app with the same fixture backend the account
 * screenshots use.
 *
 * Screenshots go to docs/screens/.
 */
const fs = require('fs');
const http = require('http');
const path = require('path');
const puppeteer = require('puppeteer-core');
const { requireChrome } = require('./chrome');
const { stripBase, basePath } = require('./auditServe');
const { installFixture } = require('./lib/fixtureBackend');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'docs', 'screens');
const PORT = 4188;
const BASE = `http://127.0.0.1:${PORT}${basePath()}`;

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
      if (!filePath.startsWith(root)) return res.writeHead(403).end();
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(root, 'index.html');
      }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream' });
      res.end(fs.readFileSync(filePath));
    });
    server.listen(PORT, '127.0.0.1', () => resolve(server));
  });

const LESSONS = [
  { name: 'hydrocarbons', route: '/learn/science/chemistry/hydrocarbons' },
  { name: 'indus', route: '/learn/history/indian-history/indus-valley-civilization' },
];
const VIEWPORTS = [
  { label: '390', width: 390, height: 844, mobile: true },
  { label: '1280', width: 1280, height: 900, mobile: false },
];
const THEMES = ['dark', 'light'];

const problems = [];
const seen = [];
const record = (ok, message) => {
  seen.push(`${ok ? 'PASS' : 'FAIL'}  ${message}`);
  if (!ok) problems.push(message);
};

(async () => {
  if (!fs.existsSync(path.join(ROOT, 'build', 'index.html'))) {
    console.error('No build/. Run npm run build first.');
    process.exit(1);
  }
  fs.mkdirSync(OUT, { recursive: true });
  const server = await serve(path.join(ROOT, 'build'));
  const browser = await puppeteer.launch({
    executablePath: requireChrome(),
    args: ['--no-sandbox', '--font-render-hinting=none'],
  });

  for (const lesson of LESSONS) {
    for (const viewport of VIEWPORTS) {
      for (const theme of THEMES) {
        const page = await browser.newPage();
        await page.evaluateOnNewDocument(
          (chosen) => {
            localStorage.setItem('velora_theme_preference', chosen);
            localStorage.setItem('velora_onboarding_done', 'true');
            localStorage.setItem(
              'velora_local_profile',
              JSON.stringify({ name: 'Ada Lovelace', createdAt: '2026-01-01T00:00:00.000Z' })
            );
          },
          theme
        );
        await installFixture(page, { mode: 'signed-in' });
        await page.setViewport({
          width: viewport.width,
          height: viewport.height,
          deviceScaleFactor: viewport.mobile ? 2 : 1,
          isMobile: Boolean(viewport.mobile),
          hasTouch: Boolean(viewport.mobile),
        });
        await page.goto(`${BASE}${lesson.route}`, { waitUntil: 'networkidle2' });
        await new Promise((resolve) => setTimeout(resolve, 600));

        const tag = `${lesson.name}-${viewport.label}-${theme}`;
        const triggers = await page.$$('.gt-trigger');
        record(triggers.length > 0, `${tag}: lesson renders tap-to-define buttons (${triggers.length})`);
        if (!triggers.length) {
          await page.screenshot({ path: path.join(OUT, `popover-${tag}-missing.png`) });
          await page.close();
          continue;
        }

        // The first term can sit under the fixed bottom nav on a phone. Scroll
        // it to the middle of the screen first, so the click tests the control
        // rather than the nav that a reader would scroll past.
        await page.evaluate(() => {
          document.querySelector('.gt-trigger').scrollIntoView({ block: 'center' });
        });
        await new Promise((resolve) => setTimeout(resolve, 200));

        const before = await page.evaluate(() => {
          const p = document.querySelector('.ui-lesson-body p');
          const r = p.getBoundingClientRect();
          return { top: r.top + window.scrollY, height: r.height, scrollHeight: document.documentElement.scrollHeight };
        });

        await triggers[0].click();
        await new Promise((resolve) => setTimeout(resolve, 200));

        const panel = await page.evaluate(() => {
          const el = document.querySelector('.gt-popover');
          if (!el) return null;
          const r = el.getBoundingClientRect();
          const style = getComputedStyle(el);
          return {
            left: r.left,
            right: r.right,
            top: r.top,
            bottom: r.bottom,
            width: r.width,
            height: r.height,
            position: style.position,
            overflowY: style.overflowY,
            text: el.textContent.slice(0, 80),
            triggerRect: document.querySelector('.gt-trigger').getBoundingClientRect().toJSON(),
          };
        });
        record(Boolean(panel), `${tag}: clicking a term opens a definition`);

        if (panel) {
          const vw = viewport.width;
          const vh = viewport.height;
          record(panel.left >= -1 && panel.right <= vw + 1, `${tag}: panel fits horizontally (${Math.round(panel.left)}..${Math.round(panel.right)} of ${vw})`);
          record(panel.top >= -1 && panel.bottom <= vh + 1, `${tag}: panel fits vertically (${Math.round(panel.top)}..${Math.round(panel.bottom)} of ${vh})`);
          record(panel.height > 30, `${tag}: panel has a readable height (${Math.round(panel.height)})`);
          record(panel.triggerRect.height >= 24, `${tag}: tap target height ${Math.round(panel.triggerRect.height)}px`);
          if (viewport.mobile) {
            record(panel.position === 'fixed', `${tag}: narrow screen uses the fixed bottom sheet (${panel.position})`);
          }
        }

        const after = await page.evaluate(() => {
          const p = document.querySelector('.ui-lesson-body p');
          const r = p.getBoundingClientRect();
          return { top: r.top + window.scrollY, height: r.height, scrollHeight: document.documentElement.scrollHeight };
        });
        record(
          Math.abs(after.top - before.top) < 1 && after.height === before.height,
          `${tag}: opening the panel does not move the paragraph (top ${Math.round(before.top)} -> ${Math.round(after.top)})`
        );

        await page.screenshot({ path: path.join(OUT, `popover-${tag}.png`) });

        // Escape closes and returns focus to the button that opened it.
        await page.keyboard.press('Escape');
        await new Promise((resolve) => setTimeout(resolve, 120));
        const afterEsc = await page.evaluate(() => ({
          open: Boolean(document.querySelector('.gt-popover')),
          focused: document.activeElement?.className || '',
        }));
        record(!afterEsc.open, `${tag}: Escape closes the panel`);
        record(/gt-trigger/.test(afterEsc.focused), `${tag}: focus returns to the term (${afterEsc.focused})`);

        // A second term while one is open switches cleanly to one panel.
        // The handles are re-queried because opening a panel re-renders the
        // paragraph and the old node is detached.
        const again = await page.$$('.gt-trigger');
        await again[1]?.click();
        await new Promise((resolve) => setTimeout(resolve, 150));
        const third = await page.$$('.gt-trigger');
        await third[2]?.click();
        await new Promise((resolve) => setTimeout(resolve, 150));
        const panelCount = await page.evaluate(() => document.querySelectorAll('.gt-popover').length);
        record(panelCount === 1, `${tag}: tapping another term leaves one panel open (${panelCount})`);

        // Outside tap closes.
        await page.mouse.click(viewport.width / 2, 12);
        await new Promise((resolve) => setTimeout(resolve, 150));
        const outside = await page.evaluate(() => document.querySelectorAll('.gt-popover').length);
        record(outside === 0, `${tag}: outside tap closes the panel`);

        await page.close();
      }
    }
  }

  await browser.close();
  server.close();
  seen.forEach((line) => console.log(line));
  fs.writeFileSync(path.join(OUT, 'popover-audit.txt'), `${seen.join('\n')}\n`);
  if (problems.length) {
    console.error(`\n${problems.length} problem(s):\n- ${problems.join('\n- ')}`);
    process.exit(1);
  }
  console.log('\nAll popover checks passed.');
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
