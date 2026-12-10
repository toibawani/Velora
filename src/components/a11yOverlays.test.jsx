import React from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { MemoryRouter } from 'react-router-dom';
import CommandPalette from './CommandPalette';
import KeyboardHelp from './KeyboardHelp';
import MobileNav from './MobileNav';
import UniverseBuilder from './UniverseBuilder';
import { MOBILE_DESTINATIONS } from '../navigation';

/*
 * A modal the keyboard cannot leave is a trap the user can only escape by
 * guessing. Tab has to stay inside the dialog while it is open.
 *
 * These tests used to collect document.activeElement after every Tab and ask
 * whether it had a given class somewhere above it. They also tabbed fewer times
 * than some of the dialogs have controls, so the loop never reached the end of
 * a dialog and never tested the boundary it was named after.
 *
 * Focus the last control, press Tab, and the trap has to hand focus back to the
 * first one. That is the same claim stated as a fact about two named elements.
 */
const expectTabWraps = async (dialogName, firstControl, lastControl) => {
  const dialog = screen.getByRole('dialog', { name: dialogName });
  const last = lastControl || within(dialog).getAllByRole('button').slice(-1)[0];

  last.focus();
  expect(last).toHaveFocus();
  await userEvent.tab();
  expect(firstControl).toHaveFocus();
};

/* CommandPalette navigates with useNavigate, so it needs a router even when the
   test only reads its markup. Without one the hook throws and the failure looks
   like an accessibility bug rather than a missing harness. */
const renderPalette = () =>
  render(
    <MemoryRouter>
      <CommandPalette isOpen onClose={() => {}} onNavigate={() => {}} />
    </MemoryRouter>
  );

describe('command palette', () => {
  test('has no detectable axe violations when open', async () => {
    const { container } = renderPalette();
    expect((await axe(container)).violations).toEqual([]);
  });

  test('puts the keyboard in the search field on open', async () => {
    renderPalette();
    // The dialog and the field inside it share a name, so ask for the field by
    // role rather than by label text.
    const input = screen.getByRole('combobox');
    expect(input).toHaveFocus();
    await userEvent.type(input, 'x');
    // Typing only lands in the field if it already had focus.
    expect(input).toHaveValue('x');
  });

  test('keeps Tab inside the dialog', async () => {
    renderPalette();
    const dialog = screen.getByRole('dialog', { name: /search velora/i });
    await expectTabWraps(
      /search velora/i,
      screen.getByRole('combobox'),
      within(dialog).getAllByRole('option').slice(-1)[0]
    );
  });
});

describe('keyboard help', () => {
  test('has no detectable axe violations when open', async () => {
    const { container } = render(<KeyboardHelp isOpen onClose={() => {}} />);
    expect((await axe(container)).violations).toEqual([]);
  });

  test('keeps Tab inside the dialog', async () => {
    render(<KeyboardHelp isOpen onClose={() => {}} />);
    const dialog = screen.getByRole('dialog', { name: 'Move through VELORA' });
    await expectTabWraps('Move through VELORA', within(dialog).getByRole('button', { name: 'Close keyboard help' }));
  });
});

describe('mobile bottom bar', () => {
  // The drawer is gone: under 768px the five destinations are always visible
  // along the bottom, so there is no open/close state to trap focus in and the
  // thing worth testing is that every label is reachable and readable.
  test('shows every destination with its label', async () => {
    const { container } = render(
      <MemoryRouter>
        <MobileNav currentScreen="home" setScreen={() => {}} onLogout={() => {}} />
      </MemoryRouter>
    );
    const bar = screen.getByRole('navigation', { name: /mobile navigation/i });
    expect(within(bar).getAllByRole('link')).toHaveLength(MOBILE_DESTINATIONS.length);
    MOBILE_DESTINATIONS.forEach((screen) => {
      expect(within(bar).getByRole('link', { name: new RegExp(`^${screen.label}$`, 'i') })).toBeVisible();
    });
    expect((await axe(container)).violations).toEqual([]);
  });
});

describe('universe builder overlays', () => {
  test('has no detectable axe violations on the add-concept dialog', async () => {
    render(<UniverseBuilder />);
    await userEvent.click(screen.getByRole('button', { name: /add concept/i }));
    const dialog = screen.getByRole('dialog', { name: /add concept to knowledge universe/i });
    expect((await axe(dialog)).violations).toEqual([]);
  });

  test('keeps Tab inside the add-concept dialog', async () => {
    render(<UniverseBuilder />);
    await userEvent.click(screen.getByRole('button', { name: /add concept/i }));
    const dialog = screen.getByRole('dialog', { name: /add concept to knowledge universe/i });
    await expectTabWraps(
      /add concept to knowledge universe/i,
      within(dialog).getByRole('button', { name: /close the add concept dialog/i })
    );
  });
});
