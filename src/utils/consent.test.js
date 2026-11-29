import { KEYS } from './storage';
import {
  CONSENT_KEY,
  consentAllowsPurpose,
  consentIsValid,
  forgetConsent,
  markConsentUploaded,
  readConsent,
  recordConsent,
  saveConsent,
} from './consent';
import { NOTICE_PURPOSES, POLICY_VERSION } from '../backend/dpdp';

beforeEach(() => {
  window.localStorage.clear();
});

test('consent is stored behind the shared registry, not under a key of its own', () => {
  expect(CONSENT_KEY).toBe(KEYS.CONSENT);
  recordConsent(['account'], 'en');
  expect(window.localStorage.getItem('velora_consent')).toContain(POLICY_VERSION);
});

test('a record written before a sign-in link is real, complete and not yet uploaded', () => {
  const result = recordConsent(['account'], 'hi');
  expect(result.ok).toBe(true);

  const stored = readConsent();
  expect(stored.uploadedAt).toBeNull();
  expect(stored.locale).toBe('hi');
  expect(consentIsValid()).toBe(true);
  expect(consentAllowsPurpose('account')).toBe(true);
  expect(consentAllowsPurpose('progress-sync')).toBe(false);
});

test('nothing ticked is stored, and is not treated as consent', () => {
  recordConsent([], 'en');
  expect(readConsent()).not.toBeNull();
  expect(consentIsValid()).toBe(false);
});

test('the upload mark is set only when the caller says the write landed', () => {
  const { record } = recordConsent(NOTICE_PURPOSES.map((p) => p.id), 'en');
  const uploaded = markConsentUploaded(record, new Date('2026-11-29T09:00:00Z'));
  expect(uploaded.uploadedAt).toBe('2026-11-29T09:00:00.000Z');
  expect(readConsent().uploadedAt).toBe('2026-11-29T09:00:00.000Z');
});

test('a storage refusal is reported rather than swallowed', () => {
  const spy = jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new DOMException('full', 'QuotaExceededError');
  });
  const result = recordConsent(['account'], 'en');
  spy.mockRestore();

  expect(result.ok).toBe(false);
  expect(result.reason).toBeTruthy();
});

test('forgetting the record leaves no key behind', () => {
  recordConsent(['account'], 'en');
  forgetConsent();
  expect(readConsent()).toBeNull();
});

test('a corrupted value reads as no consent instead of throwing', () => {
  window.localStorage.setItem(KEYS.CONSENT, '{not json');
  expect(readConsent()).toBeNull();
  expect(consentIsValid()).toBe(false);
});

test('saving without consent fields is refused by validation', () => {
  expect(saveConsent({}).ok).toBe(true);
  expect(consentIsValid()).toBe(false);
});
