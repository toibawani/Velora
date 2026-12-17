import React, { useState, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PERSIAN_ALPHABET } from '../data/persianAlphabet';
import { Fa, WordAudioButton } from '../components/languages/Fa';
import { recordingSupported, startRecording, stopRecording, discardRecording } from '../languages/tutor/recorder';
import '../styles/LanguagesTutor.css';

function LetterCard({ letter }) {
  const [revealed, setRevealed] = useState(false);
  const [rating, setRating] = useState(null);
  const [url, setUrl] = useState(null);
  const [state, setState] = useState('idle');
  const mineRef = useRef(null);
  const supported = recordingSupported();

  const begin = async () => {
    if (!supported || state === 'recording') return;
    const started = await startRecording();
    if (!started.ok) { setState(started.reason === 'denied' ? 'denied' : 'unsupported'); return; }
    setState('recording');
  };
  const end = async () => {
    if (state !== 'recording') return;
    const result = await stopRecording();
    if (!result.ok) { setState('idle'); return; }
    setUrl(result.url);
    setState('recorded');
    if (mineRef.current) mineRef.current.play().catch(() => {});
  };

  React.useEffect(() => () => discardRecording(), []);

  return (
    <article className="lt-alphabet-card">
      <div className="lt-alphabet-glyph"><Fa className="lt-big">{letter.glyph}</Fa></div>
      <h3 className="lt-alphabet-name">{letter.name}</h3>
      <p className="lt-alphabet-sound">{letter.sound}</p>
      <p className="lt-note">{letter.note}</p>
      <div className="lt-forms">
        {Object.entries(letter.forms).map(([key, value]) => (
          <span key={key} className="lt-form"><span className="lt-form-label">{key}</span><Fa>{value}</Fa></span>
        ))}
      </div>
      <div className="lt-alphabet-example">
        <Fa>{letter.example.target}</Fa>
        <span className="lt-translit">{letter.example.translit}</span>
        <span className="lt-meaning">{letter.example.english}</span>
        <WordAudioButton word={{ id: null, target: letter.example.target }} label="Hear" />
      </div>
      <div className="lt-alphabet-actions">
        <span className="lt-audio-off">No recording</span>
        {supported ? (
          <button
            type="button"
            className={`lt-secondary ${state === 'recording' ? 'is-recording' : ''}`}
            onPointerDown={begin}
            onPointerUp={end}
            onPointerLeave={end}
          >
            {state === 'recording' ? 'Recording…' : url ? 'Hold to record again' : 'Hold to record'}
          </button>
        ) : null}
        {url ? <audio ref={mineRef} src={url} preload="auto" /> : null}
        <button type="button" className="lt-secondary" onClick={() => setRevealed(true)}>Say it, then reveal</button>
      </div>
      {revealed ? (
        <div className="lt-rate">
          <p className="lt-hint">The app does not grade your pronunciation. You do.</p>
          {['up', 'keep', 'down'].map((id) => (
            <button key={id} type="button" className={`lt-secondary ${rating === id ? 'is-picked' : ''}`} onClick={() => setRating(id)}>
              {id === 'up' ? 'Nailed it' : id === 'keep' ? 'Close' : 'Again'}
            </button>
          ))}
        </div>
      ) : null}
      {state === 'denied' ? <p className="lt-note">Microphone blocked. Say it out loud and go on.</p> : null}
    </article>
  );
}

export default function LanguageAlphabet() {
  const { langId } = useParams();
  return (
    <div className="lt-focus">
      <header className="lt-focus-bar">
        <Link className="lt-close" to={`/languages/${langId}`}>Close</Link>
        <h1 className="lt-start-title">Alphabet</h1>
      </header>
      <main className="lt-alphabet-grid">
        <p className="lt-note">
          32 letters, in standard order. Many letters share a sound in Tehrani speech (ث، ص، س all sound like "s"). The note on each card says so.
        </p>
        {PERSIAN_ALPHABET.map((letter) => (
          <LetterCard key={letter.glyph + letter.name} letter={letter} />
        ))}
      </main>
    </div>
  );
}
