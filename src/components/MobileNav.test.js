import React from 'react';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import MobileNav from './MobileNav';
import { DESTINATIONS } from '../navigation';

const renderNav = () =>
  render(
    <MemoryRouter>
      <MobileNav />
    </MemoryRouter>
  );

test('the phone bar carries the same five destinations as the sidebar', () => {
  renderNav();
  const bar = screen.getByRole('navigation', { name: 'Mobile Navigation' });
  const links = within(bar).getAllByRole('link');
  expect(links).toHaveLength(5);
  DESTINATIONS.forEach((destination) => {
    expect(within(bar).getByRole('link', { name: destination.label })).toBeInTheDocument();
  });
});

test('labels are always visible, not icon-only', () => {
  renderNav();
  DESTINATIONS.forEach((destination) => {
    expect(screen.getByText(destination.label)).toBeInTheDocument();
  });
});

test('every entry draws an icon rather than a text glyph', () => {
  renderNav();
  DESTINATIONS.forEach((destination) => {
    const link = screen.getByRole('link', { name: destination.label });
    expect(link).toContainHTML('<svg');
  });
});
