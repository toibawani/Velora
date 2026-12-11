import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Fa, WordAudioButton } from './Fa';
import { canHear, playClip, subscribe } from '../../languages/tutor/audio';
import { recordingSupported, startRecording, stopRecording, discardRecording } from '../../languages/tutor/recorder';

/**
 * One component per step type. Each is a controlled input: the component
 * reports a response, the player checks it. That keeps the rules in one place
 * (steps/engine.js) and makes every exercise testable on its own.
 *
 * The course is spoken. Every word step is listen, repeat, say. Reading the
 * script supports that; it is not the test.
 */

const optionClass = (option, value, result) => {
  const classes = ['lt-option'];
  if (value === option.id) classes.push('is-picked');
  if (result && option.id === result.answerId) classes.push('is-answer');
  return classes.join(' ');
};

function Prompt({ children }) {
  if (!children) return null;
  return <p className="lt-prompt">{children}</p>;
}

/* ---------------- notice ---------------- */

export function Notice({ step, showTranslit = 'always' }) {
  return (
    <div className="lt-exercise lt-notice">
      <Prompt>{step.prompt}</Prompt>
      <ul className="lt-notice-words">
        {step.words.map((word) => (
          <li key={`${word.target}-${word.english}`} className="lt-notice-word">
            <Fa className="lt-big">{word.target}</Fa>
            <WordAudioButton word={word} label="Hear" />
            {showTranslit !== 'hidden' && word.translit ? <span className="lt-translit">{word.translit}</span> : null}
            <span className="lt-meaning">{word.english}</span>
          </li>
        ))}
      </ul>
      <p className="lt-why">{step.why}</p>
    </div>
  );
}

/* ---------------- hold to record ---------------- */

function RecordHold({ wordId, target }) {
  const [state, setState] = useState('idle');
  const [url, setUrl] = useState(null);
  const [note, setNote] = useState('');
  const mineRef = useRef(null);
  const supported = recordingSupported();

  useEffect(() => () => discardRecording(), []);

  const begin = async () => {
    if (!supported || state === 'recording') return;
    setNote('');
    const started = await startRecording();
    if (!started.ok) {
      setState(started.reason === 'denied' ? 'denied' : 'unsupported');
      return;
    }
    setState('recording');
  };

  const end = async () => {
    if (state !== 'recording') return;
    const result = await stopRecording();
    if (!result.ok) {
      setState('idle');
      return;
    }
    setUrl(result.url);
    setState('recorded');
    if (canHear(wordId)) {
      await playClip(wordId);
      window.setTimeout(() => mineRef.current?.play().catch(() => {}), 900);
    } else {
      mineRef.current?.play().catch(() => {});
    }
  };

  if (!supported) {
    return <p className="lt-note">This browser cannot record. Say it out loud and go on.</p>;
  }

  return (
    <div className="lt-record">
      <p className="lt-hint">
        The microphone is used only here. The recording stays on this device and is deleted when you leave
        this step. Nothing is uploaded.
      </p>
      <div className="lt-row">
        <button
          type="button"
          className={`lt-secondary ${state === 'recording' ? 'is-recording' : ''}`}
          onPointerDown={begin}
          onPointerUp={end}
          onPointerLeave={end}
          onKeyDown={(event) => {
            if (event.key === ' ' || event.key === 'Enter') {
              event.preventDefault();
              begin();
            }
          }}
          onKeyUp={(event) => {
            if (event.key === ' ' || event.key === 'Enter') end();
          }}
        >
          {state === 'recording' ? 'Recording… release to stop' : url ? 'Hold to record again' : 'Hold to record'}
        </button>
        {url ? (
          <button type="button" className="lt-link" onClick={() => mineRef.current?.play().catch(() => {})}>
            Play mine
          </button>
        ) : null}
      </div>
      {url ? <audio ref={mineRef} src={url} preload="auto" className="lt-mine" /> : null}
      {state === 'denied' ? (
        <p className="lt-note">The microphone was blocked. You can still say it out loud and go on.</p>
      ) : null}
      {note ? <p className="lt-note">{note}</p> : null}
      {!canHear(wordId) ? (
        <p className="lt-note">
          No approved recording of {target} yet. Read the transliteration, say it, then compare with your own
          recording.
        </p>
      ) : null}
    </div>
  );
}

/* ---------------- listen and repeat ---------------- */

export function ListenRepeat({ step, showTranslit = 'always' }) {
  const heard = canHear(step.wordId);
  return (
    <div className="lt-exercise">
      <Prompt>{step.prompt || 'Listen, then say it out loud.'}</Prompt>
      <div className="lt-listen-word">
        <Fa className="lt-big">{step.target}</Fa>
        {showTranslit !== 'hidden' && step.translit ? <span className="lt-translit">{step.translit}</span> : null}
        <span className="lt-meaning">{step.english}</span>
      </div>
      <div className="lt-hear-row">
        <WordAudioButton word={{ id: step.wordId, target: step.target }} label="Play" />
        {heard ? <WordAudioButton word={{ id: step.wordId, target: step.target }} label="Slow" slow /> : null}
      </div>
      <p className="lt-say-line">Say it out loud.</p>
      <RecordHold wordId={step.wordId} target={step.target} />
    </div>
  );
}

/* ---------------- say ---------------- */

export function Say({ step, value, onChange, locked }) {
  const [revealed, setRevealed] = useState(false);
  const rating = typeof value === 'string' ? value : null;
  return (
    <div className="lt-exercise">
      <p className="lt-kicker">Say it</p>
      <Prompt>{step.prompt}</Prompt>
      <p className="lt-meaning lt-say-meaning">{step.english}</p>
      {step.why ? <p className="lt-why">{step.why}</p> : null}
      {revealed ? (
        <div className="lt-listen-word">
          <Fa className="lt-big">{step.target}</Fa>
          {step.translit ? <span className="lt-translit">{step.translit}</span> : null}
          <WordAudioButton word={{ id: step.wordId, target: step.target }} label="Play the model" />
        </div>
      ) : (
        <button type="button" className="lt-secondary" onClick={() => setRevealed(true)}>
          Say it, then reveal
        </button>
      )}
      {revealed ? (
        <div className="lt-rate" role="group" aria-label="How did it go?">
          <p className="lt-hint">The app does not grade your pronunciation. You do.</p>
          {[
            ['up', 'Nailed it'],
            ['keep', 'Close'],
            ['down', 'Again'],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`lt-secondary ${rating === id ? 'is-picked' : ''}`}
              onClick={() => !locked && onChange(id)}
              aria-pressed={rating === id}
              disabled={locked}
            >
              {label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/* ---------------- understand ---------------- */

export function Understand({ step, value, onChange, locked, result }) {
  const [audio, setAudio] = useState({ id: null, status: 'idle' });
  useEffect(() => subscribe(setAudio), []);
  const heard = canHear(step.wordId);
  const status = audio.id === step.wordId ? audio.status : 'idle';
  return (
    <div className="lt-exercise">
      <Prompt>{step.prompt || 'Listen. What does it mean?'}</Prompt>
      <div className="lt-hear-row">
        <WordAudioButton word={{ id: step.wordId, target: step.audioText }} label="Play" />
        {heard ? <WordAudioButton word={{ id: step.wordId, target: step.audioText }} label="Slow" slow /> : null}
        {status === 'loading' ? <span className="lt-note">Loading…</span> : null}
      </div>
      {!heard ? (
        <p className="lt-note">
          No approved recording yet. Read the line and pick its meaning.
          <Fa block className="lt-big">{step.audioText}</Fa>
        </p>
      ) : null}
      <ul className="lt-options">
        {step.options.map((option) => (
          <li key={option.id}>
            <button
              type="button"
              className={optionClass(option, value, result)}
              onClick={() => !locked && onChange(option.id)}
              aria-pressed={value === option.id}
              disabled={locked}
            >
              <span className="lt-option-en">{option.english || option.target}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- role-play ---------------- */

export function RolePlay({ step, showTranslit = 'always' }) {
  return (
    <div className="lt-exercise">
      <p className="lt-kicker">A moment</p>
      <p className="lt-situation">{step.situation}</p>
      <div className="lt-dialogue">
        <div className="lt-line">
          <span className="lt-speaker">{step.partner.speaker}</span>
          <Fa>{step.partner.target}</Fa>
          {showTranslit !== 'hidden' && step.partner.translit ? (
            <span className="lt-translit">{step.partner.translit}</span>
          ) : null}
          <span className="lt-line-en">{step.partner.english}</span>
          <WordAudioButton word={{ id: step.partner.wordId, target: step.partner.target }} label="Hear the line" />
        </div>
      </div>
      <p className="lt-say-line">Your turn. Say: {step.reply.english}</p>
      <div className="lt-listen-word">
        <Fa className="lt-big">{step.reply.target}</Fa>
        {showTranslit !== 'hidden' && step.reply.translit ? <span className="lt-translit">{step.reply.translit}</span> : null}
      </div>
      <p className="lt-hint">Say it before you hear the model.</p>
      <WordAudioButton word={{ id: step.reply.wordId, target: step.reply.target }} label="Hear the model" />
    </div>
  );
}

/* ---------------- match-pairs ---------------- */

function orderFor(list, seed) {
  let state = 0;
  for (let index = 0; index < seed.length; index += 1) state = (state * 31 + seed.charCodeAt(index)) >>> 0;
  const out = [...list];
  for (let index = out.length - 1; index > 0; index -= 1) {
    state = (state * 1103515245 + 12345) >>> 0;
    const swap = state % (index + 1);
    [out[index], out[swap]] = [out[swap], out[index]];
  }
  return out;
}

export function MatchPairs({ step, locked, onComplete, showTranslit }) {
  const [matched, setMatched] = useState({});
  const [pickedLeft, setPickedLeft] = useState(null);
  const [misses, setMisses] = useState([]);
  const right = useMemo(() => orderFor(step.pairs, step.id).map((pair) => pair.id), [step]);

  const pickRight = (pairId) => {
    if (locked || !pickedLeft) return;
    if (pickedLeft === pairId) {
      const next = { ...matched, [pickedLeft]: pairId };
      setMatched(next);
      setPickedLeft(null);
      if (Object.keys(next).length === step.pairs.length) onComplete({ matched: next });
    } else {
      setMisses((previous) => [...previous, pairId]);
      setPickedLeft(null);
    }
  };

  return (
    <div className="lt-exercise">
      <Prompt>{step.prompt}</Prompt>
      <div className="lt-match">
        <ul className="lt-match-col" aria-label="Persian">
          {step.pairs.map((pair) => (
            <li key={pair.id}>
              <button
                type="button"
                className={`lt-match-card ${pickedLeft === pair.id ? 'is-picked' : ''} ${matched[pair.id] ? 'is-done' : ''}`}
                onClick={() => !locked && !matched[pair.id] && setPickedLeft(pair.id)}
                aria-pressed={pickedLeft === pair.id}
                disabled={locked || Boolean(matched[pair.id])}
              >
                <Fa>{pair.target}</Fa>
                {showTranslit !== 'hidden' && pair.translit ? <span className="lt-translit">{pair.translit}</span> : null}
              </button>
            </li>
          ))}
        </ul>
        <ul className="lt-match-col" aria-label="English">
          {right.map((pairId) => {
            const pair = step.pairs.find((item) => item.id === pairId);
            const isMatched = Object.values(matched).includes(pairId);
            return (
              <li key={pairId}>
                <button
                  type="button"
                  className={`lt-match-card ${isMatched ? 'is-done' : ''} ${misses.includes(pairId) ? 'is-miss' : ''}`}
                  onClick={() => pickRight(pairId)}
                  disabled={locked || isMatched}
                >
                  {pair.english}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      {pickedLeft ? <p className="lt-hint">Now tap its meaning.</p> : null}
    </div>
  );
}

/* ---------------- letter-spot ---------------- */

export function LetterSpot({ step, value, onChange, locked, result }) {
  return (
    <div className="lt-exercise">
      <Prompt>{step.prompt}</Prompt>
      <div className="lt-letter-grid" role="group" aria-label="Letters">
        {step.options.map((option) => (
          <button
            key={option.id}
            type="button"
            className={`lt-letter ${value === option.id ? 'is-picked' : ''} ${result && option.id === result.answerId ? 'is-answer' : ''}`}
            onClick={() => !locked && onChange(option.id)}
            aria-pressed={value === option.id}
            disabled={locked}
          >
            <Fa className="lt-letter-glyph">{option.char}</Fa>
            <span className="lt-letter-name">{option.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------- read-story, listen-along ---------------- */

export function ReadStory({ step, showTranslit = 'always' }) {
  const [open, setOpen] = useState({});
  return (
    <div className="lt-exercise">
      <h3 className="lt-story-title">{step.title}</h3>
      <p className="lt-hint">Play each line and read along. Tap a line for its meaning. Then say two lines out loud.</p>
      <div className="lt-story">
        {step.lines.map((line, index) => (
          <div key={`${line.target}-${index}`} className="lt-story-line">
            <div className="lt-story-head">
              <Fa block>{line.target}</Fa>
              <WordAudioButton word={{ id: line.wordId, target: line.target }} label="Play" />
            </div>
            {showTranslit !== 'hidden' && line.translit ? <span className="lt-translit">{line.translit}</span> : null}
            <button
              type="button"
              className="lt-link"
              onClick={() => setOpen((previous) => ({ ...previous, [index]: !previous[index] }))}
              aria-expanded={Boolean(open[index])}
            >
              {open[index] ? line.english : 'Meaning'}
            </button>
          </div>
        ))}
      </div>
      <p className="lt-say-line">Say two of these lines out loud.</p>
    </div>
  );
}

export const EXERCISES = {
  notice: Notice,
  'listen-repeat': ListenRepeat,
  say: Say,
  understand: Understand,
  'role-play': RolePlay,
  'match-pairs': MatchPairs,
  'letter-spot': LetterSpot,
  'read-story': ReadStory,
};
