#!/usr/bin/env node
'use strict';

/**
 * Resolve every URL in src/data/minds/objections.js and report the status.
 *
 * The provenance gate checks that a URL is absolute and labelled; it does not
 * open it unless asked. For a new file whose whole value is that its citations
 * can be opened, checking is the difference between a source and a string that
 * looks like one. Run before committing objections; the entries whose sources
 * do not resolve are removed rather than kept with an apology.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const TARGET = path.join(ROOT, 'src/data/minds/objections.js');

async function check(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch(url, {
      redirect: 'follow',
      signal: controller.signal,
      headers: { 'user-agent': 'velora-source-check/1.0 (+https://github.com/toibawani/Velora)' },
    });
    return { url, status: response.status, finalUrl: response.url };
  } catch (error) {
    return { url, status: 0, error: error.name === 'AbortError' ? 'timeout' : String(error.message) };
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const source = fs.readFileSync(TARGET, 'utf8');
  const urls = [...source.matchAll(/url: '([^']+)'/g)].map((match) => match[1]);
  const unique = [...new Set(urls)];
  console.log(`checking ${unique.length} objection sources\n`);

  const results = [];
  for (const url of unique) {
    const result = await check(url);
    results.push(result);
    const blocked = result.status === 403 || result.status === 429;
    const mark = (result.status >= 200 && result.status < 400) ? 'ok  ' : blocked ? 'warn' : 'FAIL';
    console.log(`${mark} ${result.status || result.error}  ${url}`);
  }

  // 403 and 429 are publisher refusals to a script, not dead links: the DOI
  // record exists and a reader's browser will open it. They are reported, and
  // they do not fail the run. This is the same rule checkSources.js applies.
  const bad = results.filter(
    (r) => r.status < 200 || (r.status >= 400 && r.status !== 403 && r.status !== 429),
  );
  const blocked = results.filter((r) => r.status === 403 || r.status === 429);
  console.log(
    `\n${results.length - bad.length - blocked.length}/${results.length} resolve` +
      (blocked.length ? `, ${blocked.length} refused a script` : ''),
  );
  if (bad.length) {
    console.log('\nremove or replace these before committing:');
    bad.forEach((r) => console.log(`  ${r.url}`));
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
