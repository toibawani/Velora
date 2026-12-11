export function speechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
}

export function availableVoices(locale) {
  if (!speechSupported()) return [];
  const voices = window.speechSynthesis.getVoices() || [];
  const needle = String(locale).toLowerCase();
  // Only voices for this language. An English voice reading Persian teaches a
  // wrong pronunciation, which is worse than silence, so there is no fallback.
  return voices.filter((voice) => voice.lang && voice.lang.toLowerCase().startsWith(needle));
}

export function voiceCount(locale) {
  return availableVoices(locale).length;
}

export function hasMultipleVoices(locale) {
  return voiceCount(locale) >= 2;
}

export function availableVoice(locale) {
  const list = availableVoices(locale);
  return list.length ? list[0] : null;
}

export function speak(text, locale = 'fa-IR', options = {}) {
  if (!speechSupported()) {
    return { ok: false, reason: 'unsupported' };
  }
  const voices = availableVoices(locale);
  if (!voices.length) {
    return { ok: false, reason: 'no-voice' };
  }
  const voiceIndex = Number.isInteger(options.voiceIndex) ? options.voiceIndex : 0;
  const voice = voices[Math.max(0, Math.min(voiceIndex, voices.length - 1))];
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = locale;
    utterance.voice = voice;
    if (typeof options.rate === 'number') utterance.rate = options.rate;
    if (typeof options.pitch === 'number') utterance.pitch = options.pitch;
    window.speechSynthesis.speak(utterance);
    return { ok: true, voice: voice.name, talkers: voices.length };
  } catch {
    return { ok: false, reason: 'error' };
  }
}

// Play the same text several times with different talkers/rates (HVPT-style).
export function speakVariation(text, locale = 'fa-IR', rounds = 3) {
  if (!speechSupported()) return { ok: false, reason: 'unsupported' };
  const voices = availableVoices(locale);
  if (!voices.length) return { ok: false, reason: 'no-voice' };
  let delay = 0;
  for (let i = 0; i < rounds; i++) {
    const voiceIndex = i % voices.length;
    const rate = 0.9 + (i % 3) * 0.08;
    setTimeout(() => {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = locale;
      u.voice = voices[voiceIndex];
      u.rate = rate;
      window.speechSynthesis.speak(u);
    }, delay);
    delay += 1400;
  }
  return { ok: true, rounds, talkers: voices.length };
}

export function stopSpeaking() {
  if (speechSupported()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}