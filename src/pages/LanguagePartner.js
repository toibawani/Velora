import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { z } from 'zod';
import { findLanguage } from '../languages/registry';
import { loadLanguageProgress, inferLevel, recentCompletedLessons, saveWord } from '../languages/progress';
import { streamLanguageReply, LanguageBotApiError } from '../languages/api';
import { speechSupported, availableVoice } from '../languages/audio';
import '../styles/Languages.css';

const replySchema = z.object({
  reply: z.object({ target: z.string(), translit: z.string().default(''), english: z.string().default('') }),
  correction: z
    .union([z.null(), z.object({ said: z.string(), better: z.string(), why: z.string() })])
    .default(null),
  newWords: z.array(z.object({ word: z.string(), translit: z.string().default(''), meaning: z.string() })).default([]),
  suggestedReplies: z.array(z.string()).default([]),
});

function parseReply(text) {
  try {
    const cleaned = text.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();
    const parsed = JSON.parse(cleaned);
    const result = replySchema.safeParse(parsed);
    if (result.success) return result.data;
  } catch {
    // fall through
  }
  return { reply: { target: text, translit: '', english: '' }, correction: null, newWords: [], suggestedReplies: [] };
}

export default function LanguagePartner() {
  const { langId } = useParams();
  const lang = findLanguage(langId);
  const [pack, setPack] = useState(null);
  const [progress, setProgress] = useState(() => loadLanguageProgress(langId));
  const [level, setLevel] = useState(progress.level || 'A0');
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [streamError, setStreamError] = useState(null);
  const abortRef = useRef(null);
  const threadRef = useRef(null);

  useEffect(() => {
    if (!lang || lang.status !== 'available') return;
    import(`../languages/packs/${langId}.json`)
      .then((m) => setPack(m.default || m))
      .catch(() => {});
  }, [langId, lang]);

  useEffect(() => {
    const p = loadLanguageProgress(langId);
    setProgress(p);
    if (pack) setLevel(inferLevel(langId, pack));
  }, [langId, pack]);

  const inferredLevel = useMemo(() => {
    if (!pack) return level;
    return inferLevel(langId, pack);
  }, [pack, langId, level]);

  const mode = progress.translitMode || 'always';
  const showTranslit = mode !== 'hidden';
  const showEnglish = progress.showEnglish !== false;

  const goals = useMemo(() => {
    if (!pack) return 'none yet';
    return recentCompletedLessons(langId, pack).join(', ') || 'none yet';
  }, [pack, langId]);

  const send = async (text) => {
    const content = (text ?? input).trim();
    if (!content || streaming) return;
    setInput('');
    setStreamError(null);

    const history = messages
      .filter((m) => m.content && !m.pending && !m.error)
      // The server refuses an item over 2500 characters, and more than 20.
      .map((m) => ({ role: m.role, content: String(m.content).slice(0, 2400) }))
      .slice(-20);

    const userMsg = { role: 'user', content, ts: Date.now(), parsed: null };
    const assistantMsg = { role: 'assistant', content: '', parsed: null, pending: true, ts: Date.now() };
    setMessages((prev) => [...prev, userMsg, assistantMsg]);

    const idempotencyKey =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

    const controller = new AbortController();
    abortRef.current = controller;
    setStreaming(true);
    let acc = '';

    await streamLanguageReply(
      { language: lang.name, level: inferredLevel || level, message: content, history, goals, idempotencyKey },
      {
        signal: controller.signal,
        onDelta: (delta) => {
          acc += delta;
          setMessages((prev) => {
            const next = [...prev];
            const last = next[next.length - 1];
            if (last?.role === 'assistant' && last.pending) {
              next[next.length - 1] = { ...last, content: acc };
            }
            return next;
          });
        },
        onDone: () => {
          const parsed = parseReply(acc);
          setMessages((prev) => {
            const next = [...prev];
            const last = next[next.length - 1];
            if (last?.role === 'assistant') {
              next[next.length - 1] = { ...last, content: acc, parsed, pending: false };
            }
            return next;
          });
          setStreaming(false);
          abortRef.current = null;
        },
        onError: (err) => {
          setStreamError(err instanceof LanguageBotApiError ? err.message : 'Something went wrong.');
          setMessages((prev) => {
            const next = [...prev];
            const last = next[next.length - 1];
            if (last?.role === 'assistant' && last.pending) {
              next[next.length - 1] = { ...last, pending: false, error: true };
            }
            return next;
          });
          setStreaming(false);
          abortRef.current = null;
        },
      }
    );
  };

  // Leaving the page stops the reply, so nothing keeps streaming unseen.
  useEffect(() => () => abortRef.current?.abort(), [langId]);

  const handleSuggested = (text) => send(text);

  if (!lang) return <div className="ui-page"><p>Unknown language.</p></div>;

  return (
    <div className="lang-partner-shell" dir="ltr" lang={lang.isoCode}>
      <header className="lang-partner-head">
        <p className="lang-hero-eyebrow">{lang.partner?.nativeTitle || lang.name}</p>
        <h1 className="lang-partner-title">{lang.partner?.name || `${lang.name} partner`}</h1>
        <p className="lang-partner-tag">{lang.partner?.tagline}</p>
        <div className="lang-partner-meta">
          <span>Level <strong>{inferredLevel || level}</strong></span>
          <span>Recent lessons: <strong>{goals}</strong></span>
          <Link to={`/languages/${langId}`}>Back to path</Link>
        </div>
      </header>

      <p className="lang-review-note">
        Your partner is an AI, not a native speaker. It says so if asked.
      </p>

      <section ref={threadRef} className="lang-chat-thread" aria-live="polite">
        {messages.length === 0 && (
          <div className="lang-empty">
            Say salaam, or pick a topic. You are never stuck on a blank box.
            <div className="lang-chips" style={{ justifyContent: 'center', marginTop: 'var(--space-4)' }}>
              {['Hello, how are you?', 'Let us order tea', 'I am lost, where is the metro?', 'Roleplay: buying bread at the bakery', 'Teach me a greeting'].map((s) => (
                <button key={s} type="button" className="lang-chip-btn" onClick={() => send(s)} disabled={streaming}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m, i) => {
          const parsed = m.parsed;
          if (m.role === 'user') {
            return (
              <div key={i} className="lang-bubble lang-bubble-user">
                <p dir="auto">{m.content}</p>
              </div>
            );
          }
          return (
            <div key={i} className="lang-bubble lang-bubble-assistant">
              {parsed ? (
                <>
                  <p className="lang-target" dir="auto">{parsed.reply.target}</p>
                  {showTranslit && parsed.reply.translit ? <p className="lang-translit">{parsed.reply.translit}</p> : null}
                  {showEnglish && parsed.reply.english ? <p className="lang-english">{parsed.reply.english}</p> : null}
                  {parsed.correction ? (
                    <div className="lang-correction">
                      <p><strong>You said:</strong> {parsed.correction.said}</p>
                      <p><strong>Better:</strong> {parsed.correction.better}</p>
                      <p>{parsed.correction.why}</p>
                    </div>
                  ) : null}
                  {parsed.newWords?.length ? (
                    <div className="lang-newwords">
                      {parsed.newWords.map((w, j) => (
                        <div key={j} className="lang-newword">
                          <span dir="auto">{w.word}</span>
                          {showTranslit && w.translit ? <span className="lang-translit">({w.translit})</span> : null}
                          <span className="lang-english">— {w.meaning}</span>
                          <button type="button" className="lang-save-word" onClick={() => saveWord(langId, w)}>
                            Save
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : null}
                  {parsed.suggestedReplies?.length ? (
                    <div className="lang-chips">
                      {parsed.suggestedReplies.map((reply, j) => (
                        <button key={j} type="button" className="lang-chip-btn" onClick={() => handleSuggested(reply)} disabled={streaming}>
                          {reply}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </>
              ) : (
                <p dir="auto">{m.content || (m.pending ? '…' : '')}</p>
              )}
            </div>
          );
        })}
      </section>

      {streamError ? <p className="lang-feedback no">{streamError}</p> : null}

      <form
        className="lang-composer"
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
      >
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type in any language…"
          rows={1}
          maxLength={2500}
          disabled={streaming}
          dir={lang.dir}
        />
        <button type="submit" disabled={streaming || !input.trim()}>Send</button>
        {speechSupported() && availableVoice(lang.speechLocale) && (
          <button
            type="button"
            className="lang-audio-btn"
            onClick={() => {
              const Ctor = window.SpeechRecognition || window.webkitSpeechRecognition;
              if (!Ctor) return;
              const rec = new Ctor();
              rec.lang = lang.speechLocale;
              rec.interimResults = false;
              rec.maxAlternatives = 1;
              rec.onresult = (event) => {
                const transcript = event.results?.[0]?.[0]?.transcript;
                if (transcript) setInput(transcript);
              };
              rec.start();
            }}
            aria-label="Speak"
          >
            🎤
          </button>
        )}
      </form>
    </div>
  );
}