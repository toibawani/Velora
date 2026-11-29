/**
 * The client half of the DPDP Act 2023 / DPDP Rules 2025 policy layer.
 *
 * Everything here is a pure function over plain objects, so the rules can be
 * tested without a browser, a session or a database. The rules implemented are
 * the ones the Act and the Rules actually name:
 *
 *  - s.5 / Rule 3: the consent notice is itemised — what data, which purpose,
 *    how long it is kept — and it must be readable on its own, before consent
 *    is asked. So the notice lives here as data, not as prose on a screen, and
 *    the account form renders it rather than paraphrasing it.
 *  - s.6(4): consent can be withdrawn as easily as it was given. Withdrawal is
 *    a first-class operation on a consent record, not a support request.
 *  - s.8(6) / Rule 7: a personal-data breach is intimated to the Board without
 *    delay and in more detail within 72 hours, and to each affected Data
 *    Principal without delay, with five named contents. `breachReport` and
 *    `breachPrincipalNotice` model both and refuse to call a report complete
 *    when a required field is missing.
 *  - s.12 and s.13: access, correction, erasure and grievance. The erasure flow
 *    is a grace period plus an audit record that holds no personal data.
 *
 * WHAT THIS FILE DOES NOT DO
 * --------------------------
 * It does not invent a grievance address, a company or a Data Protection
 * Officer. Those are configuration, and when they are unset the screens say so
 * instead of printing a placeholder that looks real.
 *
 * Rule 7's obligations commence in stages; check the commencement notification
 * in force on the date you launch before treating the deadline constants here
 * as the only clock that applies.
 */

export const POLICY_VERSION = '2026-11-29';
export const POLICY_UPDATED = '29 November 2026';

/** Days between a deletion request and the data actually going. */
export const GRACE_PERIOD_DAYS = 14;

/** What a person types to confirm erasure. Checked, never assumed. */
export const DELETION_PHRASE = 'delete my account';

/** Rule 7(2)(b): the detailed intimation to the Board. */
export const BOARD_SECOND_INTIMATION_HOURS = 72;

export const CONSENT_LOCALES = ['en', 'hi'];
export const DEFAULT_LOCALE = 'en';

/**
 * The itemised consent notice. One entry per purpose.
 *
 * `required` marks the purpose without which the account cannot exist at all.
 * Everything else must default to off, because a pre-ticked box is not consent.
 */
export const NOTICE_PURPOSES = [
  {
    id: 'account',
    required: true,
    label: { en: 'Account and sign-in', hi: 'खाता और साइन-इन' },
    data: {
      en: ['Email address', 'Date and time you signed in'],
      hi: ['ईमेल पता', 'साइन-इन की तारीख और समय'],
    },
    purpose: {
      en: 'To send you a sign-in link, recognise you when you return, and answer a request about your own data.',
      hi: 'आपको साइन-इन लिंक भेजने, आपकी वापसी पर आपको पहचानने और आपके अपने डेटा से जुड़े अनुरोध का उत्तर देने के लिए।',
    },
    // Deliberately not "24 months after your last sign-in": no function here
    // purges a dormant account, and a notice must describe the retention that
    // exists rather than the one that would be nice. Erasure is the only end
    // date, and it is the one the code enforces.
    retention: {
      en: 'Until you delete your account. Erasure takes 14 days; the sign-in record is removed by the operator as part of it.',
      hi: 'जब तक आप अपना खाता नहीं हटाते। मिटाने में 14 दिन लगते हैं; साइन-इन रिकॉर्ड संचालक उसी प्रक्रिया में हटाता है।',
    },
  },
  {
    id: 'progress-sync',
    required: false,
    label: { en: 'Progress across devices', hi: 'उपकरणों के बीच प्रगति' },
    data: {
      en: ['Topic id', 'What you did (lesson read, game completed, entry opened)', 'Calendar day'],
      hi: ['विषय आईडी', 'आपने क्या किया (पाठ पढ़ा, खेल पूरा किया, प्रविष्टि खोली)', 'कैलेंडर दिन'],
    },
    purpose: {
      en: 'To show the same progress on another device that signs in with the same address.',
      hi: 'उसी पते से साइन-इन करने वाले दूसरे उपकरण पर वही प्रगति दिखाने के लिए।',
    },
    retention: {
      en: 'Until you withdraw this consent or delete your account.',
      hi: 'जब तक आप यह सहमति वापस नहीं लेते या अपना खाता नहीं हटाते।',
    },
  },
  {
    id: 'explanation-submission',
    required: false,
    label: { en: 'Submitting an explanation for review', hi: 'समीक्षा के लिए व्याख्या भेजना' },
    data: {
      en: ['The explanation you wrote', 'The topic it belongs to', 'The date you submitted it'],
      hi: ['आपके द्वारा लिखी व्याख्या', 'संबंधित विषय', 'जमा करने की तारीख'],
    },
    purpose: {
      en: 'To review what you wrote before any other reader can see it. Your email address is never shown with it.',
      hi: 'किसी अन्य पाठक के देखने से पहले आपकी लिखी बात की समीक्षा करने के लिए। आपका ईमेल पता इसके साथ कभी नहीं दिखाया जाता।',
    },
    retention: {
      en: 'Until you delete your account. An approved explanation is shown without your address.',
      hi: 'जब तक आप अपना खाता नहीं हटाते। स्वीकृत व्याख्या आपके पते के बिना दिखाई जाती है।',
    },
  },
];

export const purposeById = (id) => NOTICE_PURPOSES.find((purpose) => purpose.id === id) || null;

export const requiredPurposeIds = () =>
  NOTICE_PURPOSES.filter((purpose) => purpose.required).map((purpose) => purpose.id);

export const optionalPurposeIds = () =>
  NOTICE_PURPOSES.filter((purpose) => !purpose.required).map((purpose) => purpose.id);

/** The four rights the app offers in the account screen, in plain words. */
export const DATA_RIGHTS = [
  {
    id: 'access',
    label: 'See everything held about you',
    detail: 'Settings → Account → Download my data returns one file with every row the account holds.',
  },
  {
    id: 'correction',
    label: 'Correct it',
    detail: 'A display name can be changed in Settings. Anything else is corrected by deleting the row and writing a new one.',
  },
  {
    id: 'erasure',
    label: 'Delete it',
    detail: `Settings → Account → Delete my account. The rows go after ${GRACE_PERIOD_DAYS} days, and a record with no personal data is kept to show the deletion happened.`,
  },
  {
    id: 'grievance',
    label: 'Complain',
    detail: 'Write to the grievance contact below. If the answer does not resolve it, a complaint can be made to the Data Protection Board of India.',
  },
];

/**
 * The grievance contact, when the deployment has set one.
 *
 * Deliberately blank by default. A made-up address is worse than a visible gap:
 * it looks like a route that exists.
 */
export const grievanceContact = () => {
  const configured = process.env.REACT_APP_GRIEVANCE_EMAIL;
  return typeof configured === 'string' && configured.trim() ? configured.trim() : null;
};

const toDate = (value) => {
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value;
  if (typeof value === 'number') {
    const fromNumber = new Date(value);
    return Number.isNaN(fromNumber.getTime()) ? null : fromNumber;
  }
  if (typeof value === 'string' && value.trim()) {
    const fromString = new Date(value);
    return Number.isNaN(fromString.getTime()) ? null : fromString;
  }
  return null;
};

const toIso = (value) => {
  const date = toDate(value);
  return date ? date.toISOString() : null;
};

const isNonEmpty = (value) => typeof value === 'string' && value.trim().length > 0;

/**
 * A consent record, in the shape it is stored in and uploaded as.
 *
 * `purposes` always lists every purpose, granted or not, so a later reader can
 * see what was refused as well as what was accepted. That distinction is the
 * difference between a record and a receipt.
 */
export function buildConsentRecord({ granted = [], locale = DEFAULT_LOCALE, at = new Date() } = {}) {
  const grantedIds = Array.isArray(granted) ? granted.filter((id) => purposeById(id)) : [];
  return {
    policyVersion: POLICY_VERSION,
    locale: CONSENT_LOCALES.includes(locale) ? locale : DEFAULT_LOCALE,
    recordedAt: toIso(at),
    purposes: NOTICE_PURPOSES.map((purpose) => ({
      id: purpose.id,
      granted: grantedIds.includes(purpose.id),
    })),
  };
}

/** Which required purposes a record is missing. Empty means valid. */
export function missingConsent(record) {
  if (!record || !Array.isArray(record.purposes)) return requiredPurposeIds();
  return requiredPurposeIds().filter(
    (id) => !record.purposes.some((purpose) => purpose.id === id && purpose.granted === true),
  );
}

export function validateConsentRecord(record) {
  if (!record || typeof record !== 'object') {
    return { valid: false, missing: requiredPurposeIds(), reason: 'no record' };
  }
  if (record.policyVersion !== POLICY_VERSION) {
    return { valid: false, missing: requiredPurposeIds(), reason: 'stale policy version' };
  }
  if (!toDate(record.recordedAt)) {
    return { valid: false, missing: requiredPurposeIds(), reason: 'no timestamp' };
  }
  if (!CONSENT_LOCALES.includes(record.locale)) {
    return { valid: false, missing: requiredPurposeIds(), reason: 'unknown locale' };
  }
  const unknown = (record.purposes || []).filter((purpose) => !purposeById(purpose.id));
  if (unknown.length) {
    return { valid: false, missing: requiredPurposeIds(), reason: 'unknown purpose' };
  }
  const missing = missingConsent(record);
  return { valid: missing.length === 0, missing, reason: missing.length ? 'required purpose refused' : null };
}

/** True when this record still allows the purpose. Refused and absent differ. */
export const consentAllows = (record, purposeId) =>
  Boolean(record) &&
  Array.isArray(record.purposes) &&
  record.purposes.some((purpose) => purpose.id === purposeId && purpose.granted === true);

/**
 * Withdraw one purpose. Returns a new record with a new timestamp: a withdrawal
 * is an event, not an edit, and the upload writes a new row rather than
 * changing the old one.
 */
export function withdrawPurpose(record, purposeId, at = new Date()) {
  if (!purposeById(purposeId) || !record || !Array.isArray(record.purposes)) return record;
  return {
    ...record,
    recordedAt: toIso(at),
    purposes: record.purposes.map((purpose) =>
      purpose.id === purposeId ? { ...purpose, granted: false } : purpose,
    ),
  };
}

/** When a confirmed deletion request actually deletes. */
export function deletionSchedule(now = new Date()) {
  const requestedAt = toDate(now) || new Date();
  const scheduledFor = new Date(requestedAt.getTime() + GRACE_PERIOD_DAYS * 24 * 60 * 60 * 1000);
  return {
    requestedAt: requestedAt.toISOString(),
    scheduledFor: scheduledFor.toISOString(),
    gracePeriodDays: GRACE_PERIOD_DAYS,
  };
}

/** Typed confirmation, case- and whitespace-insensitive, nothing looser. */
export const confirmationMatches = (typed) =>
  typeof typed === 'string' && typed.trim().toLowerCase() === DELETION_PHRASE;

/**
 * The audit row written when data is erased.
 *
 * It answers "did this happen, to how many rows, when" without answering "who".
 * `auditEntryHoldsNoPII` is the guard the tests use, and the database enforces
 * the same rule with a constraint on the subject hash.
 */
export function deletionAuditEntry({
  reference,
  requestedAt,
  completedAt = new Date(),
  tablesPurged = [],
  rowsDeleted = 0,
  status = 'completed',
} = {}) {
  return {
    reference: isNonEmpty(reference) ? reference : null,
    requestedAt: toIso(requestedAt),
    completedAt: toIso(completedAt),
    tablesPurged: Array.isArray(tablesPurged) ? [...tablesPurged] : [],
    rowsDeleted: Number.isFinite(rowsDeleted) ? rowsDeleted : 0,
    status: ['pending', 'completed', 'cancelled'].includes(status) ? status : 'pending',
  };
}

const PII_KEYS = new Set([
  'email',
  'name',
  'display_name',
  'full_name',
  'phone',
  'address',
  'user_id',
  'userid',
  'ip',
  'ip_address',
  'subject',
  'token',
]);

/**
 * True when an object is safe to keep in an audit table.
 *
 * This walks nested values, because the failure mode is not a field called
 * `email` — it is an object called `subject` holding `{ email: ... }`.
 */
export function auditEntryHoldsNoPII(entry, depth = 0) {
  if (depth > 4 || entry === null || entry === undefined) return true;
  if (typeof entry === 'string') return !entry.includes('@');
  if (typeof entry !== 'object') return true;
  if (Array.isArray(entry)) return entry.every((item) => auditEntryHoldsNoPII(item, depth + 1));
  return Object.entries(entry).every(([key, value]) => {
    if (PII_KEYS.has(String(key).toLowerCase())) return false;
    return auditEntryHoldsNoPII(value, depth + 1);
  });
}

/** Rule 7(2)(a): what the first intimation to the Board has to contain. */
export const BREACH_FIRST_FIELDS = ['nature', 'extent', 'timing', 'location', 'likelyImpact'];

/** Rule 7(2)(b): the detail due within 72 hours. */
export const BREACH_SECOND_FIELDS = [
  'causation',
  'mitigation',
  'prevention',
  'principalNotification',
];

const missingFields = (input, fields) => fields.filter((field) => !isNonEmpty(input[field]));

/**
 * A breach record with its two clocks.
 *
 * Both intimation packages are checked separately. The Board's first intimation
 * is due without delay, so it is never "complete" just because the 72-hour
 * package is; and a report with a missing field returns `complete: false` so a
 * caller cannot print "reported" over an empty description.
 */
export function breachReport(input = {}) {
  const aware = toDate(input.becameAwareAt || input.detectedAt);
  const reference =
    isNonEmpty(input.reference) && /^BR-[A-Z0-9-]{4,40}$/.test(input.reference.trim())
      ? input.reference.trim()
      : aware
        ? `BR-${aware.toISOString().slice(0, 10).replace(/-/g, '')}-${aware
            .toISOString()
            .slice(11, 19)
            .replace(/:/g, '')}`
        : null;

  const firstMissing = missingFields(input, BREACH_FIRST_FIELDS);
  const secondMissing = missingFields(input, BREACH_SECOND_FIELDS);
  const deadline = aware
    ? new Date(aware.getTime() + BOARD_SECOND_INTIMATION_HOURS * 60 * 60 * 1000)
    : null;

  return {
    reference,
    becameAwareAt: aware ? aware.toISOString() : null,
    boardFirstIntimation: {
      complete: Boolean(aware) && firstMissing.length === 0,
      missing: aware ? firstMissing : [...BREACH_FIRST_FIELDS],
    },
    boardSecondIntimation: {
      dueBy: deadline ? deadline.toISOString() : null,
      complete: secondMissing.length === 0,
      missing: secondMissing,
    },
    affectedCount: Number.isFinite(input.affectedCount) ? input.affectedCount : null,
    status: ['open', 'contained', 'closed'].includes(input.status) ? input.status : 'open',
  };
}

/**
 * Rule 7(1): the notice to an affected person, with its five contents.
 *
 * Returns the missing items rather than a notice that quietly omits one. A
 * notice without the contact line is not a compliant notice, even if it reads
 * well.
 */
export function breachPrincipalNotice(input = {}) {
  const required = {
    whatHappened: input.whatHappened,
    consequences: input.consequences,
    mitigation: input.mitigation,
    safety: input.safety,
    contact: input.contact || grievanceContact(),
  };
  const missing = Object.entries(required)
    .filter(([, value]) => !isNonEmpty(value))
    .map(([field]) => field);

  const body = [
    'What happened',
    isNonEmpty(required.whatHappened) ? required.whatHappened.trim() : null,
    'What this means for you',
    isNonEmpty(required.consequences) ? required.consequences.trim() : null,
    'What we have done',
    isNonEmpty(required.mitigation) ? required.mitigation.trim() : null,
    'What you can do',
    isNonEmpty(required.safety) ? required.safety.trim() : null,
    'Who to contact',
    isNonEmpty(required.contact) ? required.contact.trim() : null,
  ]
    .filter((line) => line !== null)
    .join('\n\n');

  return {
    subject: 'A data breach at VELORA that may affect you',
    body,
    missing,
    complete: missing.length === 0,
  };
}
