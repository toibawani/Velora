/**
 * A planned topic cannot be read, so it must not sit in a progress total.
 *
 * No shipped module currently mixes written lessons with stubs, so the real
 * curriculum cannot exercise this path. The fixture here is the smallest
 * module that does: one written lesson and one planned title. Before the fix
 * the readout said "1 of 2" and the bar could never reach 100%.
 */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { recordStudySession } from '../utils/analyticsStorage';

jest.mock('../components/LessonReader', () => () => <div data-testid="reader" />);
jest.mock('../data/curriculum', () => ({
  CURRICULUM: {
    physics: {
      id: 'physics',
      name: 'Fixture',
      modules: [
        {
          title: 'Mixed module',
          topics: [
            {
              id: 'written',
              title: 'Written lesson',
              story: 'A story long enough to open.',
              sections: [{ heading: 'One idea', body: 'Body.' }],
              uncertainty: 'Some of this is uncertain.',
              career: 'People who read this work in the field.',
            },
            { id: 'planned', title: 'Planned lesson' },
          ],
        },
      ],
    },
  },
  getTopic: () => null,
}));

// Imported after the mock so Learn reads the fixture, not the real curriculum.
const Learn = require('./Learn').default;

beforeEach(() => {
  localStorage.clear();
});

test('a planned topic is not counted in a module progress total', () => {
  recordStudySession('Written lesson', 5, 'physics');

  render(
    <Learn
      setScreen={jest.fn()}
      selectedSubject="physics"
      setSelectedSubject={jest.fn()}
      initialView="overview"
      setInitialView={jest.fn()}
    />
  );

  expect(screen.getByText('1 of 1 topics logged')).toBeInTheDocument();
  expect(screen.getByText('100%', { selector: '.progress-text' })).toBeInTheDocument();
});
