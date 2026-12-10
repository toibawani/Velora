/**
 * Every subject in the curriculum must open, not just the five original ones.
 *
 * The Learn overview builds its header icon from a hand-written map, so a
 * subject added to CURRICULUM without an icon renders <undefined /> and React
 * throws. That is a crash only the screen can show: the lessons are valid data,
 * the resolver finds them, and the page is still gone. Literature, Political
 * Science and Geography arrived without full coverage in that map, so this test
 * opens each of the real curricula and asserts the heading appears.
 *
 * It uses the real CURRICULUM deliberately. A fixture would test the fixture.
 */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { CURRICULUM } from '../data/curriculum';
import Learn from './Learn';

jest.mock('../components/LessonReader', () => () => <div data-testid="reader" />);

beforeEach(() => {
  localStorage.clear();
});

const open = (subject) =>
  render(
    <Learn
      setScreen={jest.fn()}
      selectedSubject={subject}
      setSelectedSubject={jest.fn()}
      initialView="overview"
      setInitialView={jest.fn()}
    />
  );

describe('the Learn overview opens every subject in the curriculum', () => {
  Object.keys(CURRICULUM).forEach((subject) => {
    test(`${subject} renders its own name as the heading`, () => {
      open(subject);
      expect(
        screen.getByRole('heading', { level: 1, name: new RegExp(CURRICULUM[subject].name, 'i') })
      ).toBeInTheDocument();
    });
  });

  test('the three newest subjects each list at least one readable lesson', () => {
    ['literature', 'political-science', 'geography'].forEach((subject) => {
      const readable = CURRICULUM[subject].modules
        .flatMap((module) => module.topics)
        .filter((topic) => topic.sections && topic.sections.length > 0);
      expect({ subject, readable: readable.length }).toEqual({
        subject,
        readable: expect.any(Number),
      });
      expect(readable.length).toBeGreaterThan(0);
    });
  });
});
