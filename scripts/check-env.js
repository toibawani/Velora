#!/usr/bin/env node
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const CLIENT_PREFIXES = ['REACT_APP_', 'VITE_', 'NEXT_PUBLIC_'];
const SECRET_NAMES = /SERVICE_ROLE|API_KEY|SECRET|TOKEN|PASSWORD|PRIVATE/;

function collectEnvVars(dirs) {
  const found = new Map(); // var -> Set of files
  const re = /process\.env\.([A-Z_][A-Z0-9_]*)/g;
  const re2 = /import\.meta\.env\.([A-Z_][A-Z0-9_]*)/g;
  for (const dir of dirs) {
    walk(path.join(ROOT, dir));
  }
  function walk(d) {
    if (!fs.existsSync(d)) return;
    for (const f of fs.readdirSync(d)) {
      const full = path.join(d, f);
      const st = fs.statSync(full);
      if (st.isDirectory()) { walk(full); continue; }
      if (!/\.(js|ts|jsx|tsx|mjs|cjs)$/.test(f)) continue;
      const text = fs.readFileSync(full, 'utf8');
      for (const m of text.matchAll(re)) add(m[1], full);
      for (const m of text.matchAll(re2)) add(m[1], full);
    }
  }
  function add(v, full) {
    if (!found.has(v)) found.set(v, new Set());
    found.get(v).add(path.relative(ROOT, full));
  }
  return found;
}

const envExample = fs.readFileSync(path.join(ROOT, '.env.example'), 'utf8');
const exampleKeys = new Set();
for (const line of envExample.split('\n')) {
  const m = line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=/);
  if (m) exampleKeys.add(m[1]);
}
const checklist = fs.readFileSync(path.join(ROOT, 'docs/MERGE_CHECKLIST.md'), 'utf8');

const found = collectEnvVars(['src', 'api', 'scripts']);
const builtins = new Set(['NODE_ENV', 'PORT', 'HOST', 'BROWSER', 'PUBLIC_URL', 'CHROME_PATH']);
let failures = 0;
const fail = (m) => { console.error('FAIL:', m); failures++; };

for (const [v, files] of found) {
  if (builtins.has(v)) continue;
  if (!exampleKeys.has(v)) fail(`${v} is read in code but missing from .env.example (${[...files].join(', ')})`);
  if (!checklist.includes(v)) fail(`${v} is read in code but missing from MERGE_CHECKLIST.md`);
  // Tests run in Node and are not in the bundle.
  const isClient = [...files].some((f) => f.startsWith('src/') && !/\.test\./.test(f));
  const isClientPrefixed = CLIENT_PREFIXES.some((p) => v.startsWith(p));
  if (isClient && !isClientPrefixed && !builtins.has(v)) {
    // server-only var read in client code
    if (['SUPABASE_URL','SUPABASE_ANON_KEY','SUPABASE_SERVICE_ROLE_KEY','ANTHROPIC_API_KEY'].includes(v)) {
      fail(`${v} is server-only but read in client code (${[...files].join(', ')})`);
    }
  }
  if (isClientPrefixed && SECRET_NAMES.test(v)) {
    fail(`${v} has a secret-shaped name but a client-exposed prefix`);
  }
}

if (failures > 0) { console.error(`\n${failures} failure(s)`); process.exit(1); }
console.log(`Env drift check passed (${found.size} vars).`);
process.exit(0);
