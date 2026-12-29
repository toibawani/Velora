// Feature flags for unfinished or experimental surfaces.
//
// Defaults are conservative: anything not yet wired into the flagship loop
// stays off so the app ships a coherent product. Flip a flag in one place to
// turn a surface on; nothing should import a flagged component unconditionally.
export const FEATURES = {
  // Flow State game mode is an alternate play style, not part of the core
  // reading loop. Off by default.
  flowStateGame: false,
  // Smart revision surfaces spaced-repetition suggestions. Off until it is
  // wired to the progress store end to end.
  smartRevision: false,
  // Streak tracker: not implemented yet.
  streakTracker: false,
  // Personalised dashboard: not implemented yet.
  personalizedDashboard: false,
  // Languages is hidden until its audio is approved by a speaker. The pages,
  // routes and code stay in place; flip this on to bring them back.
  languages: false,
};

export function isFeatureEnabled(name) {
  return Boolean(FEATURES[name]);
}
