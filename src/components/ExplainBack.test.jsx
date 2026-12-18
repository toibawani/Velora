import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ExplainBack from './ExplainBack';
import { getExplanationFor, getShelf } from '../utils/shelf';

const topic = {
  title: 'A Test Lesson',
  story: 'The [[core idea|idea]] is simple.',
  uncertainty: 'The cause is still debated.',
};

const open = () =>
  render(
    <MemoryRouter>
      <ExplainBack topic={topic} subject="deep-dives" topicId="test-lesson" route="/learn/deep-dives/deep-dives/a-test-lesson" />
    </MemoryRouter>
  );

beforeEach(() => {
  window.localStorage.clear();
});

test('asks one question and hides the model answer until the reader writes', () => {
  open();
  expect(screen.getByRole('heading', { name: /what is the main idea/i })).toBeInTheDocument();
  expect(screen.queryByText('A model answer')).not.toBeInTheDocument();
  expect(screen.getByRole('button', { name: /save and see a model answer/i })).toBeDisabled();
});

test('saves the answer to the shelf and shows the model answer with no grade', () => {
  open();
  fireEvent.change(screen.getByLabelText('Your answer'), {
    target: { value: 'My own explanation of the idea.' },
  });
  fireEvent.click(screen.getByRole('button', { name: /save and see a model answer/i }));

  expect(screen.getByText('A model answer')).toBeInTheDocument();
  expect(screen.getByText(/The core idea is simple/)).toBeInTheDocument();
  expect(screen.getByText(/No grade/)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /in your shelf/i })).toBeInTheDocument();

  const saved = getExplanationFor('deep-dives', 'test-lesson');
  expect(saved.answer).toBe('My own explanation of the idea.');
  expect(getShelf()).toHaveLength(1);
});

test('writing a new answer replaces the old entry for that lesson', () => {
  open();
  fireEvent.change(screen.getByLabelText('Your answer'), { target: { value: 'First answer.' } });
  fireEvent.click(screen.getByRole('button', { name: /save and see a model answer/i }));
  fireEvent.click(screen.getByRole('button', { name: /write a new answer/i }));
  fireEvent.change(screen.getByLabelText('Your answer'), { target: { value: 'Second answer.' } });
  fireEvent.click(screen.getByRole('button', { name: /save new answer/i }));

  expect(getShelf()).toHaveLength(1);
  expect(getExplanationFor('deep-dives', 'test-lesson').answer).toBe('Second answer.');
});
