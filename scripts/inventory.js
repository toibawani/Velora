#!/usr/bin/env node
/**
 * Generate docs/CONTENT_INVENTORY.md from the real content files.
 *
 * Usage: npm run inventory
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'docs', 'CONTENT_INVENTORY.md');

function countFiles(dir, ext) {
  let count = 0;
  if (!fs.existsSync(dir)) return 0;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) count += countFiles(full, ext);
    else if (e.name.endsWith(ext)) count++;
  }
  return count;
}

function countTopics() {
  const curriculumDir = path.join(ROOT, 'src', 'data');
  if (!fs.existsSync(curriculumDir)) return { fields: 0, topics: 0, subTopics: 0 };
  const files = fs.readdirSync(curriculumDir).filter(f => f.endsWith('.js'));
  let topics = 0;
  let subTopics = 0;
  for (const f of files) {
    const content = fs.readFileSync(path.join(curriculumDir, f), 'utf8');
    const topicMatches = content.match(/title:\s*['"]/g);
    if (topicMatches) topics += topicMatches.length;
    const subMatches = content.match(/subtopics?\s*:\s*\[/g);
    if (subMatches) subTopics += subMatches.length;
  }
  return { fields: files.length, topics, subTopics };
}

const { fields, topics, subTopics } = countTopics();
const deepReads = countFiles(path.join(ROOT, 'src', 'data', 'deepReads'), '.js') + countFiles(path.join(ROOT, 'src', 'data', 'deepReads'), '.md');
const minds = countFiles(path.join(ROOT, 'src', 'minds'), '.js') - 1; // exclude index.js
const dictionary = countFiles(path.join(ROOT, 'src', 'data', 'dictionary'), '.js') + countFiles(path.join(ROOT, 'src', 'data', 'dictionary'), '.json');
const simulations = countFiles(path.join(ROOT, 'src', 'simulations'), '.js') + countFiles(path.join(ROOT, 'src', 'simulations'), '.jsx');

const md = `# Content Inventory (auto-generated)

Run \`npm run inventory\` to regenerate.

## Summary

| Metric | Count |
|--------|-------|
| Fields | ${fields} |
| Topics | ${topics} |
| Sub-topics | ${subTopics} |
| Deep reads | ${deepReads} |
| Simulations | ${simulations} |
| Dictionary entries | ${dictionary} |
| Minds | ${minds} |

Generated: ${new Date().toISOString()}
`;

fs.writeFileSync(OUT, md, 'utf8');
console.log('Inventory written to', OUT);
console.log(`Fields: ${fields}, Topics: ${topics}, Sub-topics: ${subTopics}`);
console.log(`Deep reads: ${deepReads}, Simulations: ${simulations}, Dictionary: ${dictionary}, Minds: ${minds}`);

if (require.main === module) {
  fs.writeFileSync(OUT, md, 'utf8');
  console.log('Inventory written to', OUT);
}
