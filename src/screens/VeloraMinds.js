import React, { useEffect, useMemo, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { ArrowLeft, ArrowRight, Send, Sparkles, Trash2, X } from 'lucide-react';
import { MINDS, MIND_BY_ID } from '../data/minds';
import {
  DEBATES,
  MODES,
  SEMINARS,
  composeReply,
  composeSeminarReply,
  getDebate,
} from '../data/mindsEngine';
import { getBotConversation, saveBotConversation, clearBotConversation } from '../utils/botStorage';
import { getProfile } from '../utils/localProfile';
import { knowledgeFor } from '../data/minds/knowledge';
import { OBJECTIONS } from '../data/minds/objections';
import { KEYS, readValue, writeValue } from '../utils/storage';
import GlossaryText from '../components/GlossaryText';
import ObjectionBlock from '../components/ObjectionBlock';
import '../styles/VeloraMinds.css';
import '../styles/VeloraMindsSeminar.css';

/**
 * Velora Minds.
 *
 * A library of researched intellectual profiles, a conversation surface that
 * composes replies from documented positions, and a set of curated debates. The
 * screen is deliberately explicit about what it is: a reconstruction, not a
 * channel, and not a language model.
 */

const THEMES = ['Reality', 'Time', 'Morality', 'Freedom', 'Power', 'Art', 'Life', 'Science', 'Mind & Machine'];

function Monogram({ mind, size = 'large' }) {
  return (
    <span className={`vm-monogram vm-monogram--${size}`} aria-hidden="true">
      {mind.portrait}
    </span>
  );
}

Monogram.propTypes = {
  mind: PropTypes.object.isRequired,
  size: PropTypes.string,
};

function Library({ onOpen, onDebate, onSeminar }) {
  const [theme, setTheme] = useState('all');
  const visible = theme === 'all' ? MINDS : MINDS.filter((mind) => mind.themes.includes(theme));

  return (
    <main className="vm-main">
      <header className="vm-masthead">
        <div>
          <p className="vm-kicker">Reconstructed intellectual company</p>
          <h1>
            Velora <em>Minds</em>
          </h1>
          <p className="vm-lead">
            Eleven thinkers, each with a researched profile: how they formed, how they argued, what they
            actually wrote, and where their own positions break down. You can put a question to them, ask
            them to teach, or make them argue.
          </p>
        </div>
        <div className="vm-honesty">
          <p className="vm-honesty-label">Read this first</p>
          <p>
            These are <strong>reconstructions</strong>, not the people, and not a live language model. Every
            reply is composed from a documented position and carries the source it was built from.
          </p>
          <p>
            Where a figure never addressed your question, the reply says so instead of inventing an opinion.
            Their contradictions and political failures are kept in the profile, not smoothed away.
          </p>
        </div>
      </header>

      <nav className="vm-themes" aria-label="Filter thinkers by theme">
        <button type="button" className={theme === 'all' ? 'active' : ''} aria-pressed={theme === 'all'} onClick={() => setTheme('all')}>
          All <span>{MINDS.length}</span>
        </button>
        {THEMES.map((item) => {
          const count = MINDS.filter((mind) => mind.themes.includes(item)).length;
          if (!count) return null;
          return (
            <button
              key={item}
              type="button"
              className={theme === item ? 'active' : ''}
              aria-pressed={theme === item}
              onClick={() => setTheme(item)}
            >
              {item} <span>{count}</span>
            </button>
          );
        })}
      </nav>

      <ul className="vm-grid">
        {visible.map((mind) => (
          <li key={mind.id}>
            <button type="button" className="vm-card" onClick={() => onOpen(mind.id)} aria-label={`Open ${mind.name}`}>
              <span className="vm-card-head">
                <Monogram mind={mind} size="card" />
                <span className="vm-card-ident">
                  <strong>{mind.name}</strong>
                  <span>{mind.dates}</span>
                  <span>{mind.discipline}</span>
                </span>
              </span>
              <span className="vm-card-thesis">{mind.thesis}</span>
              <span className="vm-card-foot">
                <span>{mind.positions.length} documented positions</span>
                <ArrowRight size={15} aria-hidden="true" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <section className="vm-debates" aria-labelledby="vm-debates-heading">
        <div className="vm-section-head">
          <p className="vm-kicker">Two positions, one question</p>
          <h2 id="vm-debates-heading">Set them against each other</h2>
          <p>
            These are not imagined conversations. Each debate pairs two positions that genuinely conflict,
            with the fault line stated and both sources named.
          </p>
        </div>
        <ol>
          {DEBATES.map((debate) => {
            const a = MIND_BY_ID[debate.a.mindId];
            const b = MIND_BY_ID[debate.b.mindId];
            return (
              <li key={debate.id}>
                <button type="button" className="vm-debate-card" onClick={() => onDebate(debate.id)}>
                  <span className="vm-debate-names">
                    {a.name.split(' ').slice(-1)} <span aria-hidden="true">×</span> {b.name.split(' ').slice(-1)}
                  </span>
                  <strong>{debate.title}</strong>
                  <span>{debate.question}</span>
                  <span className="vm-debate-open">
                    Read the disagreement <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="vm-seminar-call" aria-labelledby="vm-seminar-call-heading">
        <div className="vm-section-head">
          <p className="vm-kicker">The seminar room</p>
          <h2 id="vm-seminar-call-heading">Three minds, one question, no consensus</h2>
          <p>
            A conversation gives you one figure at a time. A seminar puts the same question to three of
            them, in order, so each has to answer what the last one said. You read the disagreement and
            then write the verdict yourself — it is the one part of the room no reconstruction can supply.
          </p>
        </div>
        <button type="button" className="vm-seminar-open" onClick={onSeminar}>
          Convene a seminar <ArrowRight size={16} aria-hidden="true" />
        </button>
        <ul className="vm-seminar-preview">
          {SEMINARS.slice(0, 3).map((seminar) => (
            <li key={seminar.id}>
              <span>
                {seminar.mindIds
                  .map((id) => MIND_BY_ID[id].name.split(' ').slice(-1)[0])
                  .join(' · ')}
              </span>
              <strong>{seminar.question}</strong>
            </li>
          ))}
        </ul>
      </section>

      <section className="vm-method" aria-labelledby="vm-method-heading">
        <h2 id="vm-method-heading">How a reply is made</h2>
        <div className="vm-method-grid">
          <div>
            <span className="vm-step">01</span>
            <h3>The question is matched to documented positions</h3>
            <p>
              Each figure has five documented positions, each with its own vocabulary. The engine scores your
              words against those vocabularies and selects the closest. It does not generate free text.
            </p>
          </div>
          <div>
            <span className="vm-step">02</span>
            <h3>The reply is composed from that position</h3>
            <p>
              The claim, the argument in the figure&apos;s register, the source, and the tension the position
              itself has not resolved. The mode changes the shape, not the content.
            </p>
          </div>
          <div>
            <span className="vm-step">03</span>
            <h3>No match is admitted, not papered over</h3>
            <p>
              If nothing is close enough, the reply says so and offers the nearest documented position. That is
              the honest limit of a reconstruction, and it is visible rather than hidden.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

Library.propTypes = {
  onOpen: PropTypes.func.isRequired,
  onDebate: PropTypes.func.isRequired,
  onSeminar: PropTypes.func.isRequired,
};

/** The follow-up is stored with its label; the question is what gets sent. */
const followUpQuestion = (text) =>
  String(text || '').replace(/^A question to take further:\s*/i, '');

/**
 * "Say it back".
 *
 * Prompted self-explanation is one of the better-supported study moves there
 * is: a meta-analysis of 69 effect sizes puts it at g = .55, and the effect is
 * larger when the prompt is scaffolded rather than open. So the box asks for
 * three specific parts — the claim, why it follows, and the limit — instead of
 * "what do you think?". It is deliberately not graded: there is no model here
 * to judge prose, and a fake verdict would teach the reader to trust it.
 */
function SayItBack({ mind, positionTitle, timestamp }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [status, setStatus] = useState(null);
  const key = `${KEYS.MIND_NOTE_PREFIX}${mind.id}`;
  const fieldId = `vm-sayit-${mind.id}-${String(timestamp).replace(/[^0-9]/g, '')}`;

  const save = (event) => {
    event.preventDefault();
    const clean = text.trim();
    if (!clean) return;
    const existing = readValue(key, []);
    const next = [
      ...(Array.isArray(existing) ? existing : []),
      { text: clean, positionTitle, savedAt: new Date().toISOString() },
    ].slice(-50);
    setStatus(writeValue(key, next) === 'none' ? 'saved' : 'failed');
    setText('');
  };

  return (
    <div className="vm-sayit">
      <button
        type="button"
        className="vm-sayit-toggle"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? 'Close the explanation box' : 'Say it back'}
      </button>
      {open && (
        <form className="vm-sayit-form" onSubmit={save}>
          <label htmlFor={fieldId}>Explain this answer in your own words</label>
          <p className="vm-sayit-help">
            Three parts: the claim, the reason it follows, and the part that strains. Naming the limit is
            what separates understanding from agreement.
          </p>
          <textarea
            id={fieldId}
            rows={4}
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="The claim is… It follows because… The part that strains is…"
          />
          <div className="vm-sayit-foot">
            <button type="submit" disabled={!text.trim()}>
              Save to my notes
            </button>
            {status === 'saved' && <span role="status">Saved on this device.</span>}
            {status === 'failed' && <span role="status">This browser refused the write.</span>}
          </div>
        </form>
      )}
    </div>
  );
}

SayItBack.propTypes = {
  mind: PropTypes.object.isRequired,
  positionTitle: PropTypes.string,
  timestamp: PropTypes.string,
};

function Conversation({ mind, mode, setMode }) {
  const profile = getProfile();
  const uid = profile?.name || 'local_scholar';
  const [messages, setMessages] = useState(() => getBotConversation(mind.id, uid));
  const [input, setInput] = useState('');
  const endRef = useRef(null);

  useEffect(() => {
    setMessages(getBotConversation(mind.id, uid));
    setInput('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mind.id]);

  useEffect(() => {
    if (typeof endRef.current?.scrollIntoView === 'function') {
      endRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [messages]);

  const send = (raw) => {
    const text = (raw || input).trim();
    if (!text) return;
    const userMessage = { sender: 'user', text, timestamp: new Date().toISOString() };
    const withUser = [...messages, userMessage];
    const reply = composeReply({ mindId: mind.id, mode, query: text, history: withUser });
    const botMessage = {
      sender: 'bot',
      text: reply.text,
      timestamp: new Date().toISOString(),
      positionId: reply.positionId,
      positionTitle: reply.positionTitle,
      citation: reply.citation,
      note: reply.note,
      matched: reply.matched,
      matchedOn: reply.matchedOn || [],
      followUp: reply.followUp || null,
      mode,
    };
    const next = [...withUser, botMessage];
    setMessages(next);
    setInput('');
    saveBotConversation(mind.id, next, uid);
  };

  const activeMode = MODES.find((item) => item.id === mode) || MODES[0];

  return (
    <section className="vm-conversation" aria-labelledby="vm-conversation-heading">
      <div className="vm-conversation-head">
        <div>
          <p className="vm-kicker">The conversation</p>
          <h2 id="vm-conversation-heading">Put something to {mind.name.split(' ')[0]}</h2>
        </div>
        {messages.length > 0 && (
          <button
            type="button"
            className="vm-clear"
            onClick={() => {
              clearBotConversation(mind.id, uid);
              setMessages([]);
            }}
          >
            <Trash2 size={14} aria-hidden="true" /> Clear
          </button>
        )}
      </div>

      <div className="vm-modes" role="tablist" aria-label="Conversation mode">
        {MODES.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={mode === item.id}
            className={mode === item.id ? 'active' : ''}
            onClick={() => setMode(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <p className="vm-mode-note">{activeMode.description}</p>

      {messages.length === 0 && (
        <div className="vm-starters">
          <p className="vm-starters-label">
            <Sparkles size={13} aria-hidden="true" /> Start with one of these, or write your own
          </p>
          <div>
            {mind.starters.map((starter) => (
              <button key={starter} type="button" onClick={() => send(starter)}>
                {starter}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="vm-transcript" aria-live="polite" aria-label={`Conversation with ${mind.name}`}>
        {messages.map((message, index) => (
          <article key={`${message.timestamp}-${index}`} className={`vm-message vm-message--${message.sender}`}>
            <header>
              <span>{message.sender === 'user' ? 'You' : mind.name}</span>
              {message.sender === 'bot' && message.mode && (
                <span className="vm-message-mode">{MODES.find((item) => item.id === message.mode)?.short || 'Ask'}</span>
              )}
            </header>
            {message.text.split('\n\n').map((paragraph, i) => (
              <p key={i}>
                <GlossaryText text={paragraph} />
              </p>
            ))}
            {message.sender === 'bot' && (
              <footer className="vm-message-foot">
                {message.positionTitle && (
                  <span className="vm-position-tag">
                    Position: {message.positionTitle}
                    {message.matched === false ? ' (nearest match)' : ''}
                  </span>
                )}
                {message.citation && (
                  <a href={message.citation.url} target="_blank" rel="noreferrer noopener">
                    {message.citation.label}
                  </a>
                )}
                {message.note && <span className="vm-message-note">{message.note}</span>}
                {message.matchedOn?.length > 0 && (
                  <span className="vm-match-terms">Matched on: {message.matchedOn.join(', ')}</span>
                )}
              </footer>
            )}
            {message.sender === 'bot' && message.followUp && (
              <div className="vm-followup">
                <span className="vm-followup-label">A question to take further</span>
                <p>{followUpQuestion(message.followUp)}</p>
                <button type="button" onClick={() => send(followUpQuestion(message.followUp))}>
                  Put it back to {mind.name.split(' ')[0]}
                </button>
              </div>
            )}
            {message.sender === 'bot' && (
              <SayItBack
                mind={mind}
                positionTitle={message.positionTitle}
                timestamp={message.timestamp}
              />
            )}
          </article>
        ))}
        <div ref={endRef} />
      </div>

      <form
        className="vm-composer"
        onSubmit={(event) => {
          event.preventDefault();
          send();
        }}
      >
        <label className="sr-only" htmlFor="vm-input">
          Type your question for {mind.name}
        </label>
        <textarea
          id="vm-input"
          rows={3}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault();
              send();
            }
          }}
          placeholder={`Ask about ${mind.positions[0].title.toLowerCase()}…`}
        />
        <div className="vm-composer-foot">
          <span>Shift + Enter for a new line. Replies are composed from documented positions, the figure’s characteristic moves, and a dated case from their life — not generated.</span>
          <button type="submit" aria-label="Send question" disabled={!input.trim()}>
            <Send size={15} aria-hidden="true" /> Send
          </button>
        </div>
      </form>
    </section>
  );
}

Conversation.propTypes = {
  mind: PropTypes.object.isRequired,
  mode: PropTypes.string.isRequired,
  setMode: PropTypes.func.isRequired,
};

function Figure({ mind, onBack, onDebate }) {
  const [mode, setMode] = useState('ask');

  return (
    <main className="vm-main vm-figure">
      <div className="vm-figure-bar">
        <button type="button" className="vm-back" onClick={onBack}>
          <ArrowLeft size={16} aria-hidden="true" /> All minds
        </button>
        <span>{mind.field}</span>
      </div>

      <header className="vm-figure-head">
        <Monogram mind={mind} />
        <div>
          <h1>{mind.name}</h1>
          <p className="vm-figure-meta">
            {mind.dates} <span aria-hidden="true">·</span> {mind.discipline}
          </p>
          <p className="vm-thesis">
            <GlossaryText text={mind.thesis} limit={2} />
          </p>
          <div className="vm-theme-tags">
            {mind.themes.map((theme) => (
              <span key={theme}>{theme}</span>
            ))}
          </div>
        </div>
      </header>

      <div className="vm-figure-grid">
        <aside className="vm-profile">
          <section>
            <h2>Formation</h2>
            <p>
              <GlossaryText text={mind.profile.formation} limit={2} />
            </p>
          </section>
          <section>
            <h2>Method</h2>
            <p>
              <GlossaryText text={mind.profile.method} limit={2} />
            </p>
          </section>
          <section>
            <h2>How the thought developed</h2>
            <p>
              <GlossaryText text={mind.profile.development} limit={2} />
            </p>
          </section>
          <section>
            <h2>Limits and contradictions</h2>
            <p>
              <GlossaryText text={mind.profile.limits} limit={2} />
            </p>
          </section>
          <section>
            <h2>Works</h2>
            <ul className="vm-works">
              {mind.works.map((work) => (
                <li key={work.title}>
                  <strong>{work.title}</strong>
                  <span>{work.year}</span>
                  <p>{work.note}</p>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2>Reading shelf</h2>
            <p className="vm-shelf-note">
              The papers, books and editions the positions and background answers are drawn from. Every
              one is a link, so a claim in the conversation can be checked at its source.
            </p>
            <ul className="vm-shelf">
              {(() => {
                const seen = new Set();
                const sources = [];
                const add = (citation) => {
                  if (!citation || !citation.url || seen.has(citation.url)) return;
                  seen.add(citation.url);
                  sources.push(citation);
                };
                mind.positions.forEach((position) => add(position.citation));
                knowledgeFor(mind.id).forEach((entry) => add(entry.source));
                return sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noreferrer noopener">
                      {source.label}
                    </a>
                  </li>
                ));
              })()}
            </ul>
          </section>

          <section>
            <h2>Documented positions</h2>
            <p className="vm-positions-note">
              {Object.keys(OBJECTIONS).length} of {MINDS.reduce((total, m) => total + m.positions.length, 0)}{' '}
              positions across the library have a named objection on record. The rest say so
              instead of borrowing one.
            </p>
            <ol className="vm-positions">
              {mind.positions.map((position) => (
                <li key={position.id}>
                  <strong>{position.title}</strong>
                  <p>
                    <GlossaryText text={position.claim} limit={1} />
                  </p>
                  <a href={position.citation.url} target="_blank" rel="noreferrer noopener">
                    {position.citation.label}
                  </a>
                  <ObjectionBlock positionId={position.id} compact />
                </li>
              ))}
            </ol>
          </section>
          {mind.pairsWith?.length > 0 && (
            <section>
              <h2>Argue with someone else</h2>
              <div className="vm-pairs">
                {DEBATES.filter(
                  (debate) =>
                    (debate.a.mindId === mind.id || debate.b.mindId === mind.id)
                ).map((debate) => (
                  <button key={debate.id} type="button" onClick={() => onDebate(debate.id)}>
                    {debate.title}
                  </button>
                ))}
              </div>
            </section>
          )}
        </aside>

        <div className="vm-talk">
          <Conversation mind={mind} mode={mode} setMode={setMode} />
        </div>
      </div>
    </main>
  );
}

Figure.propTypes = {
  mind: PropTypes.object.isRequired,
  onBack: PropTypes.func.isRequired,
  onDebate: PropTypes.func.isRequired,
};

function Debate({ debateId, onBack, onOpenMind }) {
  const debate = getDebate(debateId);
  if (!debate) {
    return (
      <main className="vm-main">
        <button type="button" className="vm-back" onClick={onBack}>
          <ArrowLeft size={16} aria-hidden="true" /> All minds
        </button>
        <p>That debate is not in the library.</p>
      </main>
    );
  }

  const side = (entry) => (
    <article className="vm-side">
      <header>
        <Monogram mind={entry.mind} size="card" />
        <div>
          <button type="button" onClick={() => onOpenMind(entry.mind.id)}>
            {entry.mind.name}
          </button>
          <span>{entry.mind.dates}</span>
        </div>
      </header>
      <h3>{entry.position.title}</h3>
      <p className="vm-side-claim">
        <GlossaryText text={entry.position.claim} limit={1} />
      </p>
      <p>
        <GlossaryText text={entry.position.argument} limit={2} />
      </p>
      <p className="vm-side-tension">
        <strong>Where it strains:</strong> {entry.position.tension}
      </p>
      <ObjectionBlock positionId={entry.position.id} />
      <a href={entry.position.citation.url} target="_blank" rel="noreferrer noopener">
        {entry.position.citation.label}
      </a>
    </article>
  );

  return (
    <main className="vm-main">
      <div className="vm-figure-bar">
        <button type="button" className="vm-back" onClick={onBack}>
          <ArrowLeft size={16} aria-hidden="true" /> All minds
        </button>
        <span>Historical debate</span>
      </div>

      <header className="vm-debate-head">
        <p className="vm-kicker">Two documented positions</p>
        <h1>{debate.title}</h1>
        <p className="vm-debate-question">{debate.question}</p>
      </header>

      <div className="vm-debate-body">
        {side(debate.a)}
        <div className="vm-debate-divider" aria-hidden="true">
          <span>vs</span>
        </div>
        {side(debate.b)}
      </div>

      <section className="vm-fault" aria-labelledby="vm-fault-heading">
        <h2 id="vm-fault-heading">The fault line</h2>
        <p>
          <GlossaryText text={debate.faultLine} limit={2} />
        </p>
        <p className="vm-why">
          <GlossaryText text={debate.why} limit={2} />
        </p>
      </section>

      <footer className="vm-debate-foot">
        <button type="button" onClick={() => onOpenMind(debate.a.mind.id)}>
          Talk to {debate.a.mind.name} <ArrowRight size={15} aria-hidden="true" />
        </button>
        <button type="button" onClick={() => onOpenMind(debate.b.mind.id)}>
          Talk to {debate.b.mind.name} <ArrowRight size={15} aria-hidden="true" />
        </button>
      </footer>
    </main>
  );
}

Debate.propTypes = {
  debateId: PropTypes.string,
  onBack: PropTypes.func.isRequired,
  onOpenMind: PropTypes.func.isRequired,
};

/**
 * The seminar room.
 *
 * Three figures answer the same question in sequence. Each reply after the
 * first is composed against the previous speaker's position, so the panel is a
 * disagreement rather than three résumés. The reader then writes the verdict,
 * which is stored on this device: the point of the surface is the part the
 * library cannot do for them.
 */
function Seminar({ onBack, onOpenMind }) {
  const profile = getProfile();
  const uid = profile?.name || 'local_scholar';
  const [panel, setPanel] = useState(null);
  const [draft, setDraft] = useState('');
  const [selected, setSelected] = useState([]);
  const [question, setQuestion] = useState('');
  const [verdicts, setVerdicts] = useState(() => {
    const stored = readValue(KEYS.SEMINAR_VERDICTS, []);
    return Array.isArray(stored) ? stored : [];
  });
  const [saveState, setSaveState] = useState(null);

  const start = (text, mindIds, positions = {}) => {
    const clean = String(text || '').trim();
    if (!clean || mindIds.length < 2) return;
    const replies = [];
    mindIds.forEach((mindId) => {
      const reply = composeSeminarReply({
        mindId,
        query: clean,
        prior: replies,
        preferredPositionId: positions[mindId] || null,
      });
      if (reply) replies.push(reply);
    });
    setPanel({ question: clean, replies, mindIds: [...mindIds] });
    setDraft('');
    setSaveState(null);
    window.scrollTo?.({ top: 0 });
  };

  const toggleMind = (id) => {
    setSelected((current) => {
      if (current.includes(id)) return current.filter((item) => item !== id);
      if (current.length >= 3) return current;
      return [...current, id];
    });
  };

  const saveVerdict = (event) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text || !panel) return;
    const entry = {
      question: panel.question,
      mindIds: panel.replies.map((reply) => reply.mindId),
      text,
      savedAt: new Date().toISOString(),
    };
    const next = [...verdicts, entry].slice(-50);
    const result = writeValue(KEYS.SEMINAR_VERDICTS, next);
    setVerdicts(next);
    setDraft('');
    setSaveState(result === 'none' ? 'saved' : 'failed');
  };

  const questionVerdicts = panel
    ? verdicts.filter((entry) => entry.question === panel.question).slice(-3).reverse()
    : [];

  return (
    <main className="vm-main vm-seminar">
      <div className="vm-figure-bar">
        <button type="button" className="vm-back" onClick={onBack}>
          <ArrowLeft size={16} aria-hidden="true" /> All minds
        </button>
        <span>Seminar room</span>
      </div>

      <header className="vm-seminar-head">
        <p className="vm-kicker">Three positions, one question</p>
        <h1>
          The <em>Seminar</em>
        </h1>
        <p className="vm-lead">
          Pick a question, or write your own, and put it to two or three figures. Each answers from a
          documented position and has to face the answer before it. The verdict is yours, and it stays in
          this browser.
        </p>
      </header>

      {!panel && (
        <>
          <section className="vm-seminar-curated" aria-labelledby="vm-curated-heading">
            <h2 id="vm-curated-heading">Questions already worth arguing about</h2>
            <ul>
              {SEMINARS.map((seminar) => (
                <li key={seminar.id}>
                  <button
                    type="button"
                    className="vm-seminar-card"
                    onClick={() => start(seminar.question, seminar.mindIds, seminar.positions)}
                  >
                    <span className="vm-seminar-panel-names">
                      {seminar.mindIds.map((id) => MIND_BY_ID[id].name.split(' ').slice(-1)[0]).join(' · ')}
                    </span>
                    <strong>{seminar.question}</strong>
                    <span className="vm-seminar-blurb">{seminar.blurb}</span>
                    <span className="vm-debate-open">
                      Open the seminar <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <section className="vm-seminar-custom" aria-labelledby="vm-custom-heading">
            <h2 id="vm-custom-heading">Or convene your own</h2>
            <label htmlFor="vm-seminar-question">Your question</label>
            <textarea
              id="vm-seminar-question"
              rows={2}
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Is a photograph evidence, or an argument?"
            />
            <p className="vm-seminar-pick-label">
              Choose two or three figures <span>{selected.length} selected</span>
            </p>
            <div className="vm-seminar-picks">
              {MINDS.map((mind) => {
                const active = selected.includes(mind.id);
                return (
                  <button
                    key={mind.id}
                    type="button"
                    className={active ? 'active' : ''}
                    aria-pressed={active}
                    onClick={() => toggleMind(mind.id)}
                  >
                    {mind.name.split(' ').slice(-1)[0]}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              className="vm-seminar-start"
              disabled={!question.trim() || selected.length < 2}
              onClick={() => start(question, selected)}
            >
              Convene the seminar
            </button>
          </section>
        </>
      )}

      {panel && (
        <>
          <section className="vm-seminar-question" aria-labelledby="vm-seminar-question-heading">
            <p className="vm-kicker">The question</p>
            <h2 id="vm-seminar-question-heading">{panel.question}</h2>
          </section>

          <ol className="vm-seminar-answers">
            {panel.replies.map((reply, index) => {
              const mind = MIND_BY_ID[reply.mindId];
              return (
                <li key={reply.mindId}>
                  <article className="vm-seminar-answer">
                    <header>
                      <span className="vm-seminar-index">{String(index + 1).padStart(2, '0')}</span>
                      <Monogram mind={mind} size="card" />
                      <div>
                        <button type="button" className="vm-seminar-name" onClick={() => onOpenMind(mind.id)}>
                          {mind.name}
                        </button>
                        <span className="vm-seminar-discipline">{mind.discipline}</span>
                      </div>
                    </header>
                    <p className="vm-seminar-position">
                      Position: <strong>{reply.positionTitle}</strong>
                      {reply.matched === false ? ' (nearest match)' : ''}
                    </p>
                    {reply.text.split('\n\n').map((paragraph, i) => (
                      <p key={i}>
                        <GlossaryText text={paragraph} />
                      </p>
                    ))}
                    <footer>
                      <a href={reply.citation.url} target="_blank" rel="noreferrer noopener">
                        {reply.citation.label}
                      </a>
                    </footer>
                    {reply.followUp && (
                      <div className="vm-seminar-probe">
                        <span>Put this to the panel</span>
                        <button type="button" onClick={() => start(reply.followUp, panel.mindIds)}>
                          {reply.followUp}
                        </button>
                      </div>
                    )}
                  </article>
                </li>
              );
            })}
          </ol>

          {(() => {
            const curated = SEMINARS.find((seminar) => seminar.question === panel.question);
            const seen = new Set();
            const sources = [];
            panel.replies.forEach((reply) => {
              if (!reply.citation?.url || seen.has(reply.citation.url)) return;
              seen.add(reply.citation.url);
              sources.push(reply.citation);
            });
            return (
              <>
                {curated?.faultLine && (
                  <section className="vm-seminar-fault" aria-labelledby="vm-seminar-fault-heading">
                    <p className="vm-kicker">Where they actually divide</p>
                    <h2 id="vm-seminar-fault-heading">The fault line</h2>
                    <p>
                      <GlossaryText text={curated.faultLine} />
                    </p>
                    <p className="vm-seminar-fault-note">
                      This is the disagreement stated as precisely as the three positions allow. It is not
                      a synthesis, and it does not pick a winner for you.
                    </p>
                  </section>
                )}

                <section className="vm-seminar-shelf" aria-labelledby="vm-seminar-shelf-heading">
                  <h2 id="vm-seminar-shelf-heading">The shelf for this question</h2>
                  <p>
                    Every answer above rests on a document. These are the ones this seminar used, collected
                    in one place so the panel can be checked rather than believed.
                  </p>
                  <ul>
                    {sources.map((source) => (
                      <li key={source.url}>
                        <a href={source.url} target="_blank" rel="noreferrer noopener">
                          {source.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              </>
            );
          })()}

          <section className="vm-seminar-verdict" aria-labelledby="vm-verdict-heading">
            <p className="vm-kicker">The part no one can do for you</p>
            <h2 id="vm-verdict-heading">Write the verdict</h2>
            <p>
              Not a summary. Which answer survives the others, what each of them left out, and what you
              would still need before you could decide. It is kept on this device and nowhere else.
            </p>
            <form onSubmit={saveVerdict}>
              <label className="sr-only" htmlFor="vm-verdict-input">
                Your verdict on {panel.question}
              </label>
              <textarea
                id="vm-verdict-input"
                rows={5}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="The strongest answer is… because… The part it cannot account for is…"
              />
              <div className="vm-verdict-foot">
                <button type="submit" disabled={!draft.trim()}>
                  Save the verdict
                </button>
                <button
                  type="button"
                  className="vm-verdict-again"
                  onClick={() => {
                    setPanel(null);
                    setQuestion('');
                    setSelected([]);
                    window.scrollTo?.({ top: 0 });
                  }}
                >
                  New seminar
                </button>
              </div>
              {saveState === 'saved' && (
                <p className="vm-verdict-status" role="status">
                  Saved on this device.
                </p>
              )}
              {saveState === 'failed' && (
                <p className="vm-verdict-status" role="status">
                  This browser refused the write, so the verdict was not kept.
                </p>
              )}
            </form>

            {questionVerdicts.length > 0 && (
              <div className="vm-verdicts">
                <h3>Your verdicts on this question</h3>
                <ul>
                  {questionVerdicts.map((entry) => (
                    <li key={`${entry.savedAt}-${entry.text.slice(0, 12)}`}>
                      <time dateTime={entry.savedAt}>
                        {new Date(entry.savedAt).toLocaleDateString(undefined, {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </time>
                      <p>{entry.text}</p>
                    </li>
                  ))}
                </ul>
                <span className="vm-verdict-uid">Kept for {uid} on this device.</span>
              </div>
            )}
          </section>
        </>
      )}
    </main>
  );
}

Seminar.propTypes = {
  onBack: PropTypes.func.isRequired,
  onOpenMind: PropTypes.func.isRequired,
};

export default function VeloraMinds({ setScreen, initialFigureId }) {
  const [view, setView] = useState(() => (initialFigureId && MIND_BY_ID[initialFigureId] ? 'figure' : 'library'));
  const [figureId, setFigureId] = useState(() => (MIND_BY_ID[initialFigureId] ? initialFigureId : 'einstein'));
  const [debateId, setDebateId] = useState(null);

  const mind = useMemo(() => MIND_BY_ID[figureId], [figureId]);

  const openMind = (id) => {
    if (!MIND_BY_ID[id]) return;
    setFigureId(id);
    setView('figure');
    window.scrollTo?.({ top: 0 });
  };

  const openDebate = (id) => {
    setDebateId(id);
    setView('debate');
    window.scrollTo?.({ top: 0 });
  };

  const goLibrary = () => {
    setView('library');
    window.scrollTo?.({ top: 0 });
  };

  return (
    <div className="vm-shell">
      <div className="vm-topbar">
        <button type="button" onClick={() => setScreen('universe')}>
          <X size={15} aria-hidden="true" /> Atlas
        </button>
        <span>VELORA MINDS</span>
      </div>

      {view === 'library' && (
        <Library onOpen={openMind} onDebate={openDebate} onSeminar={() => setView('seminar')} />
      )}
      {view === 'figure' && mind && <Figure mind={mind} onBack={goLibrary} onDebate={openDebate} />}
      {view === 'debate' && <Debate debateId={debateId} onBack={goLibrary} onOpenMind={openMind} />}
      {view === 'seminar' && <Seminar onBack={goLibrary} onOpenMind={openMind} />}
    </div>
  );
}

VeloraMinds.propTypes = {
  setScreen: PropTypes.func,
  initialFigureId: PropTypes.string,
};
