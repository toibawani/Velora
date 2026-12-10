import { buildLanguageBotPrompt, LANGUAGE_BOT_SYSTEM_PROMPT } from './systemPrompt';

test('template contains placeholders', () => {
  expect(LANGUAGE_BOT_SYSTEM_PROMPT).toContain('{{language}}');
  expect(LANGUAGE_BOT_SYSTEM_PROMPT).toContain('{{level}}');
});

test('build replaces placeholders', () => {
  const prompt = buildLanguageBotPrompt({ language: 'Persian', level: 'B2', goals: 'lesson 1' });
  expect(prompt).toContain('Persian');
  expect(prompt).toContain('B2');
  expect(prompt).toContain('lesson 1');
  expect(prompt).not.toContain('{{language}}');
});