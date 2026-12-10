/**
 * Inline definitions resolve the way a reader writes them, not the way the data
 * stores them.
 *
 * Every definition is keyed in lower case. Prose capitalises: a sentence begins
 * "Historiography is...", and a term like "Penrose process" appears with a
 * capital because it is named after a person. Looking the string up unmodified
 * found nothing, so the word rendered as ordinary text with no control and no
 * error - a link that was written and then silently dropped.
 */
import { lookupTerm } from './GlossaryTerm';

test('a lower-case term resolves', () => {
  expect(lookupTerm('historiography')?.definition).toMatch(/written/);
});

test('a capitalised term resolves to the same definition', () => {
  expect(lookupTerm('Historiography')?.definition).toBe(lookupTerm('historiography')?.definition);
  expect(lookupTerm('HISTORIOGRAPHY')?.definition).toBe(lookupTerm('historiography')?.definition);
});

test('surrounding whitespace does not break the link', () => {
  expect(lookupTerm('  primary source ')?.term).toBe('primary source');
});

test('a term that is not defined returns nothing, so the caller renders text', () => {
  expect(lookupTerm('not a real term')).toBeUndefined();
  expect(lookupTerm('')).toBeUndefined();
});

test('a term defined in another subject still resolves, because there is one lookup', () => {
  // The history levels use {{determinism}}, which is a philosophy entry.
  expect(lookupTerm('Determinism')?.term).toBe('determinism');
});
