#!/usr/bin/env node
/**
 * Generate docs/FEATURE_MAP.md from the app's own data.
 *
 * Sources:
 *   - src/navigation.js (ROUTES, DESTINATIONS) and src/App.js (route paths)
 *   - src/config/features.js (hidden feature flags)
 *   - scripts/inventory.js collect() (written lessons + fields/disciplines)
 *   - src/minds/roster.js (live Minds and planned ones)
 *   - src/screens/Games.js, src/components/PhysicsSimulations.js,
 *     src/components/BrainGames.js, src/pages/GamePage.js
 *   - JSX files for buttons/inputs (static control inventory)
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'docs', 'FEATURE_MAP.md');

const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const slugify = (value) =>
  String(value)
    .toLowerCase()
    .replace(/[\u2018\u2019']/g, '')
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const appSource = read('src/App.js');
const navSource = read('src/navigation.js');
const featuresSource = read('src/config/features.js');

/* ------------------------------------------------------------------ routes -- */
const routes = [];
const routeRe = /<Route\s+path="([^"]+)"\s+element=\{([^}]+)\}/g;
let match;
while ((match = routeRe.exec(appSource))) {
  const [, routePath, element] = match;
  if (routes.some((item) => item.path === routePath)) continue;
  const component = (element.match(/<([A-Z][A-Za-z0-9]*)/) || [])[1] || '?';
  let hidden = '';
  if (routePath.startsWith('/languages')) hidden = 'Yes — `languages` flag is false (audio not approved)';
  if (routePath === '/dev/reset') hidden = 'Yes — development build only (`NODE_ENV === development`)';
  routes.push({ path: routePath, component, hidden });
}
// Redirect and catch-all routes.
if (!routes.some((item) => item.path === '*')) routes.push({ path: '*', component: 'NotFound', hidden: '' });
// Dynamic audit routes declared in navigation.js that App.js has as patterns.
const navRoutePaths = [...navSource.matchAll(/path:\s*'(\/[^']*)'/g)].map((m) => m[1]);
const staticRoutes = [...new Set(
  routes
    .map((item) => item.path)
    .filter((p) => !p.includes(':') && p !== '*')
)];

/* ------------------------------------------------------------------- flags -- */
const flags = [];
const flagBlock = featuresSource.match(/export const FEATURES = \{([\s\S]*?)\};/);
if (flagBlock) {
  const lines = flagBlock[1].split('\n');
  for (let i = 0; i < lines.length; i += 1) {
    const m = lines[i].match(/^\s*(\w+):\s*(true|false)/);
    if (!m) continue;
    const comment = [];
    for (let j = i - 1; j >= 0; j -= 1) {
      const line = lines[j].trim();
      if (line.startsWith('//')) comment.unshift(line.replace(/^\/\/\s?/, ''));
      else break;
    }
    flags.push({ name: m[1], value: m[2], why: comment.join(' ') || 'No comment in source.' });
  }
}

/* ------------------------------------------------------------------- games -- */
const gamesSource = read('src/screens/Games.js');
const classicGames = [...gamesSource.matchAll(/\{\s*id:\s*'([^']+)',\s*name:\s*'([^']+)',\s*type:\s*'([^']+)'/g)]
  .map((m) => ({ id: m[1], name: m[2], type: m[3] }));

const simSource = read('src/components/PhysicsSimulations.js');
const simulations = [...simSource.matchAll(/\{\s*id:\s*'([^']+)',\s*label:\s*'([^']+)'/g)]
  .map((m) => ({ id: `sim-${m[1]}`, name: m[2] }));

const gamePageSource = read('src/pages/GamePage.js');
const gameComponents = [...gamePageSource.matchAll(/^\s*([\w-]+):\s*(\w+),$/gm)]
  .map((m) => ({ id: m[1], component: m[2] }));

const brainSource = read('src/components/BrainGames.js');
const brainGames = [...brainSource.matchAll(/\{\s*id:\s*'([^']+)',\s*(?:title|name|label):\s*'([^']+)'/g)]
  .map((m) => ({ id: m[1], name: m[2] }));

/* ------------------------------------------------------------------- minds -- */
const rosterSource = read('src/minds/roster.js');
const mindBlock = rosterSource.split('export const MINDS = [')[1]?.split('export const PLANNED_MINDS = [')[0] || '';
const mindEntryRe = /\{\s*slug:\s*'([^']+)',\s*name:\s*'([^']+)'[^}]*\}/g;
const minds = [];
let mm;
while ((mm = mindEntryRe.exec(mindBlock))) {
  const block = mm[0];
  const verified = /verified:\s*true/.test(block);
  const mode = (block.match(/mode:\s*'([^']+)'/) || [])[1] || 'voice';
  const dossier = fs.existsSync(path.join(ROOT, 'src', 'minds', 'dossiers', `${mm[1]}.json`));
  minds.push({ slug: mm[1], name: mm[2], verified, mode, dossier });
}
const plannedBlock = rosterSource.split('export const PLANNED_MINDS = [')[1] || '';
const plannedCount = [...plannedBlock.matchAll(/slug:\s*'/g)].length;

/* ----------------------------------------------------------------- lessons -- */
const { collect } = require('./inventory');
const data = collect();
const written = (data.rows || []).filter((row) => row.kind === 'lesson' || row.kind === 'deep-read' || row.kind === 'entry');
const dynamicExamples = [...new Set([
  ...navRoutePaths.filter((p) => p.includes(':') ? false : p.split('/').length > 2),
  ...lessonRoutesSample(),
])];
function lessonRoutesSample() {
  const examples = [];
  const seenPattern = new Set();
  for (const row of written) {
    const slug = slugify(row.title);
    const key = `${row.field}/${row.discipline}`;
    if (!seenPattern.has(key)) {
      seenPattern.add(key);
      examples.push(`/learn/${row.field}/${row.discipline}/${slug}`);
    }
  }
  return examples.slice(0, 12);
}
const lessonRoutes = written.map((row) => {
  const slug = slugify(row.title);
  return {
    route: `/learn/${row.field}/${row.discipline}/${slug}`,
    title: row.title,
    field: row.fieldLabel,
    discipline: row.disciplineName,
    kind: row.kind,
    status: row.status,
    words: row.words,
  };
});

/* ---------------------------------------------------------------- controls -- */
const pageFiles = {
  Landing: 'src/pages/Landing.js',
  LogIn: 'src/pages/auth/LogIn.js',
  SignUp: 'src/pages/auth/SignUp.js',
  ForgotPassword: 'src/pages/auth/ForgotPassword.js',
  ResetPassword: 'src/pages/auth/ResetPassword.js',
  VerifyEmail: 'src/pages/auth/VerifyEmail.js',
  AuthCallback: 'src/pages/auth/AuthCallback.js',
  Home: 'src/pages/Home.js',
  LearnIndex: 'src/pages/LearnIndex.js',
  CoursesPage: 'src/pages/CoursesPage.js',
  CourseOverviewPage: 'src/pages/CourseOverviewPage.js',
  CourseLessonPage: 'src/pages/CourseLessonPage.js',
  LearnField: 'src/pages/LearnField.js',
  LearnDiscipline: 'src/pages/LearnDiscipline.js',
  LessonPage: 'src/pages/LessonPage.js',
  DeepReadPage: 'src/pages/DeepReadPage.js',
  Dialogues: 'src/pages/Dialogues.js',
  MindsPage: 'src/pages/Minds.js',
  LanguagesPage: 'src/pages/Languages.js',
  DictionaryList: 'src/pages/DictionaryList.js',
  DictionaryEntry: 'src/pages/DictionaryEntry.js',
  Practice: 'src/pages/Practice.js',
  GamePage: 'src/pages/GamePage.js',
  Me: 'src/pages/Me.js',
  Progress: 'src/pages/Progress.js',
  Notes: 'src/pages/Notes.js',
  NextUp: 'src/pages/NextUp.js',
  Shelf: 'src/pages/Shelf.js',
  Settings: 'src/pages/Settings.js',
  Account: 'src/pages/Account.js',
  About: 'src/pages/About.js',
  NotFound: 'src/pages/NotFound.js',
};

const controlsFor = (file) => {
  if (!fs.existsSync(path.join(ROOT, file))) return [];
  const source = read(file);
  const found = [];
  const patterns = [
    { kind: 'button', re: /<button[\s\S]*?<\/button>/g },
    { kind: 'link', re: /<Link\b[^>]*>/g },
    { kind: 'input', re: /<(?:input|textarea|select)\b[^>]*>/g },
  ];
  const clean = (text) => text.replace(/\s+/g, ' ').trim().slice(0, 180);
  for (const { kind, re } of patterns) {
    let m;
    while ((m = re.exec(source))) {
      const snippet = clean(m[0]);
      const labelMatch = snippet.match(/(?:aria-label|placeholder|children|title)="([^"]+)"/);
      const textMatch = snippet.match(/>([^<{][^<]*)</);
      const label = (labelMatch && labelMatch[1]) || (textMatch && textMatch[1].trim()) || '';
      if (!label && kind === 'link') continue;
      found.push({ kind, label: label.slice(0, 70), snippet });
    }
  }
  // Collapse duplicates and cap the noise; every unique control is listed.
  const seen = new Set();
  return found.filter((item) => {
    const key = `${item.kind}|${item.label}|${item.snippet}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

const lines = [];
lines.push('# VELORA feature map');
lines.push('');
lines.push('Generated by `node scripts/featureMap.js` from the route table, feature flags,');
lines.push('inventory data, Minds roster, game lists and JSX files. Do not edit by hand.');
lines.push('');
lines.push('## Feature flags');
lines.push('');
lines.push('| Flag | Value | Why |');
lines.push('| --- | --- | --- |');
flags.forEach((flag) => lines.push(`| \`${flag.name}\` | ${flag.value} | ${flag.why.replace(/\|/g, '/')} |`));
lines.push('');
lines.push('Hidden surfaces: Languages routes and navigation are behind `languages: false`.');
lines.push('Flow State game mode, Smart Revision, the streak tracker and the personalised');
lines.push('dashboard are behind default-off flags.');
lines.push('');
lines.push('## Routes');
lines.push('');
lines.push('| Route | Component | Hidden |');
lines.push('| --- | --- | --- |');
routes.forEach((item) => lines.push(`| \`${item.path}\` | ${item.component} | ${item.hidden || 'No'} |`));
lines.push('');
lines.push('### Dynamic route examples');
lines.push('');
lines.push('| Route | Source | Access | Notes |');
lines.push('| --- | --- | --- | --- |');
dynamicExamples.forEach((p) => lines.push(`| \`${p}\` | navigation.js / App.js | Protected unless public | Dynamic example |`));
lines.push('');
lines.push('## Games and simulations');
lines.push('');
lines.push('| Route | Name | Component |');
lines.push('| --- | --- | --- |');
classicGames.forEach((game) => {
  const comp = (gameComponents.find((item) => item.id === game.id) || {}).component || 'GamePage';
  lines.push(`| \`/practice/games/${game.id}\` | ${game.name} | ${comp} |`);
});
simulations.forEach((sim) => lines.push(`| \`/practice/games/${sim.id}\` | ${sim.name} | PhysicsSimulations |`));
lines.push(`| \`/practice/games/brain\` | Brain games${brainGames.length ? ` (${brainGames.map((g) => g.name).join(', ')})` : ''} | BrainGames |`);
lines.push('');
lines.push('Games hidden by flags: Flow State game mode (`flowStateGame: false`).');
lines.push('');
lines.push('## Minds');
lines.push('');
lines.push('| Slug | Name | Mode | Verified | Dossier | Route |');
lines.push('| --- | --- | --- | --- | --- | --- |');
minds.forEach((mind) => {
  lines.push(`| \`${mind.slug}\` | ${mind.name} | ${mind.mode} | ${mind.verified ? 'yes' : 'no'} | ${mind.dossier ? 'yes' : 'no'} | \`/minds/${mind.slug}\` |`);
});
lines.push('');
lines.push(`Planned Minds in the roster but not published: ${plannedCount}. They are hidden because they have no verified dossier.`);
lines.push('');
lines.push('### Live Mind routes');
lines.push('');
lines.push('| Route | Mind |');
lines.push('| --- | --- |');
minds.forEach((mind) => lines.push(`| \`/minds/${mind.slug}\` | ${mind.name} |`));
lines.push('');
lines.push('## Lessons');
lines.push('');
lines.push(`Written topics from the content inventory: ${lessonRoutes.length} (${written.length} rows). Each route below is visited by the crawler.`);
lines.push('');
lines.push('| Route | Title | Field | Discipline | Kind | Status | Words |');
lines.push('| --- | --- | --- | --- | --- | --- | ---: |');
lessonRoutes.forEach((item) => {
  lines.push(`| \`${item.route}\` | ${item.title.replace(/\|/g, '/')} | ${item.field} | ${item.discipline} | ${item.kind} | ${item.status} | ${item.words} |`);
});
lines.push('');
lines.push('## Controls by page');
lines.push('');
lines.push('Static inventory of buttons, links, inputs, textareas and selects in each page module.');
lines.push('Dynamic controls inside feature components (games, simulations, Mind chat, lesson reader)');
lines.push('are covered by their component tests and the browser game/playthrough audits.');
lines.push('');
routes.forEach((item) => {
  const file = pageFiles[item.component];
  if (!file || !fs.existsSync(path.join(ROOT, file))) return;
  const controls = controlsFor(file);
  if (!controls.length) return;
  lines.push(`### \`${item.path}\` — ${item.component} (\`${file}\`)`);
  lines.push('');
  lines.push('| Kind | Label / hint |');
  lines.push('| --- | --- |');
  controls.forEach((control) => {
    lines.push(`| ${control.kind} | ${(control.label || control.snippet.replace(/\|/g, '/')).replace(/\|/g, '/')} |`);
  });
  lines.push('');
});

fs.writeFileSync(OUT, lines.join('\n') + '\n', 'utf8');
console.log(`wrote ${path.relative(ROOT, OUT)}: ${routes.length} routes, ${lessonRoutes.length} lesson routes, ${minds.length} Minds, ${classicGames.length} games, ${simulations.length} simulations`);
