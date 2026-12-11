import manifest from './clips.json';
import { speak, speechSupported } from '../audio';

/**
 * Audio for Persian, honestly.
 *
 * Order: a recorded clip, then a real Persian system voice, then nothing. A
 * browser voice that is not Persian reads Persian as gibberish, and teaching a
 * wrong pronunciation is worse than saying "no audio yet".
 */

const CLIPS = new Set(manifest.clips ? Object.keys(manifest.clips) : []);

export function hasClip(wordId) {
  return Boolean(wordId) && CLIPS.has(wordId);
}

export function clipUrl(wordId) {
  if (!hasClip(wordId)) return null;
  const base = process.env.PUBLIC_URL || '';
  return `${base}/audio/persian/${wordId}.mp3`;
}

/** A voice whose lang actually starts with `fa`. No fallback, ever. */
export function persianVoice() {
  if (!speechSupported()) return null;
  try {
    const voices = window.speechSynthesis.getVoices() || [];
    return voices.find((voice) => /^fa(-|$)/i.test(voice.lang || '')) || null;
  } catch {
    return null;
  }
}

export function audioAvailable() {
  return Boolean(persianVoice());
}

function playClip(url) {
  if (typeof window === 'undefined' || typeof window.Audio !== 'function') {
    return Promise.resolve(false);
  }
  return new Promise((resolve) => {
    try {
      const audio = new window.Audio(url);
      audio.preload = 'auto';
      const done = (ok) => {
        audio.onended = null;
        audio.onerror = null;
        resolve(ok);
      };
      audio.onended = () => done(true);
      audio.onerror = () => done(false);
      const played = audio.play();
      if (played && typeof played.catch === 'function') {
        played.catch(() => done(false));
      }
    } catch {
      resolve(false);
    }
  });
}

/**
 * Play one word. Resolves to how it was played, so a button can say what
 * happened instead of pretending.
 */
export async function playWord(word, { locale = 'fa-IR' } = {}) {
  const id = word?.id || word?.wordId;
  const text = word?.target || word?.text;
  if (!text && !hasClip(id)) return { ok: false, reason: 'nothing-to-play' };

  if (hasClip(id)) {
    const played = await playClip(clipUrl(id));
    if (played) return { ok: true, source: 'clip' };
  }
  if (persianVoice()) {
    const result = speak(text, locale);
    return result.ok ? { ok: true, source: 'voice' } : { ok: false, reason: result.reason };
  }
  return { ok: false, reason: 'no-audio' };
}

export const NO_AUDIO_MESSAGE = 'No recording yet, and this device has no Persian voice.';
