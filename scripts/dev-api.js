#!/usr/bin/env node
/**
 * Local runner for the /api functions.
 *
 * The repo deploys to Vercel, where everything in api/ is a serverless
 * function and `vercel dev` runs them. That works, but it takes over port 3000
 * and rebuilds the CRA app its own way, which makes it a poor fit for day to
 * day work on the client. This server is the smaller half of the same idea:
 * it loads the exact files Vercel would run and answers the exact paths, on
 * port 3001. package.json's `proxy` then forwards /api/* from the CRA dev
 * server to here, so `npm start` needs no changes.
 *
 * It is a development tool only. Nothing here is deployed.
 *
 *   npm run dev        # app on :3000 and this server on :3001
 *   npm run dev:api    # just this server
 *
 * Env comes from .env (Node >= 20 reads it with --env-file, so the scripts do
 * that), and from the shell. A missing key is reported by the handler itself.
 */

const http = require('http');
const path = require('path');
const fs = require('fs');

const PORT = Number(process.env.DEV_API_PORT || 3001);
const HOST = '127.0.0.1';
const API_DIR = path.join(__dirname, '..', 'api');
const MAX_BODY_BYTES = 1024 * 1024;

const MIME_TYPES = {
  '.json': 'application/json',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
};

const loadHandler = (name) => {
  const file = path.join(API_DIR, `${name}.js`);
  if (!file.startsWith(API_DIR) || !fs.existsSync(file)) return null;
  // eslint-disable-next-line global-require, import/no-dynamic-require
  const loaded = require(file);
  return typeof loaded === 'function' ? loaded : loaded.default || null;
};

const routeName = (url) => {
  const pathname = String(url || '/').split('?')[0];
  if (!pathname.startsWith('/api/')) return null;
  const name = pathname.slice(5).replace(/\/+$/, '');
  // One segment only: api/minds-chat, never api/../secrets.
  return /^[a-z0-9][a-z0-9-]*$/i.test(name) ? name : null;
};

const readBody = (req) =>
  new Promise((resolve, reject) => {
    if (req.method === 'GET' || req.method === 'HEAD') {
      resolve(undefined);
      return;
    }
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error('body too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8');
      if (!raw) {
        resolve(undefined);
        return;
      }
      const type = String(req.headers['content-type'] || '');
      if (!type.includes('application/json')) {
        resolve(raw);
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        resolve(raw);
      }
    });
    req.on('error', reject);
  });

const server = http.createServer(async (req, res) => {
  const started = Date.now();
  const name = routeName(req.url);

  res.on('finish', () => {
    // eslint-disable-next-line no-console
    console.log(`${req.method} ${req.url} → ${res.statusCode} (${Date.now() - started}ms)`);
  });

  if (!name) {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));
    return;
  }

  const handler = loadHandler(name);
  if (!handler) {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));
    return;
  }

  try {
    req.body = await readBody(req);
    const url = new URL(req.url, `http://${HOST}:${PORT}`);
    req.query = Object.fromEntries(url.searchParams.entries());
    await handler(req, res);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error(`[dev-api] ${name} failed`, error);
    if (!res.headersSent) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'The local API server failed on this request.' }));
    } else {
      res.end();
    }
  }
});

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    // eslint-disable-next-line no-console
    console.error(`[dev-api] port ${PORT} is already in use. Stop that process or set DEV_API_PORT.`);
    process.exit(1);
  }
  throw error;
});

server.listen(PORT, HOST, () => {
  // eslint-disable-next-line no-console
  console.log(`[dev-api] http://${HOST}:${PORT} — /api/* handled from ${API_DIR}`);
  // eslint-disable-next-line no-console
  console.log('[dev-api] the app proxies /api here through package.json "proxy"');
});

// Keep the MIME table referenced: handlers may serve a JSON asset in future.
module.exports = { MIME_TYPES };
