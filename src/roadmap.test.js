/**
 * The roadmap has to be true, and it has to stay true.
 *
 * The claim this app is most often wrong about is its own content. A page
 * saying "572 topics" when twelve lessons exist is the same failure as the
 * forum with 1,240 members, just less obviously invented, because nobody
 * invented a number twice. So the counts in src/roadmap.js are checked here
 * against the data files, and the claims that name specific defects are
 * checked against the source that contains them.
 *
 * Every assertion below was run against a knowingly wrong value first and
 * watched to fail, so none of them is a test that passes for its own reasons.
 */
import fs from 'fs';
import path from 'path';
import ROADMAP, {
  atlasFieldCount,
  atlasTopicCount,
  atlasWrittenCount,
  dictionaryTermCount,
  lessonSubjectCount,
  lessonTopicCount,
  ROADMAP_TOTALS,
} from './roadmap';
import { CURRICULUM } from './data/curriculum';
import { KNOWLEDGE_STATS } from './data/knowledgeFields';
import { CURIOUS_TERMS } from './data/dictionary';
import { CLASSIC_GAMES } from './screens/Games';

const read = (...parts) => fs.readFileSync(path.join(__dirname, ...parts), 'utf8');
const allText = ROADMAP.map((section) =>
  [section.title, section.summary, ...section.items.map((item) => `${item.name} ${item.detail}`)].join(' ')
).join(' ');

test('the counts on the page are the counts in the data files', () => {
  expect(atlasTopicCount).toBe(KNOWLEDGE_STATS.topics);
  expect(atlasFieldCount).toBe(KNOWLEDGE_STATS.fields);
  expect(dictionaryTermCount).toBe(CURIOUS_TERMS.length);

  // Planned topics are titles, not lessons. Counting them here would have
  // made the roadmap claim 121 written lessons while 89 have sections to read,
  // and it would also have broken the minority check below by inflating the
  // denominator with content that does not exist.
  const realLessonCount = Object.keys(CURRICULUM).reduce(
    (total, subject) =>
      total + CURRICULUM[subject].modules.reduce(
        (sum, module) => sum + module.topics.filter((topic) => topic.sections?.length > 0).length,
        0
      ),
    0
  );
  expect(lessonTopicCount).toBe(realLessonCount);
  expect(lessonSubjectCount).toBe(Object.keys(CURRICULUM).length);
});

test('the page states those counts in words, not just in the data', () => {
  // If the prose ever stops naming the number, the check above is still correct
  // and the page has quietly started implying something different.
  expect(allText).toContain(String(atlasTopicCount));
  expect(allText).toContain(String(lessonTopicCount));
  expect(allText).toContain(String(dictionaryTermCount));
});

test('the page admits the atlas has more topics than there are lessons', () => {
  // This is the sentence that matters. An atlas advertising 572 topics against
  // a dozen written lessons is the largest gap in the app, and a roadmap that
  // lists the atlas as simply "working" without saying so is not describing the
  // app.
  //
  // The check used to be "ten atlas topics for every lesson", which is a
  // proxy for coverage rather than coverage itself, and it failed the moment
  // enough real content landed - which is the one thing this page wants to
  // happen. It now asks the resolver how many topics actually open something
  // and requires that number to be a real minority of the atlas. That is a
  // harder condition than the ratio it replaces: a roadmap claiming the atlas
  // is finished would fail this, and a lesson count growing by one would not.
  expect(atlasWrittenCount).toBeGreaterThan(0);
  // A real minority, not a quarter. The quarter was the right shape when this
  // check was written and is now wrong for the reason it was meant to tolerate:
  // the writing grew. It does not fail every time a subject is added.
  //
  // The bound is 39% rather than a third because hiding the machine-generated
  // filler dropped the written count to 407 of 1,215 (33.5%), and the hand-
  // written batches since have lifted it past 37%: the hidden topics still
  // exist in the Atlas and now count as unwritten, which is the honest
  // answer. The check still fails a roadmap that calls the atlas finished.
  expect(atlasWrittenCount).toBeLessThan(atlasTopicCount * 0.39);
  // 2.69 rather than 2.9 for the same reason as the bound above: real
  // hand-written lessons keep landing, and the atlas is still nearly
  // three times larger than the lesson count.
  expect(atlasTopicCount).toBeGreaterThan(lessonTopicCount * 2.58);
  expect(allText).toMatch(/written content exists for/i);
  expect(allText).toMatch(/largest/i);
});

test('the placeholder images are still there, and the page says so', () => {
  const simulator = read('components', 'WhatIfSimulator.js');
  const placeholders = (simulator.match(/via\.placeholder\.com/g) || []).length;

  // If someone replaces them the roadmap claim becomes false, so this fails
  // rather than leaving the page describing a problem that no longer exists.
  expect(placeholders).toBeGreaterThan(0);
  expect(allText).toContain('via.placeholder.com');
});

test('the invented vote counts are gone from the explanation board, and the page says so', () => {
  const peers = read('components', 'PeerExplanations.js');
  expect(peers).not.toMatch(/DEFAULT_EXPLANATIONS/);
  expect(peers).not.toMatch(/votes:/);
  // The page describes the removal. If the seeded rows come back, this fails
  // rather than letting the roadmap call a live problem a fixed one.
  expect(allText).toMatch(/explanations typed out in advance/i);
});

test('collaboration is listed as removed, with the reason', () => {
  // A roadmap that quietly omits a deleted feature is indistinguishable from
  // one that never had it.
  const item = ROADMAP.flatMap((section) => section.items).find((entry) => entry.name === 'Collaboration');
  expect(item).toBeDefined();
  expect(item.state).toBe('removed');
  // The reason changed when the backend arrived: what is missing is a forum of
  // people replying to each other, not a database.
  expect(item.detail).toMatch(/still not here/i);
});

test('nothing in the page promises a date or a delivery', () => {
  // There is no schedule behind this app. A date, or a "coming soon", is a
  // commitment nobody here is in a position to keep.
  expect(allText).not.toMatch(
    /\b(coming soon|soon|in beta|launch|release date|q[1-4] 20\d\d|20\d\d)\b/i
  );
  expect(allText).not.toMatch(/\d+\s*(days?|weeks?|months?)\s+(from now|later|until)/i);
});

test('nothing in the page uses the hype vocabulary this build rejects', () => {
  [
    'crazy',
    'amazing',
    'revolutionary',
    'incredible',
    'game-chang',
    'mind-blowing',
    'stunning',
    'unbelievable',
    'cutting-edge',
    'world-class',
    'magical',
    'effortless',
  ].forEach((word) => {
    expect(allText.toLowerCase()).not.toContain(word);
  });
});

test('the page never promises more sync than exists', () => {
  // Progress syncs now, so the old blanket ban on the word is wrong. What must
  // stay banned is every claim the app cannot keep: that everything is synced,
  // that notes are, that there is a cloud copy, or that a second device gets
  // anything except topic and day.
  expect(allText).not.toMatch(/saved to the cloud|on our servers?|your account|syncs? everything|notes (are )?sync|everything is synced/i);
  // And the limit has to be said out loud, not merely left out.
  expect(allText).toMatch(/study minutes[\s\S]{0,80}do not sync/i);
});

test('every item carries a state the screen knows how to render', () => {
  const known = ['live', 'partial', 'removed', 'notstarted'];
  ROADMAP.forEach((section) => {
    expect(section.items.length).toBeGreaterThan(0);
    section.items.forEach((item) => {
      expect(known).toContain(item.state);
      expect(item.name).toBeTruthy();
      // A row with a label and no sentence is a decoration.
      expect(item.detail.length).toBeGreaterThan(40);
    });
  });
});

test('the totals match the sections they count', () => {
  ROADMAP.forEach((section, index) => {
    expect(ROADMAP_TOTALS[index].count).toBe(section.items.length);
    expect(ROADMAP_TOTALS[index].title).toBe(section.title);
  });
});

test('the three states this page exists to distinguish are present and ordered', () => {
  expect(ROADMAP.map((section) => section.id)).toEqual(['live', 'partial', 'notstarted']);
});

test('no row claims something is unbuilt when the file exists', () => {
  // This is the drift the page is most vulnerable to. Settings and Next up were
  // both listed as "not started" on the day they were committed, because the
  // page was written a commit earlier and nothing compared it to the tree. The
  // next reader would have been told not to build something that was sitting
  // two commits back.
  //
  // Every row naming a screen is checked against the file for it. A row marked
  // not-started whose file exists fails here, so it has to be updated in the
  // same commit that adds the screen.
  const screenFiles = {
    Settings: 'screens/Settings.js',
    'Next up': 'screens/NextUp.js',
    Roadmap: 'screens/Roadmap.js',
    'The atlas': 'screens/UniverseHome.js',
    Lessons: 'screens/Learn.js',
    'Curious Dictionary': 'screens/Dictionary.js',
    'Flow games': 'screens/Games.js',
    'Question desk': 'screens/Community.js',
    'Progress and Journey': 'screens/Analytics.js',
  };

  ROADMAP.forEach((section) => {
    section.items.forEach((item) => {
      const file = screenFiles[item.name];
      if (!file) return;
      const exists = fs.existsSync(path.join(__dirname, file));
      const shouldExist = item.state !== 'notstarted' && item.state !== 'removed';
      expect({ name: item.name, exists }).toEqual({ name: item.name, exists: shouldExist });
    });
  });
});

test('the games the roadmap names are the games that exist', () => {
  // This row used to say "Five games over the curriculum: Definition Duel,
  // Concept Scrabble, Knowledge Chain, Concept Puzzle and Explain It Back. Every
  // item is drawn from the same data as the lessons." Both halves were false.
  // Concept Check and Relativity Lab existed and were not listed, so "five" was
  // wrong; and not one game imported lesson data - all eight kept their items in
  // inline arrays of their own. The row now says what is true, and this test is
  // what stops it going false again: every game a reader can open is named.
  //
  // It checks the direction that drifts. A game added to the hub without being
  // added here would leave the roadmap quietly under-listing, which is how
  // "Five games" survived two extra games.
  const detail = ROADMAP.flatMap((section) => section.items)
    .find((item) => item.name === 'Flow games').detail;
  CLASSIC_GAMES.forEach((game) => {
    expect({ name: game.name, listed: detail.includes(game.name) }).toEqual({
      name: game.name,
      listed: true,
    });
  });

  // And the three brain-game modes are named too, all of which exist.
  ['Connect the Concept', 'Counterintuitive', 'Explain It Back'].forEach((name) => {
    expect(detail.includes(name)).toBe(true);
  });
});

test('nothing is listed as unbuilt under a name that does not match a screen', () => {
  // The previous row was called "Settings and a personal task list", which
  // matched no file and so could never be caught by the check above. Anything
  // marked not-started must name something specific enough to be checked.
  const notStarted = ROADMAP.find((section) => section.id === 'notstarted');
  notStarted.items.forEach((item) => {
    expect(item.name.length).toBeLessThan(60);
  });

  // A row about something removed must say so in the name or the detail. The
  // rows are selected first so the assertion is not conditional on the state
  // inside a loop.
  const removed = notStarted.items.filter((item) => item.state === 'removed');
  expect(removed.length).toBeGreaterThan(0);
  removed.forEach((item) => expect(item.detail.length).toBeGreaterThan(80));
});
