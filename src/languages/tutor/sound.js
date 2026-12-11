/**
 * Two small tones, synthesised, off by default.
 *
 * There is no correct-answer fanfare and nothing plays on a miss. The tone is a
 * confirmation for people who want one, not a reward.
 */

let context = null;

function audioContext() {
  if (typeof window === 'undefined') return null;
  const Ctor = window.AudioContext || window.webkitAudioContext;
  if (!Ctor) return null;
  if (!context) {
    try {
      context = new Ctor();
    } catch {
      return null;
    }
  }
  return context;
}

export function tone(kind = 'check', enabled = false) {
  if (!enabled) return false;
  const ctx = audioContext();
  if (!ctx) return false;
  try {
    const now = ctx.currentTime;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(kind === 'done' ? 523.25 : 440, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.05, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.2);
    return true;
  } catch {
    return false;
  }
}
