import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import CommandPalette from './CommandPalette';
import { SCREENS } from '../navigation';

const renderPalette = (props = {}) =>
  render(
    <MemoryRouter>
      <CommandPalette isOpen onClose={jest.fn()} {...props} />
    </MemoryRouter>
  );

test('opens the command palette and navigates to a destination', () => {
  const onNavigate = jest.fn();
  const onClose = jest.fn();
  renderPalette({ onNavigate, onClose });
  fireEvent.change(screen.getByRole('combobox', { name: 'Search Velora' }), { target: { value: 'learn' } });
  fireEvent.click(screen.getByRole('option', { name: /^Learn/ }));
  expect(onNavigate).toHaveBeenCalledWith('learn');
  expect(onClose).toHaveBeenCalled();
});

test('lists every destination before a query is typed', () => {
  renderPalette();
  SCREENS.forEach((destination) => {
    expect(screen.getAllByRole('option', { name: new RegExp(destination.label) }).length).toBeGreaterThan(0);
  });
});
