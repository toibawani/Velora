/**
 * buildProvenance.js
 *
 * Builds docs/provenance.json: one row for every source the app's data cites.
 *
 * Run: node scripts/buildProvenance.js
 *
 * WHY THIS IS GENERATED, NOT WRITTEN
 * ----------------------------------
 * The claim this repository makes is "no invented facts". A claim like that is
 * only worth something if it can be checked, and it can only be checked if
 * there is a list of what is asserted and where it came from. So the list is
 * produced by reading the data modules the app actually renders — not by
 * typing a list into a document, which is how a citation quietly survives the
 * deletion of the entry it belonged to.
 *
 * The extractor is deliberately shape-agnostic. The data uses two spellings
 * (`citation: { label, url }` on a Minds position, `source`/`sourceUrl` on a
 * level entry or a dictionary term), and it will use more. Rather than teach
 * this script each module's schema, it transpiles each module, requires it, and
 * walks the exported values collecting every object that carries a URL. A new
 * data file is therefore covered the moment it is written, and the coverage
 * check in checkSources.js fails if a file cites something and produces no
 * rows here.
 *
 * The build refuses to write a manifest that contains a placeholder host, a
 * relative URL or a citation with no label. Writing a manifest that is already
 * wrong would make the gate decorative.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const ts = require('typescript');

const ROOT = path.join(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'src', 'data');
const OUT = path.join(ROOT, 'docs', 'provenance.json');

// A file is source-bearing if it writes a URL as a value. The quoted string is
// required so that a type declaration (`sourceUrl: string;`) is not mistaken
// for a citation, which is exactly what a bare /sourceUrl:/ match does.
const SOURCE_PATTERN = /sourceUrl:\s*['"]|url:\s*['"]https?:/;

const PLACEHOLDER_HOSTS = new Set([
  'example.com',
  'www.example.com',
  'example.org',
  'localhost',
  '127.0.0.1',
  '0.0.0.0',
]);

const SKIP_DIRS = new Set(['node_modules', '__snapshots__']);
const SKIP_FILE = /\.test\.(ts|tsx|js|jsx)$/;

function listSourceBearingFiles(dir = DATA_DIR, found = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) listSourceBearingFiles(full, found);
      continue;
    }
    if (!/\.(ts|tsx|js|jsx)$/.test(entry.name) || SKIP_FILE.test(entry.name)) continue;
    // `.d.ts` files declare shapes; they cannot cite anything.
    if (entry.name.endsWith('.d.ts')) continue;
    const source = fs.readFileSync(full, 'utf8');
    if (SOURCE_PATTERN.test(source)) found.push(full);
  }
  return found.sort();
}

function transpile(fullPath, outDir) {
  const source = fs.readFileSync(fullPath, 'utf8');
  const js = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2019,
      allowJs: true,
      esModuleInterop: true,
    },
    fileName: fullPath,
  }).outputText;
  const outPath = path.join(outDir, path.basename(fullPath).replace(/\.(ts|tsx|js|jsx)$/, '.js'));
  fs.writeFileSync(outPath, js);
  return outPath;
}

const hostOf = (url) => {
  try {
    return new URL(url).host.toLowerCase();
  } catch {
    return null;
  }
};

/** The nearest human name for the thing that holds a citation. */
const claimOf = (node, inherited) => {
  for (const field of ['title', 'claim', 'name', 'term']) {
    const value = node[field];
    if (typeof value === 'string' && value.trim()) return value.trim();
  }
  return inherited;
};

/**
 * Walk one module's exports and collect every object that carries a URL.
 *
 * `owner` is the nearest enclosing `id`, so a Minds `citation` object inherits
 * the position it argues for, while a black-hole entry is its own owner.
 */
function collect(node, { module, pathParts = [], owner = null, claim = null }, rows, depth = 0) {
  if (depth > 12 || node === null || typeof node !== 'object') return;

  if (Array.isArray(node)) {
    node.forEach((item, index) =>
      collect(item, { module, pathParts: [...pathParts, `[${index}]`], owner, claim }, rows, depth + 1),
    );
    return;
  }

  const nodeOwner = typeof node.id === 'string' && node.id.trim() ? node.id.trim() : owner;
  const nodeClaim = claimOf(node, claim);

  const url =
    typeof node.sourceUrl === 'string'
      ? node.sourceUrl.trim()
      : typeof node.url === 'string'
        ? node.url.trim()
        : null;

  if (url) {
    const label = ['label', 'source', 'citation', 'title']
      .map((field) => (typeof node[field] === 'string' ? node[field].trim() : ''))
      .find((value) => value.length > 0);

    rows.push({
      module,
      owner: nodeOwner,
      claim: nodeClaim,
      label: label || null,
      url,
    });
  }

  for (const [key, value] of Object.entries(node)) {
    // The citation node is visited as a child so that its own label is read;
    // the walk above already emitted it.
    if (value === null || typeof value !== 'object') continue;
    collect(value, { module, pathParts: [...pathParts, key], owner: nodeOwner, claim: nodeClaim }, rows, depth + 1);
  }
}

function loadModule(fullPath, outDir) {
  // eslint-disable-next-line global-require, import/no-dynamic-require
  return require(transpile(fullPath, outDir));
}

/**
 * Build the manifest. Pure with respect to the repo: same data in, same JSON
 * out, with no timestamp, so checkSources.js can compare it byte for byte.
 */
function buildManifest() {
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'velora-provenance-'));
  const rows = [];
  const perModule = [];
  const problems = [];

  try {
    for (const fullPath of listSourceBearingFiles()) {
      const module = path.relative(ROOT, fullPath).split(path.sep).join('/');
      const exported = loadModule(fullPath, outDir);
      const before = rows.length;
      collect(exported, { module }, rows);
      const added = rows.length - before;
      perModule.push({ module, citations: added });

      // A file that mentions a URL as a value but produces no row means the
      // extractor and the data have diverged. Silence here is how a citation
      // disappears from the manifest while the page keeps citing it.
      if (added === 0) problems.push(`${module}: cites a URL but produced no citation rows`);
    }
  } finally {
    fs.rmSync(outDir, { recursive: true, force: true });
  }

  // Deduplicate the rows the walker can legitimately emit twice (an object is
  // reached once, but two exports can alias the same array).
  const seen = new Set();
  const citations = [];
  for (const row of rows) {
    const key = `${row.module}|${row.owner || ''}|${row.label || ''}|${row.url}`;
    if (seen.has(key)) continue;
    seen.add(key);
    citations.push(row);
  }

  for (const row of citations) {
    const host = hostOf(row.url);
    if (!host) {
      problems.push(`${row.module}: "${row.url}" is not an absolute URL`);
      continue;
    }
    if (!/^https?:$/.test(new URL(row.url).protocol)) {
      problems.push(`${row.module}: "${row.url}" is not http(s)`);
    }
    if (PLACEHOLDER_HOSTS.has(host)) {
      problems.push(`${row.module}: "${row.url}" points at a placeholder host`);
    }
    if (!row.label) {
      problems.push(`${row.module}: ${row.owner || '(no id)'} has a URL but no source label`);
    }
  }

  if (problems.length) {
    const error = new Error(`provenance build failed:\n  - ${problems.join('\n  - ')}`);
    error.problems = problems;
    throw error;
  }

  citations.sort(
    (a, b) =>
      a.module.localeCompare(b.module) ||
      String(a.owner || '').localeCompare(String(b.owner || '')) ||
      String(a.label || '').localeCompare(String(b.label || '')) ||
      a.url.localeCompare(b.url),
  );
  perModule.sort((a, b) => a.module.localeCompare(b.module));

  const uniqueUrls = new Set(citations.map((row) => row.url));

  return {
    generatedBy: 'scripts/buildProvenance.js',
    whatThisIs:
      'One row per source cited by the data the app renders. Generated by reading the data modules; docs/provenance.json is compared against a fresh build by npm run test:sources.',
    counts: {
      modules: perModule.length,
      citations: citations.length,
      uniqueUrls: uniqueUrls.size,
      withClaim: citations.filter((row) => Boolean(row.claim)).length,
    },
    perModule,
    citations,
  };
}

const manifest = buildManifest();

if (require.main === module) {
  fs.writeFileSync(OUT, `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(`provenance: ${manifest.counts.citations} citations from ${manifest.counts.modules} modules`);
  console.log(`provenance: ${manifest.counts.uniqueUrls} unique URLs`);
  console.log(`provenance: wrote ${path.relative(ROOT, OUT)}`);
  for (const row of manifest.perModule) {
    console.log(`  ${String(row.citations).padStart(4)}  ${row.module}`);
  }
}

module.exports = { buildManifest, listSourceBearingFiles, OUT };
