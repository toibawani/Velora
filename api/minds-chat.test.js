const { requestSchema } = require('./minds-chat');

describe('minds-chat requestSchema', () => {
  test('accepts a valid request', () => {
    const r = requestSchema.safeParse({ slug: 'plato', message: 'hello' });
    expect(r.success).toBe(true);
  });

  test('rejects unknown top-level keys', () => {
    const r = requestSchema.safeParse({ slug: 'plato', message: 'hello', foo: 1 });
    expect(r.success).toBe(false);
  });

  test('rejects unknown keys in history entries', () => {
    const r = requestSchema.safeParse({
      slug: 'plato',
      message: 'hello',
      history: [{ role: 'user', content: 'hi', extra: 1 }],
    });
    expect(r.success).toBe(false);
  });

  test('enforces message length limit', () => {
    const r = requestSchema.safeParse({ slug: 'plato', message: 'a'.repeat(2501) });
    expect(r.success).toBe(false);
  });

  test('enforces history length limit', () => {
    const history = Array.from({ length: 21 }, () => ({ role: 'user', content: 'hi' }));
    const r = requestSchema.safeParse({ slug: 'plato', message: 'hello', history });
    expect(r.success).toBe(false);
  });
});