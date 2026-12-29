/**
 * The physics behind the simulations, kept out of the React components so it
 * can be tested directly. The numbers are in metres and seconds, because a
 * formula you cannot check against a textbook is not worth showing anyone.
 */

export const G = 9.8;

/** Free-fall time from rest under gravity g: t = sqrt(2h/g). */
export const predictedFallTime = (height, g = G) => {
  if (!Number.isFinite(height) || height <= 0) return 0;
  return Math.sqrt((2 * height) / g);
};

/** A feather in air reaches terminal velocity quickly, so t = h / v. */
export const predictedAirborneTime = (height, terminalVelocity = 3.2) => {
  if (!Number.isFinite(height) || height <= 0) return 0;
  if (!Number.isFinite(terminalVelocity) || terminalVelocity <= 0) {
    return predictedFallTime(height);
  }
  return height / terminalVelocity;
};

/**
 * Friction opposing a push, from Coulomb's law: f = μN, capped at the push.
 *
 * The earlier version returned a fraction of the applied force, which is not
 * friction: it made pressing harder increase the resistance and never let a
 * small push fail. It also disagreed with the readout beside it, which showed
 * μN, so the number on screen and the motion were describing different physics.
 *
 * Below the static limit the object does not move, so the friction returned is
 * exactly the applied force and the net force is zero. Above it, the friction is
 * μN and the object accelerates on the difference.
 */
export const frictionFor = (force, frictionEnabled, coefficient = 0.18, normalForce = 0) => {
  if (!frictionEnabled) return 0;
  const limit = Math.max(0, coefficient * Math.max(0, normalForce));
  return Math.min(Math.abs(force), limit);
};

/** Net acceleration once friction is taken off the driving force. */
export const netAcceleration = (force, mass, frictionForce = 0) => {
  if (!Number.isFinite(force) || !Number.isFinite(mass) || mass <= 0) return 0;
  return (force - Math.max(0, frictionForce)) / mass;
};

const toRadians = (degrees) => (degrees * Math.PI) / 180;

/** Peak height of a projectile: h = (v sin θ)² / 2g. */
export const maxHeight = (velocity, angleDeg, g = G) => {
  const vy = velocity * Math.sin(toRadians(angleDeg));
  return (vy * vy) / (2 * g);
};

/** Time in the air, counting the descent as well: 2v sin θ / g. */
export const hangTime = (velocity, angleDeg, g = G) =>
  (2 * velocity * Math.sin(toRadians(angleDeg))) / g;

/** Flat-ground range: R = v² sin 2θ / g. Clamped, since a negative range is meaningless. */
export const projectileRange = (velocity, angleDeg, g = G) => {
  const range = (velocity * velocity * Math.sin(toRadians(2 * angleDeg))) / g;
  return Math.max(0, range);
};

/** Circular speed at radius r for gravitational parameter mu: v = sqrt(mu / r). */
export const circularSpeed = (mu, r) => {
  if (!Number.isFinite(mu) || !Number.isFinite(r) || r <= 0) return 0;
  return Math.sqrt(mu / r);
};

/** Escape speed at radius r: v = sqrt(2mu / r). */
export const escapeSpeed = (mu, r) => {
  if (!Number.isFinite(mu) || !Number.isFinite(r) || r <= 0) return 0;
  return Math.sqrt((2 * mu) / r);
};

/**
 * Double-slit fringe spacing on a screen: y = λL / d.
 *
 * The simulation draws in pixels, so the caller passes the screen distance in
 * the same units (300 px on the simulation canvas). This is the small-angle
 * approximation, valid when d is much smaller than L, which the simulation
 * labels on the page.
 */
export const fringeSpacing = (wavelength, slitSeparation, screenDistance = 300) => {
  if (!Number.isFinite(wavelength) || !Number.isFinite(slitSeparation) || slitSeparation <= 0) {
    return 0;
  }
  return (wavelength * screenDistance) / slitSeparation;
};

/**
 * Relative intensity of two coherent waves at a point with path difference
 * Δr: I / I_max = cos²(π Δr / λ). Zero at half a wavelength, one at a
 * whole-wavelength maximum.
 */
export const interferenceIntensity = (pathDifference, wavelength) => {
  if (!Number.isFinite(pathDifference) || !Number.isFinite(wavelength) || wavelength <= 0) {
    return 0;
  }
  const phase = (Math.PI * pathDifference) / wavelength;
  return Math.cos(phase) * Math.cos(phase);
};

/**
 * Orbit classification. A satellite is captured below escape velocity, in a
 * near-circular orbit close to circular speed, and lost above escape.
 */
export const orbitType = (speed, mu, r, circularTolerance = 0.2) => {
  if (speed >= escapeSpeed(mu, r)) return 'escape';
  if (Math.abs(speed - circularSpeed(mu, r)) < circularTolerance) return 'circular';
  if (speed < circularSpeed(mu, r)) return 'decaying';
  return 'elliptical';
};
