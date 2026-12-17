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
const filePath = flag('file', null);
const reviewer = flag('reviewer', null);
const apply = has('apply');

if (!reviewer || !reviewer.trim()) {
  console.error('Refusing to run without a reviewer name. Pass --reviewer "<name>".');
  process.exit(1);
}
if (!filePath) {
  console.error('Missing --file <csv>.');
  process.exit(1);
}

const { LANGUAGES } = await import(pathToFileURL(path.join(ROOT, 'src', 'languages', 'registry.js')).href);
const entry = LANGUAGES.find((l) => l.id === langArg || l.isoCode === langArg);
if (!entry) {
  console.error(`Unknown language: ${langArg}`);
  process.exit(1);
}
const langId = entry.id;
const packPath = path.join(ROOT, 'src', 'languages', 'packs', `${langId}.json`);
const pack = JSON.parse(fs.readFileSync(packPath, 'utf8'));
const csvText = fs.readFileSync(filePath, 'utf8');

const { importReviewCsv } = await import(pathToFileURL(path.join(ROOT, 'src', 'languages', 'review.js')).href);
const result = importReviewCsv({ pack, csvText, reviewer: reviewer.trim(), apply });

if (!result.ok) {
  console.error('Validation failed:');
  result.summary.errors.forEach((e) => console.error('  ' + e));
  process.exit(1);
}

const s = result.summary;
console.log(`Rows: ${s.total} (OK ${s.ok}, FIX ${s.fix}, UNSURE ${s.unsure}, skipped ${s.skipped})`);
console.log(`Corrections applied: ${s.applied}`);
if (apply) {
  fs.writeFileSync(packPath, JSON.stringify(pack, null, 2) + '\n');
  console.log(`Updated ${packPath}`);
} else {
  console.log('Dry run only. Re-run with --apply to write changes.');
}