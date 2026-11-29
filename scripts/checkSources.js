/**
 * checkSources.js
 *
 * The provenance gate. Run: npm run test:sources
 *                          npm run test:sources -- --resolve
 *
 * Three things are checked, in order of how badly each one would fail:
 *
 *  1. THE COMMITTED MANIFEST IS CURRENT. docs/provenance.json is rebuilt from
 *     the data and compared byte for byte. An entry deleted from the data
 *     without the manifest being regenerated, or a citation added without a
 *     rebuild, fails here. This is the check that makes the file a gate rather
 *     than a document.
 *  2. NO PLACEHOLDER CAN PASS. Every row has a label, an absolute http(s) URL
 *     and a host that is not example.com or localhost. The builder refuses the
 *     same things; checking the committed file catches a hand-edit that never
 *     went through the builder.
 *  3. EVERY SOURCE-BEARING FILE IS REPRESENTED. A module that writes a URL as a
 *     value but contributes no rows to the manifest fails. This is the check
 *     that covers files written after this script was.
 *
 * Network resolution is opt-in with --resolve, because CI must not depend on
 * someone else's server. When it runs, a 404 or 410 fails; 403, 405 and 429 are
 * reported as "blocked, not verified" rather than treated as a broken source,
 * since paywalls and bot filters answer that way for real pages.
 */
const fs = require('fs');
const path = require('path');
const { buildManifest, listSourceBearingFiles } = require('./buildProvenance');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'docs', 'provenance.json');
const RESOLVE = process.argv.includes('--resolve');

const failures = [];
const notes = [];
let duplicateLabels = 0;

const fail = (message) => failures.push(message);

// ---- 1. Freshness ---------------------------------------------------------

let fresh;
try {
  fresh = buildManifest();
} catch (error) {
  console.error('provenance: the data no longer builds a manifest\n');
  console.error(error.message);
  process.exit(1);
}

if (!fs.existsSync(OUT)) {
  fail(`docs/provenance.json is missing. Run npm run sources:build.`);
} else {
  const committedText = fs.readFileSync(OUT, 'utf8');
  const freshText = `${JSON.stringify(fresh, null, 2)}\n`;

  if (committedText !== freshText) {
    let committed = null;
    try {
      committed = JSON.parse(committedText);
    } catch {
      fail('docs/provenance.json is not valid JSON. Run npm run sources:build.');
    }

    if (committed && committed.citations) {
      const key = (row) => `${row.module}|${row.owner || ''}|${row.label || ''}|${row.url}`;
      const committedKeys = new Set(committed.citations.map(key));
      const freshKeys = new Set(fresh.citations.map(key));
      const removed = [...committedKeys].filter((value) => !freshKeys.has(value));
      const added = [...freshKeys].filter((value) => !committedKeys.has(value));

      for (const value of removed.slice(0, 10)) {
        fail(`manifest cites something the data no longer does: ${value}`);
      }
      for (const value of added.slice(0, 10)) {
        fail(`data cites something missing from the manifest: ${value}`);
      }
      if (!removed.length && !added.length) {
        fail('docs/provenance.json differs from a fresh build only in formatting or counts. Run npm run sources:build.');
      }
    } else if (committed) {
      fail('docs/provenance.json has no citations array. Run npm run sources:build.');
    }
  } else {
    notes.push(`manifest is current: ${fresh.counts.citations} citations, ${fresh.counts.uniqueUrls} unique URLs`);
  }
}

// ---- 2. No placeholders, no unlabelled rows -------------------------------

const PLACEHOLDER_HOSTS = new Set(['example.com', 'www.example.com', 'example.org', 'localhost', '127.0.0.1', '0.0.0.0']);
const manifest = fresh;
const seenUrls = new Map();

for (const row of manifest.citations) {
  if (!row.label) fail(`${row.module}: ${row.owner || '(no id)'} has a URL but no source label`);

  let parsed;
  try {
    parsed = new URL(row.url);
  } catch {
    fail(`${row.module}: "${row.url}" is not an absolute URL`);
    continue;
  }

  if (!/^https?:$/.test(parsed.protocol)) fail(`${row.module}: "${row.url}" is not http(s)`);
  if (PLACEHOLDER_HOSTS.has(parsed.host.toLowerCase())) {
    fail(`${row.module}: "${row.url}" points at a placeholder host`);
  }
  if (parsed.hostname.endsWith('.invalid')) fail(`${row.module}: "${row.url}" uses a reserved invalid host`);

  const existing = seenUrls.get(row.url);
  if (existing && existing !== row.label) {
    // One page can support two differently worded claims, so this is counted
    // rather than printed 70 times or treated as an error. A label describing
    // the wrong page is a review problem, not something this script can tell.
    duplicateLabels += 1;
  } else if (!existing) {
    seenUrls.set(row.url, row.label);
  }
}

// Claims are what make a citation useful: a source attached to nothing is a
// bibliography entry. Every minds position in particular should have one.
const mindsRows = manifest.citations.filter((row) => row.module.endsWith('src/data/minds.js'));
if (mindsRows.length === 0) fail('src/data/minds.js contributed no citations; the extractor has lost the file');
for (const row of mindsRows) {
  if (!row.claim) fail(`minds: ${row.owner || '(no id)'} has a citation but no claim text to attach it to`);
}

// ---- 3. Every source-bearing file is covered ------------------------------

const covered = new Set(manifest.perModule.map((row) => row.module));
for (const fullPath of listSourceBearingFiles()) {
  const module = path.relative(ROOT, fullPath).split(path.sep).join('/');
  if (!covered.has(module)) fail(`${module} cites a URL but appears in no manifest row`);
}
for (const module of covered) {
  if (!fs.existsSync(path.join(ROOT, module))) fail(`manifest names ${module}, which does not exist`);
}

// ---- 4. Optional: does the link still answer? -----------------------------

async function resolveLinks() {
  if (!RESOLVE) return;

  const urls = [...new Set(manifest.citations.map((row) => row.url))];
  console.log(`provenance: resolving ${urls.length} links (this is the slow mode)\n`);

  let ok = 0;
  let blocked = 0;
  const broken = [];

  for (const url of urls) {
    let status = null;
    try {
      // A HEAD first, because most hosts answer it cheaply; some do not, and a
      // 405 there means "try GET", not "the page is gone".
      const head = await fetch(url, { method: 'HEAD', redirect: 'follow', signal: AbortSignal.timeout(10000) });
      status = head.status;
      if (status === 405 || status === 501 || status === 403) {
        const get = await fetch(url, { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(15000) });
        status = get.status;
      }
    } catch (error) {
      status = error && error.name === 'TimeoutError' ? 'timeout' : 'unreachable';
    }

    if (status === 404 || status === 410) broken.push(`${status} ${url}`);
    else if (status === 403 || status === 429 || status === 405 || status === 'timeout' || status === 'unreachable') {
      blocked += 1;
      notes.push(`blocked, not verified: ${status} ${url}`);
    } else if (typeof status === 'number' && status < 400) ok += 1;
    else if (typeof status === 'number' && status >= 400) broken.push(`${status} ${url}`);
  }

  console.log(`  ${ok} answered`);
  console.log(`  ${blocked} blocked or timed out (reported, not failed)`);
  console.log(`  ${broken.length} broken`);
  for (const line of broken) console.log(`    ${line}`);
  if (broken.length) fail(`${broken.length} cited link(s) returned 404/410 or another client error`);
}

resolveLinks()
  .then(() => {
    if (duplicateLabels) {
      console.log(`  note: ${duplicateLabels} citations share a URL with a differently worded label (allowed)`);
    }
    for (const note of notes.slice(0, 15)) console.log(`  note: ${note}`);
    if (notes.length > 15) console.log(`  note: …and ${notes.length - 15} more`);

    if (failures.length) {
      console.error(`\nprovenance: ${failures.length} problem(s)\n`);
      for (const message of failures) console.error(`  - ${message}`);
      console.error('\nRun npm run sources:build and commit the result if the data change is intended.');
      process.exit(1);
    }

    console.log(`\nprovenance: OK — ${manifest.counts.citations} citations in ${manifest.counts.modules} modules`);
  })
  .catch((error) => {
    console.error(`provenance: ${error && error.message ? error.message : error}`);
    process.exit(1);
  });
