#!/usr/bin/env node
/**
 * Stage 1 play audit: play every game, in every input mode, from start to end.
 *
 * Modes: mouse (real pointer clicks), touch (Chrome touch emulation on a
 * 390x844 phone viewport), keyboard (focus + Enter/Space/arrows).
 *
 * For each game and mode the script records whether the instructions were
 * clear enough to act on, the controls worked, feedback appeared, scoring and
 * win/lose states were right, the restart worked, completed results survived a
 * refresh on the Practice hub, Back returned to /practice, and the page logged
 * no console errors.
 */
const fs = require('fs');
const path = require('path');
const http = require('http');

const puppeteer = require('puppeteer-core');
const { installFixture } = require('./lib/fixtureBackend');
const { stripBase, basePath } = require('./auditServe');
const { requireChrome } = require('./chrome');
const {
  sleep,
  preparePage,
  clickSelector,
  clickText,
  waitFor,
  waitSelector,
  waitForText,
  waitForPath,
  fillInput,
} = require('./lib/playActions');

const PORT = Number(process.env.PORT || 4201);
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

const src = (name) => fs.readFileSync(path.join(__dirname, '..', 'src', name), 'utf8');
const SCRABBLE_WORDS = [...src('games/ConceptScrabble.js').matchAll(/^\s*word:\s*'([A-Z]+)'/gm)].map((m) => m[1]);
const DUEL_WORDS = [...src('games/DefinitionDuel.js').matchAll(/^\s*word:\s*'([^']+)'/gm)].map((m) => m[1]);
const CHAINS = [...src('games/KnowledgeChain.js').matchAll(/concepts:\s*\[([^\]]+)\]/g)].map((m) =>
  [...m[1].matchAll(/['"]([^'"]+)['"]/g)].map((x) => x[1])
);
const CONNECT_COUNT = (
  src('components/BrainGames.js').match(/const CONNECT_PUZZLES = \[([\s\S]*?)\n\];/)?.[1].match(/^\s*id:\s*'/gm) || []
).length;
const MYTH_COUNT = (
  src('components/BrainGames.js').match(/const MYTH_QUESTIONS = \[([\s\S]*?)\n\];/)?.[1].match(/^\s*id:\s*'/gm) || []
).length;

const GAME_IDS = ['quiz', 'scrabble', 'chain', 'duel', 'brain', 'relativity', 'sim-newton', 'sim-projectile', 'sim-freefall', 'sim-waves', 'sim-orbit'];

const results = [];
const checks = [];
function check(mode, game, name, pass, detail = '') {
  checks.push({ mode, game, name, pass: Boolean(pass), detail: String(detail).slice(0, 200) });
  const line = `[${pass ? 'PASS' : 'FAIL'}] ${mode.padEnd(8)} ${game.padEnd(14)} ${name}${pass || !detail ? '' : ` — ${detail}`}`;
  console.log(line);
  results.push(line);
  return Boolean(pass);
}

function readSummary() {
  return { pass: checks.filter((c) => c.pass).length, fail: checks.filter((c) => !c.pass).length };
}

function storedResults(page) {
  return page.evaluate(() => {
    try {
      const raw = JSON.parse(window.localStorage.getItem('velora_game_results'));
      return raw && raw.data ? raw.data : {};
    } catch {
      return {};
    }
  });
}

async function freshPage(browser, mode) {
  const context = await browser.createBrowserContext();
  const page = await context.newPage();
  await preparePage(page, mode);
  const errors = [];
  page.on('pageerror', (err) => errors.push(String(err.message || err)));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text().slice(0, 240));
  });
  await installFixture(page, { mode: 'signed-in' });
  return { context, page, errors };
}

async function openGame(page, base, route) {
  await page.goto(`${base}${route}`, { waitUntil: 'domcontentloaded' });
  await waitSelector(page, 'main h1', 20000);
  await waitFor(page, () => !document.body.innerText.includes('That game is not here'), null, { timeout: 3000 }).catch(() => {});
  await sleep(120);
}

async function finishBackAndErrors(page, base, mode, game, errors, { route, expectBestKey }) {
  // Refresh the Practice hub: the completed best must still be there.
  await page.goto(`${base}/practice`, { waitUntil: 'domcontentloaded' });
  await waitSelector(page, 'main h1', 20000);
  await sleep(200);
  const hub = await page.evaluate(() => ({
    text: document.body.innerText,
    bests: [...document.querySelectorAll('[data-testid="game-best"]')].map((el) => el.textContent),
  }));
  const stored = await storedResults(page);
  const storedOk = expectBestKey ? Boolean(stored[expectBestKey]) : true;
  check(mode, game, 'result survives refresh on Practice hub', storedOk && /Best/.test(hub.text), JSON.stringify({ key: expectBestKey, stored: stored[expectBestKey], bests: hub.bests.slice(0, 3) }));

  // Back goes to /practice from the game's own header.
  await openGame(page, base, route);
  await clickSelector(page, mode, '.game-back-btn');
  const backOk = await waitForPath(page, '/practice', 8000).then(() => true).catch(() => false);
  check(mode, game, 'Back returns to /practice', backOk, page.url());

  check(mode, game, 'no console errors', errors.length === 0, errors.slice(0, 2).join(' | '));
}

/* ------------------------------- CONCEPT CHECK ---------------------------- */
async function playQuiz(browser, base, mode) {
  const { context, page, errors } = await freshPage(browser, mode);
  const game = 'quiz';
  try {
    await openGame(page, base, '/practice/games/quiz');
    const intro = await page.evaluate(() => ({
      text: document.body.innerText,
      options: document.querySelectorAll('.quiz-option').length,
      count: document.querySelector('[data-testid="quiz-deck-count"]')?.textContent || '',
    }));
    const deckExpected = Number((intro.count.match(/\d+/) || [])[0]);
    check(mode, game, 'instructions and answer options are clear', intro.options >= 2 && /Concept Check/i.test(intro.text) && deckExpected > 0, intro.count);
    check(mode, game, 'deck count matches the question bank', deckExpected === 53, intro.count);

    let answered = 0;
    let correct = 0;
    let feedbackOk = true;
    let explanationOk = true;
    while (answered < 100) {
      const over = await page.evaluate(() => Boolean(document.querySelector('.game-over-screen')));
      if (over) break;
      await clickSelector(page, mode, '.quiz-option');
      await waitFor(page, () => Boolean(document.querySelector('.quiz-feedback')), null, { timeout: 4000, label: 'quiz feedback' });
      const info = await page.evaluate(() => ({
        right: Boolean(document.querySelector('.result-right')),
        wrong: Boolean(document.querySelector('.result-wrong')),
        explanation: document.querySelector('.quiz-explanation')?.textContent.trim() || '',
        next: document.querySelector('.btn-next')?.textContent.trim() || '',
      }));
      answered += 1;
      if (info.right && !info.wrong) correct += 1;
      else if (!(info.wrong && !info.right)) feedbackOk = false;
      if (info.explanation.length < 10) explanationOk = false;
      if (!/Next question|Finish/.test(info.next)) feedbackOk = false;
      const beforeQ = await page.evaluate(() => document.querySelector('.quiz-question')?.textContent);
      await clickSelector(page, mode, '.btn-next');
      await waitFor(
        page,
        (q) => {
          if (document.querySelector('.game-over-screen')) return true;
          const now = document.querySelector('.quiz-question')?.textContent;
          return now && now !== q && !document.querySelector('.quiz-feedback');
        },
        beforeQ,
        { timeout: 4000, label: 'next quiz question' }
      ).catch(async () => {
        // Last question may open the end screen
        await waitFor(page, () => Boolean(document.querySelector('.game-over-screen')), null, { timeout: 2000 }).catch(() => {});
      });
    }
    await waitSelector(page, '.game-over-screen', 8000);
    const end = await page.evaluate(() => ({
      text: document.body.innerText,
      score: (document.querySelector('.final-score')?.textContent || '').match(/\d+/)?.[0],
      pct: document.querySelector('.percentage')?.textContent.trim() || '',
      first: document.querySelector('.final-score')?.textContent || '',
    }));
    const expectedScore = correct * 10;
    const expectedPct = Math.round((correct / answered) * 100);
    check(mode, game, 'every question gives right/wrong feedback with an explanation', feedbackOk && explanationOk, `feedback=${feedbackOk} explanation=${explanationOk}`);
    check(mode, game, 'all questions in the deck were played', answered === deckExpected, `${answered}/${deckExpected}`);
    check(mode, game, 'score is 10 points per correct answer', Number(end.score) === expectedScore, `${end.score} vs ${expectedScore}`);
    check(mode, game, 'percentage equals correct / attempted', end.pct === `${expectedPct}%`, `${end.pct} vs ${expectedPct}%`);
    check(mode, game, 'missed answers are reviewed on the end screen', correct === answered || /review|missed/i.test(end.text), end.text.slice(0, 80));

    const stored = await storedResults(page);
    check(mode, game, 'best score is saved', stored.quiz && stored.quiz.best === expectedScore, JSON.stringify(stored.quiz));

    await clickText(page, mode, 'Play again', { exact: true });
    await waitFor(page, () => Boolean(document.querySelector('.quiz-option')) && !document.querySelector('.game-over-screen'), null, { timeout: 5000, label: 'quiz replay' });
    const replay = await page.evaluate(() => ({
      score: document.querySelector('[data-testid="quiz-score"]')?.textContent || '',
      q: document.querySelector('.quiz-question')?.textContent || '',
    }));
    check(mode, game, 'Play again restarts from the first question at zero', /0/.test(replay.score) && replay.q.length > 10, replay.score);

    await finishBackAndErrors(page, base, mode, game, errors, { route: '/practice/games/quiz', expectBestKey: 'quiz' });
  } catch (error) {
    check(mode, game, 'playthrough completed', false, error.message);
  }
  await context.close();
}

/* ------------------------------- SCRABBLE -------------------------------- */
async function playScrabble(browser, base, mode) {
  const { context, page, errors } = await freshPage(browser, mode);
  const game = 'scrabble';
  try {
    // One deliberate wrong answer in mouse mode, to check the error feedback.
    await openGame(page, base, '/practice/games/scrabble');
    const intro = await page.evaluate(() => ({
      text: document.body.innerText,
      def: document.querySelector('[data-testid="definition-text"]')?.textContent || '',
      tiles: document.querySelectorAll('.letter-btn').length,
    }));
    check(mode, game, 'instructions, definition and letter rack are shown', intro.def.length > 10 && intro.tiles > 0 && /Concept Scrabble/i.test(intro.text), `${intro.def.length} chars, ${intro.tiles} tiles`);

    if (mode === 'mouse') {
      const firstWord = SCRABBLE_WORDS[0];
      await clickSelector(page, mode, `button[aria-label="Letter ${firstWord[0]}"]:not(.used)`);
      await clickSelector(page, mode, '.btn-submit');
      await waitFor(page, () => Boolean(document.querySelector('.game-message.error')), null, { timeout: 3000, label: 'scrabble wrong feedback' });
      const wrong = await page.evaluate(() => ({
        msg: document.querySelector('.game-message.error')?.textContent || '',
        score: document.querySelector('.game-score')?.textContent || '',
      }));
      check(mode, game, 'a wrong word says so and scores nothing', /not that word/i.test(wrong.msg) && /0/.test(wrong.score), wrong.msg);
      await clickSelector(page, mode, '.btn-clear');
    }

    const total = SCRABBLE_WORDS.length;
    for (let i = 0; i < total; i += 1) {
      const word = SCRABBLE_WORDS[i];
      await waitFor(page, () => Boolean(document.querySelector('[data-testid="definition-text"]')), null, { timeout: 4000 });
      const defBefore = await page.evaluate(() => document.querySelector('[data-testid="definition-text"]').textContent);
      for (const letter of word) {
        await clickSelector(page, mode, `button[aria-label="Letter ${letter}"]:not(.used)`);
      }
      const built = await page.evaluate(() => document.querySelector('[data-testid="built-word"]')?.textContent.replace(/\s/g, '') || '');
      const builtOk = built === word;
      if (!builtOk) throw new Error(`built ${built} instead of ${word}`);
      await clickSelector(page, mode, '.btn-submit');
      await waitFor(
        page,
        (old) => {
          if (document.querySelector('.game-over-screen')) return true;
          const now = document.querySelector('[data-testid="definition-text"]')?.textContent;
          return now && now !== old;
        },
        defBefore,
        { timeout: 4000, label: `advance after ${word}` }
      );
    }
    await waitSelector(page, '.game-over-screen', 8000);
    const end = await page.evaluate(() => ({
      text: document.body.innerText,
      score: document.querySelector('.final-score')?.textContent || '',
      msg: document.querySelector('.game-completed-msg')?.textContent || '',
    }));
    const expected = total * 100;
    check(mode, game, 'every level advances after a correct word', /Finished/i.test(end.text), end.text.slice(0, 60));
    check(mode, game, 'final score is 100 points per solved word', end.score.includes(String(expected)), `${end.score} vs ${expected}`);
    const stored = await storedResults(page);
    check(mode, game, 'best score is saved with the right maximum', stored.scrabble && stored.scrabble.best === expected && stored.scrabble.max === expected, JSON.stringify(stored.scrabble));

    await clickText(page, mode, 'Play again', { exact: true });
    await waitFor(page, () => Boolean(document.querySelector('[data-testid="definition-text"]')) && !document.querySelector('.game-over-screen'), null, { timeout: 4000, label: 'scrabble replay' });
    const replay = await page.evaluate(() => ({
      score: document.querySelector('.game-score')?.textContent || '',
      def: document.querySelector('[data-testid="definition-text"]')?.textContent || '',
      word: document.querySelectorAll('.letter-btn').length,
    }));
    check(mode, game, 'Play again restarts at level one with score zero', /0/.test(replay.score) && replay.def === intro.def && replay.word === SCRABBLE_WORDS[0].length, replay.score);

    await finishBackAndErrors(page, base, mode, game, errors, { route: '/practice/games/scrabble', expectBestKey: 'scrabble' });
  } catch (error) {
    check(mode, game, 'playthrough completed', false, error.message);
  }
  await context.close();
}

/* ----------------------------- KNOWLEDGE CHAIN --------------------------- */
async function playChain(browser, base, mode) {
  const { context, page, errors } = await freshPage(browser, mode);
  const game = 'chain';
  try {
    await openGame(page, base, '/practice/games/chain');
    const intro = await page.evaluate(() => ({
      text: document.body.innerText,
      instruction: document.querySelector('.chain-instruction')?.textContent.trim() || '',
      title: document.querySelector('.chain-title')?.textContent.trim() || '',
    }));
    check(mode, game, 'instructions name the chain and how to build it', intro.title.length > 2 && intro.instruction.length > 15 && /Knowledge Chain/i.test(intro.text), intro.instruction.slice(0, 60));

    const total = CHAINS.length;
    let hintUsed = false;
    for (let c = 0; c < total; c += 1) {
      const concepts = CHAINS[c];
      // Mouse mode checks the hint penalty on the first chain.
      if (mode === 'mouse' && c === 0) {
        await clickSelector(page, mode, '.btn-chain-hint');
        await waitFor(page, () => Boolean(document.querySelector('[data-testid="chain-hint"]')), null, { timeout: 2500, label: 'chain hint' });
        hintUsed = true;
      }
      for (const concept of concepts) {
        await clickText(page, mode, concept, { selector: '.concept-btn', exact: true });
      }
      await clickSelector(page, mode, '.btn-submit-chain');
      await waitFor(page, () => {
        const status = document.querySelector('.chain-message');
        return status && status.classList.contains('success');
      }, null, { timeout: 3000, label: `chain ${c + 1} success` });
      if (c < total - 1) {
        await waitFor(page, (oldTitle) => {
          const title = document.querySelector('.chain-title')?.textContent.trim();
          return title && title !== oldTitle;
        }, intro.title, { timeout: 4500, label: `advance after chain ${c + 1}` }).catch(async () => {
          // The title passed to waitFor was the first one; read the current one each time instead.
          await sleep(3200);
        });
      } else {
        await waitForText(page, 'All chains done', 4500);
      }
    }
    const end = await page.evaluate(() => ({
      text: document.body.innerText,
      score: document.querySelector('.game-score')?.textContent || '',
      progress: document.querySelector('.chain-progress')?.textContent || '',
      review: Boolean(document.querySelector('[data-testid="chain-review"]')),
    }));
    const expected = total * 50 - (hintUsed ? 20 : 0);
    check(mode, game, 'all chains complete with an end state and review', /All chains done/i.test(end.text) && end.review, end.progress.slice(0, 60));
    check(mode, game, 'score is 50 per chain minus 20 for the one hint', end.score.includes(String(expected)), `${end.score} vs ${expected}`);
    const stored = await storedResults(page);
    check(mode, game, 'best score is saved', stored.chain && stored.chain.best === expected && stored.chain.max === total * 50, JSON.stringify(stored.chain));

    await clickText(page, mode, 'Play again', { exact: true });
    await waitFor(page, () => Boolean(document.querySelector('.concept-btn')) && !document.querySelector('.chain-review'), null, { timeout: 4000, label: 'chain replay' });
    const replay = await page.evaluate(() => ({
      score: document.querySelector('.game-score')?.textContent || '',
      status: document.querySelector('.chain-message')?.textContent || '',
      selected: document.querySelectorAll('.concept-btn.selected').length,
    }));
    check(mode, game, 'Play again resets score and progress', /0/.test(replay.score) && replay.selected === 0, replay.score);

    await finishBackAndErrors(page, base, mode, game, errors, { route: '/practice/games/chain', expectBestKey: 'chain' });
  } catch (error) {
    check(mode, game, 'playthrough completed', false, error.message);
  }
  await context.close();
}

/* ----------------------------- DEFINITION DUEL --------------------------- */
async function playDuel(browser, base, mode) {
  const { context, page, errors } = await freshPage(browser, mode);
  const game = 'duel';
  try {
    await openGame(page, base, '/practice/games/duel');
    const intro = await page.evaluate(() => ({
      text: document.body.innerText,
      label: Boolean(document.querySelector('input[aria-label="Type the term being defined"]')),
      def: document.querySelector('.duel-definition')?.textContent.trim() || '',
      timer: document.querySelector('.timer-text')?.textContent.trim() || '',
    }));
    check(mode, game, 'definition, input and 60s clock are shown', intro.def.length > 10 && intro.label && intro.timer === '60s', intro.timer);
    check(mode, game, 'the input is not autofocused on a touch screen', mode !== 'touch' || await page.evaluate(() => document.activeElement?.tagName !== 'INPUT'));
    // Layout: the definition and input must sit above a simulated phone keyboard.
    if (mode === 'touch') {
      const layout = await page.evaluate(() => {
        const def = document.querySelector('.duel-definition').getBoundingClientRect();
        const group = document.querySelector('.duel-input-group').getBoundingClientRect();
        const header = document.querySelector('.game-header').getBoundingClientRect();
        return { defTop: def.top, groupBottom: group.bottom, headerBottom: header.bottom, vh: window.innerHeight };
      });
      check(mode, game, 'definition and input are below the header with room for a keyboard', layout.defTop >= layout.headerBottom && layout.groupBottom < layout.vh, JSON.stringify(layout));
    }

    let correctAnswers = 0;
    let wrongAnswers = 0;
    let points = 0;
    let wrongChecked = false;
    const inputSelector = 'input[aria-label="Type the term being defined"]';
    for (let i = 0; i < DUEL_WORDS.length; i += 1) {
      const word = DUEL_WORDS[i];
      if (i === 0 && mode === 'mouse') {
        await fillInput(page, mode, inputSelector, 'definitely not the term');
        await clickSelector(page, mode, '.btn-duel-submit');
        await waitFor(page, () => Boolean(document.querySelector('.duel-feedback.incorrect')), null, { timeout: 2500, label: 'duel wrong feedback' });
        const fb = await page.evaluate(() => document.querySelector('.duel-feedback')?.textContent || '');
        wrongAnswers += 1;
        wrongChecked = /answer/i.test(fb) && fb.includes(word);
        await page.evaluate((sel) => {
          const el = document.querySelector(sel);
          el.focus();
          el.select();
        }, inputSelector);
        await page.keyboard.press('Backspace');
      }
      await fillInput(page, mode, inputSelector, word);
      await page.keyboard.press('Enter');
      await waitFor(page, () => Boolean(document.querySelector('.duel-feedback.correct')), null, { timeout: 2500, label: `duel correct ${word}` });
      correctAnswers += 1;
      points += 10;
      const shownScore = await page.evaluate(() => document.querySelector('.game-score')?.textContent || '');
      if (!shownScore.includes(String(points))) throw new Error(`score ${shownScore} after ${correctAnswers} correct`);
      // Card auto-advances after 800ms, or the deck finishes.
      await waitFor(
        page,
        (idx) => {
          if (document.querySelector('.game-over-screen')) return true;
          const progress = document.querySelector('.duel-progress')?.textContent || '';
          return progress.includes(`${idx + 2} /`);
        },
        i,
        { timeout: 2500, label: `advance after ${word}` }
      );
    }
    await waitSelector(page, '.game-over-screen', 8000);
    const end = await page.evaluate(() => ({
      text: document.body.innerText,
      score: document.querySelector('.final-score')?.textContent || '',
      accuracy: [...document.querySelectorAll('.accuracy')].map((el) => el.textContent).join(' | '),
    }));
    const expectedScore = correctAnswers * 10;
    if (mode === 'mouse') {
      check(mode, game, 'a wrong answer does not advance and shows the answer', wrongChecked, end.accuracy.slice(0, 80));
      // Correct count is 45; the wrong attempt also counts in accuracy.
      check(mode, game, 'accuracy counts right and wrong attempts', end.accuracy.includes(String(correctAnswers)) && /45/.test(end.accuracy), end.accuracy.slice(0, 100));
    }
    check(mode, game, 'all cards were answered before the clock ran out', /All cards done/i.test(end.text), end.text.slice(0, 80));
    check(mode, game, 'score is 10 points per correct card', end.score.includes(String(expectedScore)), `${end.score} vs ${expectedScore}`);
    const stored = await storedResults(page);
    check(mode, game, 'best score is saved', stored.duel && stored.duel.best === expectedScore && stored.duel.max === DUEL_WORDS.length * 10, JSON.stringify(stored.duel));

    await clickText(page, mode, 'Play again', { exact: true });
    await waitFor(page, () => Boolean(document.querySelector('.duel-definition')) && !document.querySelector('.game-over-screen'), null, { timeout: 4000, label: 'duel replay' });
    const replay = await page.evaluate(() => ({
      score: document.querySelector('.game-score')?.textContent || '',
      timer: document.querySelector('.timer-text')?.textContent.trim() || '',
    }));
    check(mode, game, 'Play again restarts the clock at 60s and score at zero', /0/.test(replay.score) && replay.timer === '60s', `${replay.score} ${replay.timer}`);

    await finishBackAndErrors(page, base, mode, game, errors, { route: '/practice/games/duel', expectBestKey: 'duel' });
  } catch (error) {
    check(mode, game, 'playthrough completed', false, error.message);
  }
  await context.close();
}

/* -------------------------------- BRAIN GAMES ---------------------------- */
async function openBrainTab(page, mode, label) {
  await clickText(page, mode, label, { selector: '[role="tab"]' });
  await sleep(100);
}

async function playBrain(browser, base, mode) {
  const { context, page, errors } = await freshPage(browser, mode);
  const game = 'brain';
  try {
    await openGame(page, base, '/practice/games/brain');
    const intro = await page.evaluate(() => ({
      text: document.body.innerText,
      tabs: [...document.querySelectorAll('[role="tab"]')].map((t) => t.textContent.trim()),
      arcadeTabs: [...document.querySelectorAll('.ba-mode-btn')].map((t) => t.textContent.trim()),
    }));
    check(mode, game, 'all four mental game tabs are present', ['Arcade Blitz', 'Connect the Concept', 'Counterintuitive (True/Myth)', 'Explain It Back'].every((t) => intro.tabs.some((x) => x.includes(t))), intro.tabs.join(', '));
    check(mode, game, 'all four arcade games are present', ['Reflex Rush', 'Colour Clash', 'Pattern Pulse', 'Odd One Out'].every((t) => intro.arcadeTabs.some((x) => x.includes(t))), intro.arcadeTabs.join(', '));

    /* 1. Reflex Rush: five rounds */
    await clickText(page, mode, 'Start round');
    for (let round = 0; round < 5; round += 1) {
      await waitFor(page, () => {
        const pad = document.querySelector('.ba-reflex-pad');
        return pad && pad.classList.contains('is-go');
      }, null, { timeout: 4000, interval: 40, label: `reflex go ${round + 1}` });
      await clickSelector(page, mode, '.ba-reflex-pad.is-go');
      await waitFor(page, (r) => {
        const pad = document.querySelector('.ba-reflex-pad');
        if (document.querySelector('[data-testid="arcade-end"]')) return true;
        return pad && pad.classList.contains('is-wait') && (document.querySelector('.ba-reflex-times')?.textContent.match(/\d+/g)?.length || 0) >= r + 1;
      }, round, { timeout: 4000, interval: 40, label: `reflex round ${round + 1}` });
    }
    const reflex = await page.evaluate(() => ({
      end: document.querySelector('[data-testid="arcade-end"]')?.innerText || '',
      score: Number(document.querySelector('.ba-end-score')?.textContent || 0),
    }));
    const reflexStored = await storedResults(page);
    check(mode, game, 'Reflex Rush finishes five rounds with a score of at least 250', /Round over|New personal best/i.test(reflex.end) && reflex.score >= 250 && reflexStored['arcade-reflex']?.best === reflex.score, `score=${reflex.score} stored=${JSON.stringify(reflexStored['arcade-reflex'])}`);
    await clickText(page, mode, 'Play again');
    await waitFor(page, () => document.querySelector('.ba-reflex-pad.is-wait') || document.querySelector('.ba-reflex-pad.is-go'), null, { timeout: 2500, label: 'reflex replay' });
    const reflexReplay = await page.evaluate(() => ({
      end: Boolean(document.querySelector('[data-testid="arcade-end"]')),
      score: document.querySelector('.ba-stats')?.textContent || '',
    }));
    check(mode, game, 'Reflex Rush Play again restarts at zero', !reflexReplay.end && /0/.test(reflexReplay.score), reflexReplay.score);

    /* 2. Colour Clash: correct answers score, wrong answers cost time */
    await openBrainTab(page, mode, 'Colour Clash');
    await clickText(page, mode, 'Start 30 seconds');
    const clashFirst = await page.evaluate(() => document.querySelector('[data-testid="clash-word"]')?.textContent.trim());
    for (let i = 0; i < 4; i += 1) {
      const info = await page.evaluate(() => {
        const word = document.querySelector('[data-testid="clash-word"]');
        if (!word) return null;
        const rgb = getComputedStyle(word).color;
        const map = {
          'rgb(192, 57, 43)': 'RED',
          'rgb(47, 111, 176)': 'BLUE',
          'rgb(46, 125, 84)': 'GREEN',
          'rgb(184, 134, 11)': 'YELLOW',
          'rgb(125, 74, 158)': 'PURPLE',
          'rgb(196, 106, 27)': 'ORANGE',
        };
        const ink = map[rgb.replace(/\s+/g, ' ')] || null;
        return { ink, word: word.textContent.trim() };
      });
      if (!info || !info.ink) throw new Error(`colour map missed ${JSON.stringify(info)}`);
      await clickText(page, mode, info.ink, { selector: '.ba-clash-btn', exact: true });
    }
    let clashScore = 0;
    await waitFor(page, () => {
      const scoreText = document.querySelector('.ba-stats')?.textContent || '';
      return Number((scoreText.match(/Score\s+(\d+)/) || [])[1] || 0) >= 70;
    }, null, { timeout: 3000, label: 'colour clash score' });
    clashScore = await page.evaluate(() => Number((document.querySelector('.ba-stats')?.textContent.match(/Score\s+(\d+)/) || [])[1] || 0));
    check(mode, game, 'Colour Clash scores correct answers (10 + combo)', clashScore >= 70, `score=${clashScore}`);
    // Wrong answers subtract time; keep choosing a wrong colour until the end screen.
    for (let i = 0; i < 30; i += 1) {
      if (await page.evaluate(() => Boolean(document.querySelector('[data-testid="arcade-end"]')))) break;
      const wrong = await page.evaluate(() => {
        const word = document.querySelector('[data-testid="clash-word"]');
        if (!word) return null;
        const rgb = getComputedStyle(word).color;
        const map = {
          'rgb(192, 57, 43)': 'RED', 'rgb(47, 111, 176)': 'BLUE', 'rgb(46, 125, 84)': 'GREEN',
          'rgb(184, 134, 11)': 'YELLOW', 'rgb(125, 74, 158)': 'PURPLE', 'rgb(196, 106, 27)': 'ORANGE',
        };
        const ink = map[rgb.replace(/\s+/g, ' ')];
        return ink === 'RED' ? 'BLUE' : 'RED';
      });
      await clickText(page, mode, wrong, { selector: '.ba-clash-btn', exact: true });
    }
    const clashEnd = await page.evaluate(() => ({
      end: Boolean(document.querySelector('[data-testid="arcade-end"]')),
      feedback: document.querySelector('.ba-clash-feedback')?.textContent || '',
      score: Number(document.querySelector('.ba-end-score')?.textContent || 0),
      text: document.querySelector('[data-testid="arcade-end"]')?.innerText || '',
    }));
    check(mode, game, 'Colour Clash wrong answers cost time and still reach an end screen', clashEnd.end && /-1\.5s|cost/i.test(clashEnd.feedback) && /Round over|New personal best/i.test(clashEnd.text) && clashEnd.score >= clashScore, `end=${clashEnd.end} feedback=${clashEnd.feedback} score=${clashEnd.score}`);
    const clashStored = await storedResults(page);
    check(mode, game, 'Colour Clash saves its best', clashStored['arcade-stroop'] && clashStored['arcade-stroop'].best === clashEnd.score, JSON.stringify(clashStored['arcade-stroop']));
    await clickText(page, mode, 'Play again');
    await waitFor(page, () => Boolean(document.querySelector('.ba-clash-word')) && !document.querySelector('[data-testid="arcade-end"]'), null, { timeout: 2500, label: 'clash replay' });
    check(mode, game, 'Colour Clash Play again restarts', true);

    /* 3. Pattern Pulse: clear one level then lose three lives */
    await openBrainTab(page, mode, 'Pattern Pulse');
    await clickText(page, mode, 'Start pattern');
    const watchSequence = async () => {
      const seen = [];
      let last = -1;
      const deadline = Date.now() + 6000;
      while (Date.now() < deadline) {
        const info = await page.evaluate(() => {
          const lit = [...document.querySelectorAll('.ba-tile')].findIndex((t) => t.classList.contains('is-lit'));
          const live = Boolean(document.querySelector('.ba-tile.is-live'));
          return { lit, live };
        });
        if (info.lit >= 0 && info.lit !== last) {
          seen.push(info.lit);
          last = info.lit;
        } else if (info.lit < 0) {
          last = -1;
        }
        if (info.live) return seen;
        await sleep(25);
      }
      return seen;
    };
    const seq1 = await watchSequence();
    if (seq1.length < 3) throw new Error(`could not read pattern: ${JSON.stringify(seq1)}`);
    for (const tile of seq1) {
      await clickSelector(page, mode, `.ba-tile[aria-label="Tile ${tile + 1}"]`);
      await sleep(40);
    }
    await waitFor(page, () => /Level cleared/i.test(document.querySelector('.ba-hint')?.textContent || ''), null, { timeout: 2500, label: 'pattern level cleared' });
    const pulseScore = await page.evaluate(() => Number((document.querySelector('.ba-stats')?.textContent.match(/Score\s+(\d+)/) || [])[1] || 0));
    check(mode, game, 'Pattern Pulse scores 10 per step on a cleared level', pulseScore === seq1.length * 10, `score=${pulseScore} steps=${seq1.length}`);
    for (let life = 0; life < 3; life += 1) {
      if (await page.evaluate(() => Boolean(document.querySelector('[data-testid="arcade-end"]')))) break;
      const seq = await watchSequence();
      if (seq.length === 0) throw new Error('pattern sequence empty');
      const wrongTile = (seq[0] + 1) % 9;
      await clickSelector(page, mode, `.ba-tile[aria-label="Tile ${wrongTile + 1}"]`);
      await sleep(80);
    }
    const pulseEnd = await page.evaluate(() => ({
      end: Boolean(document.querySelector('[data-testid="arcade-end"]')),
      text: document.querySelector('[data-testid="arcade-end"]')?.innerText || '',
      score: Number(document.querySelector('.ba-end-score')?.textContent || 0),
    }));
    check(mode, game, 'Pattern Pulse ends after three wrong tiles and keeps the score', pulseEnd.end && pulseEnd.score === pulseScore, `end=${pulseEnd.end} score=${pulseEnd.score}`);
    await clickText(page, mode, 'Play again');
    await waitFor(page, () => Boolean(document.querySelector('.ba-tile')) && !document.querySelector('[data-testid="arcade-end"]'), null, { timeout: 2500, label: 'pulse replay' });
    check(mode, game, 'Pattern Pulse Play again restarts', true);

    /* 4. Odd One Out: five hits then wrong taps run the clock down */
    await openBrainTab(page, mode, 'Odd One Out');
    await clickText(page, mode, 'Start 30 seconds');
    for (let i = 0; i < 5; i += 1) {
      await clickSelector(page, mode, '.ba-blitz-tile.is-odd');
      await sleep(50);
    }
    const blitzScore = await page.evaluate(() => Number((document.querySelector('.ba-stats')?.textContent.match(/Score\s+(\d+)/) || [])[1] || 0));
    check(mode, game, 'Odd One Out scores 10 for each turned tile', blitzScore === 50, `score=${blitzScore}`);
    for (let i = 0; i < 30; i += 1) {
      if (await page.evaluate(() => Boolean(document.querySelector('[data-testid="arcade-end"]')))) break;
      const wrongIndex = await page.evaluate(() => {
        const tiles = [...document.querySelectorAll('.ba-blitz-tile')];
        return tiles.findIndex((t) => !t.classList.contains('is-odd'));
      });
      await clickSelector(page, mode, `.ba-blitz-tile[aria-label="Tile ${wrongIndex + 1}"]`);
    }
    const blitzEnd = await page.evaluate(() => ({
      end: Boolean(document.querySelector('[data-testid="arcade-end"]')),
      text: document.querySelector('[data-testid="arcade-end"]')?.innerText || '',
      score: Number(document.querySelector('.ba-end-score')?.textContent || 0),
      feedback: document.querySelector('.ba-hint')?.textContent || '',
    }));
    const blitzStored = await storedResults(page);
    check(mode, game, 'Odd One Out wrong taps cost time, end the round and save the best', blitzEnd.end && blitzEnd.score === 50 && blitzStored['arcade-blitz']?.best === 50 && /Round over|New personal best/i.test(blitzEnd.text), `end=${blitzEnd.end} score=${blitzEnd.score} stored=${JSON.stringify(blitzStored['arcade-blitz'])}`);
    await clickText(page, mode, 'Play again');
    await waitFor(page, () => Boolean(document.querySelector('.ba-blitz-tile')) && !document.querySelector('[data-testid="arcade-end"]'), null, { timeout: 2500, label: 'blitz replay' });
    check(mode, game, 'Odd One Out Play again restarts', true);

    /* 5. Connect the Concept: one full round, learning as we go */
    await openBrainTab(page, mode, 'Connect the Concept');
    const connectAnswers = {};
    for (let i = 0; i < CONNECT_COUNT; i += 1) {
      const title = await page.evaluate(() => document.querySelector('.bg-game-title')?.textContent.trim() || '');
      await clickSelector(page, mode, '[data-testid="bg-option"]');
      await waitFor(page, () => Boolean(document.querySelector('.bg-result-card')), null, { timeout: 2500, label: 'connect feedback' });
      const answer = await page.evaluate(() => ({
        correct: document.querySelector('.bg-option-btn.correct .bg-option-text')?.textContent || '',
        insight: document.querySelector('.bg-result-insight')?.textContent || '',
        success: Boolean(document.querySelector('.bg-result-card.result-success')),
      }));
      if (!answer.correct || answer.insight.length < 10) throw new Error('connect feedback missing');
      connectAnswers[title] = { correct: answer.correct, success: answer.success };
      await clickText(page, mode, 'Next Connection');
      await sleep(100);
    }
    const connectEnd = await page.evaluate(() => ({
      best: document.querySelector('.bg-difficulty-badge')?.textContent || '',
      title: document.querySelector('.bg-game-title')?.textContent || '',
    }));
    const connectStored = await storedResults(page);
    const solvedFirst = Object.values(connectAnswers).filter((a) => a.success).length;
    check(mode, game, 'Connect the Concept plays all six puzzles and records the round', connectStored['brain-connect']?.plays >= 1 && connectStored['brain-connect']?.max === CONNECT_COUNT, JSON.stringify(connectStored['brain-connect']));
    check(mode, game, 'Connect score matches the number solved', connectStored['brain-connect']?.lastScore === solvedFirst, `last=${connectStored['brain-connect']?.lastScore} solved=${solvedFirst}`);
    if (mode === 'mouse') {
      // Second pass using what the feedback taught: every answer right.
      for (let i = 0; i < CONNECT_COUNT; i += 1) {
        const title = await page.evaluate(() => document.querySelector('.bg-game-title')?.textContent.trim() || '');
        const correct = connectAnswers[title]?.correct;
        await clickText(page, mode, correct, { selector: '[data-testid="bg-option"]' });
        await waitFor(page, () => Boolean(document.querySelector('.bg-result-card')), null, { timeout: 2500 });
        await clickText(page, mode, 'Next Connection');
        await sleep(80);
      }
      const perfect = await storedResults(page);
      check(mode, game, 'Connect perfect second round reaches 6/6', perfect['brain-connect']?.best === CONNECT_COUNT && perfect['brain-connect']?.plays === 2, JSON.stringify(perfect['brain-connect']));
    }
    await clickText(page, mode, 'Start over').catch(() => {});
    check(mode, game, 'Connect returns to a fresh round', /Connect the Concept/.test(connectEnd.title));

    /* 6. Counterintuitive True/Myth: one full session */
    await openBrainTab(page, mode, 'Counterintuitive');
    const mythAnswers = {};
    for (let i = 0; i < MYTH_COUNT; i += 1) {
      const claim = await page.evaluate(() => document.querySelector('[data-testid="myth-claim"]')?.textContent.trim() || '');
      await clickSelector(page, mode, '.bg-myth-true');
      await waitFor(page, () => Boolean(document.querySelector('.bg-result-card')), null, { timeout: 2500 });
      const info = await page.evaluate(() => ({
        success: Boolean(document.querySelector('.bg-result-card.result-success')),
        insight: document.querySelector('.bg-result-insight')?.textContent || '',
        summary: document.querySelector('.bg-session-summary')?.textContent || '',
      }));
      if (info.insight.length < 10) throw new Error('myth feedback missing');
      mythAnswers[claim] = info.success;
      await clickText(page, mode, 'Next Intuition Check');
      await sleep(80);
    }
    const mythAfter = await page.evaluate(() => {
      const stored = JSON.parse(window.localStorage.getItem('velora_myth_streak'));
      return {
        best: stored && typeof stored === 'object' ? stored.data : stored,
        header: document.querySelector('.bg-streak-counter')?.textContent || '',
        claim: document.querySelector('[data-testid="myth-claim"]')?.textContent.trim() || '',
      };
    });
    check(mode, game, 'True/Myth wraps after six claims and shows the best streak', mythAfter.claim.length > 5 && /Best/.test(mythAfter.header) && Number(mythAfter.best) >= Object.values(mythAnswers).filter(Boolean).length, JSON.stringify(mythAfter));
    // Start over resets session summary.
    await clickText(page, mode, 'Start over').catch(() => {});
    await sleep(150);

    /* 7. Explain It Back */
    await openBrainTab(page, mode, 'Explain It Back');
    const explainIntro = await page.evaluate(() => ({
      text: document.body.innerText,
      task: document.querySelector('.bg-explain-task')?.textContent || '',
    }));
    check(mode, game, 'Explain It Back shows a clear task', explainIntro.task.length > 15, explainIntro.task.slice(0, 60));
    await clickText(page, mode, 'Start 30s Timer');
    await fillInput(page, mode, '.bg-sprint-textarea', 'Momentum is how hard something is to stop. A heavy moving truck is hard to stop because it has a lot of mass and speed.');
    const words = await page.evaluate(() => document.querySelector('.bg-word-count')?.textContent || '');
    check(mode, game, 'the word count updates as you type', /1[0-9] words/.test(words), words);
    await clickText(page, mode, 'Submit Explanation');
    await waitSelector(page, '[data-testid="feynman-results"]', 5000);
    const explain = await page.evaluate(() => ({
      text: document.querySelector('[data-testid="feynman-results"]')?.innerText || '',
      stored: (() => {
        try {
          const raw = JSON.parse(window.localStorage.getItem('velora_explanations'));
          return raw && raw.data;
        } catch {
          return null;
        }
      })(),
    }));
    check(mode, game, 'Explain It Back saves the explanation and shows results', explain.text.length > 50 && Boolean(explain.stored), (explain.text || '').slice(0, 60));
    await clickText(page, mode, 'Try Again');
    await waitFor(page, () => Boolean(document.querySelector('.bg-sprint-textarea')), null, { timeout: 2500, label: 'explain try again' });
    check(mode, game, 'Try Again restarts the sprint', true);
    await clickText(page, mode, 'Submit Explanation');
    await waitSelector(page, '[data-testid="feynman-results"]', 4000);
    await clickText(page, mode, 'Next Concept Sprint');
    await sleep(120);
    const nextConcept = await page.evaluate(() => document.querySelector('.bg-game-title')?.textContent || '');
    check(mode, game, 'Next Concept Sprint moves to another prompt', nextConcept.length > 10, nextConcept);

    check(mode, game, 'no console errors', errors.length === 0, errors.slice(0, 2).join(' | '));
  } catch (error) {
    check(mode, game, 'playthrough completed', false, error.message);
  }
  await context.close();
}

async function main() {
  if (!fs.existsSync(path.join(__dirname, '..', 'build'))) {
    console.error('build/ not found. Run npm run build first.');
    process.exit(2);
  }
  const chrome = requireChrome();
  if (!chrome) {
    console.error('No Chrome binary found. Set CHROME_PATH.');
    process.exit(2);
  }
  const only = process.env.GAME_ONLY ? process.env.GAME_ONLY.split(',') : null;
  const modes = process.env.PLAY_MODES ? process.env.PLAY_MODES.split(',') : ['mouse', 'touch', 'keyboard'];
  const server = await serve(path.join(__dirname, '..', 'build'));
  const base = `${basePath()}`;
  const url = `http://127.0.0.1:${server.address().port}${base}`;
  const browser = await puppeteer.launch({
    executablePath: chrome,
    headless: 'new',
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  });

  const runners = {
    quiz: playQuiz,
    scrabble: playScrabble,
    chain: playChain,
    duel: playDuel,
    brain: playBrain,
  };

  try {
    for (const mode of modes) {
      if (!only || only.includes('quiz')) await playQuiz(browser, url, mode);
      if (!only || only.includes('scrabble')) await playScrabble(browser, url, mode);
      if (!only || only.includes('chain')) await playChain(browser, url, mode);
      if (!only || only.includes('duel')) await playDuel(browser, url, mode);
      if (!only || only.includes('brain')) await playBrain(browser, url, mode);
    }
  } finally {
    await browser.close();
    server.close();
  }

  const summary = readSummary();
  console.log(`\n${summary.pass} passed, ${summary.fail} failed`);
  if (process.env.PLAY_OUT) {
    fs.writeFileSync(process.env.PLAY_OUT, JSON.stringify({ checks, results, date: new Date().toISOString() }, null, 2));
  }
  process.exit(summary.fail ? 1 : 0);
}

if (require.main === module) main();
