const { getConfig, isConfigured, HARD_MAX_OUTPUT_TOKENS } = require('./config');

describe('config lib', () => {
  const saved = { ...process.env };
  afterEach(() => {
    process.env = { ...saved };
  });

  test('defaults to anthropic', () => {
    delete process.env.MINDS_PROVIDER;
    delete process.env.MINDS_MODEL;
    delete process.env.ANTHROPIC_API_KEY;
    const c = getConfig();
    expect(c.provider).toBe('anthropic');
    expect(c.model).toBe('claude-sonnet-5-5');
    expect(c.maxOutputTokens).toBe(1100);
  });

  test('caps output tokens at hard max', () => {
    process.env.MINDS_MAX_TOKENS = '99999';
    expect(getConfig().maxOutputTokens).toBe(HARD_MAX_OUTPUT_TOKENS);
  });

  test('openai provider uses openai key', () => {
    process.env.MINDS_PROVIDER = 'openai';
    process.env.OPENAI_API_KEY = 'ok';
    const c = getConfig();
    expect(c.provider).toBe('openai');
    expect(c.apiKey).toBe('ok');
  });

  test('isConfigured false without key', () => {
    delete process.env.ANTHROPIC_API_KEY;
    delete process.env.OPENAI_API_KEY;
    expect(isConfigured()).toBe(false);
  });
});