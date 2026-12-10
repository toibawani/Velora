export function speechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
}

export function availableVoice(locale) {
  if (!speechSupported()) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  return voices.find((voice) => voice.lang && voice.lang.toLowerCase().startsWith(String(locale).toLowerCase())) || null;
}

export function speak(text, locale = 'fa-IR') {
  if (!speechSupported()) {
    return { ok: false, reason: 'unsupported' };
  }
  const voice = availableVoice(locale);
  if (!voice) {
    return { ok: false, reason: 'no-voice' };
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = locale;
    utterance.voice = voice;
    window.speechSynthesis.speak(utterance);
    return { ok: true };
  } catch {
    return { ok: false, reason: 'error' };
  }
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