import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Fa, WordAudioButton } from './Fa';
import { audioAvailable } from '../../languages/tutor/audio';

/**
 * One component per exercise type. Each is a controlled input: the component
 * reports a response, the player checks it. That keeps the rules in one place
 * (steps/engine.js) and makes every exercise testable on its own.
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

/* ---------------- teach ---------------- */

export function Teach({ step, showTranslit = 'always' }) {
  return (
    <div className="lt-teach">
      {step.title ? <p className="lt-kicker">{step.title}</p> : null}
      <div className="lt-teach-word">
        <Fa className="lt-big">{step.target}</Fa>
        <WordAudioButton word={{ id: step.wordId, target: step.target }} />
      </div>
      {step.translit && showTranslit !== 'hidden' ? <p className="lt-translit">{step.translit}</p> : null}
      <p className="lt-meaning">{step.english}</p>
      {step.why ? <p className="lt-why">{step.why}</p> : null}
    </div>
  );
}

/* ---------------- listen-pick ---------------- */

export function ListenPick({ step, value, onChange, locked, result, showTranslit }) {
  const [played, setPlayed] = useState(false);
  const canHear = audioAvailable();
  return (
    <div className="lt-exercise">
      <Prompt>{canHear ? step.prompt : 'No recording yet. Read the word, then pick its meaning.'}</Prompt>
      {canHear ? null : <Fa className="lt-big">{step.audioText}</Fa>}
      <div className="lt-hear-row">
        <WordAudioButton word={{ id: step.wordId, target: step.audioText }} label="Play" />
        {showTranslit !== 'hidden' && played && step.audioTranslit ? (
          <span className="lt-translit">{step.audioTranslit}</span>
        ) : null}
        <button
          type="button"
          className="lt-link"
          onClick={() => setPlayed(true)}
          aria-label="Show transliteration"
        >
          {played ? '' : 'Show transliteration'}
        </button>
      </div>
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
              {/* Hearing exercise: the meaning is the choice, the script is
                  the answer, so it stays hidden until the check. */}
              <span className="lt-option-en">{option.english || option.target}</span>
              {result && option.id === result.answerId ? <Fa>{option.target}</Fa> : null}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- read-pick, both directions ---------------- */

export function ReadPick({ step, value, onChange, locked, result, showTranslit }) {
  const faSide = step.direction === 'en-fa';
  return (
    <div className="lt-exercise">
      <Prompt>{step.prompt}</Prompt>
      <div className="lt-read-target">
        {faSide ? <span className="lt-en-word">{step.target}</span> : <Fa className="lt-big">{step.target}</Fa>}
        {!faSide && step.translit && showTranslit !== 'hidden' ? <p className="lt-translit">{step.translit}</p> : null}
      </div>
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
              {faSide ? <Fa>{option.target}</Fa> : <span className="lt-option-en">{option.target}</span>}
              {faSide && showTranslit !== 'hidden' && option.translit ? (
                <span className="lt-translit">{option.translit}</span>
              ) : null}
            </button>
          </li>
        ))}
      </ul>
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
  const right = useMemo(
    () => orderFor(step.pairs, step.id).map((pair) => pair.id),
    [step]
  );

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

/* ---------------- tile-build ---------------- */

export function TileBuild({ step, value, onChange, locked, showTranslit }) {
  const selected = value || [];
  const remaining = step.tiles.filter((tile) => !selected.includes(tile.id));
  const answerText = selected
    .map((id) => (step.tiles.find((tile) => tile.id === id) || {}).target)
    .filter(Boolean);
  return (
    <div className="lt-exercise">
      <Prompt>{step.prompt}</Prompt>
      <div className={`lt-built ${step.lang === 'fa' ? 'is-fa' : 'is-en'}`} aria-live="polite">
        {answerText.length ? (
          step.lang === 'fa' ? (
            <Fa block>{answerText.join(' ')}</Fa>
          ) : (
            <span>{answerText.join(' ')}</span>
          )
        ) : (
          <span className="lt-placeholder">Tap the tiles in order.</span>
        )}
      </div>
      <div className={`lt-tiles ${step.lang === 'fa' ? 'is-fa' : ''}`}>
        {remaining.map((tile) => (
          <button
            key={tile.id}
            type="button"
            className="lt-tile"
            onClick={() => !locked && onChange([...selected, tile.id])}
            disabled={locked}
          >
            {step.lang === 'fa' ? <Fa>{tile.target}</Fa> : tile.target}
          </button>
        ))}
      </div>
      {selected.length ? (
        <div className="lt-row">
          <button type="button" className="lt-link" onClick={() => onChange([])} disabled={locked}>
            Clear
          </button>
          <button
            type="button"
            className="lt-link"
            onClick={() => onChange(selected.slice(0, -1))}
            disabled={locked}
          >
            Undo
          </button>
        </div>
      ) : null}
      {showTranslit === 'always' ? null : null}
    </div>
  );
}

/* ---------------- letter-join ---------------- */

export function LetterJoin({ step, value, onChange, locked }) {
  const selected = value || [];
  const remaining = step.letters.filter((letter) => !selected.includes(letter.id));
  const joined = selected.map((id) => (step.letters.find((letter) => letter.id === id) || {}).char).join('');
  return (
    <div className="lt-exercise">
      <Prompt>{step.prompt}</Prompt>
      <div className="lt-joined" aria-live="polite">
        {joined ? <Fa className="lt-big">{joined}</Fa> : <span className="lt-placeholder">Tap the letters in order.</span>}
      </div>
      <p className="lt-hint">Watch the shapes change as they join.</p>
      <div className="lt-tiles is-fa">
        {remaining.map((letter) => (
          <button
            key={letter.id}
            type="button"
            className="lt-tile"
            onClick={() => !locked && onChange([...selected, letter.id])}
            disabled={locked}
          >
            <Fa className="lt-letter-tile">{letter.char}</Fa>
          </button>
        ))}
      </div>
      {selected.length ? (
        <button type="button" className="lt-link" onClick={() => onChange([])} disabled={locked}>
          Clear
        </button>
      ) : null}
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

/* ---------------- scene ---------------- */

export function Scene({ step, value, onChange, locked, result, showTranslit }) {
  return (
    <div className="lt-exercise">
      <p className="lt-kicker">A moment</p>
      <p className="lt-situation">{step.situation}</p>
      <div className="lt-dialogue">
        {step.lines.map((line, index) => (
          <p key={`${line.speaker}-${index}`} className="lt-line">
            <span className="lt-speaker">{line.speaker}</span>
            <Fa>{line.target}</Fa>
            {showTranslit !== 'hidden' && line.translit ? <span className="lt-translit">{line.translit}</span> : null}
            <span className="lt-line-en">{line.english}</span>
          </p>
        ))}
      </div>
      <Prompt>{step.prompt}</Prompt>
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
              <Fa>{option.target}</Fa>
              {showTranslit !== 'hidden' && option.translit ? <span className="lt-translit">{option.translit}</span> : null}
              <span className="lt-option-en">{option.english}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- trace ---------------- */

export function Trace({ step, onComplete }) {
  const canvasRef = useRef(null);
  const [drawn, setDrawn] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const context = canvas.getContext('2d');
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.lineWidth = 4;
    context.lineCap = 'round';
    context.strokeStyle = getComputedStyle(canvas).color || '#B1431A';
    let drawing = false;
    let last = null;

    const point = (event) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((event.clientX - rect.left) / rect.width) * canvas.width,
        y: ((event.clientY - rect.top) / rect.height) * canvas.height,
      };
    };
    const start = (event) => {
      drawing = true;
      last = point(event);
      setDrawn(true);
    };
    const move = (event) => {
      if (!drawing) return;
      const next = point(event);
      context.beginPath();
      context.moveTo(last.x, last.y);
      context.lineTo(next.x, next.y);
      context.stroke();
      last = next;
    };
    const end = () => {
      drawing = false;
    };
    canvas.addEventListener('pointerdown', start);
    canvas.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
    return () => {
      canvas.removeEventListener('pointerdown', start);
      canvas.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', end);
    };
  }, []);

  return (
    <div className="lt-exercise">
      <Prompt>{step.prompt}</Prompt>
      <div className="lt-trace">
        <span className={`lt-trace-guide fa ${revealed ? 'is-revealed' : ''}`} lang="fa" dir="rtl" aria-hidden="true">
          {step.glyph}
        </span>
        <canvas ref={canvasRef} width={560} height={220} aria-label="Trace the word with your finger or mouse" />
      </div>
      <p className="lt-hint">Trace over the faint letters. Nothing here is scored.</p>
      <div className="lt-row">
        <button type="button" className="lt-link" onClick={() => setRevealed(true)}>
          {revealed ? 'Model shown' : 'Show the model'}
        </button>
        <button type="button" className="lt-secondary" onClick={onComplete} disabled={!drawn}>
          I traced it
        </button>
      </div>
    </div>
  );
}

/* ---------------- read-story ---------------- */

export function ReadStory({ step, value, onChange, locked, result, showTranslit }) {
  const [open, setOpen] = useState({});
  return (
    <div className="lt-exercise">
      <h3 className="lt-story-title">{step.title}</h3>
      <div className="lt-story">
        {step.paragraphs.map((paragraph, index) => (
          <button
            key={index}
            type="button"
            className="lt-story-line"
            onClick={() => setOpen((previous) => ({ ...previous, [index]: !previous[index] }))}
            aria-expanded={Boolean(open[index])}
          >
            <Fa block>{paragraph.target}</Fa>
            {showTranslit === 'always' && paragraph.translit ? <span className="lt-translit">{paragraph.translit}</span> : null}
            {open[index] ? <span className="lt-story-en">{paragraph.english}</span> : <span className="lt-story-more">Tap for the meaning</span>}
          </button>
        ))}
      </div>
      <Prompt>{step.question.prompt}</Prompt>
      <ul className="lt-options">
        {step.question.options.map((option) => (
          <li key={option.id}>
            <button
              type="button"
              className={optionClass(option, value, result)}
              onClick={() => !locked && onChange(option.id)}
              aria-pressed={value === option.id}
              disabled={locked}
            >
              <Fa>{option.target}</Fa>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export const EXERCISES = {
  teach: Teach,
  'listen-pick': ListenPick,
  'read-pick': ReadPick,
  'match-pairs': MatchPairs,
  'tile-build': TileBuild,
  'letter-spot': LetterSpot,
  scene: Scene,
  'letter-join': LetterJoin,
  trace: Trace,
  'read-story': ReadStory,
};
