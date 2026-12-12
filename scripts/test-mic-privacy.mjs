import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
const puppeteer = (await import('/Users/apple/velora/node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js')).default;
const { requireChrome } = await import('/Users/apple/velora/scripts/chrome.js');
const fixture = await import('/Users/apple/velora/scripts/lib/fixtureBackend.js');

const ROOT = '/Users/apple/velora/build';
const PORT = 4210;
const BASE = `http://127.0.0.1:${PORT}/Velora`;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
const serve = () => new Promise((resolve) => {
  const server = http.createServer((req, res) => {
    const url = (req.url || '/').split('?')[0].replace(/^\/Velora/, '') || '/';
    let file = path.join(ROOT, url);
    if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(ROOT, 'index.html');
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
    res.end(fs.readFileSync(file));
  });
  server.listen(PORT, '127.0.0.1', () => resolve(server));
});

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const server = await serve();
const browser = await puppeteer.launch({ executablePath: requireChrome(), args: ['--no-sandbox', '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] });
const page = await browser.newPage();
const requests = [];
page.on('request', (r) => requests.push({ method: r.method(), url: r.url(), postData: r.postData() }));
await fixture.default.installFixture(page, { mode: 'signed-in' });
await page.setViewport({ width: 390, height: 844 });
await page.goto(`${BASE}/languages/persian/lessons/persian-words-you-know`, { waitUntil: 'domcontentloaded' });
await page.waitForSelector('.lt-start', { timeout: 20000 });
await page.evaluate(() => [...document.querySelectorAll('button')].find(b => b.textContent.trim() === 'Start')?.click());
await page.waitForSelector('.lt-progress', { timeout: 20000 });

for (let i = 0; i < 10; i++) {
  await sleep(200);
  const t = await page.evaluate(() => document.querySelector('.lt-main')?.getAttribute('data-step-type') || '');
  if (t === 'listen-repeat') break;
  const fb = await page.evaluate(() => !!document.querySelector('.lt-feedback'));
  if (fb) { await page.evaluate(() => [...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Continue')?.click()); continue; }
  if (t === 'notice') { await page.evaluate(() => [...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Continue')?.click()); continue; }
  if (t === 'say') {
    await page.evaluate(() => [...document.querySelectorAll('button')].find(b=>b.textContent.trim().startsWith('Say it'))?.click());
    await sleep(100);
    await page.evaluate(() => [...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Nailed it')?.click());
    await sleep(100);
    await page.evaluate(() => [...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Check')?.click());
    continue;
  }
  await page.evaluate(() => [...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Continue')?.click());
}

await page.evaluate(() => {
  const b = [...document.querySelectorAll('button')].find(e => /Hold to record|Start recording/.test(e.textContent));
  if (b) b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
});
await sleep(1200);
await page.evaluate(() => {
  const b = [...document.querySelectorAll('button')].find(e => /Recording|Stop recording/.test(e.textContent));
  if (b) b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
});
await sleep(1500);

await browser.close();
server.close();

const origin = new URL(BASE).origin;
const badMethod = requests.filter(r => ['POST','PUT','PATCH'].includes(r.method));
const allowedOrigins = new Set([origin, 'https://ci-fixture.supabase.co']);
const crossOrigin = requests.filter(r => !allowedOrigins.has(new URL(r.url).origin));
const audioCarrying = requests.filter(r => (r.postData || '').includes('audio') || (r.postData || '').length > 1000);

let fail = false;
if (badMethod.length) { console.error('FAIL: POST/PUT/PATCH requests:', badMethod.map(r=>r.url)); fail = true; }
if (crossOrigin.length) { console.error('FAIL: cross-origin requests:', crossOrigin.map(r=>r.url)); fail = true; }
if (audioCarrying.length) { console.error('FAIL: audio-carrying requests:', audioCarrying.map(r=>r.url)); fail = true; }
if (fail) process.exit(1);
console.log(`PASS: ${requests.length} requests, 0 audio, 0 mutating, 0 cross-origin.`);
process.exit(0);
