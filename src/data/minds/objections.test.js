import { MINDS } from '../minds';
import { NO_OBJECTION_LINE, OBJECTIONS, objectionFor } from './objections';

const positions = MINDS.reduce((all, mind) => all.concat(mind.positions), []);
const positionIds = new Set(positions.map((position) => position.id));
const entries = Object.entries(OBJECTIONS);

test('every position in the library is counted once', () => {
  expect(positions.length).toBe(positionIds.size);
});

test('every recorded objection belongs to a position that exists', () => {
  entries.forEach(([positionId]) => {
    expect(positionIds.has(positionId)).toBe(true);
  });
});

test('every recorded objection names a critic, an objection and a reply', () => {
  entries.forEach(([positionId, objection]) => {
    expect(typeof objection.by).toBe('string');
    expect(objection.by.trim().length).toBeGreaterThan(2);
    expect(objection.statement.trim().length).toBeGreaterThan(80);
    expect(objection.reply.trim().length).toBeGreaterThan(80);
  });
});

test('every recorded objection carries an openable source with a label', () => {
  entries.forEach(([, objection]) => {
    expect(objection.source.label.trim().length).toBeGreaterThan(10);
    expect(objection.source.url).toMatch(/^https:\/\/[^\s]+$/);
    // A label that is just a URL is not a label.
    expect(objection.source.label).not.toBe(objection.source.url);
  });
});

test('no objection or reply carries an email address or a placeholder', () => {
  entries.forEach(([, objection]) => {
    const text = `${objection.statement} ${objection.reply} ${objection.source.label}`;
    expect(text).not.toContain('@');
    expect(text).not.toMatch(/example\.com|lorem ipsum|TODO|TBD/i);
  });
});

test('objectionFor returns an entry or null, never undefined', () => {
  expect(objectionFor(entries[0][0])).toBe(entries[0][1]);
  expect(objectionFor('no-such-position')).toBeNull();
});

test('the gap line is a sentence, so an absent objection reads as a gap', () => {
  expect(NO_OBJECTION_LINE.endsWith('.')).toBe(true);
  expect(NO_OBJECTION_LINE.length).toBeGreaterThan(60);
});

test('coverage is a real proportion of the library, not a handful', () => {
  // Deliberately a floor rather than an exact count: adding an objection should
  // not require editing a number here, but coverage quietly dropping to a token
  // effort should fail.
  expect(entries.length / positions.length).toBeGreaterThan(0.3);
  expect(entries.length).toBeLessThanOrEqual(positions.length);
});
