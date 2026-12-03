import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import CommandPalette from './CommandPalette';
import { SCREENS } from '../navigation';

test('opens the command palette and navigates to a destination', () => {
  const onNavigate = jest.fn();
  const onClose = jest.fn();
  render(<CommandPalette isOpen onClose={onClose} onNavigate={onNavigate} />);
  fireEvent.change(screen.getByRole('textbox', { name: 'Search VELORA' }), { target: { value: 'learn' } });
  fireEvent.click(screen.getByRole('option', { name: /Learn/ }));
  expect(onNavigate).toHaveBeenCalledWith('learn');
  expect(onClose).toHaveBeenCalled();
});

test('finds every destination in the registry', () => {
  // The palette listed four destinations while the app had seven screens. Cmd-K
  // is the fastest way to a screen there is one, so this is where a screen
  // nobody remembered to add is hardest to notice.
  const onNavigate = jest.fn();
  render(<CommandPalette isOpen onClose={jest.fn()} onNavigate={onNavigate} />);

  SCREENS.map((screen) => screen.id).forEach((id) => {
    expect(screen.getAllByRole('option', { name: new RegExp(SCREENS.find((s) => s.id === id).label) }).length)
      .toBeGreaterThan(0);
  });
});
