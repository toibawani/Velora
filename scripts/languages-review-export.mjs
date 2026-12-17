import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const args = process.argv.slice(2);
const has = (name) => args.includes(`--${name}`);
const flag = (name, fallback = null) => {
  const hit = args.find((arg) => arg.startsWith(`--${name}=`));
  if (hit) return hit.slice(name.length + 3);
  const idx = args.indexOf(`--${name}`);
  if (idx >= 0 && args[idx + 1] && !args[idx + 1].startsWith('--')) return args[idx + 1];
  return fallback;
};

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const langArg = flag('lang', 'fa');

const { LANGUAGES } = await import(pathToFileURL(path.join(ROOT, 'src', 'languages', 'registry.js')).href);
const entry = LANGUAGES.find((l) => l.id === langArg || l.isoCode === langArg);
if (!entry) {
  console.error(`Unknown language: ${langArg}`);
  process.exit(1);
}
const langId = entry.id;
const packPath = path.join(ROOT, 'src', 'languages', 'packs', `${langId}.json`);
const pack = JSON.parse(fs.readFileSync(packPath, 'utf8'));
const outDir = flag('out', path.join(ROOT, 'evals', 'results'));

const { exportReviewCsv } = await import(pathToFileURL(path.join(ROOT, 'src', 'languages', 'review.js')).href);
const result = exportReviewCsv({ pack, langId, outDir });
console.log(`Wrote ${result.rowCount} review rows to ${result.filePath}`);