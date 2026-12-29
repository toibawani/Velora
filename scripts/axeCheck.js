#!/usr/bin/env node
/**
 * npm run a11y — axe-core at WCAG 2.2 AA, in a real browser.
 *
 * Every static route, signed out and signed in, in dark and light: 26 routes
 * each. A signed-out visitor is redirected to /login from the protected routes,
 * so the login page is audited once instead of eighteen times, and the redirect
 * itself is reported as a redirect rather than a pass.
 *
 * Fails on any serious or critical violation. Moderate and minor findings are
 * printed with their selector and left in docs/A11Y.md; they are not waived
 * here, they are written down.
 *
 * Requires a build made with a Supabase origin (see the fixture build command
 * in README.md) and VELORA_FIXTURE=1 to sign in.
 */
const fs = require('fs');
const http = require('http');
const path = require('path');
const puppeteer = require('puppeteer-core');
const { requireChrome } = require('./chrome');
const { stripBase, basePath } = require('./auditServe');
const { installFixture, assertNoUnmatched } = require('./lib/fixtureBackend');

const ROOT = path.resolve(__dirname, '..');
const PORT = 4190;
const BASE = `http://127.0.0.1:${PORT}${basePath()}`;
const AXE = fs.readFileSync(path.join(ROOT, 'node_modules', 'axe-core', 'axe.min.js'), 'utf8');
const THEMES = ['dark', 'light'];
const MODES = ['signed-out', 'signed-in'];
const PUBLIC = new Set(['/', '/login', '/signup', '/forgot-password', '/reset-password', '/auth/callback', '/privacy', '/terms']);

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
const notes = [];
let audited = 0;
let redirected = 0;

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

  const base = basePath();
  const list = routes();

  for (const mode of MODES) {
    for (const theme of THEMES) {
      console.log(`\n=== ${mode}, ${theme} ===`);
      const page = await browser.newPage();
      if (process.env.VELORA_FIXTURE === '1') await installFixture(page, { mode });
      await page.setViewport({ width: 1280, height: 900, deviceScaleFactor: 1 });

      const seen = new Set();
      for (const route of list) {
        await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' });
        await page.evaluate((value) => {
          localStorage.setItem('velora_theme_preference', value);
          localStorage.setItem('velora_onboarding_done', '1');
        }, theme);
        await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle2' });
        await new Promise((resolve) => setTimeout(resolve, 350));

        const finalUrl = page.url();
        if (mode === 'signed-out' && !PUBLIC.has(route) && finalUrl.includes('/login')) {
          redirected += 1;
          continue;
        }
        const key = `${theme}${new URL(finalUrl).pathname}${new URL(finalUrl).search}`;
        if (process.env.VELORA_A11Y_DEBUG) console.log(`  route ${route} -> ${finalUrl}`);
        if (seen.has(key)) continue;
        seen.add(key);

        await page.evaluate(AXE);
        const result = await page.evaluate(async () => {
          const report = await window.axe.run(document, {
            runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
            resultTypes: ['violations'],
          });
          return report.violations.map((violation) => ({
            id: violation.id,
            impact: violation.impact,
            help: violation.help,
            nodes: violation.nodes.map((node) => ({
              target: node.target.join(' '),
              summary: (node.failureSummary || '').split('\n').slice(-1)[0],
            })),
          }));
        });

        audited += 1;
        const blocking = result.filter((violation) => violation.impact === 'serious' || violation.impact === 'critical');
        const rest = result.filter((violation) => violation.impact !== 'serious' && violation.impact !== 'critical');
        if (blocking.length) {
          blocking.forEach((violation) => {
            const sample = violation.nodes.slice(0, 2).map((node) => `${node.target} — ${node.summary}`).join(' | ');
            console.log(`FAIL  ${route}  ${violation.id} (${violation.impact}) — ${sample}`);
            failures.push({ mode, theme, route, id: violation.id, impact: violation.impact, sample });
          });
        } else {
          console.log(`PASS  ${route}  no serious or critical violations`);
        }
        rest.forEach((violation) => {
          notes.push({
            mode,
            theme,
            route,
            id: violation.id,
            impact: violation.impact,
            target: violation.nodes[0] ? violation.nodes[0].target : '',
            help: violation.help,
          });
        });
      }

      await page.close();
      if (process.env.VELORA_FIXTURE === '1') assertNoUnmatched();
    }
  }

  await browser.close();
  server.close();

  const counts = notes.reduce((total, note) => ({ ...total, [note.impact]: (total[note.impact] || 0) + 1 }), {});
  console.log(`\npages audited: ${audited} (${MODES.length} modes x ${THEMES.length} themes)`);
  console.log(`protected routes redirected signed out: ${redirected}`);
  console.log(`serious/critical failures: ${failures.length}`);
  console.log(`moderate/minor findings: ${JSON.stringify(counts)}`);
  if (notes.length) {
    console.log('\nmoderate and minor, per page (written up in docs/A11Y.md):');
    const grouped = {};
    notes.forEach((note) => {
      const key = `${note.id} (${note.impact})`;
      grouped[key] = grouped[key] || new Set();
      grouped[key].add(`${note.route} ${note.target}`.trim());
    });
    Object.entries(grouped).forEach(([key, where]) => {
      console.log(`  ${key}: ${[...where].slice(0, 4).join(', ')}${where.size > 4 ? `, +${where.size - 4} more` : ''}`);
    });
  }
  if (!base) console.log('note: package.json has no homepage, so routes were /-relative');
  console.log(`\n${failures.length === 0 ? 'PASS' : 'FAIL'}`);
  process.exitCode = failures.length ? 1 : 0;
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
