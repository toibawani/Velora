#!/usr/bin/env node
/**
 * npm run review — one command a reviewer can run to check the repo's honesty
 * gates: content inventory is current, the content graph is connected, Minds
 * dossiers pass schema, and env vars match the checklist.
 */
const { execSync } = require('child_process');
const steps = [
  'npm run inventory:check',
  'npm run graph:check',
  'npm run minds:check',
  'npm run languages:check',
  'npm run test:env',
];
for (const step of steps) {
  console.log(`\n$ ${step}`);
  try {
    execSync(step, { stdio: 'inherit' });
  } catch (error) {
    console.error(`FAILED: ${step}`);
    process.exit(1);
  }
}
console.log('\nreview: all gates passed');