import React, { useState, useEffect, useRef, useCallback } from 'react';
import PropTypes from 'prop-types';
import { ArrowCounterClockwise as RotateCcw } from '@phosphor-icons/react/dist/csr/ArrowCounterClockwise';
import { Lightning as Zap } from '@phosphor-icons/react/dist/csr/Lightning';
import { Play } from '@phosphor-icons/react/dist/csr/Play';
import { Timer } from '@phosphor-icons/react/dist/csr/Timer';
import { Trophy } from '@phosphor-icons/react/dist/csr/Trophy';
import { getGameResult, recordGameResult } from '../utils/gameResults';
import '../styles/BrainArcade.css';

/**
 * Brain Arcade: four fast, score-chasing rounds.
 *
 * Each game is one loop that fits on a phone screen: a clear rule, a score
 * that rises with every correct action, a best score kept on this device, and
 * a Play again button on the end screen. The old brain games asked the reader
 * to think slowly. These ask for speed, and they are honest about what they
 * measure: reaction time, attention, short-term memory and visual search.
 */

const shuffle = (list) => {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const readBest = (gameId) => {
  const record = getGameResult(gameId);
  return record ? record.best : 0;
};

function BestLine({ gameId, best }) {
  const record = getGameResult(gameId);
  return (
    <span className="ba-best" data-testid="arcade-best">
      <Trophy size={14} aria-hidden="true" />
      {best > 0 ? `Best ${best}` : 'No best yet'}
      {record && record.plays > 1 && record.best === best ? ' · new record' : ''}
    </span>
  );
}

BestLine.propTypes = { gameId: PropTypes.string.isRequired, best: PropTypes.number.isRequired };

function EndCard({ gameId, score, best, detail, onRestart }) {
  const isRecord = score > 0 && score >= best && getGameResult(gameId)?.plays > 1;
  return (
    <div className="ba-end" data-testid="arcade-end">
      <p className="ba-end-kicker">{isRecord ? 'New personal best' : 'Round over'}</p>
      <p className="ba-end-score">{score}</p>
      {detail && <p className="ba-end-detail">{detail}</p>}
      <p className="ba-end-best">
        <Trophy size={14} aria-hidden="true" /> Best {best}
      </p>
      <div className="ba-end-actions">
        <button type="button" className="ba-btn ba-btn-primary" onClick={onRestart}>
          <RotateCcw size={15} aria-hidden="true" /> Play again
        </button>
      </div>
    </div>
  );
}

EndCard.propTypes = {
  gameId: PropTypes.string.isRequired,
  score: PropTypes.number.isRequired,
  best: PropTypes.number.isRequired,
  detail: PropTypes.string,
  onRestart: PropTypes.func.isRequired,
};

// ============================================================================
// 1. REFLEX RUSH
// ============================================================================
function ReflexRush() {
  const TOTAL_ROUNDS = 5;
  const MAX_SCORE = 3000;
  const [phase, setPhase] = useState('idle'); // idle | waiting | go | done
  const [times, setTimes] = useState([]);
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState('Five rounds. Tap the moment it turns green.');
  const [best, setBest] = useState(() => readBest('arcade-reflex'));
  const timerRef = useRef(null);
  const goAtRef = useRef(0);

  const clearTimer = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = null;
  }, []);

  useEffect(() => () => clearTimer(), [clearTimer]);

  const arm = useCallback(() => {
    clearTimer();
    setPhase('waiting');
    setMessage('Wait for green...');
    timerRef.current = setTimeout(() => {
      goAtRef.current = performance.now();
      setPhase('go');
      setMessage('TAP NOW');
    }, 700 + Math.random() * 1600);
  }, [clearTimer]);

  const start = () => {
    clearTimer();
    setTimes([]);
    setScore(0);
    arm();
  };

  const hit = () => {
    if (phase === 'waiting') {
      clearTimer();
      setMessage('Too early. Wait for the green.');
      timerRef.current = setTimeout(arm, 700);
      return;
    }
    if (phase !== 'go') return;
    clearTimer();
    const ms = Math.round(performance.now() - goAtRef.current);
    const nextTimes = [...times, ms];
    const points = Math.max(50, 600 - ms);
    const nextScore = score + points;
    setTimes(nextTimes);
    setScore(nextScore);
    if (nextTimes.length >= TOTAL_ROUNDS) {
      const average = Math.round(nextTimes.reduce((sum, value) => sum + value, 0) / nextTimes.length);
      const record = recordGameResult('arcade-reflex', { score: nextScore, max: MAX_SCORE });
      setBest(record.best);
      setPhase('done');
      setMessage(`Average reaction time: ${average} ms`);
      return;
    }
    setPhase('waiting');
    setMessage(`${ms} ms. Next...`);
    timerRef.current = setTimeout(arm, 750);
  };

  return (
    <div className="ba-game">
      <div className="ba-head">
        <div>
          <span className="ba-tag">Reaction speed</span>
          <h3 className="ba-title">Reflex Rush</h3>
        </div>
        <div className="ba-stats">
          <span>Round {Math.min(times.length + 1, TOTAL_ROUNDS)}/{TOTAL_ROUNDS}</span>
          <span>Score {score}</span>
          <BestLine gameId="arcade-reflex" best={best} />
        </div>
      </div>

      {phase === 'idle' && (
        <div className="ba-intro">
          <p>
            Five rounds. A dark pad turns green after a random pause. Tap the pad as fast as you
            can once it does. Fingertip speed counts more than force; the fastest human reactions
            land near 200 ms.
          </p>
          <button type="button" className="ba-btn ba-btn-primary" onClick={start}>
            <Play size={16} aria-hidden="true" /> Start round
          </button>
        </div>
      )}

      {phase === 'done' && (
        <EndCard
          gameId="arcade-reflex"
          score={score}
          best={best}
          detail={message}
          onRestart={start}
        />
      )}

      {phase !== 'idle' && phase !== 'done' && (
        <>
          <button
            type="button"
            className={`ba-reflex-pad ${phase === 'go' ? 'is-go' : 'is-wait'}`}
            onClick={hit}
            data-testid="reflex-pad"
          >
            <span className="ba-reflex-main">{phase === 'go' ? 'TAP!' : 'Wait...'}</span>
            <span className="ba-reflex-sub">{message}</span>
          </button>
          <p className="ba-hint" role="status" aria-live="polite">
            {message}
          </p>
        </>
      )}
    </div>
  );
}

// ============================================================================
// 2. COLOUR CLASH (STROOP SPRINT)
// ============================================================================
const CLASH_COLOURS = [
  { name: 'RED', hex: '#c0392b' },
  { name: 'BLUE', hex: '#2f6fb0' },
  { name: 'GREEN', hex: '#2e7d54' },
  { name: 'YELLOW', hex: '#b8860b' },
  { name: 'PURPLE', hex: '#7d4a9e' },
  { name: 'ORANGE', hex: '#c46a1b' },
];

const makeClash = () => {
  const word = CLASH_COLOURS[Math.floor(Math.random() * CLASH_COLOURS.length)];
  const mismatched = CLASH_COLOURS.filter((colour) => colour.name !== word.name);
  const ink = Math.random() < 0.8 ? mismatched[Math.floor(Math.random() * mismatched.length)] : word;
  const options = shuffle([
    ink,
    ...shuffle(mismatched.filter((colour) => colour.name !== ink.name)).slice(0, 3),
  ]);
  return { word, ink, options };
};

function ColourClash() {
  const ROUND_MS = 30000;
  const [active, setActive] = useState(false);
  const [prompt, setPrompt] = useState(makeClash);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [left, setLeft] = useState(30);
  const [message, setMessage] = useState('');
  const [finished, setFinished] = useState(false);
  const [best, setBest] = useState(() => readBest('arcade-stroop'));
  const endRef = useRef(0);
  const scoreRef = useRef(0);
  const answerRef = useRef(null);
  const doneRef = useRef(false);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    setActive(false);
    setFinished(true);
    const record = recordGameResult('arcade-stroop', { score: scoreRef.current });
    setBest(record.best);
  }, []);

  useEffect(() => {
    if (!active) return undefined;
    const tick = () => {
      const remaining = Math.max(0, endRef.current - Date.now());
      setLeft(Math.ceil(remaining / 1000));
      if (remaining <= 0) finish();
    };
    tick();
    const id = setInterval(tick, 100);
    return () => clearInterval(id);
  }, [active, finish]);

  const start = () => {
    doneRef.current = false;
    scoreRef.current = 0;
    setScore(0);
    setCombo(0);
    setMessage('');
    setPrompt(makeClash());
    endRef.current = Date.now() + ROUND_MS;
    setLeft(30);
    setFinished(false);
    setActive(true);
  };

  const answer = (name) => {
    if (!active) return;
    if (name === prompt.ink.name) {
      const points = 10 + combo * 2;
      const next = scoreRef.current + points;
      scoreRef.current = next;
      setScore(next);
      setCombo((value) => value + 1);
      setMessage(`+${points}`);
    } else {
      setCombo(0);
      endRef.current -= 1500;
      setMessage('Wrong colour: -1.5s');
    }
    setPrompt(makeClash());
    if (answerRef.current) clearTimeout(answerRef.current);
    answerRef.current = setTimeout(() => setMessage(''), 450);
  };

  useEffect(
    () => () => {
      if (answerRef.current) clearTimeout(answerRef.current);
    },
    []
  );

  return (
    <div className="ba-game">
      <div className="ba-head">
        <div>
          <span className="ba-tag">Focus under pressure</span>
          <h3 className="ba-title">Colour Clash</h3>
        </div>
        <div className="ba-stats">
          <span>
            <Timer size={13} aria-hidden="true" /> {left}s
          </span>
          <span>Score {score}</span>
          <span>Combo x{combo}</span>
          <BestLine gameId="arcade-stroop" best={best} />
        </div>
      </div>

      {!active ? (
        <div className="ba-intro">
          {finished ? (
            <EndCard
              gameId="arcade-stroop"
              score={score}
              best={best}
              detail="Time is up."
              onRestart={start}
            />
          ) : (
            <>
              <p>
                A colour word appears in a different ink colour. Tap the colour of the ink, not the
                word. You get 30 seconds, and a streak adds two points to every hit after it.
              </p>
              <button type="button" className="ba-btn ba-btn-primary" onClick={start}>
                <Play size={16} aria-hidden="true" /> Start 30 seconds
              </button>
            </>
          )}
        </div>
      ) : (
        <>
          <div className="ba-clash-stage">
            <span className="ba-clash-word" style={{ color: prompt.ink.hex }} data-testid="clash-word">
              {prompt.word.name}
            </span>
            <span className="ba-clash-feedback" role="status" aria-live="polite">
              {message || 'Tap the ink colour'}
            </span>
          </div>
          <div className="ba-clash-options">
            {prompt.options.map((colour) => (
              <button
                key={colour.name}
                type="button"
                className="ba-clash-btn"
                onClick={() => answer(colour.name)}
              >
                {colour.name}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// ============================================================================
// 3. PATTERN PULSE (MEMORY GRID)
// ============================================================================
function PatternPulse() {
  const [phase, setPhase] = useState('idle'); // idle | showing | input | over
  const [seq, setSeq] = useState([]);
  const [lit, setLit] = useState(-1);
  const [inputIdx, setInputIdx] = useState(0);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => readBest('arcade-memory'));
  const [message, setMessage] = useState('');
  const timersRef = useRef([]);
  const scoreRef = useRef(0);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const schedule = (fn, ms) => {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  };

  const playSequence = useCallback(
    (sequence) => {
      clearTimers();
      setPhase('showing');
      setInputIdx(0);
      setMessage('Watch the pattern...');
      sequence.forEach((tile, index) => {
        schedule(() => setLit(tile), index * 700 + 250);
        schedule(() => setLit(-1), index * 700 + 250 + 450);
      });
      schedule(() => {
        setLit(-1);
        setPhase('input');
        setMessage('Your turn');
      }, sequence.length * 700 + 350);
    },
    [clearTimers]
  );

  const start = () => {
    clearTimers();
    const first = Array.from({ length: 3 }, () => Math.floor(Math.random() * 9));
    scoreRef.current = 0;
    setScore(0);
    setLives(3);
    setSeq(first);
    playSequence(first);
  };

  const finish = () => {
    clearTimers();
    setLit(-1);
    setPhase('over');
    const record = recordGameResult('arcade-memory', { score: scoreRef.current });
    setBest(record.best);
  };

  const tap = (tile) => {
    if (phase !== 'input') return;
    if (seq[inputIdx] !== tile) {
      const remaining = lives - 1;
      setLives(remaining);
      if (remaining <= 0) {
        setMessage('Out of lives.');
        finish();
      } else {
        setMessage(`Wrong tile. ${remaining} ${remaining === 1 ? 'life' : 'lives'} left.`);
        playSequence(seq);
      }
      return;
    }
    if (inputIdx + 1 >= seq.length) {
      const nextLength = seq.length + 1;
      const nextScore = scoreRef.current + seq.length * 10;
      scoreRef.current = nextScore;
      setScore(nextScore);
      setMessage(`Level cleared. Next pattern has ${nextLength} steps.`);
      const nextSeq = Array.from({ length: nextLength }, () => Math.floor(Math.random() * 9));
      setSeq(nextSeq);
      setPhase('showing');
      schedule(() => playSequence(nextSeq), 550);
      return;
    }
    const nextIdx = inputIdx + 1;
    setInputIdx(nextIdx);
    setMessage(`${nextIdx}/${seq.length}`);
  };

  return (
    <div className="ba-game">
      <div className="ba-head">
        <div>
          <span className="ba-tag">Short-term memory</span>
          <h3 className="ba-title">Pattern Pulse</h3>
        </div>
        <div className="ba-stats">
          <span>Level {Math.max(0, seq.length - 2)}</span>
          <span>Score {score}</span>
          <span>Lives {lives}</span>
          <BestLine gameId="arcade-memory" best={best} />
        </div>
      </div>

      {phase === 'idle' && (
        <div className="ba-intro">
          <p>
            Watch the tiles light up in order, then tap them in the same order. Every level adds
            one more step. You have three lives, and a wrong tap repeats the same pattern.
          </p>
          <button type="button" className="ba-btn ba-btn-primary" onClick={start}>
            <Play size={16} aria-hidden="true" /> Start pattern
          </button>
        </div>
      )}

      {phase === 'over' && (
        <EndCard gameId="arcade-memory" score={score} best={best} onRestart={start} />
      )}

      {phase !== 'idle' && phase !== 'over' && (
        <>
          <div className="ba-grid" data-testid="pulse-grid">
            {Array.from({ length: 9 }, (_, tile) => (
              <button
                key={tile}
                type="button"
                aria-label={`Tile ${tile + 1}`}
                className={`ba-tile ${lit === tile ? 'is-lit' : ''} ${
                  phase === 'input' ? 'is-live' : ''
                }`}
                onClick={() => tap(tile)}
              />
            ))}
          </div>
          <p className="ba-hint" role="status" aria-live="polite">
            {message}
          </p>
        </>
      )}
    </div>
  );
}

// ============================================================================
// 4. ODD ONE OUT BLITZ
// ============================================================================
function OddOneBlitz() {
  const ROUND_MS = 30000;
  const [active, setActive] = useState(false);
  const [score, setScore] = useState(0);
  const [size, setSize] = useState(3);
  const [odd, setOdd] = useState(0);
  const [left, setLeft] = useState(30);
  const [message, setMessage] = useState('');
  const [finished, setFinished] = useState(false);
  const [best, setBest] = useState(() => readBest('arcade-blitz'));
  const [hits, setHits] = useState(0);
  const endRef = useRef(0);
  const scoreRef = useRef(0);
  const sizeRef = useRef(3);
  const flashRef = useRef(null);
  const doneRef = useRef(false);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    setActive(false);
    setFinished(true);
    const record = recordGameResult('arcade-blitz', { score: scoreRef.current });
    setBest(record.best);
  }, []);

  useEffect(() => {
    if (!active) return undefined;
    const tick = () => {
      const remaining = Math.max(0, endRef.current - Date.now());
      setLeft(Math.ceil(remaining / 1000));
      if (remaining <= 0) finish();
    };
    tick();
    const id = setInterval(tick, 100);
    return () => clearInterval(id);
  }, [active, finish]);

  useEffect(
    () => () => {
      if (flashRef.current) clearTimeout(flashRef.current);
    },
    []
  );

  const newRound = (nextSize) => {
    const count = nextSize * nextSize;
    setSize(nextSize);
    sizeRef.current = nextSize;
    setOdd(Math.floor(Math.random() * count));
  };

  const start = () => {
    doneRef.current = false;
    scoreRef.current = 0;
    setScore(0);
    setHits(0);
    setMessage('');
    newRound(3);
    endRef.current = Date.now() + ROUND_MS;
    setLeft(30);
    setFinished(false);
    setActive(true);
  };

  const tap = (index) => {
    if (!active) return;
    if (index === odd) {
      const nextScore = scoreRef.current + 10;
      scoreRef.current = nextScore;
      setScore(nextScore);
      const nextHits = hits + 1;
      setHits(nextHits);
      setMessage('+10');
      const nextSize = Math.min(6, 3 + Math.floor(nextHits / 4));
      newRound(nextSize);
    } else {
      endRef.current -= 1500;
      setMessage('Not the odd tile: -1.5s');
    }
    if (flashRef.current) clearTimeout(flashRef.current);
    flashRef.current = setTimeout(() => setMessage(''), 400);
  };

  return (
    <div className="ba-game">
      <div className="ba-head">
        <div>
          <span className="ba-tag">Visual search</span>
          <h3 className="ba-title">Odd One Out</h3>
        </div>
        <div className="ba-stats">
          <span>
            <Timer size={13} aria-hidden="true" /> {left}s
          </span>
          <span>Score {score}</span>
          <BestLine gameId="arcade-blitz" best={best} />
        </div>
      </div>

      {!active ? (
        <div className="ba-intro">
          {finished ? (
            <EndCard
              gameId="arcade-blitz"
              score={score}
              best={best}
              detail="Time is up."
              onRestart={start}
            />
          ) : (
            <>
              <p>
                One tile in the grid is turned. Find it and tap it before the 30 seconds run out.
                Every four hits the grid grows, and a wrong tap costs 1.5 seconds.
              </p>
              <button type="button" className="ba-btn ba-btn-primary" onClick={start}>
                <Play size={16} aria-hidden="true" /> Start 30 seconds
              </button>
            </>
          )}
        </div>
      ) : (
        <>
          <div
            className="ba-blitz-grid"
            data-testid="blitz-grid"
            style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}
          >
            {Array.from({ length: size * size }, (_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Tile ${index + 1}`}
                className={`ba-blitz-tile ${index === odd ? 'is-odd' : ''}`}
                onClick={() => tap(index)}
              />
            ))}
          </div>
          <p className="ba-hint" role="status" aria-live="polite">
            {message || 'Find the turned tile'}
          </p>
        </>
      )}
    </div>
  );
}

// ============================================================================
// ARCADE SHELL
// ============================================================================
export const ARCADE_GAMES = [
  { id: 'reflex', label: 'Reflex Rush', blurb: 'Tap when it turns green. Five taps, one score.', icon: Zap },
  { id: 'clash', label: 'Colour Clash', blurb: 'Name the ink, not the word. 30 seconds.', icon: Timer },
  { id: 'pulse', label: 'Pattern Pulse', blurb: 'Repeat the flashing pattern. Three lives.', icon: Play },
  { id: 'blitz', label: 'Odd One Out', blurb: 'Find the turned tile before time runs out.', icon: Trophy },
];

BrainArcade.propTypes = {};

export default function BrainArcade() {
  const [active, setActive] = useState('reflex');

  return (
    <div className="ba-shell" data-testid="brain-arcade">
      <div className="ba-mode-row" role="tablist" aria-label="Arcade games">
        {ARCADE_GAMES.map((game) => {
          const Icon = game.icon;
          return (
            <button
              key={game.id}
              type="button"
              role="tab"
              aria-selected={active === game.id}
              className={`ba-mode-btn ${active === game.id ? 'active' : ''}`}
              onClick={() => setActive(game.id)}
            >
              <Icon size={15} aria-hidden="true" />
              <span>{game.label}</span>
            </button>
          );
        })}
      </div>

      <p className="ba-blurb">{ARCADE_GAMES.find((game) => game.id === active).blurb}</p>

      {active === 'reflex' && <ReflexRush />}
      {active === 'clash' && <ColourClash />}
      {active === 'pulse' && <PatternPulse />}
      {active === 'blitz' && <OddOneBlitz />}
    </div>
  );
}
