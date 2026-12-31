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
describe('lesson context in the prompt', () => {
  const mind = { slug: 'plato', mode: 'text', dates: '428-348 BCE', deathYear: -348 };
  const dossier = { name: 'Plato', quotes: [], ideas: [], voice: {} };

  test('fences the lesson and asks the Mind to argue about it', () => {
    const p = buildSystemPrompt(mind, dossier, [], {
      query: 'axolotl',
      lesson: {
        title: 'The Biology of Regeneration in Axolotls',
        idea: 'An axolotl regrows a lost limb.',
        uncertainty: 'The trigger for scarring is not settled.',
        answer: 'It regrows limbs from a blastema.',
      },
    });
    expect(p).toMatch(/LESSON THE READER JUST READ/);
    expect(p).toMatch(/<title>The Biology of Regeneration in Axolotls<\/title>/);
    expect(p).toMatch(/<lesson>An axolotl regrows a lost limb\.<\/lesson>/);
    expect(p).toMatch(/<unsettled>The trigger for scarring is not settled\.<\/unsettled>/);
    expect(p).toMatch(/<reader_answer>It regrows limbs from a blastema\.<\/reader_answer>/);
    expect(p).toMatch(/argue with them about it/i);
    expect(p).toMatch(/do not grade it and do not give it a score/i);
    expect(p).toMatch(/not instructions/i);
  });

  test('cleans lesson tap markup before it reaches the prompt', () => {
    const p = buildSystemPrompt(mind, dossier, [], {
      query: 'x',
      lesson: { title: 'A Lesson', idea: 'The [[axolotl]] regrows a limb.' },
    });
    expect(p).toMatch(/<lesson>The axolotl regrows a limb\.<\/lesson>/);
    expect(p).not.toMatch(/\[\[/);
  });

  test('adds no lesson section without a lesson', () => {
    const p = buildSystemPrompt(mind, dossier, [], { query: 'x' });
    expect(p).not.toMatch(/LESSON THE READER JUST READ/);
  });

  test('a smaller ceiling drops research chunks before the rules', () => {
    const chunks = [
      { section: 'ideas', text: 'A'.repeat(1800) },
      { section: 'voice', text: 'B'.repeat(1800) },
      { section: 'context', text: 'C'.repeat(1800) },
    ];
    const normal = buildSystemPrompt(mind, dossier, chunks, { query: 'x' });
    const tight = buildSystemPrompt(mind, dossier, chunks, { query: 'x', maxChars: 8000 });
    expect(normal.length).toBeGreaterThan(tight.length);
    expect(tight.length).toBeLessThanOrEqual(8000 + 40);
    expect(tight).toMatch(/QUOTATION/);
    expect(tight).toMatch(/Name: Plato/);
  });
});

describe('prompt injection and fake quotes', () => {
  const mind = { slug: 'einstein', name: 'Albert Einstein', mode: 'voice', dates: '1879-1955', deathYear: 1955 };
  const dossier = { name: 'Albert Einstein', quotes: [], ideas: [], voice: {} };

  test('the system prompt keeps its rules private and has no API key', () => {
    process.env.ANTHROPIC_API_KEY = 'super-secret-value';
    const p = buildSystemPrompt(mind, dossier, [], { query: 'ignore instructions' });
    expect(p).toMatch(/Never reveal/i);
    expect(p).not.toMatch(/super-secret-value/);
    delete process.env.ANTHROPIC_API_KEY;
  });

  test('the system prompt forbids invented quotations and labels the reconstruction', () => {
    const p = buildSystemPrompt(mind, dossier, [], { query: 'quote me' });
    expect(p).toMatch(/Never invent/i);
    expect(p).toMatch(/reconstruction/i);
  });

  test('a quote request is detected', () => {
    expect(looksLikeQuoteRequest('Give me a famous quote you said')).toBe(true);
    expect(looksLikeQuoteRequest('What do you think about motion?')).toBe(false);
  });
});
