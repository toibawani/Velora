import { render, screen } from '@testing-library/react';
import React from 'react';
import Privacy from './Privacy';
import { NOTICE_PURPOSES } from '../backend/dpdp';
import { KEYS, KEY_PREFIX } from '../utils/storage';

/**
 * The privacy page makes two promises in its own copy that a reader cannot
 * check by reading: that its inventory is generated from the key registry, and
 * that its purposes come from the same module the account form renders. These
 * tests hold the page to both, so a new localStorage key or a new consent
 * purpose cannot be added while the disclosure silently stays behind.
 */

const registryKeys = Object.values(KEYS).filter(
  (value) => typeof value === 'string' && value !== KEY_PREFIX && !value.endsWith('PREFIX'),
);

beforeEach(() => {
  delete process.env.REACT_APP_GRIEVANCE_EMAIL;
});

test('lists every key the app can write to localStorage', () => {
  render(<Privacy setScreen={() => {}} />);
  expect(registryKeys.length).toBeGreaterThan(0);
  registryKeys.forEach((key) => {
    expect(screen.getByText(key)).toBeInTheDocument();
  });
});

test('renders every consent purpose with its data, reason and retention', () => {
  render(<Privacy setScreen={() => {}} />);
  NOTICE_PURPOSES.forEach((purpose) => {
    expect(screen.getByText(purpose.label.en)).toBeInTheDocument();
    expect(screen.getByText(purpose.purpose.en, { exact: false })).toBeInTheDocument();
    expect(screen.getByText(purpose.retention.en, { exact: false })).toBeInTheDocument();
  });
});

test('marks the required purpose and says the rest default to off', () => {
  render(<Privacy setScreen={() => {}} />);
  expect(screen.getByText(/\(required for an account\)/)).toBeInTheDocument();
  expect(screen.getAllByText(/\(optional, unticked by default\)/).length).toBe(
    NOTICE_PURPOSES.filter((purpose) => !purpose.required).length,
  );
});

test('shows no grievance address when none is configured', () => {
  render(<Privacy setScreen={() => {}} />);
  expect(screen.getByText(/No grievance address is configured/)).toBeInTheDocument();
  expect(screen.queryByRole('link')).toBeNull();
});

test('shows the configured grievance address when one is set', () => {
  process.env.REACT_APP_GRIEVANCE_EMAIL = 'grievance@example.org';
  render(<Privacy setScreen={() => {}} />);
  expect(screen.getByRole('link', { name: 'grievance@example.org' })).toHaveAttribute(
    'href',
    'mailto:grievance@example.org',
  );
});

test('says there is no dormant-account sweep rather than implying one', () => {
  render(<Privacy setScreen={() => {}} />);
  expect(screen.getByText(/There is no dormant-account sweep/)).toBeInTheDocument();
  expect(screen.queryByText(/24 months after your last sign-in/)).toBeNull();
});
