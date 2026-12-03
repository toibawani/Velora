// Scripts/check-minds.js
//
// Validates every Velora Minds dossier against the Zod schema and cross-checks
// it against the roster. Run with `npm run minds:check`.
//
// Fails on:
//   - a roster entry (MINDS) with no dossier file, or a dossier with no roster entry
//   - a dossier that fails the schema (missing sections included)
//   - a quote without a real source citation
//   - a living person (deathYear missing/future, or living: true in the roster)
//   - a planned entry that already has a dossier (it should be promoted instead)
// Warns on dossiers under ~3,000 words.

const fs = require('fs');
const path = require('path');
const { mindsDossierSchema } = require('./mindsSchema');

const ROOT = path.join(__dirname, '..');
const DOSSIERS_DIR = path.join(ROOT, 'src', 'minds', 'dossiers');

function wordCount(dossier) {
  const parts = [];
  const walk = (value) => {
    if (typeof value === 'string') parts.push(value);
    else if (Array.isArray(value)) value.forEach(walk);
    else if (value && typeof value === 'object') Object.values(value).forEach(walk);
  };
  walk(dossier);
  return parts.join(' ').split(/\s+/).filter(Boolean).length;
}

async function main() {
  const { MINDS, PLANNED_MINDS } = await import('../src/minds/roster.js');
  const planned = new Map(PLANNED_MINDS.map((m) => [m.slug, m]));
  const live = new Map(MINDS.map((m) => [m.slug, m]));

  const files = fs.existsSync(DOSSIERS_DIR)
    ? fs.readdirSync(DOSSIERS_DIR).filter((f) => f.endsWith('.json'))
    : [];
  const dossierSlugs = new Set(files.map((f) => f.replace(/\.json$/, '')));

  const errors = [];
  const warnings = [];

  for (const mind of MINDS) {
    if (!dossierSlugs.has(mind.slug)) {
      errors.push(`roster entry "${mind.slug}" has no dossier file`);
    }
    if (mind.living) {
      errors.push(`"${mind.slug}" is marked living — living people cannot be Minds`);
    }
    if (mind.deathYear == null || mind.deathYear >= new Date().getFullYear()) {
      errors.push(`"${mind.slug}" has no death year before the present — is this person living?`);
    }
  }

  for (const slug of dossierSlugs) {
    if (!live.has(slug)) {
      if (planned.has(slug)) {
        errors.push(`dossier "${slug}" exists but the roster entry is still in PLANNED_MINDS — promote it to MINDS`);
      } else {
        errors.push(`dossier "${slug}.json" has no roster entry at all`);
      }
    }
  }

  for (const file of files) {
    const slug = file.replace(/\.json$/, '');
    const filePath = path.join(DOSSIERS_DIR, file);
    let dossier;
    try {
      dossier = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    } catch (err) {
      errors.push(`${file}: invalid JSON — ${err.message}`);
      continue;
    }

    const result = mindsDossierSchema.safeParse(dossier);
    if (!result.success) {
      for (const issue of result.error.issues) {
        errors.push(`${file}: ${issue.path.join('.')} — ${issue.message}`);
      }
      continue;
    }

    if (dossier.slug !== slug) {
      errors.push(`${file}: dossier slug "${dossier.slug}" does not match filename`);
    }

    const rosterEntry = live.get(slug) || planned.get(slug);
    if (rosterEntry && rosterEntry.living) {
      errors.push(`${file}: person is living`);
    }

    for (const quote of dossier.quotes) {
      if (!quote.source || /widely attributed|attributed to/i.test(quote.source)) {
        errors.push(`${file}: quote lacks a real source — "${quote.text.slice(0, 60)}…"`);
      }
    }

    const words = wordCount(dossier);
    if (words < 3000) {
      warnings.push(`${file}: ${words} words — target is 3,000+ (6,000+ for major figures)`);
    } else {
      console.log(`  ${file}: ${words} words`);
    }
    if (!dossier.verified) {
      warnings.push(`${file}: verified=false — written from memory, needs fact-checking`);
    }
  }

  for (const warning of warnings) console.warn(`WARN  ${warning}`);
  for (const error of errors) console.error(`FAIL  ${error}`);

  if (errors.length) {
    console.error(`\nminds:check failed — ${errors.length} error(s), ${warnings.length} warning(s)`);
    process.exit(1);
  }
  console.log(`\nminds:check passed — ${files.length} dossier(s), ${warnings.length} warning(s)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
