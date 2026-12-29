import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import BrainArcade from './BrainArcade';

describe('Brain Arcade', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-01-01T12:00:00Z'));
    window.localStorage.clear();
  });

  afterEach(() => {
    act(() => jest.runOnlyPendingTimers());
    jest.useRealTimers();
  });

  const finishTimerRound = () => {
    fireEvent.click(screen.getByRole('button', { name: /start 30 seconds/i }));
    act(() => jest.advanceTimersByTime(30500));
  };

  test('Colour Clash shows a result screen even with a score of zero', () => {
    render(<BrainArcade />);
    fireEvent.click(screen.getByRole('tab', { name: /colour clash/i }));
    finishTimerRound();

    // A zero score used to fall back to the intro as if no round had started.
    expect(screen.getByTestId('arcade-end')).toBeInTheDocument();
    expect(screen.getByText(/round over/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /play again/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /play again/i }));
    expect(screen.queryByTestId('arcade-end')).not.toBeInTheDocument();
    expect(screen.getByText(/30s/)).toBeInTheDocument();
  });

  test('Odd One Out shows a result screen even with a score of zero', () => {
    render(<BrainArcade />);
    fireEvent.click(screen.getByRole('tab', { name: /odd one out/i }));
    finishTimerRound();

    expect(screen.getByTestId('arcade-end')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /play again/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /play again/i }));
    expect(screen.queryByTestId('arcade-end')).not.toBeInTheDocument();
  });

  test('Odd One Out scores ten points for the turned tile and records the best', () => {
    render(<BrainArcade />);
    fireEvent.click(screen.getByRole('tab', { name: /odd one out/i }));
    fireEvent.click(screen.getByRole('button', { name: /start 30 seconds/i }));

    const odd = screen
      .getAllByRole('button', { name: /^Tile \d+$/ })
      .find((button) => button.classList.contains('is-odd'));
    expect(odd).toBeTruthy();
    fireEvent.click(odd);
    expect(screen.getByText('Score 10')).toBeInTheDocument();
    expect(screen.getByText('+10')).toBeInTheDocument();

    act(() => jest.advanceTimersByTime(30500));
    expect(screen.getByTestId('arcade-end').textContent).toContain('10');
    const stored = JSON.parse(window.localStorage.getItem('velora_game_results'));
    expect(stored.data['arcade-blitz']).toMatchObject({ best: 10, lastScore: 10, plays: 1 });
  });
});
