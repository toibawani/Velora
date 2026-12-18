import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Shelf from './Shelf';
import { saveExplanation } from '../utils/shelf';

beforeEach(() => {
  window.localStorage.clear();
});

test('shows the empty shelf before anything is explained', () => {
  render(
    <MemoryRouter>
      <Shelf />
    </MemoryRouter>
  );
  expect(screen.getByRole('heading', { name: 'Things you can explain' })).toBeInTheDocument();
  expect(screen.getByText(/Nothing here yet/i)).toBeInTheDocument();
});

test('lists a saved explanation, links back to the lesson, and can remove it', () => {
  saveExplanation({
    subject: 'deep-dives',
    topicId: 'test-lesson',
    title: 'A Test Lesson',
    route: '/learn/deep-dives/deep-dives/a-test-lesson',
    question: 'What is the main idea?',
    model: 'The model answer.',
    answer: 'My own explanation.',
  });

  render(
    <MemoryRouter>
      <Shelf />
    </MemoryRouter>
  );

  expect(screen.getByRole('link', { name: 'A Test Lesson' })).toBeInTheDocument();
  expect(screen.getByText('My own explanation.')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Remove' }));
  expect(screen.getByText(/Nothing here yet/i)).toBeInTheDocument();
});
