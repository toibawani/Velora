import { backendEnabled, supabase } from './supabaseClient';

const logged = new Set();
const missingTables = new Set();

/** True once this session has seen the table missing; callers skip the request. */
export function tableMissing(name) {
  return missingTables.has(name);
}

export function markTableMissing(name) {
  missingTables.add(name);
}

export function _resetSyncCache() {
  logged.clear();
  missingTables.clear();
}

export function logOnce(key, message) {
  if (logged.has(key)) return;
  logged.add(key);
  // eslint-disable-next-line no-console
  console.warn(message);
}

export function isMissingTableError(err) {
  if (!err) return false;
  const code = String(err.code || '');
  const msg = String(err.message || err.details || '').toLowerCase();
  if (code === '42P01' || code === '42501' || code === 'PGRST205' || code === 'PGRST301') return true;
  if (msg.includes('does not exist') || msg.includes('relation') || msg.includes('permission denied')) return true;
  if (msg.includes('could not find the table')) return true;
  return false;
}

const handleErr = (table, err) => {
  if (!err) return false;
  if (isMissingTableError(err)) {
    markTableMissing(table);
    logOnce(`missing:${table}`, `[dataSync] ${table} table unavailable; using local cache.`);
    return true;
  }
  logOnce(`err:${table}:${err.code || err.message}`, `[dataSync] ${table} sync failed: ${err.message || err}`);
  return true;
};

// ---- Notes ----
export async function pushNote(userId, note) {
  if (!backendEnabled || !supabase || !userId || !note) return;
  if (tableMissing('topic_notes')) return;
  try {
    const { error } = await supabase.from('topic_notes').upsert({
      id: note.id.startsWith('note-') ? undefined : note.id,
      user_id: userId,
      topic_id: note.topicId,
      body: note.body,
      created_at: note.createdAt,
      updated_at: note.updatedAt,
    }, { onConflict: 'id' });
    if (error) handleErr('topic_notes', error);
  } catch (e) {
    handleErr('topic_notes', e);
  }
}

export async function deleteNote(userId, id) {
  if (!backendEnabled || !supabase || !userId || !id) return;
  if (tableMissing('topic_notes')) return;
  try {
    const { error } = await supabase.from('topic_notes').delete().eq('id', id).eq('user_id', userId);
    if (error) handleErr('topic_notes', error);
  } catch (e) {
    handleErr('topic_notes', e);
  }
}

export async function pullNotes(userId) {
  if (!backendEnabled || !supabase || !userId) return null;
  if (tableMissing('topic_notes')) return null;
  try {
    const { data, error } = await supabase
      .from('topic_notes')
      .select('id, topic_id, body, created_at, updated_at')
      .eq('user_id', userId);
    if (error) { handleErr('topic_notes', error); return null; }
    return (data || []).map((r) => ({
      id: r.id,
      topicId: r.topic_id,
      topicTitle: '',
      body: r.body,
      createdAt: r.created_at,
      updatedAt: r.updated_at,
    }));
  } catch (e) {
    handleErr('topic_notes', e);
    return null;
  }
}

// ---- Next up ----
export async function pushTask(userId, task) {
  if (!backendEnabled || !supabase || !userId || !task) return;
  if (tableMissing('next_up')) return;
  try {
    const { error } = await supabase.from('next_up').upsert({
      id: task.id && !task.id.startsWith('t-') ? task.id : undefined,
      user_id: userId,
      body: task.text,
      topic_id: task.topicId || null,
      done: Boolean(task.done),
      created_at: task.createdAt,
    }, { onConflict: 'id' });
    if (error) handleErr('next_up', error);
  } catch (e) {
    handleErr('next_up', e);
  }
}

export async function deleteTask(userId, id) {
  if (!backendEnabled || !supabase || !userId || !id) return;
  if (tableMissing('next_up')) return;
  try {
    const { error } = await supabase.from('next_up').delete().eq('id', id).eq('user_id', userId);
    if (error) handleErr('next_up', error);
  } catch (e) {
    handleErr('next_up', e);
  }
}

export async function pullTasks(userId) {
  if (!backendEnabled || !supabase || !userId) return null;
  if (tableMissing('next_up')) return null;
  try {
    const { data, error } = await supabase
      .from('next_up')
      .select('id, body, topic_id, done, created_at')
      .eq('user_id', userId);
    if (error) { handleErr('next_up', error); return null; }
    return (data || []).map((r) => ({
      id: r.id,
      text: r.body,
      subject: null,
      topicId: r.topic_id,
      done: Boolean(r.done),
      createdAt: r.created_at,
      doneAt: r.done ? r.created_at : null,
    }));
  } catch (e) {
    handleErr('next_up', e);
    return null;
  }
}

// ---- Game results ----
export async function pushGameResult(userId, gameId, record) {
  if (!backendEnabled || !supabase || !userId || !gameId || !record) return;
  if (tableMissing('game_results')) return;
  try {
    const { error } = await supabase.from('game_results').insert({
      user_id: userId,
      game_id: gameId,
      score: Number(record.best) || 0,
      played_at: record.at || new Date().toISOString(),
    });
    if (error) handleErr('game_results', error);
  } catch (e) {
    handleErr('game_results', e);
  }
}

export async function pullGameResults(userId) {
  if (!backendEnabled || !supabase || !userId) return null;
  if (tableMissing('game_results')) return null;
  try {
    const { data, error } = await supabase
      .from('game_results')
      .select('game_id, score, played_at')
      .eq('user_id', userId);
    if (error) { handleErr('game_results', error); return null; }
    const grouped = {};
    (data || []).forEach((r) => {
      const g = r.game_id;
      if (!grouped[g]) grouped[g] = { best: 0, max: 0, plays: 0, at: null, rounds: [] };
      grouped[g].plays += 1;
      if (r.score > grouped[g].best) grouped[g].best = r.score;
      if (!grouped[g].at || r.played_at > grouped[g].at) grouped[g].at = r.played_at;
      grouped[g].rounds.push({ score: r.score, max: 0, at: r.played_at });
    });
    return grouped;
  } catch (e) {
    handleErr('game_results', e);
    return null;
  }
}
