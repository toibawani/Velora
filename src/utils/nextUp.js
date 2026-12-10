/**
 * VELORA utility module
 * nextUp
 */
import { KEYS, readValue, writeValue, FAILURE } from './storage';
import { backendEnabled, supabase } from '../backend/supabaseClient';
import { pushTask as pushTaskRemote, deleteTask as deleteTaskRemote } from '../backend/dataSync';

const pushTask = (task) => {
  if (!backendEnabled || !supabase) return;
  supabase.auth.getSession().then(({ data }) => {
    const uid = data?.session?.user?.id;
    if (uid) pushTaskRemote(uid, task).catch(() => {});
  }).catch(() => {});
};
const deleteTaskRemoteSafe = (id) => {
  if (!backendEnabled || !supabase) return;
  supabase.auth.getSession().then(({ data }) => {
    const uid = data?.session?.user?.id;
    if (uid) deleteTaskRemote(uid, id).catch(() => {});
  }).catch(() => {});
};

/**
 * Next up: a short list of things to come back to.
 *
 * This is scoped to learning on purpose. A general todo app would take due
 * dates, priorities, subtasks, projects, recurring items and reminders, and
 * every one of those needs a backend to be worth anything: a due date on
 * something in one browser cannot fire while the tab is closed, and a
 * "remind me" button would be a control wired to nothing. So this holds one
 * thing: something you noticed while reading and want to look at again. "Read
 * up on Hawking radiation", "find the primary source for that Nietzsche
 * quote".
 *
 * It sits next to the question desk rather than replacing it, and the
 * difference is worth being clear about. A question is something you do not
 * understand and have written down to think about. An item here is something
 * you understood well enough to want more of, and have parked. They are
 * different acts, so they are different lists.
 *
 * Stored shape: [{ id, text, subject, topicId, done, createdAt, doneAt }]
 * where subject and topicId are optional and may be null.
 */

const STORAGE_KEY = KEYS.TASKS;

/** How long a note may be. Long enough for a sentence, short enough to read. */
const MAX_LENGTH = 200;
const MIN_LENGTH = 3;

// Date.now() alone collides when two items are created in the same
// millisecond, which happens as soon as two are typed back to back and a
// shared id would make removeItem delete more than the one it was handed.
let sequence = 0;
const nextId = () => `t-${Date.now()}-${sequence++}`;

const isList = (value) => Array.isArray(value);

const isValidItem = (item) =>
  item &&
  typeof item === 'object' &&
  typeof item.text === 'string' &&
  item.text.trim().length >= MIN_LENGTH &&
  item.text.length <= MAX_LENGTH;

/** Drops anything malformed rather than letting one bad row render. */
const validItems = (value) => (isList(value) ? value.filter(isValidItem) : []);

export const getTasks = () => validItems(readValue(STORAGE_KEY, []));

/** Open items first, then done ones, each group oldest first. */
const byUrgency = (first, second) => {
  if (first.done !== second.done) return first.done ? 1 : -1;
  return String(first.createdAt).localeCompare(String(second.createdAt));
};

export const getOpenTasks = () => getTasks().filter((item) => !item.done).sort(byUrgency);
export const getDoneTasks = () => getTasks().filter((item) => item.done).sort(byUrgency);

/** FAILURE.NONE, or why the last write did not land. The UI reads this. */
let lastWriteResult = FAILURE.NONE;

export const getLastWriteResult = () => lastWriteResult;

const write = (items) => {
  // Storage full or blocked. The list still lives in component state for this
  // visit, which is honest for one sitting, rather than claiming it was kept.
  // Recording the reason is what lets the screen say so out loud.
  lastWriteResult = writeValue(STORAGE_KEY, items);
  return items;
};

/**
 * Adds an item, and reports whether the write landed.
 *
 * The text is trimmed and length-checked here rather than only in the form, so
 * a blank row cannot be stored by any caller, and an over-long one is rejected
 * before it takes up space in a browser that may already be near its quota.
 */
export const addTask = ({ text, subject = null, topicId = null }) => {
  const trimmed = String(text || '').trim();
  // Both limits, not just the minimum. The validator above drops anything over
  // MAX_LENGTH, so storing one and then reading it back would mean an item the
  // screen had just added silently disappears on the next render - the write
  // reports success and the list comes back without it.
  if (trimmed.length < MIN_LENGTH || trimmed.length > MAX_LENGTH) {
    return { tasks: getTasks(), result: FAILURE.FAILED };
  }

  const tasks = [
    {
      id: nextId(),
      text: trimmed,
      subject: typeof subject === 'string' && subject !== '' ? subject : null,
      topicId: typeof topicId === 'string' && topicId !== '' ? topicId : null,
      done: false,
      createdAt: new Date().toISOString(),
      doneAt: null,
    },
    ...getTasks(),
  ];

  const written = write(tasks);
  if (written && written[0]) pushTask(written[0]);
  return { tasks: written, result: lastWriteResult };
};

const setDone = (taskId, done) => {
  const tasks = getTasks().map((item) =>
    item.id === taskId
      ? { ...item, done, doneAt: done ? new Date().toISOString() : null }
      : item
  );
  const written = write(tasks);
  const updated = written.find((t) => t.id === taskId);
  if (updated) pushTask(updated);
  return written;
};

/**
 * Rewrites the text of an item, keeping its id and its place.
 *
 * An item written in a hurry - "look up hawking radiation" - was permanent: the
 * only fix was to delete it and retype, which lost when it was added and any
 * lesson it pointed at. The id survives, so a pointer and a timestamp do too.
 */
export const updateTask = (taskId, { text, subject, topicId } = {}) => {
  const trimmed = String(text == null ? '' : text).trim();
  if (trimmed.length < MIN_LENGTH || trimmed.length > MAX_LENGTH) {
    lastWriteResult = FAILURE.FAILED;
    return { tasks: getTasks(), result: lastWriteResult, updated: false };
  }

  const tasks = getTasks().map((item) =>
    item.id === taskId
      ? {
          ...item,
          text: trimmed,
          subject:
            subject === undefined
              ? item.subject
              : typeof subject === 'string' && subject !== ''
              ? subject
              : null,
          topicId:
            topicId === undefined
              ? item.topicId
              : typeof topicId === 'string' && topicId !== ''
              ? topicId
              : null,
        }
      : item,
  );
  const written = write(tasks);
  const updated = written.find((t) => t.id === taskId);
  if (updated) pushTask(updated);
  return { tasks: written, result: lastWriteResult, updated: true };
};

/**
 * Puts a deleted item back where it was.
 *
 * Delete had no undo, and it sits next to Done: one mis-click removed something
 * someone had written down on purpose. Passing the whole item back means the
 * id, the date and the lesson it points at all survive the round trip.
 */
export const restoreTask = (task) => {
  if (!isValidItem(task) || getTasks().some((item) => item.id === task.id)) return getTasks();
  return write([task, ...getTasks()]);
};

export const completeTask = (taskId) => setDone(taskId, true);
export const reopenTask = (taskId) => setDone(taskId, false);

/** Removes one item and returns both the new list and what was removed. */
export const removeTask = (taskId) => {
  const removed = getTasks().find((item) => item.id === taskId) || null;
  const tasks = write(getTasks().filter((item) => item.id !== taskId));
  if (removed) deleteTaskRemoteSafe(removed.id);
  return { tasks, removed };
};

/** Removes everything. Separate from removeTask so the screen can say so. */
export const clearCompleted = () => write(getTasks().filter((item) => !item.done));

export { MAX_LENGTH, MIN_LENGTH };
