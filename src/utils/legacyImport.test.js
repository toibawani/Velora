/**
 * The device a reader used before accounts existed.
 *
 * The dangerous failures here are not crashes: they are offering the wrong
 * thing, importing it twice, or deleting the old copy before the new one
 * exists. Each has a test.
 */
import {
  clearLegacy,
  describeLegacy,
  mergeGames,
  mergeNotes,
  mergeProgress,
  mergeTasks,
  scanLegacy,
} from './legacyImport';
import { KEYS, writeValue } from './storage';

const seeded = () => {
  writeValue(KEYS.TOPIC_NOTES, [
    { id: 'n1', topicId: 'motion', body: 'Force is not a thing that lives in an object.', createdAt: '2026-01-02T00:00:00.000Z' },
    { id: 'n2', topicId: 'entropy', body: 'Disorder is a count, not a mood.', createdAt: '2026-01-03T00:00:00.000Z' },
  ]);
  writeValue(KEYS.TASKS, [
    { id: 't1', text: 'Read the Indus entry again', done: false, createdAt: '2026-01-04T00:00:00.000Z' },
  ]);
  writeValue(KEYS.PROGRESS_EVENTS, [
    { topic_id: 'motion', kind: 'lesson_read', day: '2026-01-02' },
    { topic_id: 'motion', kind: 'lesson_read', day: '2026-01-02' },
    { topic_id: 'entropy', kind: 'lesson_read', day: '2026-01-03' },
  ]);
  writeValue(KEYS.GAME_RESULTS, {
    quiz: { best: 7, max: 10, plays: 2, at: '2026-01-05T00:00:00.000Z', rounds: [{ score: 7, at: '2026-01-05T00:00:00.000Z' }] },
  });
  window.localStorage.setItem(
    'velora.mindchat.woolf',
    JSON.stringify([{ role: 'user', content: 'What does the room stand for?', ts: 1 }, { role: 'assistant', content: 'Privacy to think.', ts: 2 }])
  );
};

beforeEach(() => {
  window.localStorage.clear();
});

describe('scanning what is on the device', () => {
  test('finds every family and counts real items', () => {
    seeded();
    const scan = scanLegacy();
    expect(scan.available).toBe(true);
    // No question was seeded, so the question desk is absent rather than
    // listed with a zero.
    expect(scan.families.map((family) => family.id)).toEqual([
      'notes',
      'next_up',
      'progress',
      'games',
      'mind_chats',
    ]);
    const counts = Object.fromEntries(scan.families.map((family) => [family.id, family.count]));
    expect(counts.notes).toBe(2);
    expect(counts.next_up).toBe(1);
    // Two events for motion on the same day are one topic read, not two.
    expect(counts.progress).toBe(2);
    expect(counts.games).toBe(1);
    expect(counts.mind_chats).toBe(1);
    expect(describeLegacy(scan)).toContain('2 notes');
  });

  test('a corrupt value is reported and kept, never imported or deleted', () => {
    window.localStorage.setItem(KEYS.TOPIC_NOTES, '{not json');
    writeValue(KEYS.TASKS, [{ id: 't1', text: 'Still readable' }]);

    const scan = scanLegacy();
    expect(scan.corrupt.map((entry) => entry.key)).toEqual([KEYS.TOPIC_NOTES]);
    expect(scan.families.map((family) => family.id)).toEqual(['next_up']);

    clearLegacy(scan.families);
    expect(window.localStorage.getItem(KEYS.TOPIC_NOTES)).toBe('{not json');
  });

  test('another account’s namespaced data is not this device’s legacy data', () => {
    window.localStorage.setItem('velora_uabc123_velora_topic_notes', JSON.stringify({ v: 1, data: [{ body: 'theirs' }] }));
    const scan = scanLegacy();
    expect(scan.families).toEqual([]);
    expect(scan.total).toBe(0);
  });

  test('an empty device offers nothing', () => {
    expect(scanLegacy().total).toBe(0);
  });

  test('clearing removes only the keys of the families it was given', () => {
    seeded();
    const scan = scanLegacy();
    const notesOnly = scan.families.filter((family) => family.id === 'notes');
    expect(clearLegacy(notesOnly)).toBe(1);
    expect(window.localStorage.getItem(KEYS.TOPIC_NOTES)).toBeNull();
    expect(window.localStorage.getItem(KEYS.TASKS)).not.toBeNull();
  });
});

describe('merging twice', () => {
  const notes = [
    { id: 'n1', topicId: 'motion', body: 'First', createdAt: '2026-01-02T00:00:00.000Z' },
  ];

  test('a note imported twice stays one note', () => {
    const once = mergeNotes([], notes);
    const twice = mergeNotes(once, notes);
    expect(twice).toHaveLength(1);
    expect(twice[0].body).toBe('First');
  });

  test('the newer version of a note wins', () => {
    const merged = mergeNotes(notes, [
      { id: 'n1', topicId: 'motion', body: 'Edited', updatedAt: '2026-02-01T00:00:00.000Z' },
    ]);
    expect(merged).toHaveLength(1);
    expect(merged[0].body).toBe('Edited');
  });

  test('a task finished in either copy stays finished', () => {
    const merged = mergeTasks(
      [{ id: 't1', text: 'Read', done: true }],
      [{ id: 't1', text: 'Read', done: false }]
    );
    expect(merged[0].done).toBe(true);
  });

  test('the same day of progress is one event, not two', () => {
    const events = [{ topic_id: 'motion', kind: 'lesson_read', day: '2026-01-02' }];
    expect(mergeProgress(events, events)).toHaveLength(1);
  });

  test('a game record merges best scores instead of adding a second game', () => {
    const merged = mergeGames(
      { quiz: { best: 4, plays: 1, rounds: [{ score: 4, at: '2026-01-01T00:00:00.000Z' }] } },
      { quiz: { best: 9, plays: 1, rounds: [{ score: 9, at: '2026-01-02T00:00:00.000Z' }] } }
    );
    expect(Object.keys(merged)).toEqual(['quiz']);
    expect(merged.quiz.best).toBe(9);
    expect(merged.quiz.plays).toBe(2);
    expect(merged.quiz.rounds).toHaveLength(2);
  });
});
