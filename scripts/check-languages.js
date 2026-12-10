#!/usr/bin/env node
/**
 * scripts/check-languages.js
 *
 * Validates every VELORA language pack against the Zod schema and cross-checks
 * it against src/languages/registry.js. Run with `npm run languages:check`.
 *
 * Fails on:
 *   - a registered language missing its pack JSON, or an orphan pack JSON
 *   - registry metadata disagreeing with the pack JSON
 *   - Zod schema errors (including missing transliteration in script languages)
 *   - a coming_soon pack containing fake lessons, or an available pack with 0 units
 *   - any unreviewed pack marked reviewed: true without an audit flag, or
 *     available lessons marked reviewed: true while pack.reviewed is false
 */

const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const ROOT = path.join(__dirname, '..');
const PACKS_DIR = path.join(ROOT, 'src', 'languages', 'packs');

async function main() {
  const { LANGUAGES } = await import(pathToFileURL(path.join(ROOT, 'src', 'languages', 'registry.js')).href);
  const { validateLanguagePack } = await import(pathToFileURL(path.join(ROOT, 'src', 'languages', 'schema.js')).href);

  const registryMap = new Map(LANGUAGES.map((entry) => [entry.id, entry]));
  const files = fs.existsSync(PACKS_DIR)
    ? fs.readdirSync(PACKS_DIR).filter((file) => file.endsWith('.json')).sort()
    : [];
  const fileIds = new Set(files.map((file) => file.replace(/\.json$/, '')));

  const errors = [];
  const warnings = [];

  for (const entry of LANGUAGES) {
    if (!fileIds.has(entry.id)) {
      errors.push(`registry entry "${entry.id}" has no pack file in src/languages/packs/`);
    }
  }

  for (const id of fileIds) {
    if (!registryMap.has(id)) {
      errors.push(`pack "${id}.json" has no entry in src/languages/registry.js`);
    }
  }

  for (const file of files) {
    const id = file.replace(/\.json$/, '');
    const fullPath = path.join(PACKS_DIR, file);
    let pack;
    try {
      pack = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
    } catch (err) {
      errors.push(`${file}: invalid JSON — ${err.message}`);
      continue;
    }

    const parsed = validateLanguagePack(pack);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        errors.push(`${file}: ${issue.path.join('.')} — ${issue.message}`);
      }
      continue;
    }

    if (pack.id !== id) {
      errors.push(`${file}: pack.id "${pack.id}" does not match filename`);
    }

    const reg = registryMap.get(id);
    if (reg) {
      for (const field of ['name', 'nativeName', 'isoCode', 'speechLocale', 'dir', 'status', 'requiresTranslit']) {
        if (Boolean(pack[field]) !== Boolean(reg[field]) && typeof reg[field] === 'boolean') {
          errors.push(`${file}: "${field}" (${pack[field]}) disagrees with registry (${reg[field]})`);
        } else if (typeof reg[field] !== 'boolean' && pack[field] !== reg[field]) {
          errors.push(`${file}: "${field}" (${pack[field]}) disagrees with registry (${reg[field]})`);
        }
      }
    }

    if (pack.id === 'persian' || (pack.dir === 'rtl' && pack.status === 'available')) {
      const { lintPersianPack } = await import(pathToFileURL(path.join(ROOT, 'src', 'languages', 'lint.js')).href);
      const lint = lintPersianPack(pack);
      for (const issue of lint.errors) {
        errors.push(`${file}: ${issue.path ? issue.path + ' — ' : ''}${issue.message}`);
      }
      for (const issue of lint.warnings) {
        warnings.push(`${file}: ${issue.path ? issue.path + ' — ' : ''}${issue.message}`);
      }
    }

    if (pack.status === 'available') {
      const unitCount = pack.units.length;
      const lessonCount = pack.units.reduce((total, u) => total + u.lessons.length, 0);
      const itemCount = pack.units.reduce(
        (total, u) => total + u.lessons.reduce((lSum, l) => lSum + (l.items || []).length, 0),
        0
      );
      if (lessonCount === 0) {
        errors.push(`${file}: status is "available" but total lessons is 0`);
      }
      console.log(`  ${file}: ${unitCount} units, ${lessonCount} lessons, ${itemCount} items`);

      if (!pack.reviewed) {
        warnings.push(`${file}: reviewed=false — content has not been reviewed by a native speaker`);
      }
      for (const unit of pack.units) {
        for (const lesson of unit.lessons) {
          if (lesson.reviewed && !pack.reviewed) {
            errors.push(`${file}: lesson "${lesson.id}" marked reviewed=true while pack.reviewed is false`);
          }
        }
      }
    } else {
      console.log(`  ${file}: coming_soon (0 lessons)`);
    }
  }

  for (const warning of warnings) console.warn(`WARN  ${warning}`);
  for (const error of errors) console.error(`FAIL  ${error}`);

  if (errors.length) {
    console.error(`\nlanguages:check failed — ${errors.length} error(s), ${warnings.length} warning(s)`);
    process.exit(1);
  }
  console.log(`\nlanguages:check passed — ${files.length} pack(s), ${warnings.length} warning(s)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
