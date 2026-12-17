import React, { useEffect, useState } from 'react';
import { playClip, canHear, subscribe, NO_AUDIO_MESSAGE } from '../../languages/tutor/audio';

/**
 * Persian text, always with its language and direction.
 * Never styled with letter-spacing or text-transform: both break joining.
 */
export function Fa({ children, className = '', block = false }) {
  return (
    <span className={`fa${block ? ' fa-block' : ''} ${className}`.trim()} lang="fa" dir="rtl">
      {children}
    </span>
  );
}

/**
 * One play button, wired to the shared player.
 *
 * It says what is happening: loading, playing, or failed. A word with no
 * approved recording shows that plainly instead of a button that does nothing.
 */
export function WordAudioButton({ word, label = 'Hear', className = '', slow = false }) {
  const id = word?.id || word?.wordId;
  const [audio, setAudio] = useState({ id: null, status: 'idle', error: '' });
  useEffect(() => subscribe(setAudio), []);

  const ready = id ? canHear(id) : false;
  const mine = audio.id === id;
  const status = mine ? audio.status : 'idle';

  if (!ready) {
    return (
      <span className={`lt-audio-off ${className}`.trim()} title={NO_AUDIO_MESSAGE}>
        No recording
      </span>
    );
  }

  const text =
    status === 'loading'
      ? 'Loading'
      : status === 'playing'
        ? 'Playing'
        : status === 'error'
          ? 'Try again'
          : slow
            ? 'Slow'
            : label;

  return (
    <span className={`lt-audio-wrap ${className}`.trim()}>
      <button
        type="button"
        className={`lt-audio ${status === 'error' ? 'is-error' : ''}`.trim()}
        onClick={() => playClip(id, { rate: slow ? 0.7 : 1 })}
        aria-label={`${slow ? 'Play slowly' : label}: ${word?.target || ''}`}
      >
        {text}
      </button>
      {status === 'error' && audio.error ? <span className="lt-audio-error">{audio.error}</span> : null}
    </span>
  );
}
