import {
  predictedFallTime,
  predictedAirborneTime,
  frictionFor,
  netAcceleration,
  maxHeight,
  hangTime,
  projectileRange,
  circularSpeed,
  escapeSpeed,
  orbitType,
  fringeSpacing,
  interferenceIntensity,
} from './physics';

describe('free fall and terminal velocity', () => {
  // A body released from 100 m in a vacuum lands in sqrt(2h/g) = 4.52 s.
  test('predicts the textbook drop time from rest', () => {
    expect(predictedFallTime(100)).toBeCloseTo(4.5175, 3);
  });

  test('doubles the time for four times the height', () => {
    expect(predictedFallTime(400)).toBeCloseTo(2 * predictedFallTime(100), 3);
  });

  test('refuses to divide by a zero or negative height', () => {
    expect(predictedFallTime(0)).toBe(0);
    expect(predictedFallTime(-10)).toBe(0);
    expect(predictedFallTime(NaN)).toBe(0);
  });

  // The feather is slow in air because of drag, which free fall ignores.
  test('gives the feather a much longer time in air than in vacuum', () => {
    expect(predictedAirborneTime(100)).toBeCloseTo(31.25, 2);
    expect(predictedAirborneTime(100)).toBeGreaterThan(predictedFallTime(100) * 6);
  });

  test('falls back to free fall if terminal velocity is unusable', () => {
    expect(predictedAirborneTime(100, 0)).toBeCloseTo(predictedFallTime(100), 6);
  });
});

describe("Newton's second law", () => {
  // A 10 kg crate on a floor with μ = 0.18: the friction limit is μmg = 17.6 N.
  const NORMAL = 10 * 9.8;

  test('friction is μN, not a fraction of the push', () => {
    // Two different pushes, both above the limit, meet the same friction.
    expect(frictionFor(40, true, 0.18, NORMAL)).toBeCloseTo(0.18 * NORMAL, 6);
    expect(frictionFor(200, true, 0.18, NORMAL)).toBeCloseTo(0.18 * NORMAL, 6);
  });

  test('friction can never exceed the force driving it', () => {
    expect(frictionFor(5, true, 0.18, NORMAL)).toBeCloseTo(5, 6);
    expect(frictionFor(100, true, 0.18, NORMAL)).toBeLessThanOrEqual(100);
    expect(frictionFor(100, false, 0.18, NORMAL)).toBe(0);
  });

  test('a push below the static limit produces no acceleration', () => {
    const force = 10;
    expect(netAcceleration(force, 10, frictionFor(force, true, 0.18, NORMAL))).toBeCloseTo(0, 6);
  });

  test('above the limit, the cart accelerates on the difference', () => {
    // (40 N - 17.64 N) / 10 kg
    expect(netAcceleration(40, 10, frictionFor(40, true, 0.18, NORMAL))).toBeCloseTo(2.236, 3);
  });

  test('friction does not depend on the applied force', () => {
    // The old implementation returned 18% of the push, which made a harder push
    // produce more resistance. These two must be equal.
    expect(frictionFor(50, true, 0.18, NORMAL)).toBe(frictionFor(500, true, 0.18, NORMAL));
  });

  test('subtracts friction from the applied force', () => {
    // (10 N - 1.8 N) / 2 kg
    expect(netAcceleration(10, 2, 1.8)).toBeCloseTo(4.1, 6);
  });

  test('gives zero rather than dividing by a zero mass', () => {
    expect(netAcceleration(10, 0)).toBe(0);
  });

  test('opposes motion when the driving force is reversed', () => {
    expect(netAcceleration(-10, 2, 1.8)).toBeCloseTo(-5.9, 6);
  });
});

describe('projectile motion', () => {
  // Fired at 45 degrees, the classic optimum for range.
  test('a 45 degree launch travels furthest for a given speed', () => {
    const at45 = projectileRange(20, 45);
    expect(projectileRange(20, 30)).toBeLessThan(at45);
    expect(projectileRange(20, 60)).toBeLessThan(at45);
  });

  test('fired straight up, the range is zero', () => {
    expect(projectileRange(20, 90)).toBeCloseTo(0, 6);
  });

  test('height and hang time agree with the range', () => {
    // At 45 degrees h = v²/4g and R = v²/g, so the range is four times the peak
    // height: the projectile covers half the range on the way up.
    const h = maxHeight(20, 45);
    expect(projectileRange(20, 45)).toBeCloseTo(4 * h, 6);
  });

  test('hang time counts the way back down as well as up', () => {
    expect(hangTime(20, 90)).toBeCloseTo(4.0816, 3);
  });

  test('a negative angle is treated as a flat shot, not a backwards range', () => {
    expect(projectileRange(20, -45)).toBe(0);
  });
});

describe('double-slit interference', () => {
  test('fringe spacing follows y = lambda L / d', () => {
    expect(fringeSpacing(24, 70, 300)).toBeCloseTo((24 * 300) / 70, 6);
  });

  test('doubling the wavelength doubles the fringe spacing', () => {
    expect(fringeSpacing(48, 70, 300)).toBeCloseTo(2 * fringeSpacing(24, 70, 300), 6);
  });

  test('moving the slits closer widens the fringes', () => {
    expect(fringeSpacing(24, 35, 300)).toBeGreaterThan(fringeSpacing(24, 70, 300));
  });

  test('a zero slit separation does not divide by zero', () => {
    expect(fringeSpacing(24, 0, 300)).toBe(0);
  });

  test('the central point has full intensity and a half-wavelength shift is dark', () => {
    expect(interferenceIntensity(0, 24)).toBeCloseTo(1, 6);
    expect(interferenceIntensity(12, 24)).toBeCloseTo(0, 6);
  });

  test('a whole-wavelength path difference is a bright fringe again', () => {
    expect(interferenceIntensity(24, 24)).toBeCloseTo(1, 6);
  });
});

describe('orbits', () => {
  const mu = 380;
  const r = 85;

  test('circular speed is sqrt(mu / r)', () => {
    expect(circularSpeed(mu, r)).toBeCloseTo(Math.sqrt(mu / r), 9);
  });

  test('escape speed is sqrt(2) times circular', () => {
    expect(escapeSpeed(mu, r) / circularSpeed(mu, r)).toBeCloseTo(Math.SQRT2, 6);
  });

  test('circular speed is flagged as circular', () => {
    expect(orbitType(circularSpeed(mu, r), mu, r)).toBe('circular');
  });

  test('at or above escape speed the orbit is lost', () => {
    expect(orbitType(escapeSpeed(mu, r), mu, r)).toBe('escape');
    expect(orbitType(escapeSpeed(mu, r) * 1.5, mu, r)).toBe('escape');
  });

  test('a satellite too slow for its orbit decays', () => {
    expect(orbitType(circularSpeed(mu, r) * 0.5, mu, r)).toBe('decaying');
  });

  test('a speed between circular and escape gives an ellipse', () => {
    expect(orbitType(circularSpeed(mu, r) * 1.2, mu, r)).toBe('elliptical');
  });

  test('a zero radius is not a division by zero', () => {
    expect(circularSpeed(mu, 0)).toBe(0);
    expect(escapeSpeed(mu, 0)).toBe(0);
  });
});