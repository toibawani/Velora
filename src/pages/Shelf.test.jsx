import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Shelf from './Shelf';
import { saveExplanation, getExplanationFor, getShelf } from '../utils/shelf';
import { seedDue } from '../testUtils/explainReviewFixtures';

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
  expect(screen.getByText(/explain again: tomorrow/i)).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Remove' }));
  expect(screen.getByText(/Nothing here yet/i)).toBeInTheDocument();
});

test('a saved explanation is not asked back on the same day', () => {
  saveExplanation({
    subject: 'deep-dives',
    topicId: 'test-lesson',
    title: 'A Test Lesson',
    question: 'What is the main idea?',
    model: 'The model answer.',
    answer: 'My own explanation.',
  });

  render(
    <MemoryRouter>
      <Shelf />
    </MemoryRouter>
  );

  expect(screen.queryByRole('heading', { name: /from memory/i })).not.toBeInTheDocument();
});

test('a due explanation returns as a recall question, not a definition card', () => {
  seedDue();

  render(
    <MemoryRouter>
      <Shelf />
    </MemoryRouter>
  );

  expect(
    screen.getByRole('heading', {
      name: 'From memory: what is the main idea of “A Test Lesson”, and what is still unsettled about it?',
    })
  ).toBeInTheDocument();
  expect(screen.queryByText(/definition/i)).not.toBeInTheDocument();
  expect(screen.queryByRole('radio')).not.toBeInTheDocument();
  expect(screen.getByRole('button', { name: /save and compare/i })).toBeDisabled();
});

test('writing the idea again shows both answers and the model with no grade', () => {
  const entry = seedDue();

  render(
    <MemoryRouter>
      <Shelf />
    </MemoryRouter>
  );

  fireEvent.change(screen.getByLabelText('Your new answer'), {
    target: { value: 'The idea again, from memory.' },
  });
  fireEvent.click(screen.getByRole('button', { name: /save and compare/i }));

  expect(screen.getByText('Your earlier answer')).toBeInTheDocument();
  expect(screen.getByText('My first answer.')).toBeInTheDocument();
  expect(screen.getByText('Your answer now')).toBeInTheDocument();
  expect(screen.getAllByText('The idea again, from memory.').length).toBeGreaterThan(0);
  expect(screen.getByText('A model answer')).toBeInTheDocument();
  expect(screen.getAllByText('The model answer.').length).toBeGreaterThan(0);
  expect(screen.getAllByText(/No grade/i).length).toBeGreaterThan(0);
  expect(screen.getByText(/Notice what you kept/i)).toBeInTheDocument();
  expect(screen.queryByText(/\bscore of\b|\d+\s*\/\s*\d+|wrong|correct/i)).not.toBeInTheDocument();

  const saved = getExplanationFor('deep-dives', entry.topicId);
  expect(saved.answer).toBe('The idea again, from memory.');
  expect(saved.reviewCount).toBe(1);
  expect(getShelf()).toHaveLength(1);

  fireEvent.click(screen.getByRole('button', { name: /done for now/i }));
  expect(screen.queryByRole('heading', { name: /from memory/i })).not.toBeInTheDocument();
  expect(screen.getByText(/Explain again: in 4 days/i)).toBeInTheDocument();
});

test('Not today moves a due explanation back a day without counting a return', () => {
  const entry = seedDue();

  render(
    <MemoryRouter>
      <Shelf />
    </MemoryRouter>
  );

  fireEvent.click(screen.getByRole('button', { name: 'Not today' }));

  expect(screen.queryByRole('heading', { name: /from memory/i })).not.toBeInTheDocument();
  const saved = getExplanationFor('deep-dives', entry.topicId);
  expect(saved.reviewCount).toBe(0);
  expect(getShelf()).toHaveLength(1);
  expect(screen.getByText(/Explain again: tomorrow/i)).toBeInTheDocument();
});
