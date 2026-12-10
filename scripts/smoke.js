#!/usr/bin/env node
/* smoke.js — read-only checks against a deployed or local base URL. */
const base = (process.argv[2] || '').replace(/\/$/, '');
if (!base) { console.error('usage: npm run smoke -- <base-url>'); process.exit(2); }
const allowed = process.env.SMOKE_ALLOWED_ORIGIN || '';
const random = 'https://evil.example';

const checks = [];
const ok = (name, pass, detail) => { checks.push({ name, pass, detail }); console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? '  ' + detail : ''}`); };

async function req(path, opts = {}) {
  const r = await fetch(base + path, opts);
  const text = await r.text();
  let json = null;
  try { json = JSON.parse(text); } catch {}
  return { status: r.status, text, json, headers: r.headers };
}

(async () => {
  // health
  const h = await req('/api/health');
  const leaky = /supabase|provider|model|env/i.test(JSON.stringify(h.json || {}));
  ok('health ok', h.status === 200 && (h.json || {}).ok === true, `status=${h.status}`);
  ok('health not leaky', !leaky, leaky ? 'leaks config' : 'clean');

  // protected endpoints without token
  for (const p of ['/api/data-export', '/api/delete-account']) {
    const r = await req(p, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' });
    ok(`${p} requires auth`, r.status === 401, `status=${r.status}`);
  }

  // minds-chat without token
  const m = await req('/api/minds-chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ slug: 'plato', message: 'hi' }) });
  ok('/api/minds-chat requires auth', m.status === 401, `status=${m.status}`);

  // security headers on health
  const xcto = h.headers.get('x-content-type-options');
  ok('X-Content-Type-Options', xcto === 'nosniff', xcto || 'missing');

  // CORS preflight
  if (allowed) {
    const pre = await req('/api/minds-chat', { method: 'OPTIONS', headers: { Origin: allowed, 'Access-Control-Request-Method': 'POST', 'Access-Control-Request-Headers': 'Authorization, Content-Type' } });
    const acao = pre.headers.get('access-control-allow-origin');
    ok('CORS allowed origin', acao === allowed, acao || 'none');
    const pre2 = await req('/api/minds-chat', { method: 'OPTIONS', headers: { Origin: random, 'Access-Control-Request-Method': 'POST' } });
    const acao2 = pre2.headers.get('access-control-allow-origin');
    ok('CORS random origin refused', !acao2 || acao2 !== random, acao2 || 'none');
  } else {
    console.log('SKIP  CORS checks (set SMOKE_ALLOWED_ORIGIN)');
  }

  // site JS contains no dummy fixture origin
  const home = await req('/');
  const jsUrls = [...(home.text.match(/static\/js\/[^"']+\.js/g) || [])];
  let foundDummy = false;
  for (const u of jsUrls.slice(0, 5)) {
    const r = await fetch(base + '/' + u);
    const t = await r.text();
    if (t.includes('ci-fixture.supabase.co')) { foundDummy = true; break; }
  }
  ok('no dummy fixture origin in JS', !foundDummy, foundDummy ? 'found' : 'clean');

  // API base URL (the Vercel origin), if provided
  const apiBase = (process.env.SMOKE_API_BASE || '').replace(/\/$/, '');
  if (apiBase) {
    const ar = await fetch(apiBase + '/api/health');
    const aj = await ar.json().catch(() => null);
    ok('API base /api/health', ar.status === 200 && (aj || {}).ok === true, `status=${ar.status}`);
  } else {
    console.log('SKIP  API base check (set SMOKE_API_BASE)');
  }

  const failed = checks.filter((c) => !c.pass);
  console.log(`\n${checks.length - failed.length}/${checks.length} passed`);
  process.exit(failed.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });