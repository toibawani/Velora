import React from 'react';
import { playWord, audioAvailable, canHear, NO_AUDIO_MESSAGE } from '../../languages/tutor/audio';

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

export function WordAudioButton({ word, label = 'Hear', className = '' }) {
  const id = word?.id || word?.wordId;
  const ready = id ? canHear(id) : audioAvailable();
  const onClick = (event) => {
    event.stopPropagation();
    playWord(word);
  };
  if (!ready) {
    return (
      <span className={`lt-audio-off ${className}`.trim()} title={NO_AUDIO_MESSAGE} aria-hidden="true">
        No audio
      </span>
    );
  }
  return (
    <button type="button" className={`lt-audio ${className}`.trim()} onClick={onClick} aria-label={`${label}: ${word?.target || ''}`}>
      {label}
    </button>
  );
}
