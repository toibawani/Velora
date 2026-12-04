import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { ArrowLeft, Send, Trash2 } from 'lucide-react';
import { streamMindReply, MindsApiError } from '../minds/api';
import { loadMindChat, saveMindChat, clearMindChat, MAX_STORED_MESSAGES } from '../minds/chatStore';
import { useAuth } from '../auth/AuthContext';
import '../styles/Minds.css';

/**
 * One Mind: the chat surface and the Their World reading tab.
 *
 * The dossier JSON is lazy-loaded per slug — it powers the starter questions,
 * the Their World tab, and nothing else on this screen. The conversation is
 * stored per account in mind_chats (see minds/chatStore.js), so it follows the
 * reader to another device and stays invisible to anyone else on this one.
 *
 * Only the last twelve turns are sent to the model; the whole conversation up
 * to 200 messages stays in the row.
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

function Disclaimer() {
  return (
    <p className="minds-disclaimer">
      A reconstruction based on their writings and the historical record. Not the real person.
    </p>
  );
}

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

function TheirWorld({ dossier }) {
  if (!dossier) return <p className="minds-loading">Loading the dossier…</p>;
  const { identity, timeline, works, ideas, method, relationships, context, controversies, knowledgeBoundary, legacy, sources, verified } = dossier;
  return (
    <div className="minds-world">
      <p className="minds-world-note">
        {verified
          ? 'Researched from primary and scholarly sources.'
          : 'Written from memory — flagged for fact-checking.'}
      </p>

      <section>
        <h3>Identity</h3>
        <p>{identity.fullName} — born {identity.born}, died {identity.died}.</p>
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
            <li key={i}><strong>{t.year}</strong> — {t.event}</li>
          ))}
        </ol>
      </section>

      <section>
        <h3>Works</h3>
        <ul className="minds-works">
          {works.map((w, i) => (
            <li key={i}><strong>{w.title}</strong> ({w.year}) — {w.note}</li>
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

      {relationships.length ? (
        <section>
          <h3>Relationships and rivalries</h3>
          <ul>
            {relationships.map((r, i) => (
              <li key={i}><strong>{r.name}</strong> ({r.relation}) — {r.note}</li>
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

      <section>
        <h3>What they could not know</h3>
        <ul>
          {knowledgeBoundary.map((b, i) => (
            <li key={i}><strong>{b.topic}:</strong> {b.note}</li>
          ))}
        </ul>
      </section>

      <section className="minds-legacy">
        <h3>After their death</h3>
        <p>{legacy}</p>
        <p className="minds-world-note">For readers only — the Mind in chat does not know any of this.</p>
      </section>

      {sources.length ? (
        <section>
          <h3>Sources</h3>
          <ul>
            {sources.map((s, i) => (
              <li key={i}>{s.url ? <a href={s.url} target="_blank" rel="noreferrer">{s.title}</a> : s.title}</li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}

TheirWorld.propTypes = { dossier: PropTypes.object };

function MindChat({ mind, onBack }) {
  const { user } = useAuth();
  const [tab, setTab] = useState('talk');
  const [dossier, setDossier] = useState(null);
  const [dossierError, setDossierError] = useState(false);
  const [messages, setMessages] = useState([]);
  const [historyState, setHistoryState] = useState('loading'); // loading | ready | failed
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [streamError, setStreamError] = useState(null);
  const abortRef = useRef(null);
  const listEndRef = useRef(null);
  const loadedRef = useRef(false);

  useEffect(() => {
    let alive = true;
    loadDossier(mind.slug)
      .then((d) => { if (alive) setDossier(d); })
      .catch(() => { if (alive) setDossierError(true); });
    return () => { alive = false; };
  }, [mind.slug]);

  // Load this account's conversation for this Mind once, when it opens.
  useEffect(() => {
    let alive = true;
    loadedRef.current = false;
    setHistoryState('loading');
    setMessages([]);
    setStreamError(null);
    loadMindChat(mind.slug)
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
    return () => { alive = false; };
  }, [mind.slug, user?.id]);

  // Save after the answer settles: never mid-stream, never the placeholder.
  useEffect(() => {
    if (!loadedRef.current || !user?.id) return undefined;
    const settled = messages.filter((message) => !message.pending && message.content);
    if (settled.length === 0) return undefined;
    const timer = window.setTimeout(() => {
      saveMindChat(mind.slug, user.id, messages);
    }, 500);
    return () => window.clearTimeout(timer);
  }, [messages, mind.slug, user?.id]);

  useEffect(() => {
    listEndRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'end' });
  }, [messages]);

  const starters = dossier?.starters || [];

  const send = useCallback(
    (text) => {
      const content = (text ?? input).trim();
      if (!content || streaming) return;
      setInput('');
      setStreamError(null);

      const historyForApi = messages
        .filter((m) => !m.pending && m.content)
        .map((m) => ({ role: m.role, content: m.content }));

      const userMsg = { role: 'user', content, ts: Date.now() };
      const assistantMsg = { role: 'assistant', content: '', pending: true, ts: Date.now() };
      setMessages((prev) => [...prev, userMsg, assistantMsg].slice(-MAX_STORED_MESSAGES));
      setStreaming(true);

      const controller = new AbortController();
      abortRef.current = controller;

      const patchAssistant = (patch) => {
        setMessages((prev) => {
          const next = [...prev];
          const last = next[next.length - 1];
          if (last?.role === 'assistant' && last.pending) {
            next[next.length - 1] = { ...last, ...patch };
          }
          return next;
        });
      };

      let assembled = '';
      streamMindReply(
        { slug: mind.slug, message: content, history: historyForApi },
        {
          signal: controller.signal,
          onMeta: (meta) => patchAssistant({ grounded: meta.grounded, sources: meta.sources }),
          onDelta: (delta) => {
            assembled += delta;
            patchAssistant({ content: assembled });
          },
          onDone: () => patchAssistant({ pending: false }),
          onError: (err) => {
            patchAssistant({ pending: false, error: true });
            setStreamError(err instanceof MindsApiError ? err.message : 'Something went wrong.');
            setStreaming(false);
          },
        }
      ).finally(() => {
        setStreaming(false);
        abortRef.current = null;
      });
    },
    [input, messages, mind.slug, streaming]
  );

  const clearChat = () => {
    if (streaming) abortRef.current?.abort();
    clearMindChat(mind.slug);
    setMessages([]);
    setStreamError(null);
  };

  return (
    <main className="minds-page minds-room">
      <header className="minds-header">
        <button type="button" className="minds-back" onClick={onBack}>
          <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" /> All minds
        </button>
        <div className="minds-room-title">
          <h1>{mind.name}</h1>
          <p className="minds-room-sub">
            {mind.dates}
            {mind.domain ? ` · ${mind.domain}` : ''} · {mind.groups.join(' · ')}
          </p>
        </div>
        <Disclaimer />
      </header>

      <div className="minds-tabs minds-room-tabs" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'talk'} className={`minds-tab ${tab === 'talk' ? 'is-active' : ''}`} onClick={() => setTab('talk')}>
          Talk
        </button>
        <button type="button" role="tab" aria-selected={tab === 'world'} className={`minds-tab ${tab === 'world' ? 'is-active' : ''}`} onClick={() => setTab('world')}>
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
          <section className="minds-thread" aria-label={`Conversation with ${mind.name}`} aria-live="polite">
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
                <p>Where do you want to start?</p>
                {starters.map((s) => (
                  <button key={s} type="button" className="minds-starter" onClick={() => send(s)}>
                    {s}
                  </button>
                ))}
                {!dossier && !dossierError && <p className="minds-loading">Loading starter questions…</p>}
              </div>
            )}
            {messages.map((m, i) => (
              <article key={i} className={`minds-bubble minds-bubble--${m.role}`}>
                <p className="minds-bubble-who">{m.role === 'user' ? 'You' : mind.name}</p>
                {m.content ? <MessageBody content={m.content} /> : m.pending ? <p className="minds-typing">…</p> : null}
                {m.role === 'assistant' && !m.pending && (m.grounded || m.sources) && (
                  <GroundedLine grounded={m.grounded} sources={m.sources} />
                )}
                {m.role === 'assistant' && m.error && <p className="minds-msg-error">No answer came back.</p>}
              </article>
            ))}
            {streamError && <p className="minds-stream-error">{streamError}</p>}
            <div ref={listEndRef} />
          </section>

          <form
            className="minds-composer"
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={mind.mode === 'text' ? 'Ask about their teachings and the historical record…' : `Ask ${mind.name.split(' ')[0]} something…`}
              aria-label="Message"
              maxLength={4000}
              disabled={streaming}
            />
            <button type="submit" className="minds-send" disabled={streaming || !input.trim()} aria-label="Send">
              <Send size={16} strokeWidth={1.5} aria-hidden="true" />
            </button>
            {messages.length > 0 && (
              <button type="button" className="minds-clear" onClick={clearChat} aria-label="Clear conversation">
                <Trash2 size={15} strokeWidth={1.5} aria-hidden="true" />
              </button>
            )}
          </form>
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
