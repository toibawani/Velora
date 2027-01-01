/**
 * Every lesson a reader can open must render. A single misplaced object in the
 * data takes the whole page down, and no count or schema check notices.
 */
import { render, cleanup } from '@testing-library/react';
import LessonReader from './components/LessonReader';
import { CURRICULUM } from './data/curriculum';

const lessons = Object.entries(CURRICULUM).flatMap(([subject, course]) =>
  course.modules.flatMap((module) =>
    module.topics.filter((topic) => topic.sections?.length).map((topic) => ({ subject, topic }))
  )
);

test('every visible lesson renders without throwing', () => {
  jest.spyOn(console, 'error').mockImplementation(() => {});
  const broken = [];
  lessons.forEach(({ subject, topic }) => {
    try {
      render(<LessonReader topic={topic} subject={subject} onBack={() => {}} showToast={() => {}} />);
    } catch (error) {
      broken.push(`${subject}/${topic.id}: ${error.message.slice(0, 120)}`);
    }
    cleanup();
    localStorage.clear();
  });
  expect(lessons.length).toBeGreaterThan(400);
  expect(broken).toEqual([]);
}, 240000);
