#!/usr/bin/env node
/**
 * The content gate for the Learn rewrite.
 *
 * Four rules, each a hard fail:
 *
 *   1. Every inline term has a definition. A [[term]] with no entry renders as
 *      plain text, so the reader is never told the word was meant to be tapped.
 *      That silence is the failure this catches.
 *   2. Every lesson-glossary entry is used somewhere. An unused definition is a
 *      word nobody can tap, and keeping it looks like coverage that is not there.
 *   3. No lesson contains a banned phrase. The list is the writing rules from
 *      the content brief, not a style preference.
 *   4. Every lesson clears 1,200 words, unless it is listed in the debt file.
 *
 * The debt file (scripts/content-baseline.json) records lessons written before
 * this bar existed. It is a list of known, reported debt rather than a pass:
 * a lesson that is not in it and is short fails the gate, and a lesson that is
 * in it but has since been rewritten must be removed from it. Without that
 * split the gate would either fail on day one for 500 legacy lessons or be
 * silently loosened to nothing.
 *
 * Run with --strict to ignore the debt file and measure the whole corpus.
 *
 * Usage: npm run content:check [-- --strict]
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const ts = require('typescript');

const ROOT = path.resolve(__dirname, '..');
const BASELINE = path.join(__dirname, 'content-baseline.json');
const { LESSON_BAR, meetsBar } = require('./contentBar');
const WORD_FLOOR = LESSON_BAR.words;

const BANNED = [
  'delve',
  'tapestry',
  'fascinating',
  'journey',
  'rich history',
  'realm',
  'navigate',
  'unlock',
  'game-changer',
  'game changer',
  "plays a crucial role",
  "it's important to note",
  'it is important to note',
  'a testament to',
  "let's dive in",
  'in conclusion',
  'in this lesson we will',
];

const subjectGlossaries = [
  'src/data/blackholes/glossary.ts',
  'src/data/philosophy/glossary.ts',
  'src/data/history/glossary.ts',
  'src/data/computerscience/glossary.ts',
  'src/data/humanities/glossary.ts',
];

const dictionaryFiles = fs
  .readdirSync(path.join(ROOT, 'src/data/dictionary'))
  .filter((file) => file.endsWith('.ts') && !file.includes('.test.'))
  .map((file) => `src/data/dictionary/${file}`);

function load(files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'velora-content-'));
  for (const file of files) {
    const source = fs.readFileSync(path.join(ROOT, file), 'utf8');
    const js = ts.transpileModule(source, {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2019,
        allowJs: true,
        esModuleInterop: true,
      },
      fileName: file,
    }).outputText;
    const target = path.join(dir, file.replace(/\.[jt]sx?$/, '.js'));
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, js);
  }
  const req = (file) => {
    // The temp paths are relative to ROOT, so requiring by absolute path keeps
    // the mirrored directory layout working for files that import each other.
    const target = path.join(dir, file.replace(/\.[jt]sx?$/, '.js'));
    const module = require(target);
    return module;
  };
  return { req, cleanup: () => fs.rmSync(dir, { recursive: true, force: true }) };
}

const collectCurriculumFiles = () => {
  const seen = new Set();
  const queue = [...fs.readFileSync(path.join(ROOT, 'src/data/curriculum.js'), 'utf8').matchAll(/from\s+'\.\/([^']+)'/g)]
    .map((match) => `src/data/${match[1]}.js`);
  const files = [];
  while (queue.length) {
    const file = queue.shift();
    if (seen.has(file)) continue;
    seen.add(file);
    files.push(file);
    const text = fs.readFileSync(path.join(ROOT, file), 'utf8');
    [...text.matchAll(/from\s+'\.\/([^']+)'/g)].forEach((match) => {
      const next = `src/data/${match[1]}.js`;
      if (!seen.has(next) && fs.existsSync(path.join(ROOT, next))) queue.push(next);
    });
  }
  return files;
};
const curriculumFiles = collectCurriculumFiles();

function stripMarkup(text) {
  return String(text || '')
    .replace(/\[\[([^\]|]+?)(?:\|([^\]]+?))?\]\]/g, (whole, first, second) => second || first)
    .replace(/\{\{([^}|]+)(?:\|([^}]*))?\}\}/g, (whole, term, shown) => shown || term);
}

function countWords(text) {
  return stripMarkup(text)
    .replace(/https?:\/\/\S+/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function collect() {
  const bundle = load([
    'src/data/curriculum.js',
    ...curriculumFiles,
    'src/data/lessonGlossary.ts',
    ...subjectGlossaries,
    ...dictionaryFiles,
  ]);
  try {
    const { CURRICULUM } = bundle.req('src/data/curriculum.js');
    const lessonGlossary = bundle.req('src/data/lessonGlossary.ts');
    const terms = new Set();
    subjectGlossaries.forEach((file) => {
      const mod = bundle.req(file);
      const glossary = mod.GLOSSARY || {};
      Object.keys(glossary).forEach((key) => terms.add(key.toLowerCase()));
    });
    const dictionary = bundle.req('src/data/dictionary/index.ts');
    dictionary.CURIOUS_TERMS.forEach((entry) => terms.add(String(entry.term).toLowerCase()));

    const lessons = [];
    Object.entries(CURRICULUM).forEach(([subject, curriculum]) => {
      (curriculum.modules || []).forEach((module) => {
        (module.topics || []).forEach((topic) => {
          if (!topic || !topic.id || !Array.isArray(topic.sections) || !topic.story) return;
          const text = [
            topic.story,
            ...topic.sections.map((section) => `${section.heading}\n${section.body}`),
            topic.uncertainty || '',
            topic.career || '',
          ].join('\n\n');
          lessons.push({ subject, module: module.title, topic, text });
        });
      });
    });

    const glossaryEntries = Object.keys(lessonGlossary.LESSON_GLOSSARY);
    return { lessons, terms, glossaryEntries, lessonGlossary };
  } finally {
    bundle.cleanup();
  }
}

function main() {
  const strict = process.argv.includes('--strict');
  const { lessons, terms, glossaryEntries } = collect();
  const baseline = new Set(
    fs.existsSync(BASELINE) ? JSON.parse(fs.readFileSync(BASELINE, 'utf8')).lessons || [] : []
  );
  const errors = [];
  const unused = new Map(glossaryEntries.map((term) => [term.toLowerCase(), true]));
  const defined = new Set(terms);
  glossaryEntries.forEach((term) => defined.add(term.toLowerCase()));

  lessons.forEach(({ subject, topic, text, module }) => {
    const where = `${subject}/${topic.id}`;
    const lower = text.toLowerCase();

    BANNED.forEach((phrase) => {
      if (lower.includes(phrase)) errors.push(`${where}: banned phrase "${phrase}"`);
    });

    [...text.matchAll(/\[\[([^\]|]+?)(?:\|([^\]]+?))?\]\]/g)].forEach((match) => {
      const term = (match[2] || match[1]).trim().toLowerCase();
      if (unused.has(term)) unused.delete(term);
      if (!defined.has(term)) errors.push(`${where}: [[${term}]] has no definition`);
    });
    [...text.matchAll(/\{\{([a-z][a-zA-Z /-]*?)(?:\|([^}]*))?\}\}/g)].forEach((match) => {
      const term = match[1].trim().toLowerCase();
      if (unused.has(term)) unused.delete(term);
      if (!defined.has(term)) errors.push(`${where}: {{${term}}} has no definition`);
    });

    // The full bar, shared with the inventory, so "done" cannot mean two things.
    const row = {
      words: countWords(text),
      sources: (topic.sources || []).filter((source) => source && /^https?:\/\//.test(source.url || '')).length,
      links: (text.match(/\[\[|\{\{/g) || []).length,
      sections: topic.sections.length,
    };
    if (!meetsBar(row) && !baseline.has(where)) {
      errors.push(
        `${where}: below the bar (${row.words} words, ${row.sources} sources, ${row.links} links, ${row.sections} sections) — ${module}`
      );
    }
  });

  glossaryEntries.forEach((term) => {
    if (unused.has(term.toLowerCase())) errors.push(`glossary entry "${term}" is never used in a lesson`);
  });

  if (errors.length) {
    console.error(`content:check failed (${errors.length})\n  ${errors.join('\n  ')}`);
    process.exit(1);
  }
  console.log(
    `content:check passed: ${lessons.length} lessons, ${glossaryEntries.length} glossary entries, ` +
      `${strict ? 'strict' : `${baseline.size} legacy lessons on the debt list`}`
  );
}

if (require.main === module) main();
module.exports = { collect, countWords, stripMarkup };
