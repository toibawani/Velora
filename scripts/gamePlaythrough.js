#!/usr/bin/env node
/**
 * Play every game and simulation, rather than checking that it opened.
 *
 * test:games proves a route renders and has a control. That is the floor. This
 * script drives each game towards its end state with real clicks and keystrokes
 * in real Chrome, and reports what happened: how many interactions it took, the
 * score it reached, whether an end screen appeared, whether the result was
 * written to storage, how many wrong answers were explained, and whether the
 * page threw anything along the way.
 *
 * It plays badly on purpose. A playthrough that only ever picks the right answer
 * tests the happy path; picking whatever is in front of it exercises the wrong
 * answer feedback, the skip logic and the end state, which is where games
 * usually break.
 *
 * Usage:
 *   npm run build
 *   VELORA_FIXTURE=1 node scripts/gamePlaythrough.js [--out docs/GAMES_AUDIT.md]
 */
const fs = require('fs');
const path = require('path');
const http = require('http');

const puppeteer = require('puppeteer-core');
const { installFixture } = require('./lib/fixtureBackend');
const { stripBase, basePath } = require('./auditServe');
const { requireChrome } = require('./chrome');

const PORT = Number(process.env.PORT || 4188);
const MIME = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.ico': 'image/x-icon',
};

const serve = (root) =>
  new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let filePath = path.join(root, stripBase(req.url));
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(root, 'index.html');
      }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream' });
      res.end(fs.readFileSync(filePath));
    });
    server.listen(PORT, () => resolve(server));
  });

const GAMES = [
  { id: 'quiz', label: 'Concept Check', route: '/practice/games/quiz' },
  { id: 'scrabble', label: 'Concept Scrabble', route: '/practice/games/scrabble' },
  { id: 'chain', label: 'Knowledge Chain', route: '/practice/games/chain' },
  { id: 'duel', label: 'Definition Duel', route: '/practice/games/duel' },
  { id: 'puzzle', label: 'Concept Puzzle', route: '/practice/games/puzzle' },
  { id: 'relativity', label: 'Relativity Lab', route: '/practice/games/relativity' },
  { id: 'brain', label: 'Brain games', route: '/practice/games/brain' },
  { id: 'sim-newton', label: 'Sim: Newton’s second law', route: '/practice/games/sim-newton' },
  { id: 'sim-projectile', label: 'Sim: Projectile motion', route: '/practice/games/sim-projectile' },
  { id: 'sim-freefall', label: 'Sim: Vacuum vs air', route: '/practice/games/sim-freefall' },
  { id: 'sim-waves', label: 'Sim: Wave interference', route: '/practice/games/sim-waves' },
  { id: 'sim-orbit', label: 'Sim: Orbital mechanics', route: '/practice/games/sim-orbit' },
];

/**
 * One interaction in the page.
 *
 * Answer-shaped controls are preferred over navigation: a button inside the
 * question or option area is the thing the game is asking the reader to press.
 * Back, hint, pause and restart are excluded so the harness does not leave the
 * game or stall on a control that does not advance it.
 */
const step = () =>
  new Promise((resolve) => {
    const skip = /back|hint|pause|resume|restart|play again|share|settings|mute|sound|skip/i;
    const visible = (el) => {
      const rect = el.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0;
    };
    const buttons = [...document.querySelectorAll('main button, .game-screen button')].filter(
      (button) =>
        visible(button) &&
        !button.disabled &&
        !skip.test(`${button.textContent} ${button.getAttribute('aria-label') || ''}`)
    );
    // An answer was already given when a "next" control is present. Clicking
    // another option then does nothing, which is how the first version of this
    // script sat on question one for 140 steps.
    const advance = buttons.find((button) => /^(next|continue|check|submit|finish|start|begin|reveal|see result)/i.test(button.textContent.trim()));
    if (advance) {
      advance.click();
      resolve({ acted: 'click', label: advance.textContent.trim().slice(0, 40) });
      return;
    }
    const preferred = buttons.filter((button) => button.closest('.quiz-options, .chain-pool, .chain-choices, [class*="option"], [class*="choice"], [class*="rack"], [class*="letter"]'));
    const target = (preferred.length ? preferred : buttons).find(
      (button) => !button.textContent.trim().startsWith('←')
    );
    if (target) {
      target.click();
      resolve({ acted: 'click', label: target.textContent.trim().slice(0, 40) });
      return;
    }
    const input = [...document.querySelectorAll('main input[type="text"], main textarea')].find(visible);
    if (input) {
      input.focus();
      resolve({ acted: 'type' });
      return;
    }
    resolve({ acted: 'none' });
  });

const snapshot = () =>
  new Promise((resolve) => {
    const bodyText = document.body.innerText;
    const score = bodyText.match(/Score:?\s*(\d+)/);
    resolve({
      over: Boolean(document.querySelector('.game-over-screen, [data-testid$="-not-stored"]')),
      score: score ? Number(score[1]) : null,
      heading: document.querySelector('main h1')?.textContent.trim() || null,
      feedback: [...document.querySelectorAll('.quiz-explanation, .game-feedback, [class*="feedback"]')].length,
      storage: Object.keys(window.localStorage)
        .filter((key) => /game_results|_games?/.test(key))
        .map((key) => ({ key, value: (window.localStorage.getItem(key) || '').slice(0, 120) })),
      overText: (document.querySelector('.game-over-screen')?.innerText || '').slice(0, 160),
      empty: /not here/i.test(bodyText),
    });
  });

const main = async () => {
  const buildDir = path.join(__dirname, '..', 'build');
  if (!fs.existsSync(buildDir)) {
    console.error('build/ not found. Run npm run build first.');
    process.exit(2);
  }
  const chrome = requireChrome();
  if (!chrome) process.exit(2);
  const server = await serve(buildDir);
  const origin = `http://127.0.0.1:${server.address().port}`;
  const BASE = basePath();
  const browser = await puppeteer.launch({
    executablePath: chrome,
    headless: 'new',
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  });

  const results = [];
  for (const game of GAMES) {
    const page = await browser.newPage();
    if (process.env.VELORA_FIXTURE === '1') {
      await installFixture(page, { mode: process.env.VELORA_FIXTURE_MODE || 'signed-in' });
    }
    await page.setViewport({ width: 1280, height: 900 });
    const errors = [];
    page.on('pageerror', (error) => errors.push(String(error.message || error)));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text().slice(0, 200));
    });
    await page.goto(`${origin}${BASE}${game.route}`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('main h1', { timeout: 20000 });

    let steps = 0;
    const deckSize = await page.evaluate(() => {
      const text = document.querySelector('[data-testid="quiz-deck-count"], .quiz-deck-count')?.textContent || '';
      const match = text.match(/(\d+)/);
      return match ? Number(match[1]) : null;
    });
    let typed = 0;
    let last = await page.evaluate(snapshot);
    const limit = Number(process.env.PLAY_LIMIT || 420);
    while (steps < limit && !last.over && !last.empty) {
      const action = await page.evaluate(step);
      if (action.acted === 'none') break;
      if (action.acted === 'type') {
        await page.keyboard.type('zzz', { delay: 4 });
        await page.keyboard.press('Enter');
        typed += 1;
        // A typed answer that is wrong often leaves the round waiting on Skip.
        // Taking it is still a real path through the loop, and it is the path a
        // reader who does not know the word takes.
        await new Promise((resolve) => setTimeout(resolve, 60));
        await page.evaluate(() => {
          const skip = [...document.querySelectorAll('main button')].find((button) =>
            /^(skip|next|continue|reveal|see answer)/i.test(button.textContent.trim())
          );
          if (skip) skip.click();
        });
      }
      steps += 1;
      await new Promise((resolve) => setTimeout(resolve, 45));
      last = await page.evaluate(snapshot);
    }

    results.push({
      ...game,
      steps,
      deckSize,
      typed,
      over: last.over,
      score: last.score,
      heading: last.heading,
      errors: [...new Set(errors)].slice(0, 3),
      stored: last.storage,
      overText: last.overText.replace(/\s+/g, ' ').trim(),
    });
    console.log(
      `${game.label.padEnd(26)} deck=${String(deckSize ?? '—').padStart(3)} steps=${String(steps).padStart(3)} typed=${typed} ` +
        `end=${last.over ? 'yes' : 'no '} score=${last.score ?? '—'} stored=${last.storage.length ? 'yes' : 'no'} ` +
        `errors=${errors.length}`
    );
    await page.close();
  }

  await browser.close();
  server.close();

  const outIndex = process.argv.indexOf('--out');
  if (outIndex !== -1 && process.argv[outIndex + 1]) {
    const out = process.argv[outIndex + 1];
    const lines = [
      '# Game playthrough',
      '',
      'Driven by `scripts/gamePlaythrough.js` in real Chrome against the built app.',
      'The script picks whatever answer is in front of it, so wrong answers, skip',
      'logic and end states are exercised rather than the happy path.',
      '',
      '| Game | Interactions | Typed | Reached end | Score | Result stored | Console errors |',
      '|---|---:|---:|---|---:|---|---|',
      ...results.map(
        (result) =>
          `| ${result.label} | ${result.steps} | ${result.typed} | ${result.over ? 'yes' : 'no'} | ${result.score ?? '—'} | ` +
          `${result.stored.length ? 'yes' : 'no'} | ${result.errors.length} |`
      ),
      '',
      '## Notes per game',
      '',
      ...results.map(
        (result) =>
          `### ${result.label}\n\n- route \`${result.route}\`\n- ${result.steps} interactions, ${result.typed} typed answers\n` +
          `- end screen: ${result.over ? 'reached' : 'not reached'}\n- score: ${result.score ?? 'none'}\n` +
          `- end text: ${result.overText || '—'}\n` +
          `- stored: ${result.stored.map((entry) => `\`${entry.key}\``).join(', ') || 'nothing'}\n` +
          `- errors: ${result.errors.join(' | ') || 'none'}\n`
      ),
    ];
    fs.writeFileSync(path.join(__dirname, '..', out), lines.join('\n'), 'utf8');
    console.log(`wrote ${out}`);
  }
};

main().catch((error) => {
  console.error(error);
  process.exit(2);
});
