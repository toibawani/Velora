const { sanitizeMessages } = require('./model');

describe('model lib', () => {
  test('sanitizeMessages merges same role', () => {
    const out = sanitizeMessages([
      { role: 'user', content: 'hi' },
      { role: 'user', content: 'there' },
      { role: 'assistant', content: 'hello' },
    ]);
    expect(out).toEqual([
      { role: 'user', content: 'hi\n\nthere' },
      { role: 'assistant', content: 'hello' },
    ]);
  });

  test('sanitizeMessages drops leading non-user', () => {
    const out = sanitizeMessages([{ role: 'assistant', content: 'x' }, { role: 'user', content: 'y' }]);
    expect(out).toEqual([{ role: 'user', content: 'y' }]);
  });

  test('sanitizeMessages truncates content', () => {
    const long = 'a'.repeat(7000);
    const out = sanitizeMessages([{ role: 'user', content: long }]);
    expect(out[0].content.length).toBe(6000);
  });
});