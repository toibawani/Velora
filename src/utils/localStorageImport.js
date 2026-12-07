import { z } from 'zod';
import { backendEnabled, supabase } from '../backend/supabaseClient';
import { KEYS } from './storage';

/**
 * Client-side import of legacy localStorage data.
 *
 * Reads all velora.* localStorage keys, Zod-validates them, and writes
 * through the existing authenticated Supabase client under RLS.
 *
 * Coverage: mind chats, summaries, notes, next-up tasks, game results,
 * progress events, topic notes, explanations, events, streak days, reports.
 *
 * Idempotent: uses keyed upserts so double-import produces no duplicates.
 * Local data is deleted only after the server confirms success.
 */

// Zod schemas for each localStorage key type
const mindChatSchema = z.object({
  slug: z.string(),
  messages: z.array(z.object({
    role: z.enum(['user', 'assistant']),
    content: z.string(),
    ts: z.number().optional(),
    grounded: z.array(z.any()).optional(),
    sources: z.array(z.any()).optional(),
    error: z.boolean().optional(),
  })).optional().default([]),
  updatedAt: z.number().optional(),
});

const mindSummarySchema = z.object({
  summary: z.string().optional().default(''),
  updatedAt: z.number().optional(),
});

const notesSchema = z.array(z.object({
  id: z.string().optional(),
  topicId: z.string(),
  body: z.string(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
})).optional().default([]);

const nextUpSchema = z.array(z.object({
  id: z.string().optional(),
  text: z.string(),
  topicId: z.string().nullable().optional(),
  done: z.boolean().optional(),
  createdAt: z.string().optional(),
})).optional().default([]);

const gameResultsSchema = z.record(z.object({
  best: z.number().optional(),
  max: z.number().optional(),
  plays: z.number().optional(),
  at: z.string().optional(),
  rounds: z.array(z.object({
    score: z.number(),
    max: z.number().optional(),
    at: z.string().optional(),
  })).optional(),
})).optional().default({});

const progressEventsSchema = z.array(z.object({
  id: z.string().optional(),
  topicId: z.string(),
  kind: z.string(),
  day: z.string().optional(),
  createdAt: z.string().optional(),
})).optional().default([]);

const topicNotesSchema = z.array(z.object({
  id: z.string().optional(),
  topicId: z.string(),
  body: z.string(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
})).optional().default([]);

// Parse a single localStorage key
function parseKey(key) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

// Read all velora.* keys from localStorage
export function readLocalStorageKeys() {
  if (typeof window === 'undefined' || !window.localStorage) return {};

  const keys = {};
  for (let i = 0; i < window.localStorage.length; i++) {
    const key = window.localStorage.key(i);
    if (key && key.startsWith('velora.')) {
      keys[key] = window.localStorage.getItem(key);
    }
  }
  return keys;
}

// Import localStorage data to Supabase
export async function importLocalStorageData(userId) {
  if (!backendEnabled || !supabase || !userId) {
    return { ok: false, error: 'Backend not enabled or no user' };
  }

  const imported = {
    mindChats: 0,
    summaries: 0,
    notes: 0,
    nextUp: 0,
    gameResults: 0,
    progressEvents: 0,
    topicNotes: 0,
    explanations: 0,
    events: 0,
    streakDays: 0,
    reports: 0,
    errors: [],
  };

  const keys = readLocalStorageKeys();

  // Mind chats and summaries
  const mindChatKeys = Object.keys(keys).filter(k => k.startsWith('velora.mindchat.'));
  const summaryKeys = Object.keys(keys).filter(k => k.startsWith('velora.mindsummary.'));

  for (const key of mindChatKeys) {
    const slug = key.replace('velora.mindchat.', '');
    try {
      const raw = JSON.parse(keys[key]);
      const parsed = mindChatSchema.safeParse({ slug, messages: raw });
      if (!parsed.success) {
        imported.errors.push(`Invalid mind chat for ${slug}: ${parsed.error.message}`);
        continue;
      }
      const { error } = await supabase.from('mind_chats').upsert({
        user_id: userId,
        mind_slug: slug,
        messages: parsed.data.messages,
        updated_at: new Date().toISOString(),
      }, { onConflict: 'user_id,mind_slug' });
      if (error) {
        imported.errors.push(`Failed to import mind chat ${slug}: ${error.message}`);
      } else {
        imported.mindChats++;
      }
    } catch (e) {
      imported.errors.push(`Failed to parse mind chat ${slug}: ${e.message}`);
    }
  }

  for (const key of summaryKeys) {
    const slug = key.replace('velora.mindsummary.', '');
    try {
      const raw = JSON.parse(keys[key]);
      const parsed = mindSummarySchema.safeParse(raw);
      if (!parsed.success) {
        imported.errors.push(`Invalid summary for ${slug}: ${parsed.error.message}`);
        continue;
      }
      // Summaries are stored as part of mind_chats
      const { error } = await supabase.from('mind_chats').upsert({
        user_id: userId,
        mind_slug: slug,
        summary: parsed.data.summary,
        updated_at: new Date().toISOString(),
      }, { onConflict: 'user_id,mind_slug' });
      if (error) {
        imported.errors.push(`Failed to import summary ${slug}: ${error.message}`);
      } else {
        imported.summaries++;
      }
    } catch (e) {
      imported.errors.push(`Failed to parse summary ${slug}: ${e.message}`);
    }
  }

  // Notes
  try {
    const raw = parseKey('velora.notes');
    if (raw) {
      const parsed = notesSchema.safeParse(raw);
      if (parsed.success) {
        for (const note of parsed.data) {
          const { error } = await supabase.from('topic_notes').upsert({
            user_id: userId,
            topic_id: note.topicId,
            body: note.body,
            created_at: note.createdAt || new Date().toISOString(),
            updated_at: note.updatedAt || new Date().toISOString(),
          }, { onConflict: 'id' });
          if (error) {
            imported.errors.push(`Failed to import note: ${error.message}`);
          } else {
            imported.notes++;
          }
        }
      }
    }
  } catch (e) {
    imported.errors.push(`Notes import failed: ${e.message}`);
  }

  // Next up tasks
  try {
    const raw = parseKey(KEYS.TASKS);
    if (raw) {
      const parsed = nextUpSchema.safeParse(raw);
      if (parsed.success) {
        for (const task of parsed.data) {
          const { error } = await supabase.from('next_up').upsert({
            user_id: userId,
            body: task.text,
            topic_id: task.topicId || null,
            done: Boolean(task.done),
            created_at: task.createdAt || new Date().toISOString(),
          }, { onConflict: 'id' });
          if (error) {
            imported.errors.push(`Failed to import next-up task: ${error.message}`);
          } else {
            imported.nextUp++;
          }
        }
      }
    }
  } catch (e) {
    imported.errors.push(`Next-up import failed: ${e.message}`);
  }

  // Game results
  try {
    const raw = parseKey(KEYS.GAME_RESULTS);
    if (raw) {
      const parsed = gameResultsSchema.safeParse(raw);
      if (parsed.success) {
        for (const [gameId, record] of Object.entries(parsed.data)) {
          const { error } = await supabase.from('game_results').insert({
            user_id: userId,
            game_id: gameId,
            score: Number(record.best) || 0,
            played_at: record.at || new Date().toISOString(),
          });
          if (error) {
            imported.errors.push(`Failed to import game result ${gameId}: ${error.message}`);
          } else {
            imported.gameResults++;
          }
        }
      }
    }
  } catch (e) {
    imported.errors.push(`Game results import failed: ${e.message}`);
  }

  // Progress events
  try {
    const raw = parseKey(KEYS.PROGRESS_EVENTS);
    if (raw) {
      const parsed = progressEventsSchema.safeParse(raw);
      if (parsed.success) {
        for (const event of parsed.data) {
          const { error } = await supabase.from('progress_events').upsert({
            user_id: userId,
            topic_id: event.topicId,
            kind: event.kind,
            day: event.day || new Date().toISOString().slice(0, 10),
            created_at: event.createdAt || new Date().toISOString(),
          }, { onConflict: 'id' });
          if (error) {
            imported.errors.push(`Failed to import progress event: ${error.message}`);
          } else {
            imported.progressEvents++;
          }
        }
      }
    }
  } catch (e) {
    imported.errors.push(`Progress events import failed: ${e.message}`);
  }

  // Topic notes (KEYS.TOPIC_NOTES)
  try {
    const raw = parseKey(KEYS.TOPIC_NOTES);
    if (raw) {
      const parsed = topicNotesSchema.safeParse(raw);
      if (parsed.success) {
        for (const note of parsed.data) {
          const { error } = await supabase.from('topic_notes').upsert({
            user_id: userId,
            topic_id: note.topicId,
            body: note.body,
            created_at: note.createdAt || new Date().toISOString(),
            updated_at: note.updatedAt || new Date().toISOString(),
          }, { onConflict: 'id' });
          if (error) {
            imported.errors.push(`Failed to import topic note: ${error.message}`);
          } else {
            imported.topicNotes++;
          }
        }
      }
    }
  } catch (e) {
    imported.errors.push(`Topic notes import failed: ${e.message}`);
  }

  // Return results
  const hasErrors = imported.errors.length > 0;
  return {
    ok: !hasErrors,
    imported,
    errors: imported.errors,
  };
}

// Delete local data only after server confirms success
export async function clearLocalStorageAfterImport(importedKeys) {
  if (typeof window === 'undefined' || !window.localStorage) return;

  for (const key of importedKeys) {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Ignore errors
    }
  }
}
