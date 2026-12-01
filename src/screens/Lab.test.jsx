import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Lab from './Lab';

/*
 * The Relativity Lab used to be a card in the games grid, so Play was a second
 * door into a laboratory. It is opened from the Simulate screen now, and these
 * tests are the contract that keeps it reachable there rather than reaching it
 * through the games room again.
 */
describe('the Simulate screen', () => {
  test('opens the Relativity Lab from inside the laboratory', () => {
    render(<Lab setScreen={() => {}} />);

    fireEvent.click(screen.getByRole('button', { name: /open the relativity lab/i }));

    expect(screen.getByTestId('relativity-lab')).toBeInTheDocument();
  });

  test('returns to the experiments from the relativity lab', () => {
    render(<Lab setScreen={() => {}} />);

    fireEvent.click(screen.getByRole('button', { name: /open the relativity lab/i }));
    fireEvent.click(screen.getByRole('button', { name: /back to the lab/i }));

    expect(screen.getByRole('heading', { name: 'The Lab' })).toBeInTheDocument();
    expect(screen.queryByTestId('relativity-lab')).toBeNull();
  });

  test('the experiments go back to the atlas, not to the games room', () => {
    const setScreen = jest.fn();
    render(<Lab setScreen={setScreen} />);

    fireEvent.click(screen.getByRole('button', { name: /back to the atlas/i }));

    expect(setScreen).toHaveBeenCalledWith('universe');
  });

  /*
   * The five mechanics experiments used to open from a card in Learn's physics
   * page, which made Learn a second door to a laboratory. Learn no longer
   * imports them, and this is the contract that keeps them reachable here.
   */
  test('opens the mechanics lab from inside the laboratory', () => {
    render(<Lab setScreen={() => {}} />);

    fireEvent.click(screen.getByRole('button', { name: /open the mechanics lab/i }));

    expect(screen.getByRole('heading', { name: /five experiments you can disturb/i })).toBeInTheDocument();
  });

  test('returns to the experiments from the mechanics lab', () => {
    render(<Lab setScreen={() => {}} />);

    fireEvent.click(screen.getByRole('button', { name: /open the mechanics lab/i }));
    fireEvent.click(screen.getByRole('button', { name: /back to the lab/i }));

    expect(screen.getByRole('heading', { name: 'The Lab' })).toBeInTheDocument();
  });
});
