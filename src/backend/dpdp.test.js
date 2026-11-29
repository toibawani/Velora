import {
  BOARD_SECOND_INTIMATION_HOURS,
  DELETION_PHRASE,
  GRACE_PERIOD_DAYS,
  NOTICE_PURPOSES,
  POLICY_VERSION,
  auditEntryHoldsNoPII,
  breachPrincipalNotice,
  breachReport,
  buildConsentRecord,
  confirmationMatches,
  consentAllows,
  deletionAuditEntry,
  deletionSchedule,
  grievanceContact,
  missingConsent,
  requiredPurposeIds,
  validateConsentRecord,
  withdrawPurpose,
} from './dpdp';

const fullGrant = () => NOTICE_PURPOSES.map((purpose) => purpose.id);

describe('consent notice', () => {
  test('every purpose names the data, the purpose and the retention period', () => {
    NOTICE_PURPOSES.forEach((purpose) => {
      expect(purpose.data.en.length).toBeGreaterThan(0);
      expect(purpose.purpose.en.length).toBeGreaterThan(20);
      expect(purpose.retention.en.length).toBeGreaterThan(10);
      // Rule 3: the notice is itemised and readable in the language offered.
      expect(purpose.label.hi.length).toBeGreaterThan(0);
      expect(purpose.data.hi.length).toBe(purpose.data.en.length);
    });
  });

  test('exactly one purpose is required, and it is the account itself', () => {
    expect(requiredPurposeIds()).toEqual(['account']);
  });

  test('a record lists refusals as well as grants', () => {
    const record = buildConsentRecord({ granted: ['account'] });
    expect(record.purposes.find((p) => p.id === 'progress-sync')).toEqual({
      id: 'progress-sync',
      granted: false,
    });
    expect(validateConsentRecord(record).valid).toBe(true);
  });

  test('nothing is granted when nothing was ticked', () => {
    const record = buildConsentRecord({});
    expect(record.purposes.every((purpose) => purpose.granted === false)).toBe(true);
    expect(missingConsent(record)).toEqual(['account']);
    expect(validateConsentRecord(record).valid).toBe(false);
  });

  test('unknown purposes are dropped rather than stored', () => {
    const record = buildConsentRecord({ granted: ['account', 'sell-my-data'] });
    expect(record.purposes.map((p) => p.id)).toEqual(NOTICE_PURPOSES.map((p) => p.id));
  });

  test('a record from an older policy version does not count', () => {
    const record = { ...buildConsentRecord({ granted: fullGrant() }), policyVersion: '2025-01-01' };
    expect(validateConsentRecord(record)).toMatchObject({
      valid: false,
      reason: 'stale policy version',
    });
  });

  test('a record with no timestamp or an unknown purpose is rejected', () => {
    const base = buildConsentRecord({ granted: fullGrant() });
    expect(validateConsentRecord({ ...base, recordedAt: null }).valid).toBe(false);
    expect(
      validateConsentRecord({
        ...base,
        purposes: [...base.purposes, { id: 'advertising', granted: true }],
      }).valid,
    ).toBe(false);
  });

  test('withdrawal produces a new timestamp and leaves the other purposes alone', () => {
    const record = buildConsentRecord({ granted: fullGrant(), at: '2026-11-01T10:00:00Z' });
    const withdrawn = withdrawPurpose(record, 'progress-sync', '2026-11-02T10:00:00Z');

    expect(withdrawn.recordedAt).toBe('2026-11-02T10:00:00.000Z');
    expect(consentAllows(withdrawn, 'progress-sync')).toBe(false);
    expect(consentAllows(withdrawn, 'account')).toBe(true);
    // The withdrawal is a new record; the original is untouched.
    expect(record.recordedAt).toBe('2026-11-01T10:00:00.000Z');
    expect(consentAllows(record, 'progress-sync')).toBe(true);
  });

  test('withdrawing an unknown purpose changes nothing', () => {
    const record = buildConsentRecord({ granted: fullGrant() });
    expect(withdrawPurpose(record, 'marketing')).toBe(record);
  });

  test('the policy version is an ISO date, so it sorts', () => {
    expect(POLICY_VERSION).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});

describe('erasure', () => {
  test('the grace period is stated once and used everywhere', () => {
    const schedule = deletionSchedule(new Date('2026-11-29T00:00:00Z'));
    expect(schedule.gracePeriodDays).toBe(GRACE_PERIOD_DAYS);
    expect(schedule.requestedAt).toBe('2026-11-29T00:00:00.000Z');
    expect(schedule.scheduledFor).toBe('2026-12-13T00:00:00.000Z');
  });

  test('confirmation needs the exact phrase, not a near miss', () => {
    expect(confirmationMatches(DELETION_PHRASE)).toBe(true);
    expect(confirmationMatches(`  ${DELETION_PHRASE.toUpperCase()} `)).toBe(true);
    expect(confirmationMatches('delete')).toBe(false);
    expect(confirmationMatches('delete my account please')).toBe(false);
    expect(confirmationMatches('')).toBe(false);
    expect(confirmationMatches(null)).toBe(false);
  });

  test('the audit record carries counts and times, never a person', () => {
    const entry = deletionAuditEntry({
      reference: 'req-1',
      requestedAt: '2026-11-29T00:00:00Z',
      completedAt: '2026-12-13T00:00:00Z',
      tablesPurged: ['progress_events', 'profiles'],
      rowsDeleted: 42,
      status: 'completed',
    });
    expect(entry.rowsDeleted).toBe(42);
    expect(entry.tablesPurged).toContain('profiles');
    expect(auditEntryHoldsNoPII(entry)).toBe(true);
  });

  test('a personal detail in an audit record is caught, including when nested', () => {
    expect(auditEntryHoldsNoPII({ email: 'a@b.c' })).toBe(false);
    expect(auditEntryHoldsNoPII({ note: 'a@b.c' })).toBe(false);
    expect(auditEntryHoldsNoPII({ subject: { id: 'x' } })).toBe(false);
    expect(auditEntryHoldsNoPII({ rows: [{ display_name: 'Sam' }] })).toBe(false);
    expect(auditEntryHoldsNoPII({ rows: [{ count: 3 }] })).toBe(true);
  });

  test('an unreadable status falls back to pending rather than completed', () => {
    expect(deletionAuditEntry({ status: 'done' }).status).toBe('pending');
  });
});

describe('breach reporting (Rule 7)', () => {
  const complete = {
    becameAwareAt: '2026-11-29T08:00:00Z',
    nature: 'A database backup was copied to a publicly listable bucket.',
    extent: 'The email addresses and progress rows of 14 accounts.',
    timing: 'Between 07:10 and 07:19 UTC on 29 November 2026.',
    location: 'The object-storage bucket used by the account database.',
    likelyImpact: 'Addresses could be used for targeted phishing.',
    causation: 'A bucket policy was applied without the public-access block.',
    mitigation: 'The object was deleted and the policy corrected within 11 minutes.',
    prevention: 'The bucket policy is now tested by the deployment check.',
    principalNotification: 'Fourteen notices were sent on 29 November 2026.',
  };

  test('the 72-hour clock runs from becoming aware, not from detection', () => {
    // The breach started two hours before anyone noticed it. The clock that
    // matters is the later one: awareness, not the first affected request.
    const report = breachReport({ ...complete, detectedAt: '2026-11-29T06:00:00Z' });
    expect(BOARD_SECOND_INTIMATION_HOURS).toBe(72);
    expect(report.boardSecondIntimation.dueBy).toBe('2026-12-02T08:00:00.000Z');
    expect(report.boardFirstIntimation.complete).toBe(true);
    expect(report.boardSecondIntimation.complete).toBe(true);
  });

  test('a report missing a required field is not complete, and names the field', () => {
    const report = breachReport({ ...complete, likelyImpact: '' });
    expect(report.boardFirstIntimation.complete).toBe(false);
    expect(report.boardFirstIntimation.missing).toEqual(['likelyImpact']);

    const second = breachReport({ ...complete, prevention: '   ' });
    expect(second.boardSecondIntimation.complete).toBe(false);
    expect(second.boardSecondIntimation.missing).toEqual(['prevention']);
  });

  test('without an awareness time there is no deadline to claim', () => {
    const report = breachReport({ ...complete, becameAwareAt: null, detectedAt: null });
    expect(report.reference).toBeNull();
    expect(report.boardSecondIntimation.dueBy).toBeNull();
    expect(report.boardFirstIntimation.missing).toHaveLength(5);
  });

  test('the reference is derived from the awareness time, not typed', () => {
    expect(breachReport(complete).reference).toBe('BR-20261129-080000');
    expect(breachReport({ ...complete, reference: 'nope' }).reference).toBe('BR-20261129-080000');
  });

  test('the principal notice carries the five contents Rule 7(1) names', () => {
    const notice = breachPrincipalNotice({
      whatHappened: 'A backup was briefly readable.',
      consequences: 'Your email address was in it.',
      mitigation: 'It was removed after 9 minutes.',
      safety: 'Treat unexpected sign-in mail with suspicion.',
      contact: 'privacy@example.org',
    });
    expect(notice.complete).toBe(true);
    expect(notice.missing).toEqual([]);
    expect(notice.body).toMatch(/What happened/);
    expect(notice.body).toMatch(/Who to contact/);
    expect(notice.body).toMatch(/privacy@example.org/);
  });

  test('a notice with no contact line is reported incomplete, not printed', () => {
    const notice = breachPrincipalNotice({
      whatHappened: 'A backup was briefly readable.',
      consequences: 'Your email address was in it.',
      mitigation: 'It was removed.',
      safety: 'Check your mail.',
    });
    expect(notice.missing).toContain('contact');
    expect(notice.complete).toBe(false);
  });
});

describe('grievance contact', () => {
  const original = process.env.REACT_APP_GRIEVANCE_EMAIL;

  afterEach(() => {
    if (original === undefined) delete process.env.REACT_APP_GRIEVANCE_EMAIL;
    else process.env.REACT_APP_GRIEVANCE_EMAIL = original;
  });

  test('is null when nothing is configured, rather than invented', () => {
    delete process.env.REACT_APP_GRIEVANCE_EMAIL;
    expect(grievanceContact()).toBeNull();
  });

  test('is trimmed when it is configured', () => {
    process.env.REACT_APP_GRIEVANCE_EMAIL = '  privacy@example.org ';
    expect(grievanceContact()).toBe('privacy@example.org');
  });
});
