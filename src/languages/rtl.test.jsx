import { render, screen } from '@testing-library/react';
import { findLanguage } from './registry';

test('persian is rtl', () => {
  const lang = findLanguage('persian');
  expect(lang.dir).toBe('rtl');
  const { container } = render(<div dir={lang.dir}>{lang.nativeName}</div>);
  expect(container.firstChild).toHaveAttribute('dir', 'rtl');
});

test('french is ltr', () => {
  const lang = findLanguage('french');
  expect(lang.dir).toBe('ltr');
});