/**
 * Per-Mind chat persistence in localStorage.
 *
 * Keyed by slug only — no account exists, and nothing here leaves the device
 * except the message text sent to /api/minds-chat when the user hits send.
 */

const PREFIX = 'velora:minds:chat:';
const MAX_STORED_TURNS = 60;

export function loadMindChat(slug) {
  try {
    const raw = window.localStorage.getItem(PREFIX + slug);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveMindChat(slug, messages) {
  try {
    window.localStorage.setItem(
      PREFIX + slug,
      JSON.stringify(messages.slice(-MAX_STORED_TURNS))
    );
  } catch {
    // storage full or unavailable — the chat still works for this session
  }
}

export function clearMindChat(slug) {
  try {
    window.localStorage.removeItem(PREFIX + slug);
  } catch {
    // ignore
  }
}
