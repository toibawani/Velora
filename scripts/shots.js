#!/usr/bin/env node
/**
 * npm run shots — the screenshot set in docs/screenshots/, with proof.
 *
 * Every image is written by a real browser against the built app, and every row
 * in MANIFEST.md records the URL asked for, the URL that actually rendered, the
 * h1, the viewport, the auth mode and the commit. A redirect to the login or
 * setup screen fails the run, so a plausible-looking image cannot stand in for
 * the screen it claims to be.
 */
const fs = require('fs');
const http = require('http');
const path = require('path');
const { execSync } = require('child_process');
const puppeteer = require('puppeteer-core');
const { requireChrome } = require('./chrome');
const { stripBase, basePath } = require('./auditServe');
const { installFixture } = require('./lib/fixtureBackend');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'docs', 'screenshots');
const PORT = 4189;
const BASE = `http://127.0.0.1:${PORT}${basePath()}`;
const SHA = process.env.VELORA_SHA || execSync('git rev-parse --short HEAD', { cwd: ROOT }).toString().trim();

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

const SHOTS = [
  { name: 'home', route: '/home' },
  { name: 'learn', route: '/learn' },
  { name: 'learn-science', route: '/learn/science' },
  { name: 'learn-physics', route: '/learn/science/physics' },
  { name: 'topic', route: '/deep/black-holes' },
  { name: 'minds', route: '/minds' },
  { name: 'mind-einstein', route: '/minds/einstein' },
  { name: 'dictionary', route: '/dictionary' },
  { name: 'dictionary-momentum', route: '/dictionary/momentum' },
  { name: 'signup', route: '/signup', auth: 'signed-out', allowAuthScreen: true },
  { name: 'signin', route: '/login', auth: 'signed-out', allowAuthScreen: true },
  { name: 'settings', route: '/me/settings' },
  { name: 'privacy', route: '/privacy' },
  { name: 'terms', route: '/terms' },
];


const LIGHT = [
  { name: 'home', route: '/home' },
  { name: 'topic', route: '/deep/black-holes' },
];

// The four widths a reader actually uses: a small phone, a modern phone, a
// laptop and a wide desktop. Every route is captured at all four, because a
// layout that holds at 1280 can still break at 360 and the manifest is the only
// place that can prove it was looked at.
const WIDTHS = [
  { width: 360, height: 800, mobile: true },
  { width: 375, height: 812, mobile: true },
  { width: 1280, height: 900, mobile: false },
  { width: 1440, height: 900, mobile: false },
];

const jobs = [
  ...WIDTHS.flatMap((viewport) => SHOTS.map((shot) => ({ ...shot, ...viewport, theme: 'dark' }))),
  ...LIGHT.map((shot) => ({ ...shot, width: 1280, height: 900, theme: 'light' })),
];

const SETUP = /Accounts aren.t set up|Accounts are not configured/i;

(async () => {
  if (!fs.existsSync(path.join(ROOT, 'build', 'index.html'))) {
    console.error('No build/ — run npm run build first.');
    process.exit(1);
  }
  fs.mkdirSync(OUT, { recursive: true });
  const server = await serve(path.join(ROOT, 'build'));
  const browser = await puppeteer.launch({
    executablePath: requireChrome(),
    args: ['--no-sandbox', '--font-render-hinting=none'],
  });

  const rows = [];
  const failures = [];
  let geo = null;

  for (const job of jobs) {
    const mode = job.auth || 'signed-in';
    const file = `after-${job.name}-${job.width}-${job.theme}.png`;
    const page = await browser.newPage();
    await page.evaluateOnNewDocument(
      (theme, appSeed) => {
        try {
          localStorage.setItem('velora_theme_preference', theme);
          for (const [key, value] of Object.entries(appSeed)) localStorage.setItem(key, value);
        } catch {
          // The run fails on the setup screen if storage is unavailable.
        }
      },
      job.theme,
      {
        velora_onboarding_done: 'true',
        velora_local_profile: JSON.stringify({ name: 'Ada Lovelace', createdAt: '2026-01-01T00:00:00.000Z' }),
      }
    );
    await installFixture(page, { mode });
    await page.setViewport({
      width: job.width,
      height: job.height,
      deviceScaleFactor: job.mobile ? 2 : 1,
      isMobile: Boolean(job.mobile),
      hasTouch: Boolean(job.mobile),
    });
    const requested = `${BASE}${job.route}`;
    await page.goto(requested, { waitUntil: 'networkidle2' });
    await new Promise((resolve) => setTimeout(resolve, 500));

    const info = await page.evaluate(() => {
      const h1 = document.querySelector('main h1, h1');
      return {
        finalUrl: window.location.href,
        h1: h1 ? h1.textContent.trim() : '',
        setup: Boolean(document.querySelector('.setup-page')),
        innerWidth: window.innerWidth,
        clientWidth: document.documentElement.clientWidth,
        scrollWidth: document.documentElement.scrollWidth,
        visualWidth: window.visualViewport ? window.visualViewport.width : null,
        viewportMeta: document.querySelector('meta[name="viewport"]')?.getAttribute('content') || null,
      };
    });

    if (job.mobile) geo = { ...info, requested, file, pixelWidth: job.width * 2 };

    if (info.setup || SETUP.test(info.h1)) {
      failures.push(`${file}: shows the setup screen (h1=${info.h1})`);
    }
    if (info.finalUrl !== requested) {
      failures.push(`${file}: asked ${requested}, landed ${info.finalUrl}`);
    }
    if (!info.h1) failures.push(`${file}: no h1`);
    // Content wider than the window is content the reader cannot reach. This is
    // the mechanical half of "does it look cramped": a screenshot can hide a
    // clipped column, scrollWidth cannot.
    if (info.scrollWidth > info.clientWidth + 1) {
      failures.push(`${file}: page scrolls sideways (${info.scrollWidth} > ${info.clientWidth})`);
    }
    if (!job.allowAuthScreen && /^(Sign in|Create an account)/i.test(info.h1) && !/signup|login/.test(job.route)) {
      failures.push(`${file}: rendered the sign-in screen`);
    }

    const filePath = path.join(OUT, file);
    await page.screenshot({ path: filePath, fullPage: false });
    const bytes = fs.statSync(filePath).size;
    if (bytes > 300 * 1024) failures.push(`${file}: ${bytes} bytes, over the 300 KB limit`);

    rows.push({
      file,
      requested,
      finalUrl: info.finalUrl,
      h1: info.h1,
      viewport: `${job.width}x${job.height}${job.mobile ? ' @2x' : ''}`,
      auth: mode,
      theme: job.theme,
      bytes,
      sha: SHA,
    });
    console.log(`${file.padEnd(42)} ${Math.round(bytes / 1024)} KB  h1=${info.h1}`);
    await page.close();
  }

  await browser.close();
  server.close();

  const manifest = [
    '# Screenshot manifest',
    '',
    `Commit ${SHA}. Every image comes from the built app with the fixture backend (scripts/lib/fixtureBackend.js) installed.`,
    'The run fails if a route lands somewhere else or shows the setup screen.',
    '',
    '| File | Asked for | Final URL | h1 | Viewport | Auth | Theme | Bytes |',
    '| --- | --- | --- | --- | --- | --- | --- | --- |',
    ...rows.map(
      (row) =>
        `| ${row.file} | ${row.requested} | ${row.finalUrl} | ${row.h1.replace(/\|/g, '\\|')} | ${row.viewport} | ${row.auth} | ${row.theme} | ${row.bytes} |`
    ),
    '',
    '## 360px measurement',
    '',
    geo
      ? [
          `- window.innerWidth: ${geo.innerWidth}`,
          `- documentElement.clientWidth: ${geo.clientWidth}`,
          `- documentElement.scrollWidth: ${geo.scrollWidth}`,
          `- visualViewport.width: ${geo.visualWidth}`,
          `- meta viewport: ${geo.viewportMeta}`,
          `- PNG width: ${geo.pixelWidth}px (÷2 = ${geo.pixelWidth / 2})`,
        ].join('\n')
      : '- not measured',
    '',
  ].join('\n');
  fs.writeFileSync(path.join(OUT, 'MANIFEST.md'), manifest);

  if (failures.length) {
    console.error('\nFAILURES:');
    failures.forEach((failure) => console.error(`- ${failure}`));
    process.exit(1);
  }
  console.log(`\n${rows.length} screenshots written; manifest at docs/screenshots/MANIFEST.md`);
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
