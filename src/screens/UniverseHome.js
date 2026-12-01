import React, { useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { ArrowRight, X } from 'lucide-react';
import { findScreen } from '../navigation';
import { KNOWLEDGE_FIELDS, KNOWLEDGE_STATS } from '../data/knowledgeFields';
import { resolveAtlasTopic } from '../data/atlasResolution';
import { DOOR_FACTS } from '../data/catalog';
import { getLastLesson } from '../utils/resumePath';
import { getDailyRabbitHole, readNotebook, saveAnswer } from '../utils/dailyRabbitHole';
import ThemeToggle from '../components/ThemeToggle';
import '../styles/UniverseHome.css';

/**
 * Home is a first screen, not a dashboard.
 *
 * It used to open on a workspace: a greeting, three stat blocks, a resume card,
 * three recommendations, the daily question, a week chart, three goals, a
 * notebook rail, the whole atlas shelf and three pillar cards. A stranger
 * landing on it had to read a report about themselves before they could see
 * what Velora is or where to go. This screen says one thing, offers one filled
 * button, and then the five doors. Everything the dashboard used to hold lives
 * behind a door: the topics in Learn, the question in the button, the terms in
 * the Dictionary.
 */

/** How many atlas topics actually open something. Asked of the resolver. */
const countWrittenTopics = () => {
  let written = 0;
  KNOWLEDGE_FIELDS.forEach((field) => {
    field.disciplines.forEach((discipline) => {
      discipline.modules.forEach((moduleItem) => {
        moduleItem.topics.forEach((topic) => {
          const { kind } = resolveAtlasTopic({
            fieldId: field.id,
            disciplineId: discipline.id,
            moduleName: moduleItem.name,
            topic,
          });
          if (kind === 'lesson' || kind === 'deep-read') written += 1;
        });
      });
    });
  });
  return written;
};

const SUBJECT_BY_FIELD = { philosophy: 'philosophy', history: 'history', science: 'physics' };

export default function UniverseHome({ setScreen, setSelectedSubject, onOpenLesson, onOpenDeepRead, showToast }) {
  const daily = useMemo(() => getDailyRabbitHole(), []);
  const [notebook, setNotebook] = useState(() => readNotebook());
  const [asking, setAsking] = useState(false);
  const [draft, setDraft] = useState('');
  const [note, setNote] = useState('');

  const lastLesson = getLastLesson();
  const written = useMemo(() => countWrittenTopics(), []);
  const todayAnswer = notebook.find((item) => item.date === daily?.date) || null;

  const openQuestion = () => {
    setDraft(todayAnswer?.text || '');
    setNote('');
    setAsking(true);
  };

  const closeQuestion = () => setAsking(false);

  const saveTheAnswer = () => {
    const result = saveAnswer({
      date: daily.date,
      entryId: daily.id,
      prompt: daily.prompt,
      termId: daily.termId,
      text: draft,
    });
    const kept = readNotebook();
    setNotebook(kept);
    if (result === 'none') {
      setNote(`Saved. ${kept.length} ${kept.length === 1 ? 'answer' : 'answers'} in this browser.`);
      showToast?.('Saved to your notebook.', 'success');
    } else {
      setNote('This browser refused the write, so nothing was saved.');
      showToast?.('This browser refused to store the answer.', 'info');
    }
  };

  const readTheFullIdea = () => {
    if (!daily?.read) return;
    setAsking(false);
    if (daily.read.kind === 'lesson') {
      setSelectedSubject(daily.read.subject);
      onOpenLesson?.(daily.read.subject, daily.read.topicId);
      return;
    }
    setSelectedSubject(SUBJECT_BY_FIELD[daily.term.subject] || 'physics');
    onOpenDeepRead?.(daily.read.readId);
  };

  // One filled button. With history it continues the lesson this device last
  // opened; without it, it opens the day's question - the one thing on Velora
  // that cannot be skimmed.
  const primary = lastLesson
    ? {
        label: `Continue: ${lastLesson.topicTitle}`,
        note: `${lastLesson.subject} · the lesson this device last opened`,
        open: () => {
          setSelectedSubject(lastLesson.subject);
          onOpenLesson?.(lastLesson.subject, lastLesson.topicId);
        },
      }
    : {
        label: 'Answer today’s question',
        note: daily?.term?.subject ? `Today, from ${daily.term.subject}` : 'One question a day',
        open: openQuestion,
      };

  // Labels and icons come from the one navigation registry, so a renamed door
  // cannot read two ways; only the measured line is written here.
  const DOOR_ORDER = ['learn', 'dialogues', 'dictionary', 'games', 'lab'];
  const doorLines = {
    learn: `${written} written topics in ${KNOWLEDGE_STATS.fields} fields`,
    dialogues: `${DOOR_FACTS.minds.thinkers} thinkers, five sourced positions each`,
    dictionary: `${DOOR_FACTS.dictionary.terms} terms, each with a plain-language example`,
    games: `${DOOR_FACTS.play.games} short games built from what you have read`,
    lab: `${DOOR_FACTS.simulate.simulations} simulations with their equations on screen`,
  };
  const doors = DOOR_ORDER.map((id) => ({ ...findScreen(id), line: doorLines[id] }));

  return (
    <div className="home-first">
      <header className="hf-top">
        <button type="button" className="hf-brand" onClick={() => setScreen('universe')} aria-label="Velora home">
          <span className="hf-mark" aria-hidden="true">V</span>
          <span className="hf-word">VELORA</span>
        </button>
        <ThemeToggle />
      </header>

      <main className="hf-main">
        <p className="hf-kicker">The knowledge atlas</p>

        <h1 className="hf-say">
          Velora is a <em>knowledge atlas</em>: ideas you can read, argue with, look up and then
          test yourself on.
        </h1>

        <div className="hf-start">
          <button type="button" className="hf-primary" data-testid="home-primary" onClick={primary.open}>
            {primary.label}
            <ArrowRight size={18} aria-hidden="true" />
          </button>
          <p className="hf-primary-note">{primary.note}</p>
          {lastLesson && (
            <button type="button" className="hf-textlink" onClick={openQuestion}>
              Or answer today’s question
            </button>
          )}
        </div>

        <nav className="hf-doors" aria-label="The five doors">
          {doors.map((door, index) => {
            const Icon = door.icon;
            return (
              <button
                type="button"
                key={door.id}
                className="hf-door"
                onClick={() => setScreen(door.id)}
              >
                <span className="hf-door-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <span className="hf-door-body">
                  <span className="hf-door-name">
                    <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                    {door.label}
                  </span>
                  <span className="hf-door-line">{door.line}</span>
                </span>
                <ArrowRight size={20} className="hf-door-arrow" aria-hidden="true" />
              </button>
            );
          })}
        </nav>
      </main>

      <footer className="hf-foot">
        <span>VELORA</span>
        <span>Learning is exploration, not memorisation.</span>
      </footer>

      {asking && daily && (
        <div className="hf-sheet-backdrop" onClick={closeQuestion} role="presentation">
          <section
            className="hf-sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="hf-question"
            onClick={(event) => event.stopPropagation()}
          >
            <header className="hf-sheet-head">
              <p className="hf-kicker">Today’s question · {daily.term.subject}</p>
              <button
                type="button"
                className="hf-sheet-close"
                onClick={closeQuestion}
                aria-label="Close the question"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </header>

            <h2 id="hf-question" className="hf-sheet-question">{daily.prompt}</h2>
            <p className="hf-sheet-lead">{daily.lead}</p>

            <label htmlFor="hf-answer">Explain it back, in your own words</label>
            <textarea
              id="hf-answer"
              rows={4}
              value={draft}
              onChange={(event) => {
                setDraft(event.target.value);
                setNote('');
              }}
              placeholder="Start anywhere. One sentence is enough."
            />

            <div className="hf-sheet-row">
              <button
                type="button"
                className="hf-primary hf-primary--small"
                onClick={saveTheAnswer}
                disabled={!draft.trim()}
              >
                {todayAnswer ? 'Update today’s answer' : 'Save to notebook'}
              </button>
              {daily.read && (
                <button type="button" className="hf-textlink" onClick={readTheFullIdea}>
                  Read the full idea
                </button>
              )}
            </div>
            <p className="hf-sheet-note" role="status">{note}</p>
          </section>
        </div>
      )}
    </div>
  );
}

UniverseHome.propTypes = {
  setScreen: PropTypes.func,
  setSelectedSubject: PropTypes.func,
  onOpenLesson: PropTypes.func,
  onOpenDeepRead: PropTypes.func,
  showToast: PropTypes.func,
};
