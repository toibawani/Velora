import React, { useEffect, useRef, useState } from 'react';
import { speechSupported, availableVoice, speak } from '../languages/audio';

export default function AudioButton({ text, locale = 'fa-IR', audioPath = null, audioUrl = null, label = 'Hear pronunciation', className = '' }) {
  const [state, setState] = useState('idle'); // idle | playing | fallback
  const audioRef = useRef(null);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        try {
          audioRef.current.pause();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  const playFile = (src) =>
    new Promise((resolve) => {
      const audio = new Audio(src);
      audioRef.current = audio;
      audio.onended = () => {
        setState('idle');
        resolve(true);
      };
      audio.onerror = () => {
        setState('idle');
        resolve(false);
      };
      audio.play().catch(() => resolve(false));
      setState('playing');
    });

  const handleClick = async () => {
    const src = audioPath || audioUrl;
    if (src) {
      const ok = await playFile(src);
      if (ok) return;
    }
    if (speechSupported() && availableVoice(locale)) {
      const result = speak(text, locale);
      if (result && result.ok) {
        setState('playing');
        window.setTimeout(() => setState('idle'), 1200);
        return;
      }
    }
    setState('fallback');
    window.setTimeout(() => setState('idle'), 2000);
  };

  const fallbackText =
    state === 'fallback' ? 'No voice available on this device' : label;

  return (
    <button
      type="button"
      className={`lang-audio-btn ${className}`.trim()}
      onClick={handleClick}
      aria-label={fallbackText}
      aria-pressed={state === 'playing'}
    >
      {state === 'playing' ? '🔊' : state === 'fallback' ? '🔇' : '🔊'}
      <span className="lang-audio-btn-label">{state === 'fallback' ? 'No voice' : label}</span>
    </button>
  );
}