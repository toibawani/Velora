#!/usr/bin/env node
/**
 * npm run budget — the build may not grow past what was measured.
 *
 * Deterministic by design: it adds up the bytes this build actually writes and
 * compares them with perf-budget.json. A performance score from Lighthouse is
 * not a CI gate (a shared runner is not a phone), but a bundle that doubled is
 * a fact about the code, and that is what this fails on.
 *
 * Tolerance exists for one reason: a new page adds a chunk, and a chunk is a
 * few kilobytes. Anything above the tolerance is a decision that has to be made
 * by editing perf-budget.json on purpose.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const BUDGET_FILE = path.join(ROOT, 'perf-budget.json');
const TOLERANCE = 0.05;

const bytesIn = (dir, extension) => {
  if (!fs.existsSync(dir)) return { total: 0, largest: { name: '', bytes: 0 }, files: 0 };
  const files = fs
    .readdirSync(dir)
    .filter((name) => name.endsWith(extension))
    .map((name) => ({ name, bytes: fs.statSync(path.join(dir, name)).size }));
  return {
    total: files.reduce((sum, file) => sum + file.bytes, 0),
    largest: files.sort((a, b) => b.bytes - a.bytes)[0] || { name: '', bytes: 0 },
    files: files.length,
  };
};

const main = () => {
  if (!fs.existsSync(path.join(ROOT, 'build', 'index.html'))) {
    console.error('No build/ — run npm run build first.');
    process.exit(1);
  }
  const budget = JSON.parse(fs.readFileSync(BUDGET_FILE, 'utf8'));
  const js = bytesIn(path.join(ROOT, 'build', 'static', 'js'), '.js');
  const css = bytesIn(path.join(ROOT, 'build', 'static', 'css'), '.css');

  const mainBytes = fs
    .readdirSync(path.join(ROOT, 'build', 'static', 'js'))
    .filter((name) => name.startsWith('main.') && name.endsWith('.js'))
    .reduce((sum, name) => sum + fs.statSync(path.join(ROOT, 'build', 'static', 'js', name)).size, 0);

  const rows = [
    { name: 'main chunk', measured: mainBytes, budget: budget.mainChunkBytes },
    { name: 'javascript', measured: js.total, budget: budget.javascriptBytes },
    { name: 'css', measured: css.total, budget: budget.cssBytes },
  ];

  let failed = false;
  console.log(`budget from perf-budget.json (tolerance ${TOLERANCE * 100}%)`);
  console.log('what        | measured KB | budget KB | allowed KB | result');
  console.log('------------+-------------+-----------+------------+-------');
  rows.forEach((row) => {
    const allowed = Math.floor(row.budget * (1 + TOLERANCE));
    const over = row.measured > allowed;
    if (over) failed = true;
    console.log(
      `${row.name.padEnd(11)} | ${String((row.measured / 1024).toFixed(1)).padStart(11)} | ` +
        `${String((row.budget / 1024).toFixed(1)).padStart(9)} | ` +
        `${String((allowed / 1024).toFixed(1)).padStart(10)} | ${over ? 'FAIL' : 'PASS'}`,
    );
  });

  console.log(
    `\nlargest chunk: ${js.largest.name} ${(js.largest.bytes / 1024).toFixed(1)} KB ` +
      `of ${js.files} scripts; main chunk ${(mainBytes / 1024).toFixed(1)} KB`,
  );
  console.log(`files: ${js.files} javascript, ${css.files} stylesheet`);

  if (failed) {
    console.log('\nThe build grew past its budget. Either shrink it, or raise the number');
    console.log('in perf-budget.json in the same commit and say why.');
    process.exitCode = 1;
    return;
  }
  console.log('\nPASS: within budget');
};

main();
