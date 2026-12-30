/**
 * Chunking + BM25 retrieval for Velora Minds dossiers.
 *
 * Plain JS, no dependencies. The dossiers are large; the prompt must not be.
 * Each section is split into ~220-word chunks, scored against the user's
 * message with BM25, and the best few are injected. Smaller chunks mean the
 * retrieved text is actually about the question instead of being the whole
 * essay that contains the answer.
 *
 * `legacy`, `sources`, `relatedTopics` and identity metadata are excluded:
 * legacy describes what happened after the person died and must never reach
 * the chat model (it is for the Their World page only).
 */

const CHUNK_TARGET_WORDS = 220;
const MAX_CHUNK_CHARS = 2200;
const EXCLUDED_SECTIONS = new Set([
  'legacy',
  'sources',
  'slug',
  'name',
  'verified',
  'epithet',
  'knowledgeCutoff',
  'relatedTopics',
  'openers',
  'misattributed',
]);

function words(text) {
  return String(text).split(/\s+/).filter(Boolean).length;
}

function tokenize(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 1);
}

const META_KEYS = new Set([
  'title',
  'name',
  'year',
  'topic',
  'kind',
  'book',
  'url',
  'verified',
  'note',
  'text',
  'source',
  'slug',
  'relation',
]);

function sectionToText(label, value) {
  if (typeof value === 'string') return `${label}: ${value}`;
  if (Array.isArray(value)) {
    return value
      .map((item) => {
        if (typeof item === 'string') return `- ${item}`;
        if (item && typeof item === 'object') {
          const head = item.title || item.name || item.year || item.topic || item.text || '';
          const body = Object.entries(item)
            .filter(([k, v]) => !META_KEYS.has(k) && v != null && v !== '')
            .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(', ') : v}`)
            .join('; ');
          const tail =
            item.note || item.source
              ? ` — ${[item.note, item.source].filter(Boolean).join('; ')}`
              : '';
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

/** Split one section into ~target-word chunks, preferring sentence breaks. */
function splitIntoChunks(sectionLabel, text, targetWords = CHUNK_TARGET_WORDS) {
  const sentences = String(text).match(/[^.!?\n]+[.!?]?|\n+/g) || [String(text)];
  const chunks = [];
  let current = '';
  let count = 0;
  const push = () => {
    if (!current.trim()) return;
    chunks.push(current.trim().slice(0, MAX_CHUNK_CHARS));
    current = '';
    count = 0;
  };
  for (const sentence of sentences) {
    const s = sentence.trim();
    if (!s) continue;
    const n = words(s);
    if (count + n > targetWords && current) push();
    current += (current ? ' ' : '') + s;
    count += n;
  }
  push();
  return chunks.map((body, i) => ({
    id: `${sectionLabel}#${i}`,
    section: sectionLabel,
    text: body,
  }));
}

/**
 * Build the retrieval corpus for a dossier. `legacy` is excluded on purpose.
 * `options.targetWords` shrinks the chunks — a tight token budget retrieves
 * better from smaller, more precise pieces.
 */
function buildChunks(dossier, options = {}) {
  const targetWords = options.targetWords || CHUNK_TARGET_WORDS;
  const chunks = [];
  const split = (label, text) => chunks.push(...splitIntoChunks(label, text, targetWords));
  for (const [key, value] of Object.entries(dossier)) {
    if (EXCLUDED_SECTIONS.has(key) || value == null) continue;
    if (key === 'identity') {
      split('identity', sectionToText('identity', value));
      continue;
    }
    if (key === 'voice') {
      for (const [sub, subValue] of Object.entries(value)) {
        if (sub === 'cadence' || sub === 'neverSays') continue;
        split(`voice.${sub}`, sectionToText(`voice.${sub}`, subValue));
      }
      continue;
    }
    split(key, sectionToText(key, value));
  }
  return chunks;
}

/**
 * BM25Okapi. `boosts` multiplies a chunk's score by section prefix — an idea
 * or controversy chunk is usually the answer, a voice observation is usually
 * context. Missing boosts default to 1.
 */
function bm25Search(chunks, query, options = {}) {
  const { topK = 4, k1 = 1.2, b = 0.75, boosts = {} } = options;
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
  const boostFor = (section) => {
    const key = Object.keys(boosts)
      .filter((prefix) => section === prefix || section.startsWith(`${prefix}.`))
      .sort((a, b2) => b2.length - a.length)[0];
    return key ? boosts[key] : 1;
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
    return { chunk, score: score * boostFor(chunk.section) };
  });
  return scored
    .filter((entry) => entry.score > 0)
    .sort((a, b2) => b2.score - a.score)
    .slice(0, topK)
    .map((entry) => entry.chunk);
}

const SECTION_BOOSTS = {
  ideas: 1.4,
  controversies: 1.3,
  blindSpots: 1.3,
  quotes: 1.2,
  relationships: 1.1,
  method: 1.1,
  works: 1.05,
  timeline: 1.0,
};

module.exports = { buildChunks, bm25Search, words, SECTION_BOOSTS };
