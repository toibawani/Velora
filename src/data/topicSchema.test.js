import { topicSchema, topicState, liveTopics, needsSource } from './topicSchema';

const base = {
  id: 'black-holes',
  title: 'Black holes',
  field: 'science',
  body: 'x'.repeat(220),
  sources: [{ title: 'Event Horizon Telescope Collaboration, First M87 results', url: 'https://example.org/paper' }],
  status: 'reviewed',
  lastReviewed: '2026-12-05',
};

test('a reviewed, sourced topic is live', () => {
  expect(topicState(base)).toMatchObject({ live: true, reason: null });
});

test('a draft is never live, even when it validates', () => {
  expect(topicSchema.safeParse({ ...base, status: 'draft' }).success).toBe(true);
  expect(topicState({ ...base, status: 'draft' }).live).toBe(false);
});

test('a reviewed topic with no source is not live', () => {
  expect(topicState({ ...base, sources: [] }).live).toBe(false);
});

test('a reviewed topic with no review date is not live', () => {
  const { lastReviewed, ...withoutDate } = base;
  expect(lastReviewed).toBe('2026-12-05');
  expect(topicState(withoutDate).live).toBe(false);
});

test('liveTopics drops the bad rows and keeps the good ones', () => {
  const rows = [base, { ...base, id: 'x', sources: [] }, { ...base, id: 'y', status: 'draft' }];
  expect(liveTopics(rows).map((topic) => topic.id)).toEqual(['black-holes']);
});

test('a placeholder source is labelled rather than counted as a citation', () => {
  expect(needsSource({ title: 'Needs source' })).toBe(true);
  expect(needsSource({ title: 'A real work', note: 'needs source, not yet checked' })).toBe(true);
  expect(needsSource({ title: 'A real work' })).toBe(false);
});
