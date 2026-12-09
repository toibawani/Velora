const { buildChunks, bm25Search, words } = require('./retrieval');

describe('retrieval lib', () => {
  const dossier = {
    ideas: [{ title: 'Idea', body: 'The quick brown fox jumps over the lazy dog.' }],
    method: 'Socratic method.',
  };

  test('buildChunks produces chunks', () => {
    const chunks = buildChunks(dossier);
    expect(chunks.length).toBeGreaterThan(0);
  });

  test('bm25Search returns relevant chunk', () => {
    const chunks = buildChunks(dossier);
    const res = bm25Search(chunks, 'quick fox', { topK: 2 });
    expect(res.length).toBeGreaterThan(0);
  });

  test('words counts', () => {
    expect(words('a b c')).toBe(3);
  });

  test('excludes legacy section', () => {
    const d = { legacy: 'secret after death', ideas: [{ title: 'x', body: 'hello world' }] };
    const chunks = buildChunks(d);
    const text = chunks.map((c) => c.text).join(' ');
    expect(text).not.toMatch(/secret after death/);
  });
});