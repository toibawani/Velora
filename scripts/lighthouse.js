#!/usr/bin/env node
/**
 * npm run lh — Lighthouse on the built app, mobile settings.
 *
 * Measured against the public routes, because a protected route redirects a
 * browser with no session to /login and Lighthouse cannot seed one. The numbers
 * for /home, a lesson, a deep read and /minds would need a session; this script
 * says so rather than reporting the login page under the wrong URL.
 *
 * Not a CI gate: a shared runner's CPU is not a phone's, and a score that moves
 * with the machine teaches people to ignore it. perf-budget.json is the gate.
 */
const fs = require('fs');
const http = require('http');
const path = require('path');
const lighthouse = require('lighthouse').default;
const chromeLauncher = require('chrome-launcher');
const { stripBase, basePath } = require('./auditServe');

const ROOT = path.resolve(__dirname, '..');
const PORT = 4192;
const BASE = `http://127.0.0.1:${PORT}${basePath()}`;
const ROUTES = ['/', '/login', '/privacy'];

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

const main = async () => {
  if (!fs.existsSync(path.join(ROOT, 'build', 'index.html'))) {
    console.error('No build/ — run npm run build first.');
    process.exit(1);
  }
  const server = await serve(path.join(ROOT, 'build'));
  const chrome = await chromeLauncher.launch({
    chromeFlags: ['--headless=new', '--no-sandbox', '--disable-gpu'],
  });

  const results = [];
  try {
    for (const route of ROUTES) {
      const run = await lighthouse(`${BASE}${route}`, {
        port: chrome.port,
        output: 'json',
        logLevel: 'error',
        onlyCategories: ['performance', 'accessibility', 'best-practices'],
      });
      const audits = run.lhr.audits;
      results.push({
        route,
        performance: Math.round(run.lhr.categories.performance.score * 100),
        accessibility: Math.round(run.lhr.categories.accessibility.score * 100),
        bestPractices: Math.round(run.lhr.categories['best-practices'].score * 100),
        lcpMs: Math.round(audits['largest-contentful-paint'].numericValue),
        cls: Number(audits['cumulative-layout-shift'].numericValue.toFixed(3)),
        tbtMs: Math.round(audits['total-blocking-time'].numericValue),
        transferKb: Math.round(audits['total-byte-weight'].numericValue / 1024),
        requests: audits['network-requests'].details.items.length,
      });
    }
  } finally {
    await chrome.kill();
    server.close();
  }

  console.log('\nroute      | perf | a11y | best | LCP ms | CLS   | TBT ms | KB    | requests');
  console.log('-----------+------+------+------+--------+-------+--------+-------+---------');
  results.forEach((row) => {
    console.log(
      `${row.route.padEnd(10)} | ${String(row.performance).padStart(4)} | ` +
        `${String(row.accessibility).padStart(4)} | ${String(row.bestPractices).padStart(4)} | ` +
        `${String(row.lcpMs).padStart(6)} | ${String(row.cls).padStart(5)} | ` +
        `${String(row.tbtMs).padStart(6)} | ${String(row.transferKb).padStart(5)} | ${row.requests}`,
    );
  });

  const out = path.join(ROOT, 'docs', 'lighthouse-round4.json');
  fs.writeFileSync(out, `${JSON.stringify({ measuredAt: new Date().toISOString(), routes: results }, null, 2)}\n`);
  console.log(`\nwritten to ${path.relative(ROOT, out)}`);
  console.log('protected routes (home, lesson, deep read, minds) were not measured:');
  console.log('they redirect a sessionless browser to /login.');
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
