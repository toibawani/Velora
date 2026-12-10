const { isQuotable, selectQuotes, buildSystemPrompt, terms, looksLikeQuoteRequest } = require('./prompt');

describe('prompt lib', () => {
  test('isQuotable requires source and not uncertain', () => {
    expect(isQuotable({ text: 'x', source: 'src' })).toBe(true);
    expect(isQuotable({ text: 'x', source: 'src', verified: false })).toBe(false);
    expect(isQuotable({ text: 'x', source: 'uncertain source' })).toBe(false);
    expect(isQuotable({ text: 'x' })).toBe(false);
  });

  test('looksLikeQuoteRequest', () => {
    expect(looksLikeQuoteRequest('what did you say')).toBe(true);
    expect(looksLikeQuoteRequest('hello')).toBe(false);
  });

  test('terms filters stopwords', () => {
    const t = terms('the quick brown fox');
    expect(t.has('quick')).toBe(true);
    expect(t.has('the')).toBe(false);
  });

  test('selectQuotes returns limited', () => {
    const dossier = { quotes: Array.from({ length: 12 }, (_, i) => ({ text: `q${i}`, source: 's' })) };
    const out = selectQuotes(dossier, 'q', 3);
    expect(out.length).toBe(3);
  });

  test('buildSystemPrompt includes name', () => {
    const mind = { slug: 'plato', mode: 'text', dates: '428-348 BCE', deathYear: -348 };
    const dossier = { name: 'Plato', quotes: [], ideas: [], voice: {} };
    const p = buildSystemPrompt(mind, dossier, [], { query: 'x' });
    expect(p).toMatch(/Plato/);
  });
});