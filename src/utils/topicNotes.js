/**
 * Notes written against a topic.
 *
 * The question desk stores a question and notes *about that question*. A note
 * opened from the lesson reader is a different act: one thought against one
 * topic, read back later from Me > Notes. Stored under its own key so the two
 * never overwrite each other.
 */
import { KEYS, readValue, writeValue } from './storage';
import { backendEnabled, supabase } from '../backend/supabaseClient';
import { pushNote as pushNoteRemote, deleteNote as deleteNoteRemote } from '../backend/dataSync';

export const NOTE_MAX = 10000;

const list = (value) => (Array.isArray(value) ? value : []);

const clean = (note) =>
  note &&
  typeof note === 'object' &&
  typeof note.id === 'string' &&
  typeof note.body === 'string' &&
  typeof note.topicId === 'string';

export const getNotes = () => list(readValue(KEYS.TOPIC_NOTES, [])).filter(clean);

export const getNotesForTopic = (topicId) =>
  getNotes().filter((note) => note.topicId === topicId).sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));

export const addNote = ({ topicId, topicTitle, body }) => {
  const text = String(body || '').trim().slice(0, NOTE_MAX);
  if (!topicId || text.length === 0) return getNotes();
  const note = {
    id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    topicId,
    topicTitle: String(topicTitle || ''),
    body: text,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  const next = [note, ...getNotes()];
  writeValue(KEYS.TOPIC_NOTES, next);
  if (backendEnabled && supabase) {
    supabase.auth.getSession().then(({ data }) => {
      const uid = data?.session?.user?.id;
      if (uid) pushNoteRemote(uid, note).catch(() => {});
    }).catch(() => {});
  }
  return next;
};

export const removeNote = (id) => {
  const next = getNotes().filter((note) => note.id !== id);
  writeValue(KEYS.TOPIC_NOTES, next);
  if (backendEnabled && supabase) {
    supabase.auth.getSession().then(({ data }) => {
      const uid = data?.session?.user?.id;
      if (uid) deleteNoteRemote(uid, id).catch(() => {});
    }).catch(() => {});
  }
  return next;
};
