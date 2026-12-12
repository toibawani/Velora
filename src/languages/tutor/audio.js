import manifest from './clips.json';
import { KEYS, readValue, writeValue } from '../../utils/storage';

/**
 * One player for Persian audio.
 *
 * Every sound in the tutorial goes through this module: one clip at a time, a
 * second tap replays, and the UI can see whether a clip is loading, playing or
 * failed. There is no speech synthesis here. A machine voice reading Persian is
 * not a recording, and a learner cannot tell how wrong it is.
 *
 * A clip plays only when a person has approved it. Synthetic clips stay on disk
 * for testing, behind a setting that is off by default.
 */

const CLIPS = manifest.clips || {};

let element = null;
let listeners = new Set();
let state = { id: null, status: 'idle', error: '' };

function emit(patch) {
  state = { ...state, ...patch };
  listeners.forEach((listener) => listener(state));
}

export function subscribe(listener) {
  listeners.add(listener);
  listener(state);
  return () => listeners.delete(listener);
}

export function getAudioState() {
  return state;
}

export function syntheticAllowed() {
  try {
    return readValue(KEYS.LANGUAGE_SYNTHETIC_AUDIO, false) === true;
  } catch {
    return false;
  }
}

export function setSyntheticAllowed(on) {
  try {
    writeValue(KEYS.LANGUAGE_SYNTHETIC_AUDIO, Boolean(on));
  } catch {
    // A blocked storage write leaves the setting off, which is the safe side.
  }
  emit({});
}

export function clipInfo(wordId) {
  return CLIPS[wordId] || null;
}

/** 'approved' | 'synthetic' | 'missing' */
export function clipStatus(wordId) {
  const clip = clipInfo(wordId);
  if (!clip) return 'missing';
  if (clip.status === 'approved' || clip.status === 'human-recorded') return 'approved';
  return 'synthetic';
}

export function canHear(wordId) {
  const status = clipStatus(wordId);
  if (status === 'approved') return true;
  return status === 'synthetic' && syntheticAllowed();
}

export function clipUrl(wordId) {
  const clip = clipInfo(wordId);
  if (!clip) return null;
  const base = process.env.PUBLIC_URL || '';
  return `${base}/${clip.file || `audio/persian/${wordId}.m4a`}`;
}

function audioElement() {
  if (element) return element;
  element = new Audio();
  element.preload = 'auto';
  element.addEventListener('playing', () => emit({ status: 'playing' }));
  element.addEventListener('ended', () => emit({ status: 'idle' }));
  element.addEventListener('error', () => emit({ status: 'error', error: 'This recording did not load.' }));
  return element;
}

export function stopClip() {
  if (!element) return;
  element.pause();
  element.currentTime = 0;
  emit({ status: 'idle' });
}

/**
 * Play one clip. Resolves with what happened, so a button can say it.
 * `rate` below 1 is the slow button; pitch is kept.
 */
export async function playClip(wordId, { rate = 1 } = {}) {
  if (!wordId) return { ok: false, reason: 'no-id' };
  if (!canHear(wordId)) {
    emit({ id: wordId, status: 'blocked', error: 'No approved recording yet.' });
    return { ok: false, reason: 'no-approved-clip' };
  }
  const el = audioElement();
  el.pause();
  el.currentTime = 0;
  el.src = clipUrl(wordId);
  el.playbackRate = rate;
  el.preservesPitch = true;
  el.mozPreservesPitch = true;
  el.webkitPreservesPitch = true;
  emit({ id: wordId, status: 'loading', error: '' });
  try {
    await el.play();
    return { ok: true, synthetic: clipStatus(wordId) === 'synthetic' };
  } catch (error) {
    emit({ id: wordId, status: 'error', error: error?.name === 'NotAllowedError' ? 'Tap play again.' : 'This recording did not play.' });
    return { ok: false, reason: error?.name || 'play-failed' };
  }
}

/** Play a word object ({id} or {wordId}). */
export function playWord(word, options) {
  const id = word?.id || word?.wordId;
  return playClip(id, options);
}

/** Any approved clip at all: drives the honest footer, not one drill. */
export function audioAvailable() {
  return Object.keys(CLIPS).some((id) => clipStatus(id) === 'approved') || syntheticAllowed();
}

export const NO_AUDIO_MESSAGE = 'No approved recording yet. A Persian speaker records these in the studio.';
export const SYNTHETIC_NOTE = 'Unchecked synthetic voice. For testing only.';
