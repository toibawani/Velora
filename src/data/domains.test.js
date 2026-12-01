import { DOMAINS, domainForDiscipline, collectArguments, collectTopics, nearestWritten } from './domains';

/**
 * The domain pages borrow everything they show. These tests are the guard that
 * the borrowing still resolves: six pages, each with an argument whose source
 * exists, and each with at least one place to start reading.
 */
describe('the six domain pages', () => {
  test('there are six, with the ids the routes use', () => {
    expect(DOMAINS.map((domain) => domain.id)).toEqual([
      'physics',
      'philosophy',
      'history',
      'biology',
      'chemistry',
      'computer-science',
    ]);
  });

  test('each says what it is in exactly two sentences', () => {
    DOMAINS.forEach((domain) => {
      expect(domain.sentences).toHaveLength(2);
      domain.sentences.forEach((sentence) => expect(sentence.length).toBeGreaterThan(40));
    });
  });

  test('each of the three arguments resolves to a position with a source', () => {
    DOMAINS.forEach((domain) => {
      const argumentsList = collectArguments(domain);
      expect(argumentsList).toHaveLength(3);
      argumentsList.forEach(({ mind, position }) => {
        expect(mind.name.length).toBeGreaterThan(0);
        expect(position.title.length).toBeGreaterThan(0);
        expect(position.citation.url).toMatch(/^https:\/\//);
        expect(position.citation.label.length).toBeGreaterThan(0);
      });
    });
  });

  test('every domain has a written topic to start on', () => {
    DOMAINS.forEach((domain) => {
      const { written } = collectTopics(domain);
      expect(written.length).toBeGreaterThan(0);
    });
  });

  test('an unwritten topic always has a written neighbour in its own discipline or the domain', () => {
    DOMAINS.forEach((domain) => {
      const { written, unwritten } = collectTopics(domain);
      unwritten.forEach((entry) => {
        const nearest = nearestWritten(entry, written);
        expect(nearest).not.toBeNull();
        const sameDiscipline = written.filter((item) => item.disciplineId === entry.disciplineId);
        // Written either way: the same discipline when it has anything, the
        // domain otherwise. Computed rather than branched, so the assertion is
        // the same one in both cases.
        const expected = sameDiscipline.length ? sameDiscipline[0] : written[0];
        expect(nearest.topic).toBe(expected.topic);
      });
    });
  });

  test('a discipline maps to its page, and to nothing when it has none', () => {
    expect(domainForDiscipline('physics').id).toBe('physics');
    expect(domainForDiscipline('computer-science').id).toBe('computer-science');
    expect(domainForDiscipline('political-theory')).toBeNull();
  });
});
