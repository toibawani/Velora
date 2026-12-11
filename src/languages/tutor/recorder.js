/**
 * Hold to record, then hear yourself next to the model.
 *
 * The recording lives in memory as a blob URL. It is never uploaded, never
 * written to storage, and is revoked when the step moves on. If the browser has
 * no microphone or the learner says no, every caller still works: recording is
 * an offer, not a gate.
 */

let stream = null;
let recorder = null;
let chunks = [];
let lastUrl = null;

export function recordingSupported() {
  return (
    typeof window !== 'undefined' &&
    typeof window.MediaRecorder === 'function' &&
    Boolean(navigator.mediaDevices?.getUserMedia)
  );
}

export async function startRecording() {
  if (!recordingSupported()) return { ok: false, reason: 'unsupported' };
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch (error) {
    return { ok: false, reason: error?.name === 'NotAllowedError' ? 'denied' : 'unavailable' };
  }
  chunks = [];
  recorder = new MediaRecorder(stream);
  recorder.ondataavailable = (event) => {
    if (event.data && event.data.size) chunks.push(event.data);
  };
  recorder.start();
  return { ok: true };
}

export function stopRecording() {
  return new Promise((resolve) => {
    if (!recorder || recorder.state === 'inactive') {
      resolve({ ok: false, reason: 'not-recording' });
      return;
    }
    recorder.onstop = () => {
      const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
      if (lastUrl) URL.revokeObjectURL(lastUrl);
      lastUrl = URL.createObjectURL(blob);
      stopStream();
      resolve({ ok: true, url: lastUrl, bytes: blob.size });
    };
    recorder.stop();
  });
}

export function stopStream() {
  if (stream) {
    stream.getTracks().forEach((track) => track.stop());
    stream = null;
  }
  recorder = null;
}

export function discardRecording() {
  if (lastUrl) URL.revokeObjectURL(lastUrl);
  lastUrl = null;
  chunks = [];
  stopStream();
}

export function lastRecordingUrl() {
  return lastUrl;
}
