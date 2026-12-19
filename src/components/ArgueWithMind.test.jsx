import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ArgueWithMind from './ArgueWithMind';
import { saveExplanation } from '../utils/shelf';

beforeEach(() => {
  window.localStorage.clear();
});

const open = () =>
  render(
    <MemoryRouter>
      <ArgueWithMind
        subject="deep-dives"
        topicId="a-test-lesson"
        route="/learn/deep-dives/deep-dives/a-test-lesson"
      />
    </MemoryRouter>
  );

test('lists live Minds with the lesson in the link', () => {
  open();
  expect(screen.getByRole('heading', { name: /take this lesson to a thinker/i })).toBeInTheDocument();
  const link = screen.getByRole('link', { name: /Plato/ });
  expect(link.getAttribute('href')).toBe(
    '/minds/plato?lesson=deep-dives%3Aa-test-lesson&route=%2Flearn%2Fdeep-dives%2Fdeep-dives%2Fa-test-lesson'
  );
  expect(screen.getByText(/No grade, no score/i)).toBeInTheDocument();
  expect(screen.queryByText(/saved answer goes with you/i)).not.toBeInTheDocument();
});

test('says the saved answer travels with the reader', () => {
  saveExplanation({
    subject: 'deep-dives',
    topicId: 'a-test-lesson',
    title: 'A Test Lesson',
    question: 'What is the main idea?',
    answer: 'My answer.',
  });
  open();
  expect(screen.getByText(/saved answer goes with you/i)).toBeInTheDocument();
});
