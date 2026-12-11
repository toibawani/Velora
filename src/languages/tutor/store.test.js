import { KEYS, readValue, writeValue } from '../../utils/storage';
import {
  loadState,
  saveState,
  setClock,
  setGoal,
  recordWordAnswer,
  saveResume,
  resumeAt,
  daysShownUp,
  localDay,
  migrateV1,
  markLessonDone,
  TUTOR_KEY,
} from './store';
import { DAY_MS } from '../steps/leitner';

const NOW = Date.UTC(2026, 11, 11, 9, 0, 0);

beforeEach(() => {
  window.localStorage.clear();
  setClock(() => NOW);
});

afterAll(() => setClock(null));

describe('progress migration', () => {
  it('reads the old flat shape without losing finished lessons', () => {
    writeValue(KEYS.LANGUAGE_PROGRESS, {
      persian: {
        level: 'A1',
        completedLessons: ['persian-words-you-know'],
        savedWords: [{ word: 'بازار', meaning: 'market', status: 'learning' }],
        translitMode: 'hidden',
      },
    });

    const state = loadState('persian');
    expect(state.version).toBe(2);
    expect(state.completedLessons).toEqual(['persian-words-you-know']);
    expect(state.legacyWords).toHaveLength(1);
    expect(state.translit).toBe('hidden');
    expect(readValue(TUTOR_KEY, null).persian.version).toBe(2);
  });

  it('migrates a v1 object directly', () => {
    const state = migrateV1({ completedLessons: ['a'], translitMode: 'hidden' });
    expect(state.lessons.a.done).toBe(true);
    expect(state.translit).toBe('hidden');
  });

  it('starts empty when nothing is stored', () => {
    const state = loadState('persian');
    expect(state.completedLessons).toEqual([]);
    expect(state.words).toEqual({});
    expect(state.goalMinutes).toBe(10);
  });
});

describe('days you showed up', () => {
  it('records one entry per local day', () => {
    const first = saveState('persian', loadState('persian'));
    expect(first.days).toEqual([]);
    const state = saveResume('persian', 'a', 2, 10);
    expect(state.days).toEqual([localDay(NOW)]);
    const again = saveResume('persian', 'a', 3, 10);
    expect(again.days).toEqual([localDay(NOW)]);
  });

  it('returns a fourteen-day window, oldest first', () => {
    saveResume('persian', 'a', 1, 10);
    const window = daysShownUp(loadState('persian'), 14, NOW);
    expect(window).toHaveLength(14);
    expect(window[13].shown).toBe(true);
    expect(window[12].day).toBe(localDay(NOW - DAY_MS));
  });

  it('does not reset anything when a day is missed', () => {
    saveResume('persian', 'a', 1, 10);
    const later = daysShownUp(loadState('persian'), 14, NOW + 3 * DAY_MS);
    expect(later.filter((day) => day.shown)).toHaveLength(1);
  });
});

describe('resume', () => {
  it('stores and reads the step index', () => {
    saveResume('persian', 'greetings-and-tea', 4, 10);
    expect(resumeAt(loadState('persian'), 'greetings-and-tea')).toBe(4);
  });
});

describe('words and goals', () => {
  it('moves a word up a box on a right answer', () => {
    recordWordAnswer('persian', 'wb-salam', true);
    expect(loadState('persian').words['wb-salam'].box).toBe(2);
  });

  it('accepts only 5, 10 or 15 minutes', () => {
    expect(setGoal('persian', 15).goalMinutes).toBe(15);
    expect(setGoal('persian', 60).goalMinutes).toBe(15);
  });

  it('marks a lesson done once', () => {
    const lesson = { id: 'a', steps: [{ id: 'x' }] };
    markLessonDone('persian', lesson);
    markLessonDone('persian', lesson);
    expect(loadState('persian').completedLessons).toEqual(['a']);
  });
});
