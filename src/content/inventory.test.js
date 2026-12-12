/**
 * The inventory is a measurement, so it has to be re-measured.
 *
 * docs/CONTENT_INVENTORY.md is committed, and a hand-edited copy would drift
 * from the data the app ships within one content batch. This test rebuilds the
 * document from the data modules and fails when the committed file differs, so
 * the scoreboard cannot go stale quietly.
 *
 * It also guards the collector itself. A parser that silently finds nothing
 * would produce a clean-looking file full of zeros, which is worse than a
 * failure: the numbers are what the content work is planned from.
 */
const fs = require('fs');
const path = require('path');
const { collect, buildInventory } = require('../../scripts/inventory');

const COMMITTED = path.join(__dirname, '..', '..', 'docs', 'CONTENT_INVENTORY.md');

describe('the content inventory', () => {
  const data = collect();

  test('reads real content, not filenames', () => {
    expect(data.topics).toBeGreaterThan(500);
    expect(data.fields).toBe(10);
    expect(data.disciplines).toBe(42);
    expect(data.lessons).toBeGreaterThan(50);
    expect(data.entries).toBeGreaterThan(20);
    expect(data.dictionary).toBeGreaterThan(100);
    expect(data.games).toBeGreaterThan(0);
    expect(data.simulations).toBeGreaterThan(0);
    expect(data.minds).toBeGreaterThan(0);
  });

  test('every written topic knows how much there is to read', () => {
    const written = data.rows.filter((row) => row.kind === 'lesson' || row.kind === 'deep-read');
    expect(written.length).toBeGreaterThan(0);
    const unmeasured = written.filter((row) => !(row.words > 0)).map((row) => row.title);
    expect(unmeasured).toEqual([]);
    // Every written row carries a unit and a status, so the tables cannot put a
    // short entry where a finished lesson belongs.
    expect(written.every((row) => row.unit === 'lesson' || row.unit === 'entry')).toBe(true);
    expect(written.every((row) => row.status === 'done' || row.status === 'thin')).toBe(true);
  });

  test('practice links are counted, not reported as zero', () => {
    // row.sim was declared and never assigned, so the summary line said
    // "0 of 572" while nine links sat in the data. A count that cannot move is
    // not a measurement, and this is the test that makes it one.
    const { PRACTICE_LINKS } = require('../content/practiceLinks');
    const measured = data.rows.filter((row) => row.sim);
    expect(data.topicsWithSimulation).toBe(measured.length);
    expect(data.topicsWithSimulation).toBeGreaterThan(0);
    const targets = new Set(Object.values(PRACTICE_LINKS).map((link) => link.gameId));
    const unknown = measured.filter((row) => !targets.has(row.sim)).map((row) => row.sim);
    expect(unknown).toEqual([]);
  });

  test('an unwritten topic is counted as empty, never as a read', () => {
    const empty = data.rows.filter((row) => row.status === 'empty');
    expect(empty.length).toBe(data.coverage.empty);
    expect(empty.every((row) => row.kind === 'unwritten' || row.kind === 'unmapped-field')).toBe(true);
  });

  test('the committed document matches the data', () => {
    const committed = fs.readFileSync(COMMITTED, 'utf8');
    expect(committed).toBe(buildInventory(data));
  });
});
