import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import clips from '../languages/tutor/clips.json';
import { buildLexicon } from '../languages/steps/lexicon';
import pack from '../languages/packs/persian.json';
import { Fa } from '../components/languages/Fa';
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
    request.onerror = () => reject(request.error);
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
      resolve(result.split(',')[1] || '');
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

function tierOfUnit(unitId) {
  if (unitId === 'persian-you-already-know' || unitId === 'sound-and-script') return 1;
  if (unitId === 'first-conversations' || unitId === 'grammar-through-use') return 2;
  return 3;
}

function tierForClipId(id) {
  if (String(id).startsWith('alpha-')) return 1;
  return null;
}

export default function LanguageStudio() {
  const { langId } = useParams();
  const [searchParams] = useSearchParams();
  const allowed = searchParams.get('studio') === '1';
  const lexicon = useMemo(() => buildLexicon(pack), []);
  const wordById = useMemo(() => new Map(lexicon.map((w) => [w.id, w])), [lexicon]);

  const clipIds = useMemo(() => Object.keys(clips.clips || {}), []);

  const unitForClip = useMemo(() => {
    const map = {};
    for (const unit of pack.units) {
      const set = new Set();
      for (const lesson of unit.lessons) (lesson.wordIds || []).forEach((id) => set.add(id));
      for (const id of set) map[id] = unit.id;
    }
    return map;
  }, []);

  const tierForClip = (id) => tierForClipId(id) || tierOfUnit(unitForClip[id] || 'word-bank');

  const [records, setRecords] = useState({});
  const [index, setIndex] = useState(0);
  const [tierFilter, setTierFilter] = useState(1);
  const [speaker, setSpeaker] = useState('');
  const [consent, setConsent] = useState(false);
  const [correction, setCorrection] = useState('');
  const [checks, setChecks] = useState({ wrongPronunciation: false, wrongText: false, wrongMeaning: false });
  const [recordingUrl, setRecordingUrl] = useState(null);
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const [chunks, setChunks] = useState([]);
  const [status, setStatus] = useState('');
  const [warning, setWarning] = useState('');
  const audioCtxRef = useRef(null);

  useEffect(() => {
    if (!allowed) return;
    loadAll().then((all) => {
      const map = {};
      all.forEach((r) => { map[r.id] = r; });
      setRecords(map);
    }).catch(() => {});
  }, [allowed]);

  const filteredIds = useMemo(() => clipIds.filter((id) => (tierForClipId(id) || tierOfUnit(unitForClip[id] || 'word-bank')) === tierFilter), [clipIds, tierFilter, unitForClip]);
  // keep index in range
  useEffect(() => {
    if (index >= filteredIds.length) setIndex(Math.max(0, filteredIds.length - 1));
  }, [filteredIds, index]);

  if (!allowed) {
    return <div className="lt-focus"><p>Not found.</p><Link to={`/languages/${langId}`}>Back</Link></div>;
  }

  const currentId = filteredIds[index];
  const currentClip = clips.clips[currentId];
  const currentWord = wordById.get(currentId);
  const currentRecord = records[currentId];

  const recordedInTier = filteredIds.filter((id) => records[id]).length;

  const startRec = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      const collected = [];
      mr.ondataavailable = (e) => { if (e.data.size > 0) collected.push(e.data); };
      mr.onstop = async () => {
        const blob = new Blob(collected, { type: mr.mimeType || 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setRecordingUrl(url);
        setChunks([blob]);
        stream.getTracks().forEach((t) => t.stop());
        // warning check
        try {
          const ctx = new (window.AudioContext || window.webkitAudioContext)();
          audioCtxRef.current = ctx;
          const arrayBuffer = await blob.arrayBuffer();
          const audioBuffer = await ctx.decodeAudioData(arrayBuffer);
          const data = audioBuffer.getChannelData(0);
          let peak = 0;
          let sum = 0;
          let silent = 0;
          for (let i = 0; i < data.length; i += 1) {
            const v = Math.abs(data[i]);
            if (v > peak) peak = v;
            sum += v * v;
            if (v < 0.01) silent += 1;
          }
          const rms = Math.sqrt(sum / data.length);
          const silenceRatio = silent / data.length;
          const warnings = [];
          if (peak > 0.99) warnings.push('clipped');
          if (peak < 0.05 || rms < 0.01) warnings.push('too quiet');
          if (silenceRatio > 0.8) warnings.push('mostly silence');
          setWarning(warnings.join(', '));
        } catch (e) {
          setWarning('');
        }
      };
      mr.start();
      setMediaRecorder(mr);
      setStatus('Recording…');
      setWarning('');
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
    if (!consent || !speaker.trim()) { setStatus('Please give consent and your name.'); return; }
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
    setChecks({ wrongPronunciation: false, wrongText: false, wrongMeaning: false });
    setCorrection('');
    setWarning('');
  };

  const exportBundle = async (onlyTier = false) => {
    const all = await loadAll();
    const filtered = onlyTier ? all.filter((r) => tierForClip(r.id) === tierFilter) : all;
    const bundle = {
      version: 1,
      exportedAt: new Date().toISOString(),
      speaker,
      consent,
      tier: onlyTier ? tierFilter : 'all',
      recordings: filtered,
    };
    const blob = new Blob([JSON.stringify(bundle)], { type: 'application/json' });
    const file = new File([blob], `velora-recordings-tier${onlyTier ? tierFilter : 'all'}.json`, { type: 'application/json' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: 'Velora recordings' });
        return;
      } catch (e) {
        // fall through to download
      }
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.name;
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
        <p className="lt-note">
          Read one sentence, then record. Speak clearly. You can stop after any tier.
        </p>
        <div className="lt-row">
          {[1, 2, 3].map((t) => (
            <button
              key={t}
              type="button"
              className={`lt-secondary ${tierFilter === t ? 'is-picked' : ''}`}
              onClick={() => { setTierFilter(t); setIndex(0); }}
            >
              Tier {t}
            </button>
          ))}
        </div>
        <p className="lt-note">
          Tier {tierFilter}: {recordedInTier} of {filteredIds.length} recorded.
        </p>

        <div className="lt-record-card">
          <p className="lt-kicker">{currentId}</p>
          <Fa className="lt-big">{currentWord?.target || currentClip?.text}</Fa>
          <p className="lt-translit">{currentWord?.translit}</p>
          <p className="lt-meaning">{currentWord?.english}</p>
        </div>

        <div className="lt-row">
          <input
            type="text"
            placeholder="Your name"
            value={speaker}
            onChange={(e) => setSpeaker(e.target.value)}
            className="lt-input"
          />
        </div>
        <label className="lt-note">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} /> I agree my voice is used for this course
        </label>

        <div className="lt-row">
          <button type="button" className="lt-primary" onClick={mediaRecorder ? stopRec : startRec}>
            {mediaRecorder ? 'Stop recording' : 'Start recording'}
          </button>
          {recordingUrl ? <audio src={recordingUrl} controls /> : null}
        </div>
        {warning ? <p className="lt-note">Warning: {warning}</p> : null}

        <div className="lt-checks">
          <label><input type="checkbox" checked={checks.wrongPronunciation} onChange={(e) => setChecks((c) => ({ ...c, wrongPronunciation: e.target.checked }))} /> Pronunciation is wrong</label>
          <label><input type="checkbox" checked={checks.wrongText} onChange={(e) => setChecks((c) => ({ ...c, wrongText: e.target.checked }))} /> Text is wrong</label>
          <label><input type="checkbox" checked={checks.wrongMeaning} onChange={(e) => setChecks((c) => ({ ...c, wrongMeaning: e.target.checked }))} /> Meaning is wrong</label>
          <textarea placeholder="Correction (optional)" value={correction} onChange={(e) => setCorrection(e.target.value)} className="lt-input" />
        </div>

        <div className="lt-row">
          <button type="button" className="lt-primary" onClick={saveCurrent}>Save this clip</button>
          <button type="button" className="lt-secondary" onClick={() => setIndex((i) => Math.max(0, i - 1))} disabled={index === 0}>Previous</button>
          <button type="button" className="lt-secondary" onClick={() => setIndex((i) => Math.min(filteredIds.length - 1, i + 1))} disabled={index === filteredIds.length - 1}>Next</button>
        </div>
        <p className="lt-note">{status}</p>
        {currentRecord ? <p className="lt-note">Already saved for this clip.</p> : null}

        <div className="lt-row">
          <button type="button" className="lt-secondary" onClick={() => exportBundle(true)}>Export this tier</button>
          <button type="button" className="lt-secondary" onClick={() => exportBundle(false)}>Export all</button>
        </div>
      </main>
    </div>
  );
}
