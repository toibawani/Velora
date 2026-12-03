import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import { addTask, completeTask, getDoneTasks, getOpenTasks, MAX_LENGTH, removeTask, reopenTask } from '../utils/nextUp';

export default function NextUp() {
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(() => getOpenTasks());
  const [done, setDone] = useState(() => getDoneTasks());

  const refresh = () => {
    setOpen(getOpenTasks());
    setDone(getDoneTasks());
  };

  const submit = (event) => {
    event.preventDefault();
    if (!draft.trim()) return;
    addTask({ text: draft });
    setDraft('');
    refresh();
  };

  return (
    <div className="ui-page">
      <PageHeader
        trail={[{ label: 'Me', to: '/me' }, { label: 'Next up' }]}
        title="Next up"
        description="Things you noticed while reading and want to come back to."
      />

      <form className="ui-inline-form" onSubmit={submit}>
        <label className="sr-only" htmlFor="next-up-text">
          Add something to read next
        </label>
        <input
          id="next-up-text"
          value={draft}
          maxLength={MAX_LENGTH}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Read up on Hawking radiation"
        />
        <button type="submit" className="ui-btn ui-btn-primary" disabled={!draft.trim()}>
          Add
        </button>
      </form>

      {open.length === 0 ? (
        <p className="ui-empty-note">Nothing on the list.</p>
      ) : (
        <ul className="ui-list">
          {open.map((task) => (
            <li key={task.id} className="ui-row is-static">
              <span className="ui-row-text">
                <span className="ui-row-title">{task.text}</span>
              </span>
              <span className="ui-row-actions">
                <button type="button" className="ui-textlink" onClick={() => { completeTask(task.id); refresh(); }}>
                  Done
                </button>
                <button type="button" className="ui-textlink" onClick={() => { removeTask(task.id); refresh(); }}>
                  Remove
                </button>
              </span>
            </li>
          ))}
        </ul>
      )}

      {done.length > 0 ? (
        <details className="ui-details">
          <summary>Done ({done.length})</summary>
          <ul className="ui-list ui-list-quiet">
            {done.map((task) => (
              <li key={task.id} className="ui-row is-static">
                <span className="ui-row-text">
                  <span className="ui-row-title">{task.text}</span>
                </span>
                <button type="button" className="ui-textlink" onClick={() => { reopenTask(task.id); refresh(); }}>
                  Reopen
                </button>
              </li>
            ))}
          </ul>
        </details>
      ) : null}
    </div>
  );
}
