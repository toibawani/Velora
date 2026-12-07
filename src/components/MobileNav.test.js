import React from 'react';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import MobileNav from './MobileNav';
import { MOBILE_DESTINATIONS } from '../navigation';

const renderNav = () =>
  render(
    <MemoryRouter>
      <MobileNav />
    </MemoryRouter>
  );

test('the bottom bar carries every destination in the registry', () => {
  renderNav();
  const bar = screen.getByRole('navigation', { name: 'Mobile Navigation' });
  const links = within(bar).getAllByRole('link');
  // Home and Me stay as labelled phone targets even though the desktop top
  // nav is only Learn, Minds and Dictionary.
  expect(links).toHaveLength(MOBILE_DESTINATIONS.length);
  MOBILE_DESTINATIONS.forEach((destination) => {
    expect(within(bar).getByRole('link', { name: destination.label })).toBeInTheDocument();
  });
});

test('labels are always visible, not icon-only', () => {
  renderNav();
  MOBILE_DESTINATIONS.forEach((destination) => {
    expect(screen.getByText(destination.label)).toBeInTheDocument();
  });
});

test('every entry draws an icon rather than a text glyph', () => {
  renderNav();
  MOBILE_DESTINATIONS.forEach((destination) => {
    const link = screen.getByRole('link', { name: destination.label });
    expect(link).toContainHTML('<svg');
  });
});
