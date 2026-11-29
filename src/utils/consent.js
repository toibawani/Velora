/**
 * Consent is written here, on this device, before any request that needs it.
 *
 * Why local first: the account is created by a sign-in link, so the email
 * address is processed before a session exists. Recording consent only after
 * sign-in would mean the first processing happened with no record of it. The
 * record is written first, then uploaded on the first signed-in render, and the
 * upload is marked so it is not repeated.
 *
 * The store is the versioned registry, so this key is covered by the backup,
 * the erase-everything control and the privacy page's generated inventory.
 */

import { KEYS, readValue, writeValue, removeValue, FAILURE } from './storage';
import { buildConsentRecord, validateConsentRecord, consentAllows } from '../backend/dpdp';

export const CONSENT_KEY = KEYS.CONSENT;

export const readConsent = () => {
  const record = readValue(CONSENT_KEY, null);
  return record && typeof record === 'object' ? record : null;
};

/** Returns { ok, reason } rather than a bare boolean, so the screen can speak. */
export const saveConsent = (record) => {
  const failure = writeValue(CONSENT_KEY, record);
  if (failure === FAILURE.DISABLED) {
    return { ok: false, reason: 'This browser is not letting VELORA store the consent record.' };
  }
  if (failure === FAILURE.QUOTA) {
    return { ok: false, reason: 'This browser is out of storage, so the consent record was not saved.' };
  }
  if (failure !== FAILURE.NONE) {
    return { ok: false, reason: 'The consent record could not be saved on this device.' };
  }
  return { ok: true, reason: null };
};

/**
 * Record consent at the moment it is given. Returns the same shape as
 * saveConsent, plus the record, because the caller has to show what it stored.
 */
export const recordConsent = (granted, locale) => {
  const record = { ...buildConsentRecord({ granted, locale }), uploadedAt: null };
  const saved = saveConsent(record);
  return { ...saved, record };
};

export const markConsentUploaded = (record, at = new Date()) => {
  const next = { ...record, uploadedAt: at.toISOString() };
  saveConsent(next);
  return next;
};

export const consentIsValid = () => validateConsentRecord(readConsent()).valid;

export const consentAllowsPurpose = (purposeId) => consentAllows(readConsent(), purposeId);

export const forgetConsent = () => removeValue(CONSENT_KEY);
