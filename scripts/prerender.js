#!/usr/bin/env node
/**
 * Build-time prerender for the public routes (reference; not wired into build).
 *
 * Serves build/, renders /, /login, /privacy and /terms in headless Chrome,
 * and writes the captured HTML into build/ (index.html and <route>/index.html)
 * so Pages serves markup in the first packet. See docs/LIMITATIONS.md: this does
 * not improve LCP because hydrating the markup needs hydrateRoot, but the
 * prerendered tree mismatches the client tree (React error 418) and React
 * discards it, falling back to a full client render (~7.8 s LCP).
 */
const fs = require('fs');
const http = require('http');
const path = require('path');
const puppeteer = require('puppeteer-core');
const chromeLauncher = require('chrome-launcher');
const { stripBase } = require('./auditServe');

const ROOT = path.resolve(__dirname, '..');
const BUILD = path.join(ROOT, 'build');
const PORT = 4193;
const BASE = `http://127.0.0.1:${PORT}/Velora`;
const ROUTES = ['/', '/login', '/privacy', '/terms'];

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

function serve(root) {
  return new Promise((resolve) => {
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
}

function outPath(route) {
  if (route === '/') return path.join(BUILD, 'index.html');
  return path.join(BUILD, route.replace(/^\//, ''), 'index.html');
}

async function main() {
  if (!fs.existsSync(path.join(BUILD, 'index.html'))) {
    console.error('No build/ — run npm run build first.');
    process.exit(1);
  }
  const server = await serve(BUILD);
  const browser = await puppeteer.launch({
    executablePath: chromeLauncher.getChromePath(),
    headless: true,
    args: ['--no-sandbox', '--disable-gpu'],
  });
  try {
    for (const route of ROUTES) {
      const page = await browser.newPage();
      await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle0', timeout: 60000 });
      await new Promise((r) => setTimeout(r, 1500));
      const html = await page.content();
      const target = outPath(route);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, html);
      console.log(`prerendered ${route} -> ${path.relative(ROOT, target)} (${html.length} bytes)`);
      await page.close();
    }
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});