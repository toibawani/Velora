import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import ErrorBoundary from './ErrorBoundary';

function ProblemChild() {
  throw new Error('Test crash');
}

test('renders fallback UI when child component throws', () => {
  // Suppress console.error in test output
  const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
  
  render(
    <ErrorBoundary>
      <ProblemChild />
    </ErrorBoundary>
  );

  expect(screen.getByText('Something went wrong')).toBeInTheDocument();
  expect(screen.getByText('Try again')).toBeInTheDocument();
  expect(screen.getByText('Refresh without clearing data')).toBeInTheDocument();
  expect(screen.getByText('Refresh Page')).toBeInTheDocument();

  spy.mockRestore();
});

test('Try again remounts the children after a crash', () => {
  const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
  let shouldThrow = true;
  function Flaky() {
    if (shouldThrow) throw new Error('Test crash');
    return <div>Recovered content</div>;
  }
  render(
    <ErrorBoundary>
      <Flaky />
    </ErrorBoundary>
  );
  expect(screen.getByText('Something went wrong')).toBeInTheDocument();
  shouldThrow = false;
  fireEvent.click(screen.getByText('Try again'));
  expect(screen.getByText('Recovered content')).toBeInTheDocument();
  spy.mockRestore();
});

test('the fallback does not show a stack trace', () => {
  const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
  render(
    <ErrorBoundary>
      <ProblemChild />
    </ErrorBoundary>
  );
  expect(screen.queryByText(/Test crash/)).not.toBeInTheDocument();
  expect(screen.queryByText(/componentStack/i)).not.toBeInTheDocument();
  spy.mockRestore();
});

test('renders children normally when there is no error', () => {
  render(
    <ErrorBoundary>
      <div>Safe child content</div>
    </ErrorBoundary>
  );

  expect(screen.getByText('Safe child content')).toBeInTheDocument();
});
