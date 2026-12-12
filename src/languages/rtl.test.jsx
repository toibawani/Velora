import { render, screen } from '@testing-library/react';
import { findLanguage } from './registry';

test('persian is rtl', () => {
  const lang = findLanguage('persian');
  expect(lang.dir).toBe('rtl');
  render(<div data-testid="rtl-check" dir={lang.dir}>{lang.nativeName}</div>);
  expect(screen.getByTestId('rtl-check')).toHaveAttribute('dir', 'rtl');
});

test('french is ltr', () => {
  const lang = findLanguage('french');
  expect(lang.dir).toBe('ltr');
});