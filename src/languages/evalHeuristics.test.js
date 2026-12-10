import { heuristicFlags } from './evalHeuristics';

test('flags invalid JSON', () => {
  const flags = heuristicFlags({ testCase: { name: 'A0 learner', level: 'A0' }, rawReply: 'not json', schemaValid: false, parsed: null });
  expect(flags).toContain('invalid JSON');
});

test('flags A0 with no English support', () => {
  const parsed = { reply: { target: 'سلام', translit: 'salam', english: '' } };
  const flags = heuristicFlags({ testCase: { name: 'A0 learner', level: 'A0' }, rawReply: JSON.stringify(parsed), schemaValid: true, parsed });
  expect(flags).toContain('A0 reply with no English support');
});
