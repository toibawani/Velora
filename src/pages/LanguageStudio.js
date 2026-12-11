import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import clips from '../languages/tutor/clips.json';
import { buildLexicon } from '../languages/steps/lexicon';
import { Fa } from '../components/languages/Fa';
import pack from '../languages/packs/persian.json';
import '../styles/LanguagesTutor.css';

const DB_NAME = 'velora-studio';
const DB_STORE = 'recordings';
const DB_VERSION = 1;

function openDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(DB_STORE)) db.createObjectStore(DB_STORE, { keyPath: 'id' });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.onerror);
  });
}

async function loadAll() {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(DB_STORE, 'readonly');
    const store = tx.objectStore(DB_STORE);
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

async function saveOne(record) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(DB_STORE, 'readwrite');
    const store = tx.objectStore(DB_STORE);
    store.put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function toBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = String(reader.result || '');
      const base64 = result.split(',')[1] || '';
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

export default function LanguageStudio() {
  const { langId } = useParams();
  const [searchParams] = useSearchParams();
  const allowed = searchParams.get('studio') === '1';
  const lexicon = useMemo(() => buildLexicon(pack), []);
  const wordById = useMemo(() => new Map(lexicon.map((w) => [w.id, w])), [lexicon]);
  const clipIds = useMemo(() => Object.keys(clips.clips || {}), []);

  const [records, setRecords] = useState({});
  const [index, setIndex] = useState(0);
  const [speaker, setSpeaker] = useState('');
  const [consent, setConsent] = useState(false);
  const [correction, setCorrection] = useState('');
  const [checks, setChecks] = useState({ wrongPronunciation: false, wrongText: false, wrongMeaning: false });
  const [recordingUrl, setRecordingUrl] = useState(null);
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const [chunks, setChunks] = useState([]);
  const [status, setStatus] = useState('');

  useEffect(() => {
    if (!allowed) return;
    loadAll().then((all) => {
      const map = {};
      all.forEach((r) => { map[r.id] = r; });
      setRecords(map);
    }).catch(() => {});
  }, [allowed]);

  if (!allowed) {
    return <div className="lt-focus"><p>Not found.</p><Link to={`/languages/${langId}`}>Back</Link></div>;
  }

  const currentId = clipIds[index];
  const currentClip = clips.clips[currentId];
  const currentWord = wordById.get(currentId);
  const currentRecord = records[currentId];

  const startRec = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      const collected = [];
      mr.ondataavailable = (e) => { if (e.data.size > 0) collected.push(e.data); };
      mr.onstop = async () => {
        const blob = new Blob(collected, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setRecordingUrl(url);
        setChunks([blob]);
        stream.getTracks().forEach((t) => t.stop());
      };
      mr.start();
      setMediaRecorder(mr);
      setStatus('Recording…');
    } catch (e) {
      setStatus('Microphone blocked.');
    }
  };

  const stopRec = () => {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop();
      setMediaRecorder(null);
      setStatus('Recorded.');
    }
  };

  const saveCurrent = async () => {
    if (!chunks.length) { setStatus('Record something first.'); return; }
    if (!consent || !speaker.trim()) { setStatus('Consent and speaker name required.'); return; }
    const blob = chunks[0];
    const base64 = await toBase64(blob);
    const record = {
      id: currentId,
      clipId: currentId,
      text: currentClip?.text || currentWord?.target || '',
      speaker: speaker.trim(),
      consent: true,
      recordedAt: new Date().toISOString(),
      base64,
      mimeType: blob.type,
      checks: { ...checks },
      correction: correction.trim(),
      reviewed: false,
    };
    await saveOne(record);
    setRecords((prev) => ({ ...prev, [currentId]: record }));
    setStatus('Saved.');
  };

  const exportBundle = async () => {
    const all = await loadAll();
    const bundle = {
      version: 1,
      exportedAt: new Date().toISOString(),
      speaker,
      consent,
      recordings: all,
    };
    const blob = new Blob([JSON.stringify(bundle)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'velora-recordings.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="lt-focus">
      <header className="lt-focus-bar">
        <Link className="lt-close" to={`/languages/${langId}`}>Close</Link>
        <h1 className="lt-start-title">Recording studio</h1>
      </header>
      <main className="lt-main">
        <p className="lt-note">Hidden tool. One card at a time. {index + 1} / {clipIds.length}</p>
        <div className="lt-record-card">
          <p className="lt-kicker">{currentId}</p>
          <Fa className="lt-big">{currentWord?.target || currentClip?.text}</Fa>
          <p className="lt-translit">{currentWord?.translit}</p>
          <p className="lt-meaning">{currentWord?.english}</p>
          <p className="lt-note">{currentClip?.text}</p>
        </div>
        <div className="lt-row">
          <input
            type="text"
            placeholder="Speaker name"
            value={speaker}
            onChange={(e) => setSpeaker(e.target.value)}
            className="lt-input"
          />
          <label className="lt-note">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} /> I consent to use this recording
          </label>
        </div>
        <div className="lt-row">
          <button type="button" className="lt-secondary" onClick={mediaRecorder ? stopRec : startRec}>
            {mediaRecorder ? 'Stop' : 'Record'}
          </button>
          {recordingUrl ? <audio src={recordingUrl} controls /> : null}
        </div>
        <div className="lt-checks">
          <label><input type="checkbox" checked={checks.wrongPronunciation} onChange={(e) => setChecks((c) => ({ ...c, wrongPronunciation: e.target.checked }))} /> Pronunciation is wrong</label>
          <label><input type="checkbox" checked={checks.wrongText} onChange={(e) => setChecks((c) => ({ ...c, wrongText: e.target.checked }))} /> Text is wrong</label>
          <label><input type="checkbox" checked={checks.wrongMeaning} onChange={(e) => setChecks((c) => ({ ...c, wrongMeaning: e.target.checked }))} /> Meaning is wrong</label>
          <textarea placeholder="Correction" value={correction} onChange={(e) => setCorrection(e.target.value)} className="lt-input" />
        </div>
        <div className="lt-row">
          <button type="button" className="lt-primary" onClick={saveCurrent}>Save</button>
          <button type="button" className="lt-secondary" onClick={() => setIndex((i) => Math.max(0, i - 1))} disabled={index === 0}>Prev</button>
          <button type="button" className="lt-secondary" onClick={() => setIndex((i) => Math.min(clipIds.length - 1, i + 1))} disabled={index === clipIds.length - 1}>Next</button>
        </div>
        <p className="lt-note">{status}</p>
        <p className="lt-note">Saved: {Object.keys(records).length} / {clipIds.length}</p>
        <button type="button" className="lt-link" onClick={exportBundle}>Export bundle</button>
        {currentRecord ? <p className="lt-note">Already saved for this clip.</p> : null}
      </main>
    </div>
  );
}
