/**
 * Every practice link opens a page, not a dead end.
 *
 * The practice table is validated against the hub's id lists, which is a check
 * on data, not on the route. A renamed id or a component that is missing from
 * GamePage's map would still pass that check and drop the reader on "That game
 * is not here". This test mounts the real route for every target and fails on
 * that page.
 */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import GamePage from './GamePage';
import { PRACTICE_LINKS } from '../content/practiceLinks';

const openRoute = (gameId) =>
  render(
    <MemoryRouter initialEntries={[`/practice/games/${gameId}`]}>
      <Routes>
        <Route path="/practice/games/:gameId" element={<GamePage />} />
      </Routes>
    </MemoryRouter>
  );

describe('the practice routes', () => {
  const targets = [...new Set(Object.values(PRACTICE_LINKS).map((link) => link.gameId))];

  test('the table has targets to check', () => {
    expect(targets.length).toBeGreaterThan(0);
  });

  test.each(targets)('%s opens a real game or simulation', (gameId) => {
    openRoute(gameId);
    expect(screen.queryByText(/that game is not here/i)).not.toBeInTheDocument();
  });

  test('an unknown id still gets the honest not-here page', () => {
    openRoute('no-such-game');
    expect(screen.getByText(/that game is not here/i)).toBeInTheDocument();
  });
});
