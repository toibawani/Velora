#!/usr/bin/env node
/**
 * The content scoreboard, measured from the data the app ships.
 *
 * The previous version of this script counted files. It reported "deep reads 0"
 * while eight levels of black hole material sat in the repo, and "dictionary 0"
 * while 186 entries rendered on screen. A count read from a filename is a claim
 * about the folder, not about what a reader can open. This one compiles the real
 * data modules, walks the Atlas exactly as the app does, and asks the resolver
 * what each topic actually opens.
 *
 * For every Atlas topic it records:
 *   kind        lesson, deep-read, unwritten, unmapped
 *   words       prose a reader can read on that topic
 *   parts       the structural sections present (one idea, worked example, ...)
 *   sources     entries in the source list that carry a URL
 *   links       {{glossary}} links and how many resolve to a real glossary term
 *   terms       Curious Dictionary terms named in the prose
 *   sim         a simulation or game attached to the topic in the data
 *
 * Classification is a mechanical proxy for the editorial bar, not a substitute
 * for reading: `done` means there is a read, it clears the length and structure
 * bar, it cites at least two sourced references, and it links onward. `thin`
 * means it opens but does not clear the bar. `empty` means there is no read.
 * A scoreboard that can be gamed is worth less than one that is honest about
 * what it measures.
 *
 * Usage:
 *   node scripts/inventory.js            # rewrite docs/CONTENT_INVENTORY.md
 *   node scripts/inventory.js --print    # print the summary only
 *   require('./scripts/inventory').buildInventory()
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const ts = require('typescript');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'docs', 'CONTENT_INVENTORY.md');

/**
 * What a finished unit has to clear. Two units, two bars, because a full lesson
 * and a single concept entry are not the same thing and scoring them on one
 * scale would let 35 short entries pass as 35 finished reads.
 */
// The single definition of a finished read, shared with the content gate.
const { LESSON_BAR, ENTRY_BAR } = require('./contentBar');

const BAR = { lesson: LESSON_BAR, entry: ENTRY_BAR };

const countWords = (text) =>
  String(text || '')
    .replace(/\{\{|\}\}/g, '')
    .replace(/https?:\/\/\S+/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

const ti = (value) => String(value || '').toLowerCase();

/**
 * Compile a set of ESM/TS modules to CommonJS in a temp dir and require them.
 *
 * The temp tree mirrors the repo layout, because several directories each have
 * an index module and a flat directory would make them collide.
 */
function loadModules(files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'velora-inventory-'));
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
  return {
    dir,
    require: (name) => require(path.join(dir, 'src/data', name.replace(/\.[jt]sx?$/, '.js'))),
    requireContent: (name) => require(path.join(dir, 'src/content', name.replace(/\.[jt]sx?$/, '.js'))),
    requireMind: (name) => require(path.join(dir, 'src/minds', name.replace(/\.[jt]sx?$/, '.js'))),
    cleanup: () => fs.rmSync(dir, { recursive: true, force: true }),
  };
}

const listDir = (dir, ext) =>
  fs
    .readdirSync(path.join(ROOT, dir))
    .filter((file) => file.endsWith(ext) && !file.includes('.test.'))
    .map((file) => path.join(dir, file));

function collect() {
  const curriculumSource = fs.readFileSync(path.join(ROOT, 'src/data/curriculum.js'), 'utf8');
  // Follow local imports one level deep as well. A curriculum file may pull in
  // another data module (physics owns the merged stars module), and a file that
  // is required but never copied into the temp tree fails the whole run.
  const seenFiles = new Set();
  const queue = [...curriculumSource.matchAll(/from\s+'\.\/([^']+)'/g)].map((m) => `src/data/${m[1]}.js`);
  const curriculumFiles = [];
  while (queue.length) {
    const file = queue.shift();
    if (seenFiles.has(file)) continue;
    seenFiles.add(file);
    curriculumFiles.push(file);
    const text = fs.readFileSync(path.join(ROOT, file), 'utf8');
    [...text.matchAll(/from\s+'\.\/([^']+)'/g)].forEach((m) => {
      const next = `src/data/${m[1]}.js`;
      if (!seenFiles.has(next) && fs.existsSync(path.join(ROOT, next))) queue.push(next);
    });
  }
  if (!curriculumFiles.length) throw new Error('inventory: no curriculum modules found');

  const dictionaryFiles = listDir('src/data/dictionary', '.ts');
  const deepDirs = ['blackholes', 'philosophy', 'history', 'computerscience'];
  const deepFiles = deepDirs.flatMap((name) => listDir(`src/data/${name}`, '.ts'));

  const bundle = loadModules(
    [
      'src/data/knowledgeFields.js',
      'src/data/deepDivesAtlas.js',
      'src/data/atlasResolution.ts',
      'src/data/curriculum.js',
      ...curriculumFiles,
      'src/content/practiceLinks.js',
      'src/minds/roster.js',
      ...dictionaryFiles,
      ...deepFiles,
    ]
  );

  try {
    const { KNOWLEDGE_FIELDS } = bundle.require('knowledgeFields');
    const { resolveAtlasTopic, fieldCoverageByDiscipline, slugify } = bundle.require('atlasResolution');
    const { CURRICULUM } = bundle.require('curriculum');
    const { CURIOUS_TERMS } = bundle.require('dictionary/index');
    const { practiceFor } = bundle.requireContent('practiceLinks');
    const { MINDS } = bundle.requireMind('roster');
    const reads = {
      'black-holes': bundle.require('blackholes/index').BLACK_HOLE_LEVELS,
      'philosophy-core': bundle.require('philosophy/index').PHILOSOPHY_LEVELS,
      'history-core': bundle.require('history/index').HISTORY_LEVELS,
      'cs-core': bundle.require('computerscience/index').CS_LEVELS,
    };
    const glossaries = {
      'black-holes': bundle.require('blackholes/glossary'),
      'philosophy-core': bundle.require('philosophy/glossary'),
      'history-core': bundle.require('history/glossary'),
      'cs-core': bundle.require('computerscience/glossary'),
    };

    const termsByName = new Map();
    CURIOUS_TERMS.forEach((term) => {
      termsByName.set(ti(term.term), term);
      // A few entries carry an alias in the id-only form; the term itself is
      // the only named handle the prose can use.
    });

    const lessons = {};
    Object.entries(CURRICULUM).forEach(([subject, curriculum]) => {
      lessons[subject] = new Map();
      (curriculum.modules || []).forEach((module) => {
        (module.topics || []).forEach((topic) => {
          if (topic.id) lessons[subject].set(topic.id, { ...topic, moduleTitle: module.title });
        });
      });
    });

    const glossaryTermSet = (readId) => {
      const glossary = glossaries[readId] || {};
      const names = new Set();
      Object.values(glossary).forEach((value) => {
        const entries = Array.isArray(value) ? value : value && typeof value === 'object' ? Object.values(value) : [];
        entries.forEach((entry) => {
          if (entry && typeof entry === 'object') {
            if (entry.id) names.add(ti(entry.id));
            if (entry.term) names.add(ti(entry.term));
            if (entry.name) names.add(ti(entry.name));
          }
        });
      });
      return names;
    };
    // The app resolves every inline term through one lookup across all four
    // glossaries (see GlossaryTerm.js), so a history read may legitimately link
    // {{determinism}} to the philosophy entry. Counting per subject would
    // report a working link as unresolved.
    const allGlossary = new Set();
    Object.keys(reads).forEach((id) => glossaryTermSet(id).forEach((term) => allGlossary.add(term)));

    const linkedTerms = (text) => {
      // Two markup forms, one count: {{term}} and [[shown|term-id]].
      const tokens = [
        ...String(text || '').matchAll(/\{\{([^}]+)\}\}/g),
      ].map((m) => ti(m[1].trim()))
        .concat(
          [...String(text || '').matchAll(/\[\[([^\]|]+?)(?:\|([^\]]+?))?\]\]/g)].map((m) =>
            ti((m[2] || m[1]).trim())
          )
        );
      const resolved = tokens.filter((token) => allGlossary.has(token));
      return { total: tokens.length, resolved: resolved.length, tokens };
    };

    const dictionaryHits = (text) => {
      const haystack = ` ${ti(text).replace(/[^a-z0-9 ]+/g, ' ')} `;
      const hits = [];
      termsByName.forEach((term, name) => {
        if (name.length > 2 && haystack.includes(` ${name} `)) hits.push(term.term);
      });
      return hits;
    };

    const topicRows = [];
    let glossaryLinks = { total: 0, resolved: 0 };
    KNOWLEDGE_FIELDS.forEach((field) => {
      field.disciplines.forEach((discipline) => {
        discipline.modules.forEach((moduleItem) => {
          moduleItem.topics.forEach((title) => {
            const resolution = resolveAtlasTopic({
              fieldId: field.id,
              disciplineId: discipline.id,
              moduleName: moduleItem.name,
              topic: title,
            });
            const row = {
              field: field.id,
              fieldLabel: field.label,
              discipline: discipline.id,
              disciplineName: discipline.name,
              module: moduleItem.name,
              title,
              kind: resolution.kind,
              words: 0,
              parts: [],
              sources: 0,
              sourcedUrls: 0,
              links: 0,
              terms: [],
              sim: null,
              status: 'empty',
            };

            if (resolution.kind === 'lesson') {
              const topic = lessons[resolution.subject]?.get(resolution.topicId);
              if (topic) {
                const bodies = (topic.sections || []).map((section) => section.body).join('\n');
                const headings = (topic.sections || []).map((section) => section.heading || '');
                const text = [topic.story, (topic.sections || []).map((section) => `${section.heading}\n${section.body}`).join('\n'), topic.uncertainty, topic.career].filter(Boolean).join('\n');
                row.title = topic.title || title;
                row.words = countWords(text);
                row.parts = headings;
                row.sections = (topic.sections || []).length;
                if (topic.uncertainty) row.parts.push('uncertainty');
                row.sources = (topic.sources || []).length;
                row.sourcedUrls = (topic.sources || []).filter((s) => s && s.url).length;
                const links = linkedTerms(text);
                row.links = links.total;
                glossaryLinks.total += links.total;
                glossaryLinks.resolved += links.total;
                row.terms = dictionaryHits(text);
                row.minutes = topic.minutes || null;
              } else {
                row.kind = 'unwritten';
              }
            } else if (resolution.kind === 'deep-read') {
              const levels = reads[resolution.readId] || [];
              const level = resolution.levelId
                ? levels.find((entry) => entry.id === resolution.levelId)
                : null;
              const slug = slugify(title);
              const candidates = level ? [level] : levels;
              const entry = candidates
                .flatMap((candidate) => candidate.entries || [])
                .find((candidate) => candidate.id === slug || slugify(candidate.name) === slug);
              if (entry) {
                const text = [entry.simple, entry.deeper, entry.matters].filter(Boolean).join('\n');
                row.title = entry.name || title;
                row.words = countWords(text);
                row.parts = ['simple', 'deeper', 'matters'].filter((key) => entry[key]);
                row.sections = row.parts.length;
                if (entry.status) row.parts.push(entry.status);
                row.sources = entry.source ? 1 : 0;
                row.sourcedUrls = entry.sourceUrl ? 1 : 0;
                const links = linkedTerms(text);
                row.links = links.total;
                glossaryLinks.total += links.total;
                glossaryLinks.resolved += links.resolved;
                row.terms = dictionaryHits(text);
              } else {
                // Resolvable, but the named entry is not in the level it points
                // at. That is a routing claim the data does not back.
                row.kind = 'unwritten';
                row.note = `resolves to ${resolution.readId}/${resolution.levelId || ''} with no matching entry`;
              }
            }

            if (row.kind === 'lesson' || row.kind === 'deep-read') {
              // The practice table is keyed by lesson title, not by Atlas topic.
              // Without this lookup the row's sim field stayed null forever and
              // the scoreboard reported "0 of 572 topics have a simulation"
              // while nine links sat in the data, reachable from the lessons.
              const practice = practiceFor(row.title);
              if (practice) row.sim = practice.gameId;
              row.unit = row.kind === 'deep-read' ? 'entry' : 'lesson';
              const bar = BAR[row.unit];
              const clears =
                row.words >= bar.words &&
                row.sources >= bar.sources &&
                (row.sections || 0) >= bar.sections &&
                row.links >= bar.links;
              row.status = clears ? 'done' : 'thin';
            }
            topicRows.push(row);
          });
        });
      });
    });

    const gamesSource = fs.readFileSync(path.join(ROOT, 'src/screens/Games.js'), 'utf8');
    const classicBlock = (gamesSource.match(/export const CLASSIC_GAMES = \[([\s\S]*?)\n\];/) || [])[1] || '';
    // Relativity Lab sits in the classic grid but is a simulation, so the game
    // count is the grid minus the entries the data marks as simulations.
    const classicIds = (classicBlock.match(/^ {4}id: '[a-z-]+',$/gm) || []).length;
    const classicSims = (classicBlock.match(/type: 'simulation'/g) || []).length;
    const gameCount = classicIds - classicSims;
    const simSource = fs.readFileSync(path.join(ROOT, 'src/components/PhysicsSimulations.js'), 'utf8');
    const simBlock = (simSource.match(/export const PHYSICS_SIMULATIONS = \[([\s\S]*?)\n\];/) || [])[1] || '';
    const simCount = (simBlock.match(/id: '[a-z-]+'/g) || []).length + classicSims;
    const brainSource = fs.readFileSync(path.join(ROOT, 'src/components/BrainGames.js'), 'utf8');
    const brainBlock = (brainSource.match(/export const BRAIN_GAMES = \[([\s\S]*?)\n\];/) || [])[1] || '';
    const brainCount = (brainBlock.match(/id: '[a-z-]+'/g) || []).length;

    const dossierDir = path.join(ROOT, 'src/minds/dossiers');
    const dossiers = fs.existsSync(dossierDir)
      ? fs.readdirSync(dossierDir).filter((file) => file.endsWith('.json')).length
      : 0;

    const withSim = topicRows.filter((row) => row.sim).length;

    return {
      generatedFrom: 'src/data + src/minds + src/games',
      bar: BAR,
      fields: KNOWLEDGE_FIELDS.length,
      disciplines: KNOWLEDGE_FIELDS.reduce((n, field) => n + field.disciplines.length, 0),
      topics: topicRows.length,
      rows: topicRows,
      coverage: {
        done: topicRows.filter((row) => row.status === 'done').length,
        thin: topicRows.filter((row) => row.status === 'thin').length,
        empty: topicRows.filter((row) => row.status === 'empty').length,
      },
      lessons: topicRows.filter((row) => row.unit === 'lesson').length,
      lessonsDone: topicRows.filter((row) => row.unit === 'lesson' && row.status === 'done').length,
      entries: topicRows.filter((row) => row.unit === 'entry').length,
      entriesDone: topicRows.filter((row) => row.unit === 'entry' && row.status === 'done').length,
      dictionary: CURIOUS_TERMS.length,
      dictionaryVerified: CURIOUS_TERMS.filter((term) => term.verified === true).length,
      minds: MINDS.length,
      dossiers,
      games: gameCount,
      brainGames: brainCount,
      simulations: simCount,
      glossaryLinks,
      topicsWithSimulation: withSim,
      nonAscii: KNOWLEDGE_FIELDS.reduce((n, field) => n + fieldCoverageByDiscipline(field).written, 0),
    };
  } finally {
    bundle.cleanup();
  }
}

const avg = (values) =>
  values.length ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length) : 0;

function aggregate(rows) {
  const written = rows.filter((row) => row.kind === 'lesson' || row.kind === 'deep-read');
  const words = written.map((row) => row.words).sort((a, b) => a - b);
  const lessons = written.filter((row) => row.unit === 'lesson');
  const entries = written.filter((row) => row.unit === 'entry');
  return {
    topics: rows.length,
    written: written.length,
    lessons: lessons.length,
    entries: entries.length,
    lessonsDone: lessons.filter((row) => row.status === 'done').length,
    entriesDone: entries.filter((row) => row.status === 'done').length,
    done: rows.filter((row) => row.status === 'done').length,
    thin: rows.filter((row) => row.status === 'thin').length,
    empty: rows.filter((row) => row.status === 'empty').length,
    words: avg(words),
    medianWords: words.length ? words[Math.floor(words.length / 2)] : 0,
    sourced: rows.filter((row) => row.sources > 0).length,
    linked: rows.filter((row) => row.links > 0).length,
    terms: rows.filter((row) => row.terms.length > 0).length,
    sims: rows.filter((row) => row.sim).length,
  };
}

const pct = (part, whole) => (whole ? `${Math.round((part / whole) * 100)}%` : '—');

function groupBy(rows, key) {
  const groups = new Map();
  rows.forEach((row) => {
    const id = row[key];
    if (!groups.has(id)) groups.set(id, []);
    groups.get(id).push(row);
  });
  return groups;
}

function table(rows, labelHeader) {
  const head =
    `| ${labelHeader} | topics | lessons (done) | entries (done) | thin | empty | avg words | median | sourced | linked | sim/game |\n` +
    '|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|';
  const body = rows
    .map(({ label, stats }) =>
      `| ${label} | ${stats.topics} | ${stats.lessons} (${stats.lessonsDone}) | ${stats.entries} (${stats.entriesDone}) | ` +
      `${stats.thin} | ${stats.empty} | ${stats.words} | ${stats.medianWords} | ${stats.sourced} | ${stats.linked} | ${stats.sims} |`
    )
    .join('\n');
  return `${head}\n${body}`;
}

function buildInventory(data = collect()) {
  const fieldRows = [...groupBy(data.rows, 'fieldLabel')].map(([label, rows]) => ({
    label,
    stats: aggregate(rows),
  }));
  const disciplineRows = [...groupBy(data.rows, 'fieldLabel')]
    .flatMap(([field, rows]) =>
      [...groupBy(rows, 'disciplineName')].map(([label, grouped]) => ({
        label: `${field} / ${label}`,
        stats: aggregate(grouped),
      }))
    )
    .sort((a, b) => a.stats.written - b.stats.written);

  const written = data.rows
    .filter((row) => row.kind === 'lesson' || row.kind === 'deep-read')
    .sort((a, b) => a.fieldLabel.localeCompare(b.fieldLabel) || a.title.localeCompare(b.title));

  const thinnest = written
    .filter((row) => row.status === 'thin')
    .sort((a, b) => a.words - b.words)
    .slice(0, 20);

  const unlinked = written.filter((row) => row.terms.length > 0 && row.links === 0).slice(0, 15);

  const c = data.coverage;
  const lines = [
    '# Content Inventory',
    '',
    'Generated by `npm run inventory` from the real data modules. Do not edit by hand:',
    '`src/content/inventory.test.js` fails when this file is stale.',
    '',
    'Two units are counted separately, because they are different amounts of writing:',
    '',
    `- a **lesson** is a full read. Bar: ${data.bar.lesson.words}+ words, ${data.bar.lesson.sources} sourced references, ` +
      `${data.bar.lesson.links} inline glossary links, and ${data.bar.lesson.parts} structural parts ` +
      '(one idea, worked example, common mistake, remember it, go deeper, difficult words, argument, uncertainty).',
    `- an **entry** is one concept inside a levelled deep read. Bar: ${data.bar.entry.words}+ words, ` +
      `${data.bar.entry.sources} source, ${data.bar.entry.links} inline glossary link, and its ` +
      'plain-language, mechanism and why-it-matters parts.',
    '',
    'A topic that opens a short entry is not a finished read, and the two columns below never add up to hide that.',
    '',
    '## Summary',
    '',
    '| Metric | Count |',
    '|---|---:|',
    `| Fields | ${data.fields} |`,
    `| Disciplines | ${data.disciplines} |`,
    `| Atlas topics | ${data.topics} |`,
    `| Topics that open a read | ${c.done + c.thin} (${pct(c.done + c.thin, data.topics)}) |`,
    `| Lessons | ${data.lessons} (${data.lessonsDone} done to the bar) |`,
    `| Concept entries | ${data.entries} (${data.entriesDone} done to the bar) |`,
    `| Written but below the bar | ${c.thin} |`,
    `| Empty (no read) | ${c.empty} |`,
    `| Dictionary entries | ${data.dictionary} (${data.dictionaryVerified} read back against the source) |`,
    `| Minds | ${data.minds} (${data.dossiers} dossiers on disk) |`,
    `| Games | ${data.games} + ${data.brainGames} brain games |`,
    `| Simulations | ${data.simulations} |`,
    `| Topics with a simulation or game attached in the data | ${data.topicsWithSimulation} |`,
    `| Inline glossary links, resolved / total | ${data.glossaryLinks.resolved} / ${data.glossaryLinks.total} |`,
    '',
    '## By field',
    '',
    table(fieldRows, 'Field'),
    '',
    '## By discipline (thinnest first)',
    '',
    table(disciplineRows, 'Discipline'),
    '',
    '## Written topics',
    '',
    `Every topic that opens a read, with its measured length. ${written.length} rows.`,
    '',
    '| Field / discipline | Topic | Kind | Words | Parts | Sources | Links | Dict terms | Status |',
    '|---|---|---|---:|---:|---:|---:|---:|---|',
    ...written.map(
      (row) =>
        `| ${row.fieldLabel} / ${row.disciplineName} | ${row.title} | ${row.kind} | ${row.words} | ` +
        `${row.parts.length} | ${row.sources} | ${row.links} | ${row.terms.length} | ${row.status} |`
    ),
    '',
    '## Thinnest written topics',
    '',
    thinnest.length
      ? thinnest
          .map(
            (row) =>
              `- ${row.title} (${row.fieldLabel} / ${row.disciplineName}): ${row.words} words, ` +
              `${row.parts.length} parts, ${row.sources} sources, ${row.links} links`
          )
          .join('\n')
      : '- none',
    '',
    '## Reads that name a dictionary term but link to no entry',
    '',
    'The dictionary has entries for these words, and the read mentions them without a link.',
    '',
    unlinked.length
      ? unlinked
          .map((row) => `- ${row.title}: ${row.terms.slice(0, 6).join(', ')}${row.terms.length > 6 ? '…' : ''}`)
          .join('\n')
      : '- none',
    '',
    `Measured from ${data.generatedFrom} by \`scripts/inventory.js\`. No counts are typed by hand.`,
    '',
  ];
  return lines.join('\n');
}

function main() {
  const data = collect();
  const markdown = buildInventory(data);
  if (process.argv.includes('--check')) {
    const committed = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
    if (committed !== markdown) {
      console.error(
        'docs/CONTENT_INVENTORY.md is stale. Run `npm run inventory` and commit the result.'
      );
      process.exit(1);
    }
    console.log('docs/CONTENT_INVENTORY.md is current');
    return;
  }
  if (!process.argv.includes('--print')) {
    fs.writeFileSync(OUT, markdown, 'utf8');
    console.log(`wrote ${path.relative(ROOT, OUT)}`);
  }
  const c = data.coverage;
  console.log(
    `topics ${data.topics} | lessons ${data.lessons} (done ${data.lessonsDone}) | ` +
      `entries ${data.entries} (done ${data.entriesDone}) | below bar ${c.thin} | empty ${c.empty} | ` +
      `dictionary ${data.dictionary} | minds ${data.minds} | games ${data.games}+${data.brainGames} | sims ${data.simulations} | ` +
      `glossary links ${data.glossaryLinks.resolved}/${data.glossaryLinks.total}`
  );
}

module.exports = { collect, buildInventory, BAR };

if (require.main === module) main();
