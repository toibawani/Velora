/**
 * Chunking + BM25 retrieval for Velora Minds dossiers.
 *
 * Plain JS, no dependencies. Each dossier is split into labelled chunks of
 * roughly 300-600 words by section; the chat endpoint scores them against the
 * user's message and injects the top few into the system prompt.
 *
 * The `legacy` section is deliberately never chunked: it describes what
 * happened after the person died and is for the Their World page only.
 */

const CHUNK_TARGET_WORDS = 450;
const EXCLUDED_SECTIONS = new Set(['legacy', 'sources', 'slug', 'name', 'verified']);

function words(text) {
  return text.split(/\s+/).filter(Boolean).length;
}

function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 1);
}

function sectionToText(label, value) {
  if (typeof value === 'string') return `${label}: ${value}`;
  if (Array.isArray(value)) {
    return value
      .map((item) => {
        if (typeof item === 'string') return `- ${item}`;
        if (item && typeof item === 'object') {
          const META = new Set(['title', 'name', 'year', 'topic', 'kind', 'book', 'url', 'verified', 'note', 'text', 'source', 'slug']);
          const head = item.title || item.name || item.year || item.topic || item.text || '';
          const body = Object.entries(item)
            .filter(([k, v]) => !META.has(k) && v != null && v !== '')
            .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(', ') : v}`)
            .join('; ');
          const tail = item.note || item.source ? ` — ${[item.note, item.source].filter(Boolean).join('; ')}` : '';
          return `- ${[head, body].filter(Boolean).join(' | ')}${tail}`;
        }
        return `- ${String(item)}`;
      })
      .join('\n');
  }
  if (value && typeof value === 'object') {
    return Object.entries(value)
      .map(([k, v]) => `${label} > ${k}: ${Array.isArray(v) ? v.join(', ') : v}`)
      .join('\n');
  }
  return '';
}

/**
 * Split one section's text into chunks of ~target words, preferring to break
 * on sentence or line boundaries.
 */
function splitIntoChunks(sectionLabel, text) {
  const sentences = text.match(/[^.!?\n]+[.!?]?|\n+/g) || [text];
  const chunks = [];
  let current = '';
  let count = 0;
  for (const sentence of sentences) {
    const s = sentence.trim();
    if (!s) continue;
    const n = words(s);
    if (count + n > CHUNK_TARGET_WORDS && current) {
      chunks.push(current.trim());
      current = '';
      count = 0;
    }
    current += (current ? ' ' : '') + s;
    count += n;
  }
  if (current.trim()) chunks.push(current.trim());
  return chunks.map((body, i) => ({
    id: `${sectionLabel}#${i}`,
    section: sectionLabel,
    text: body,
  }));
}

/** Build the retrieval corpus for a dossier. `legacy` is excluded on purpose. */
function buildChunks(dossier) {
  const chunks = [];
  for (const [key, value] of Object.entries(dossier)) {
    if (EXCLUDED_SECTIONS.has(key) || value == null) continue;
    if (key === 'identity' || key === 'voice') {
      // nested objects: chunk per top-level field for finer labels
      for (const [sub, subValue] of Object.entries(value)) {
        const text = sectionToText(`${key}.${sub}`, subValue);
        if (text) chunks.push(...splitIntoChunks(`${key}.${sub}`, text));
      }
      continue;
    }
    const text = sectionToText(key, value);
    if (text) chunks.push(...splitIntoChunks(key, text));
  }
  return chunks;
}

/** BM25Okapi over the chunk corpus. */
function bm25Search(chunks, query, { topK = 6, k1 = 1.2, b = 0.75 } = {}) {
  const docs = chunks.map((c) => tokenize(c.text));
  const N = docs.length;
  if (!N) return [];
  const df = new Map();
  const tfs = docs.map((doc) => {
    const tf = new Map();
    for (const term of doc) {
      tf.set(term, (tf.get(term) || 0) + 1);
      if (!df.has(term)) df.set(term, 0);
    }
    for (const term of tf.keys()) df.set(term, df.get(term) + 1);
    return tf;
  });
  const avgdl = docs.reduce((sum, d) => sum + d.length, 0) / N;
  const queryTerms = [...new Set(tokenize(query))];
  const idf = (term) => {
    const n = df.get(term) || 0;
    return Math.log(1 + (N - n + 0.5) / (n + 0.5));
  };
  const scored = chunks.map((chunk, i) => {
    const tf = tfs[i];
    const dl = docs[i].length || 1;
    let score = 0;
    for (const term of queryTerms) {
      const f = tf.get(term) || 0;
      if (!f) continue;
      score += idf(term) * ((f * (k1 + 1)) / (f + k1 * (1 - b + (b * dl) / avgdl)));
    }
    return { chunk, score };
  });
  return scored
    .filter((s) => s.score > 0)
    .sort((a, b2) => b2.score - a.score)
    .slice(0, topK)
    .map((s) => s.chunk);
}

module.exports = { buildChunks, bm25Search, words };
