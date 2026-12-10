#!/usr/bin/env node
/*
 * Every statement in supabase/apply_all.sql that can destroy, replace or
 * re-create something, with a verdict.
 *
 * A statement is destructive if it can remove data or leave an object absent.
 * Policy and trigger swaps are DROP + CREATE pairs, so the only exposure is the
 * gap between the two statements; that gap is why the paste is wrapped in a
 * transaction in docs/OWNER_STEPS.md.
 *
 *   node supabase/test/audit.mjs
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { REPO_ROOT } from './harness.mjs';

const CATEGORIES = [
  { match: /^drop\s+table/i, kind: 'DROP TABLE', flag: 'destructive' },
  { match: /^truncate/i, kind: 'TRUNCATE', flag: 'destructive' },
  { match: /^delete\s+from/i, kind: 'DELETE', flag: 'destructive' },
  { match: /^drop\s+column/i, kind: 'DROP COLUMN', flag: 'destructive' },
  { match: /^alter\s+table.*\bdrop\b/i, kind: 'ALTER TABLE … DROP', flag: 'destructive' },
  { match: /^drop\s+policy/i, kind: 'DROP POLICY', flag: 're-created next statement' },
  { match: /^drop\s+trigger/i, kind: 'DROP TRIGGER', flag: 're-created next statement' },
  { match: /^create\s+or\s+replace\s+function/i, kind: 'CREATE OR REPLACE FUNCTION', flag: 'replaces a definition, no rows touched' },
  { match: /^revoke/i, kind: 'REVOKE', flag: 'tightens access, no rows touched' },
  { match: /^alter\s+table.*enable\s+row\s+level\s+security/i, kind: 'ENABLE RLS', flag: 'tightens access, no rows touched' },
  { match: /^alter\s+table.*add\s+column\s+if\s+not\s+exists/i, kind: 'ADD COLUMN IF NOT EXISTS', flag: 'additive' },
  { match: /^create\s+3$/i, kind: 'noop', flag: 'additive' },
  { match: /^create\s+(table|index)\s+if\s+not\s+exists/i, kind: 'CREATE IF NOT EXISTS', flag: 'additive' },
  { match: /^create\s+trigger/i, kind: 'CREATE TRIGGER', flag: 'additive' },
];

const SQL_KEYWORDS = /^(drop|create|alter|revoke|grant|insert|update|delete|truncate|comment)\b/i;

const statements = () => {
  const lines = readSqlSync().split('\n');
  const found = [];
  let buffer = '';
  let startLine = 0;
  let inDollar = false;

  lines.forEach((line, index) => {
    const code = line.replace(/--.*$/, '');
    if (!buffer.trim() && !code.trim()) return;
    if (!buffer.trim()) startLine = index + 1;
    buffer += `${code}\n`;
    const dollars = (code.match(/\$\$/g) || []).length;
    if (dollars % 2 === 1) inDollar = !inDollar;
    if (!inDollar && /;\s*$/.test(code)) {
      found.push({ line: startLine, sql: buffer.trim() });
      buffer = '';
    }
  });
  return found;
};

function readSqlSync() {
  return readFileSync(path.join(REPO_ROOT, 'supabase', 'apply_all.sql'), 'utf8');
}

const main = () => {
  const rows = [];
  const tallies = {};
  for (const { line, sql } of statements()) {
    const firstLine = sql.split('\n')[0].trim();
    const normalised = sql.replace(/\s+/g, ' ').trim();
    if (!SQL_KEYWORDS.test(firstLine)) continue;
    const category = CATEGORIES.find((entry) => entry.match.test(normalised));
    if (!category) continue;
    tallies[category.kind] = (tallies[category.kind] || 0) + 1;
    rows.push({ line, kind: category.kind, flag: category.flag, firstLine });
  }

  const destructive = rows.filter((row) => row.flag === 'destructive');

  if (process.argv.includes('--markdown')) {
    console.log('| line | statement | flag |');
    console.log('| ---: | --- | --- |');
    for (const row of rows) {
      console.log(`| ${row.line} | \`${row.kind}\` | ${row.flag} |`);
    }
    console.log(`\nDestructive statements: **${destructive.length}**.`);
    process.exitCode = destructive.length ? 1 : 0;
    return;
  }
  const widths = [
    Math.max(4, ...rows.map((row) => String(row.line).length)),
    Math.max(4, ...rows.map((row) => row.kind.length)),
    Math.max(4, ...rows.map((row) => row.flag.length)),
  ];
  console.log(`${'line'.padEnd(widths[0])} | ${'statement'.padEnd(widths[1])} | flag`);
  console.log(`${'-'.repeat(widths[0])}-+-${'-'.repeat(widths[1])}-+${'-'.repeat(widths[2])}`);
  for (const row of rows) {
    console.log(`${String(row.line).padEnd(widths[0])} | ${row.kind.padEnd(widths[1])} | ${row.flag}`);
  }

  console.log('\ntotals');
  for (const [kind, count] of Object.entries(tallies).sort()) {
    console.log(`  ${String(count).padStart(3)}  ${kind}`);
  }
  console.log(`\ndestructive statements: ${destructive.length}`);
  if (destructive.length) {
    destructive.forEach((row) => console.log(`  line ${row.line}: ${row.firstLine}`));
    process.exitCode = 1;
  }
};

main();
