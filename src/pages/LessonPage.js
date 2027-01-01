import React, { useEffect, useMemo, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, NotePencil, X } from '@phosphor-icons/react';
import PageHeader from '../components/PageHeader';
import ExplainBack from '../components/ExplainBack';
import ArgueWithMind from '../components/ArgueWithMind';
import { findDiscipline, findField, findTopic, writtenTopics } from '../data/learnTree';
import { getTopic } from '../data/curriculum';
import { parseInlineTerms } from '../components/GlossaryTerm';
import { recordStudySession } from '../utils/analyticsStorage';
import { recordProgressEvent } from '../backend/sync';
import { recordServerSession } from '../backend/accountSync';
import { saveLastLesson } from '../utils/resumePath';
import { addNote, getNotesForTopic, removeNote } from '../utils/topicNotes';

/**
 * Body text marks a glossary term as [[term]] or [[shown|id]] (and the older
 * {{term}}). Reading it as words is what makes the word count honest and what
 * feeds the aside; the paragraph itself is rendered by parseInlineTerms.
 */
const plain = (value) =>
  String(value || '')
    .replace(/\[\[([^\]|]+?)(?:\|([^\]]+?))?\]\]/g, (whole, first, second) => second || first)
    .replace(/\{\{([^}|]+)(?:\|([^}]*))?\}\}/g, (whole, term, shown) => shown || term);

function NotesPanel({ topicId, topicTitle, onClose }) {
  const [notes, setNotes] = useState(() => getNotesForTopic(topicId));
  const [draft, setDraft] = useState('');

  const save = () => {
    if (!draft.trim()) return;
    setNotes(addNote({ topicId, topicTitle, body: draft }));
    setDraft('');
  };

  return (
    <aside className="ui-notes" aria-label="Notes">
      <div className="ui-notes-head">
        <h2>Notes</h2>
        <button type="button" className="ui-icon-btn" onClick={onClose} aria-label="Close notes">
          <X size={18} aria-hidden="true" />
        </button>
      </div>
      <label className="sr-only" htmlFor="note-body">
        Write a note
      </label>
      <textarea
        id="note-body"
        value={draft}
        maxLength={10000}
        onChange={(event) => setDraft(event.target.value)}
        placeholder="One thought, in your own words."
        rows={4}
      />
      <button type="button" className="ui-btn ui-btn-secondary" onClick={save} disabled={!draft.trim()}>
        Save note
      </button>
      {notes.length === 0 ? (
        <p className="ui-empty-note">No notes on this topic yet.</p>
      ) : (
        <ul className="ui-note-list">
          {notes.map((note) => (
            <li key={note.id}>
              <p>{note.body}</p>
              <button
                type="button"
                className="ui-textlink"
                onClick={() => setNotes(removeNote(note.id))}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}

NotesPanel.propTypes = {
  topicId: PropTypes.string.isRequired,
  topicTitle: PropTypes.string.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default function LessonPage() {
  const { fieldId, disciplineId, topicSlug } = useParams();
  const field = findField(fieldId);
  const discipline = findDiscipline(fieldId, disciplineId);
  const topic = findTopic(fieldId, disciplineId, topicSlug);
  const [notesOpen, setNotesOpen] = useState(false);
  const sentinel = useRef(null);
  const started = useRef(Date.now());
  const markedDone = useRef(false);

  const lesson = useMemo(() => {
    if (!topic || topic.resolution.kind !== 'lesson') return null;
    return getTopic(topic.resolution.subject, topic.resolution.topicId) || null;
  }, [topic]);

  const ordered = useMemo(() => writtenTopics(discipline), [discipline]);
  const index = ordered.findIndex((item) => item.slug === topicSlug);
  const previous = index > 0 ? ordered[index - 1] : null;
  const next = index >= 0 && index < ordered.length - 1 ? ordered[index + 1] : null;

  useEffect(() => {
    if (lesson) saveLastLesson(topic.resolution.subject, topic.resolution.topicId, lesson.title);
  }, [lesson, topic]);

  useEffect(() => {
    if (!lesson) return undefined;
    const node = sentinel.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting) && !markedDone.current) {
          markedDone.current = true;
          recordProgressEvent({
            subject: topic.resolution.subject,
            topicId: topic.resolution.topicId,
            kind: 'lesson_read',
          });
        }
      },
      { rootMargin: '0px 0px -10% 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [lesson, topic]);

  useEffect(() => {
    if (!lesson) return undefined;
    const start = started.current;
    return () => {
      const minutes = (Date.now() - start) / 60000;
      if (minutes >= 0.1) {
        recordStudySession(lesson.title, Math.max(1, Math.round(minutes)), topic.resolution.subject);
        recordServerSession(
          `${topic.resolution.subject}:${topic.resolution.topicId}`,
          Math.round(minutes * 60)
        );
      }
    };
  }, [lesson, topic]);

  if (topic?.resolution.kind === 'deep-read') {
    const level = topic.resolution.levelId ? `?level=${topic.resolution.levelId}` : '';
    return <Navigate to={`/deep/${topic.resolution.readId}${level}`} replace />;
  }

  if (!field || !discipline || !topic) {
    return (
      <div className="ui-page ui-page-narrow">
        <PageHeader title="That topic is not here" />
        <p>
          <Link className="ui-btn ui-btn-secondary" to="/learn">
            Back to Learn
          </Link>
        </p>
      </div>
    );
  }

  const trail = [
    { label: 'Learn', to: '/learn' },
    { label: field.label, to: `/learn/${field.id}` },
    { label: discipline.name, to: `/learn/${field.id}/${discipline.id}` },
    { label: topic.title },
  ];

  if (!lesson) {
    return (
      <div className="ui-page ui-page-narrow">
        <PageHeader
          trail={trail}
          title={topic.title}
          description="This topic is listed, but nothing has been written for it yet."
        />
        <p className="ui-empty-note">Nothing written here yet.</p>
        <p>
          <Link className="ui-textlink" to={`/learn/${field.id}/${discipline.id}`}>
            Back to {discipline.name}
          </Link>
        </p>
      </div>
    );
  }

  const sections = Array.isArray(lesson.sections) ? lesson.sections : [];
  const words = sections.reduce((total, section) => total + plain(section.body).split(/\s+/).length, 0);
  const lessonRoute = `/learn/${field.id}/${discipline.id}/${topicSlug}`;

  return (
    <div className={`ui-page ui-reading${notesOpen ? ' has-notes' : ''}`}>
      <article className="lesson-reader ui-lesson">
        <PageHeader
          trail={trail}
          title={lesson.title}
          description={lesson.kicker}
        >
          <p className="ui-meta">
            {lesson.minutes} min read
            <span aria-hidden="true"> · </span>
            {words.toLocaleString()} words
          </p>
          <button type="button" className="ui-btn ui-btn-secondary ui-notes-toggle" onClick={() => setNotesOpen(true)}>
            <NotePencil size={16} aria-hidden="true" /> Notes
          </button>
        </PageHeader>

        <div className="ui-lesson-grid">
          <div className="ui-lesson-body">
            {lesson.story ? <p className="ui-lesson-lead">{parseInlineTerms(lesson.story)}</p> : null}
            {lesson.sections.map((section) => {
              // A fresh set per section, so the first use in each section is the
              // one that carries the dotted underline.
              const seen = new Set();
              return (
                <section key={section.heading}>
                  <h2>{section.heading}</h2>
                  <p>{parseInlineTerms(section.body, seen)}</p>
                </section>
              );
            })}

            <div ref={sentinel} />
          </div>

          <aside className="ui-lesson-aside">
            {lesson.uncertainty ? (
              <section className="ui-lesson-note">
                <h2>What is not settled</h2>
                <p>{parseInlineTerms(lesson.uncertainty)}</p>
              </section>
            ) : null}

            {Array.isArray(lesson.sources) && lesson.sources.length > 0 ? (
              <section className="ui-lesson-sources">
                <h2>Sources</h2>
                <ul>
                  {lesson.sources.map((source) => (
                    <li key={source.url || source.label}>
                      {source.url ? (
                        <a href={source.url} target="_blank" rel="noreferrer noopener">
                          {source.label}
                        </a>
                      ) : (
                        source.label
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </aside>
        </div>

        <ExplainBack
          key={topic.resolution.topicId}
          topic={lesson}
          subject={topic.resolution.subject}
          topicId={topic.resolution.topicId}
          route={lessonRoute}
        />

        <ArgueWithMind
          key={`argue-${topic.resolution.topicId}`}
          subject={topic.resolution.subject}
          topicId={topic.resolution.topicId}
          route={lessonRoute}
        />

        <nav className="ui-prevnext" aria-label="Topics">
          {previous ? (
            <Link to={`/learn/${field.id}/${discipline.id}/${previous.slug}`} className="ui-prevnext-link">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>{previous.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link to={`/learn/${field.id}/${discipline.id}/${next.slug}`} className="ui-prevnext-link ui-prevnext-next">
              <span>{next.title}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          ) : null}
        </nav>
      </article>

      {notesOpen ? (
        <NotesPanel topicId={topic.slug} topicTitle={lesson.title} onClose={() => setNotesOpen(false)} />
      ) : null}
    </div>
  );
}
