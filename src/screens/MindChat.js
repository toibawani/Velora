import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import {
  ArrowLeftIcon as ArrowLeft,
  ChevronDownIcon as ChevronDown,
  SendIcon as Send,
  StopIcon as Square,
  TrashIcon as Trash2,
} from '../components/MindIcons';
import { Link, useSearchParams } from 'react-router-dom';
import { streamMindReply, MindsApiError } from '../minds/api';
import {
  loadLessonContext,
  safeLessonRoute,
  splitLessonParam,
} from '../minds/lessonContext';
import {
  loadMindChat,
  saveMindChat,
  clearMindChat,
  loadSummary,
  saveSummary,
  MAX_STORED_MESSAGES,
} from '../minds/chatStore';
import { useAuth } from '../auth/AuthContext';
import { backendEnabled, supabase } from '../backend/supabaseClient';
import { recordEvent } from '../backend/api';
import '../styles/Minds.css';

/**
 * One Mind: the chat surface and the Their World reading tab.
 *
 * The dossier JSON is lazy-loaded per slug. It powers the openers, the header
 * line, the reconstruction note and Their World — and nothing is sent from it
 * to the browser beyond what a reader needs to see. The system prompt, the
 * retrieved chunks and the model are server-side only.
 *
 * The conversation is stored per account in mind_chats, with a local copy as a
 * cache (minds/chatStore.js). The endpoint gets the last twenty messages plus a
 * rolling summary of anything older.
 */

const dossierCache = new Map();
function loadDossier(slug) {
  if (!dossierCache.has(slug)) {
    dossierCache.set(
      slug,
      import(`../minds/dossiers/${slug}.json`).then((m) => m.default || m)
    );
  }
  return dossierCache.get(slug);
}

const initials = (name) =>
  String(name || '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

const relativeDay = (ts) => {
  if (!ts) return '';
  const then = new Date(ts);
  const today = new Date();
  const sameDay = then.toDateString() === today.toDateString();
  if (sameDay) return 'Today';
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  if (then.toDateString() === yesterday.toDateString()) return 'Yesterday';
  return then.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
};

function MessageBody({ content }) {
  const paragraphs = useMemo(
    () => content.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean),
    [content]
  );
  return (
    <div className="minds-message-text">
      {paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}

MessageBody.propTypes = { content: PropTypes.string.isRequired };

function GroundedLine({ grounded, sources }) {
  const [open, setOpen] = useState(false);
  if (!grounded?.length && !sources?.length) return null;
  return (
    <div className="minds-grounded">
      <button type="button" className="minds-grounded-toggle" onClick={() => setOpen((o) => !o)}>
        {open ? 'Hide sources' : 'Grounded in'}
      </button>
      {open && (
        <div className="minds-grounded-body">
          {grounded?.length ? <p>Dossier sections: {grounded.join(', ')}</p> : null}
          {sources?.length ? <p>Sources: {sources.join('; ')}</p> : null}
        </div>
      )}
    </div>
  );
}

GroundedLine.propTypes = {
  grounded: PropTypes.arrayOf(PropTypes.string),
  sources: PropTypes.arrayOf(PropTypes.string),
};

/**
 * The small label that expands. A reader is entitled to know how the thing in
 * front of them was made before they spend an hour with it, so this states the
 * method, the cutoff, the quotation rule and the actual sources in the dossier
 * — not a badge that says "AI".
 */
function Reconstruction({ dossier, mind, open, onToggle }) {
  return (
    <section className="minds-recon">
      <button
        type="button"
        className="minds-recon-toggle"
        aria-expanded={open}
        onClick={onToggle}
      >
        <span>Historical reconstruction</span>
        <ChevronDown size={14} strokeWidth={1.5} aria-hidden="true" className={open ? 'is-open' : ''} />
      </button>
      {open && (
        <div className="minds-recon-body">
          <p>
            This is not {mind.name} and not a recording. It is a voice built from a dossier of
            their own writings, letters, lectures and the historical record, read by a language
            model through the rules below.
          </p>
          <ul>
            <li>
              <strong>Quotation.</strong> Only lines in the verified list may be put in quotation
              marks, each with its source. Everything else is paraphrase in their manner.
            </li>
            <li>
              <strong>Knowledge.</strong> Their world ends at their death
              {dossier?.knowledgeCutoff?.year ? ` (${Math.abs(Number(dossier.knowledgeCutoff.year))}${Number(dossier.knowledgeCutoff.year) < 0 ? ' BCE' : ''})` : ''}.
              Asked about anything later, the Mind is meant to react as they would and say what it
              cannot know.
            </li>
            <li>
              <strong>The flaws stay in.</strong> The dossier records what they got wrong and the
              views we now find indefensible, so the reconstruction can answer for them rather than
              edit them out.
            </li>
            <li>
              <strong>Limits.</strong> It can still be mistaken. Where the dossier is silent, it is
              instructed to mark inference as inference.
            </li>
          </ul>
          {dossier?.sources?.length ? (
            <div className="minds-recon-sources">
              <p>Sources in this dossier</p>
              <ul>
                {dossier.sources.map((source, i) => (
                  <li key={i}>
                    {source.url ? (
                      <a href={source.url} target="_blank" rel="noreferrer">
                        {source.title}
                      </a>
                    ) : (
                      source.title
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {dossier?.relatedTopics?.length ? (
            <div className="minds-recon-links">
              <p>In the library</p>
              <ul>
                {dossier.relatedTopics.map((topic) => (
                  <li key={topic.path}>
                    <Link to={topic.path}>{topic.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      )}
    </section>
  );
}

Reconstruction.propTypes = {
  dossier: PropTypes.object,
  mind: PropTypes.object.isRequired,
  open: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired,
};

function TheirWorld({ dossier }) {
  if (!dossier) return <p className="minds-loading">Loading the dossier…</p>;
  const {
    identity,
    timeline,
    works,
    ideas,
    method,
    relationships,
    context,
    controversies,
    blindSpots,
    knowledgeBoundary,
    legacy,
    sources,
    verified,
  } = dossier;
  return (
    <div className="minds-world">
      <p className="minds-world-note">
        {verified
          ? 'Researched from primary and scholarly sources.'
          : 'Written from memory — flagged for fact-checking.'}
      </p>

      <section>
        <h3>Identity</h3>
        <p>
          {identity.fullName} — born {identity.born}, died {identity.died}.
        </p>
        <p>Places: {identity.places.join(', ')}.</p>
        {identity.languages?.length ? <p>Languages: {identity.languages.join(', ')}.</p> : null}
        <p>Family: {identity.family}</p>
        <p>Education: {identity.education}</p>
        <p>Death: {identity.deathCircumstances}</p>
      </section>

      <section>
        <h3>Timeline</h3>
        <ol className="minds-timeline">
          {timeline.map((t, i) => (
            <li key={i}>
              <strong>{t.year}</strong> — {t.event}
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h3>Works</h3>
        <ul className="minds-works">
          {works.map((w, i) => (
            <li key={i}>
              <strong>{w.title}</strong> ({w.year}) — {w.note}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h3>Key ideas</h3>
        {ideas.map((idea, i) => (
          <div key={i} className="minds-idea">
            <h4>{idea.title}</h4>
            <p>{idea.body}</p>
          </div>
        ))}
      </section>

      <section>
        <h3>Method and mind</h3>
        <p>{method}</p>
      </section>

      {relationships?.length ? (
        <section>
          <h3>Relationships and rivalries</h3>
          <ul>
            {relationships.map((r, i) => (
              <li key={i}>
                <strong>{r.name}</strong> ({r.relation}) — {r.note}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section>
        <h3>The world they lived in</h3>
        <p>{context}</p>
      </section>

      <section>
        <h3>Controversies and flaws</h3>
        {controversies.map((c, i) => (
          <div key={i} className="minds-idea">
            <h4>{c.title}</h4>
            <p>{c.body}</p>
          </div>
        ))}
      </section>

      {blindSpots?.length ? (
        <section>
          <h3>Blind spots</h3>
          <ul>
            {blindSpots.map((spot, i) => (
              <li key={i}>
                <strong>{spot.topic}:</strong> {spot.note}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section>
        <h3>What they could not know</h3>
        <ul>
          {knowledgeBoundary.map((b, i) => (
            <li key={i}>
              <strong>{b.topic}:</strong> {b.note}
            </li>
          ))}
        </ul>
      </section>

      <section className="minds-legacy">
        <h3>After their death</h3>
        <p>{legacy}</p>
        <p className="minds-world-note">
          For readers only — the Mind in chat does not know any of this.
        </p>
      </section>

      {sources?.length ? (
        <section>
          <h3>Sources</h3>
          <ul>
            {sources.map((s, i) => (
              <li key={i}>
                {s.url ? (
                  <a href={s.url} target="_blank" rel="noreferrer">
                    {s.title}
                  </a>
                ) : (
                  s.title
                )}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}

TheirWorld.propTypes = { dossier: PropTypes.object };

/**
 * The lesson the reader brought from a lesson page: its title, a line about
 * the saved answer when there is one, and one starter that opens the argument.
 */
function LessonCard({ lessonContext, mindName, onArgue, returning = false }) {
  return (
    <div className={`minds-lesson-card${returning ? ' minds-lesson-card--returning' : ''}`}>
      <p className="minds-starters-kicker">Arguing about a lesson</p>
      <p className="minds-lesson-card-title">{lessonContext.title}</p>
      <p className="minds-starters-lead">
        {lessonContext.answer ? 'Your saved answer from the lesson is with them. ' : ''}
        Take a side and let {mindName.split(' ')[0]} push back.
      </p>
      <button type="button" className="minds-starter minds-lesson-start" onClick={onArgue}>
        Argue with me about this lesson
      </button>
    </div>
  );
}

LessonCard.propTypes = {
  lessonContext: PropTypes.object.isRequired,
  mindName: PropTypes.string.isRequired,
  onArgue: PropTypes.func.isRequired,
  returning: PropTypes.bool,
};

function MindChat({ mind, onBack }) {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const lessonParam = searchParams.get('lesson') || '';
  const lessonRoute = safeLessonRoute(searchParams.get('route'));
  const [lessonContext, setLessonContext] = useState(null);
  const lessonRef = useRef(null);
  const [tab, setTab] = useState('talk');
  const [dossier, setDossier] = useState(null);
  const [dossierError, setDossierError] = useState(false);
  const [reconOpen, setReconOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [historyState, setHistoryState] = useState('loading'); // loading | ready | failed
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  /* Used of the daily allowance, read from Postgres. It is shown, not guessed:
   * the server decides, and a refused message says when the count resets. */
  const [quota, setQuota] = useState(null);

  useEffect(() => {
    if (!backendEnabled) return undefined;
    let alive = true;
    (async () => {
      try {
        const { data, error } = await supabase.rpc('minds_quota_state');
        if (!alive || error || !Array.isArray(data) || !data[0]) return;
        setQuota({ used: data[0].used, limit: data[0].daily_limit });
      } catch {
        // No quota line is better than a wrong one; the send still fails loudly
        // if the counter cannot be read.
      }
    })();
    return () => {
      alive = false;
    };
  }, []);
  const [streamError, setStreamError] = useState(null);
  const [failed, setFailed] = useState(null);
  const [summary, setSummary] = useState('');
  const [showAllOpeners, setShowAllOpeners] = useState(false);

  const abortRef = useRef(null);
  const streamingRef = useRef(false);
  const threadRef = useRef(null);
  const restoredRef = useRef(false);
  const loadedRef = useRef(false);
  const summaryRef = useRef('');

  useEffect(() => {
    summaryRef.current = summary;
  }, [summary]);

  // A lesson in the URL means the reader came from a lesson page to argue
  // about it. The lesson text is read from the curriculum; a saved answer on
  // the shelf goes with it. No lesson in the URL means an ordinary chat.
  useEffect(() => {
    let alive = true;
    lessonRef.current = null;
    setLessonContext(null);
    const ids = splitLessonParam(lessonParam);
    if (!ids) return undefined;
    loadLessonContext(ids.subject, ids.topicId)
      .then((context) => {
        if (!alive || !context) return;
        lessonRef.current = context;
        setLessonContext(context);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [lessonParam]);

  useEffect(() => {
    let alive = true;
    loadDossier(mind.slug)
      .then((d) => {
        if (alive) setDossier(d);
      })
      .catch(() => {
        if (alive) setDossierError(true);
      });
    return () => {
      alive = false;
    };
  }, [mind.slug]);

  // Load this account's conversation for this Mind once, when it opens.
  useEffect(() => {
    let alive = true;
    loadedRef.current = false;
    setHistoryState('loading');
    setMessages([]);
    setStreamError(null);
    setFailed(null);
    setShowAllOpeners(false);
    setSummary(loadSummary(mind.slug));

    loadMindChat(mind.slug, user?.id)
      .then((saved) => {
        if (!alive) return;
        setMessages(saved);
        setHistoryState('ready');
        loadedRef.current = true;
      })
      .catch(() => {
        if (!alive) return;
        setHistoryState('failed');
        loadedRef.current = true;
      });
    return () => {
      alive = false;
    };
  }, [mind.slug, user?.id]);

  // Save after the answer settles: never mid-stream, never the placeholder.
  useEffect(() => {
    if (!loadedRef.current) return undefined;
    const settled = messages.filter((message) => !message.pending && message.content);
    if (settled.length === 0) return undefined;
    const timer = window.setTimeout(() => {
      saveMindChat(mind.slug, user?.id, messages);
    }, 600);
    return () => window.clearTimeout(timer);
  }, [messages, mind.slug, user?.id]);

  /* Scroll the conversation, not the document: scrollIntoView moved the whole
   * page, so restoring a saved chat put the reader at the last message with the
   * Mind's name and the back link already off screen. The thread is now its own
   * scroll area and the header stays where it is. The first jump after a restore
   * is instant; later messages animate. */
  useEffect(() => {
    const thread = threadRef.current;
    if (!thread) return;
    // An empty conversation has nothing to scroll to. Jumping to the bottom
    // here cut the first suggested question off at the top of the list, so a
    // reader arriving for the first time saw half a sentence.
    if (messages.length === 0) return;
    // Older browsers and test environments have no Element.scrollTo.
    if (typeof thread.scrollTo !== 'function') {
      thread.scrollTop = thread.scrollHeight;
      restoredRef.current = true;
      return;
    }
    thread.scrollTo({
      top: thread.scrollHeight,
      behavior: restoredRef.current ? 'smooth' : 'auto',
    });
    restoredRef.current = true;
  }, [messages, historyState]);

  const openers = dossier?.openers || dossier?.starters || [];
  const visibleOpeners = showAllOpeners ? openers : openers.slice(0, 6);

  const patchAssistant = useCallback((patch) => {
    setMessages((prev) => {
      const next = [...prev];
      const last = next[next.length - 1];
      if (last?.role === 'assistant' && last.pending) {
        next[next.length - 1] = { ...last, ...patch };
      }
      return next;
    });
  }, []);

  const run = useCallback(
    (content, history, idempotencyKey) => {
      setStreaming(true);
      streamingRef.current = true;
      setStreamError(null);
      setFailed(null);

      const controller = new AbortController();
      abortRef.current = controller;
      let assembled = '';

      streamMindReply(
        {
          slug: mind.slug,
          message: content,
          history,
          summary: summaryRef.current,
          idempotencyKey,
          lesson: lessonRef.current,
        },
        {
          signal: controller.signal,
          onMeta: (meta) => {
            if (meta.summary) {
              setSummary(meta.summary);
              summaryRef.current = meta.summary;
              saveSummary(mind.slug, meta.summary);
            }
            patchAssistant({ grounded: meta.grounded, sources: meta.sources });
          },
          onDelta: (delta) => {
            assembled += delta;
            patchAssistant({ content: assembled });
          },
          onDone: () => {
            if (!assembled.trim()) {
              // An empty or malformed stream is a failure, not a blank answer.
              patchAssistant({ pending: false, error: true });
              setStreamError({ message: 'The Mind sent an empty reply. Try again.', code: 'empty' });
              setFailed({ content, history, idempotencyKey });
              setStreaming(false);
              return;
            }
            patchAssistant({ pending: false });
            recordEvent('mind_message_sent');
          },
          onError: (err) => {
            const message =
              err instanceof MindsApiError ? err.message : 'Something went wrong. Try again.';
            if (assembled) {
              // Keep the partial answer rather than throwing it away.
              patchAssistant({ content: assembled, pending: false, truncated: true });
            } else {
              patchAssistant({ pending: false, error: true });
            }
            setStreamError({ message, code: err instanceof MindsApiError ? err.code : '' });
            setFailed({ content, history, idempotencyKey });
            setStreaming(false);
          },
        }
      ).finally(() => {
        setStreaming(false);
        streamingRef.current = false;
        abortRef.current = null;
        setMessages((prev) => {
          const next = [...prev];
          const last = next[next.length - 1];
          if (last?.role === 'assistant' && last.pending) {
            next[next.length - 1] = { ...last, pending: false };
          }
          return next;
        });
      });
    },
    [mind.slug, patchAssistant]
  );

  const send = useCallback(
    (text) => {
      const content = (text ?? input).trim();
      if (!content || streaming || streamingRef.current) return;
      streamingRef.current = true;
      setInput('');

      const history = messages
        .filter((m) => !m.pending && m.content && !m.error)
        // A long reply can be longer than the server accepts per history item,
        // and one oversized item made every later turn fail as unreadable.
        .map((m) => ({ role: m.role, content: String(m.content).slice(0, 2400) }));

      const userMsg = { role: 'user', content, ts: Date.now() };
      const assistantMsg = { role: 'assistant', content: '', pending: true, ts: Date.now() };
      setMessages((prev) => [...prev, userMsg, assistantMsg].slice(-MAX_STORED_MESSAGES));
      const idempotencyKey =
        typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      run(content, history, idempotencyKey);
    },
    [input, messages, run, streaming]
  );

  const retry = useCallback(() => {
    if (!failed || streaming || streamingRef.current) return;
    setMessages((prev) => {
      const next = [...prev];
      const last = next[next.length - 1];
      if (last?.role === 'assistant' && (last.error || last.truncated)) next.pop();
      next.push({ role: 'assistant', content: '', pending: true, ts: Date.now() });
      return next;
    });
    // A retry reuses the original key: the server can drop a duplicate instead
    // of spending a second model call on the same message.
    run(failed.content, failed.history, failed.idempotencyKey);
  }, [failed, run, streaming]);

  const stop = useCallback(() => {
    abortRef.current?.abort();
    streamingRef.current = false;
    setStreaming(false);
  }, []);

  // Leaving the room cancels an answer in flight: no wasted tokens and no
  // state update after unmount.
  useEffect(() => () => {
    abortRef.current?.abort();
    abortRef.current = null;
  }, []);

  const clearChat = () => {
    if (streaming) abortRef.current?.abort();
    clearMindChat(mind.slug, user?.id);
    saveSummary(mind.slug, '');
    setSummary('');
    summaryRef.current = '';
    setMessages([]);
    setStreamError(null);
    setFailed(null);
  };

  const onComposerKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      send();
    }
  };

  return (
    <main className="minds-page minds-room">
      <header className="minds-room-head">
        <button type="button" className="minds-back" onClick={onBack}>
          <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" /> All minds
        </button>

        <div className="minds-room-id">
          <span className="minds-monogram" aria-hidden="true">
            {initials(mind.name)}
          </span>
          <div className="minds-room-meta">
            <h1>{mind.name}</h1>
            <p className="minds-room-sub">
              {mind.dates}
              {mind.domain ? ` · ${mind.domain}` : ''}
            </p>
            <p className="minds-room-line">{dossier?.epithet || mind.tagline}</p>
            {/* Permanent, not hidden behind the disclosure: every reply screen
                says this before the first token arrives. */}
            <p className="minds-room-recon-label">
              An AI reconstruction built from their writings — not the real person, and not
              their words.
            </p>
          </div>
        </div>

        <Reconstruction
          dossier={dossier}
          mind={mind}
          open={reconOpen}
          onToggle={() => setReconOpen((o) => !o)}
        />
      </header>

      <div className="minds-tabs minds-room-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'talk'}
          className={`minds-tab ${tab === 'talk' ? 'is-active' : ''}`}
          onClick={() => setTab('talk')}
        >
          Talk
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'world'}
          className={`minds-tab ${tab === 'world' ? 'is-active' : ''}`}
          onClick={() => setTab('world')}
        >
          Their World
        </button>
      </div>

      {tab === 'world' ? (
        dossierError ? (
          <p className="minds-empty">This dossier could not be loaded.</p>
        ) : (
          <TheirWorld dossier={dossier} />
        )
      ) : (
        <>
          {lessonContext ? (
            <div className="minds-lesson-bar">
              <span className="minds-lesson-label">Lesson you just read</span>
              <span className="minds-lesson-title">{lessonContext.title}</span>
              {lessonRoute ? (
                <Link className="minds-lesson-back" to={lessonRoute}>
                  Back to the lesson
                </Link>
              ) : null}
            </div>
          ) : null}
          {/* A reader who already has a conversation with this Mind still
              brought a lesson. The card and its starter stay above the
              thread, so the argument is one click from where they are. */}
          {historyState === 'ready' && lessonContext ? (
            <LessonCard
              lessonContext={lessonContext}
              mindName={mind.name}
              returning={messages.length > 0}
              onArgue={() => send('Argue with me about this lesson.')}
            />
          ) : null}
          <section
            ref={threadRef}
            className="minds-thread"
            aria-label={`Conversation with ${mind.name}`}
            aria-live="polite"
          >
            {historyState === 'loading' && (
              <p className="minds-loading">Loading your conversation…</p>
            )}
            {historyState === 'failed' && (
              <p className="minds-stream-error">
                Your saved conversation could not be loaded. Messages you send now still work, but
                they may not be kept.
              </p>
            )}

            {historyState === 'ready' && messages.length === 0 && (
              <div className="minds-starters">
                <p className="minds-starters-kicker">Begin anywhere</p>
                {/* The epithet is already under the name at the top of the page.
                    Repeating it here put the same long sentence twice on a phone
                    screen, the second time in capitals by way of a shared style. */}
                <p className="minds-starters-lead">
                  Ask anything {mind.name} would have had an opinion about. These are ways in, not a
                  script.
                </p>
                {visibleOpeners.map((s) => (
                  <button key={s} type="button" className="minds-starter" onClick={() => send(s)}>
                    {s}
                  </button>
                ))}
                {openers.length > 6 && (
                  <button
                    type="button"
                    className="minds-starter-more"
                    onClick={() => setShowAllOpeners((v) => !v)}
                  >
                    {showAllOpeners
                      ? 'Show fewer'
                      : `All ${openers.length} questions`}
                  </button>
                )}
                {!dossier && !dossierError && (
                  <p className="minds-loading">Loading questions…</p>
                )}
              </div>
            )}

            {messages.map((m, i) => (
              <article key={i} className={`minds-bubble minds-bubble--${m.role}`}>
                <p className="minds-bubble-who">
                  {m.role === 'user' ? 'You' : mind.name}
                  {m.ts ? <span className="minds-bubble-time"> · {relativeDay(m.ts)}</span> : null}
                </p>
                {m.content ? (
                  <MessageBody content={m.content} />
                ) : m.pending ? (
                  <p className="minds-typing">
                    <span className="minds-typing-dot" />
                    <span className="minds-typing-dot" />
                    <span className="minds-typing-dot" />
                    <span className="minds-typing-label">{mind.name.split(' ')[0]} is thinking</span>
                  </p>
                ) : null}
                {m.truncated && <p className="minds-msg-note">Stopped before the end.</p>}
                {m.role === 'assistant' && !m.pending && (m.grounded || m.sources) && (
                  <GroundedLine grounded={m.grounded} sources={m.sources} />
                )}
                {m.role === 'assistant' && m.error && (
                  <p className="minds-msg-error">No answer came back.</p>
                )}
              </article>
            ))}

            {streamError && (
              <div className="minds-stream-error" role="status">
                <p>{streamError.message}</p>
                {streamError.code === 'unverified' ? (
                  <p>
                    <Link className="minds-retry" to="/verify-email">
                      Confirm your email
                    </Link>
                  </p>
                ) : null}
                {streamError.code === 'unauthorized' ? (
                  <p>
                    <Link className="minds-retry" to="/login">
                      Sign in again
                    </Link>
                  </p>
                ) : null}
                {failed && streamError.code !== 'unauthorized' ? (
                  <button type="button" className="minds-retry" onClick={retry}>
                    Try again
                  </button>
                ) : null}
              </div>
            )}
          </section>

          <form
            className="minds-composer"
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
          >
            <label className="minds-composer-field">
              <span className="minds-visually-hidden">Message {mind.name}</span>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onComposerKeyDown}
                placeholder={
                  messages.length
                    ? 'Push back, ask for an example, or change the subject…'
                    : `Ask ${mind.name.split(' ')[0]} something…`
                }
                rows={1}
                maxLength={2500}
                disabled={streaming}
              />
            </label>
            {streaming ? (
              <button type="button" className="minds-stop" onClick={stop} aria-label="Stop the reply">
                <Square size={14} strokeWidth={1.8} aria-hidden="true" />
              </button>
            ) : (
              <button
                type="submit"
                className="minds-send"
                disabled={!input.trim()}
                aria-label="Send"
              >
                <Send size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
            )}
            {messages.length > 0 && !streaming && (
              <button
                type="button"
                className="minds-clear"
                onClick={clearChat}
                aria-label="Clear conversation"
              >
                <Trash2 size={15} strokeWidth={1.5} aria-hidden="true" />
              </button>
            )}
          </form>
          {quota ? (
            <p className="minds-quota" aria-live="polite">
              {Math.max(0, quota.limit - quota.used)} of {quota.limit} messages left today
            </p>
          ) : null}
          <p className="minds-composer-note">
            Enter to send · Shift + Enter for a new line
          </p>
        </>
      )}
    </main>
  );
}

MindChat.propTypes = {
  mind: PropTypes.object.isRequired,
  onBack: PropTypes.func.isRequired,
};

export default MindChat;
