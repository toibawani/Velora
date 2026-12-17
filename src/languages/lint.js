// Persian text lint and mechanical normalization helpers.
//
// Used by scripts/check-languages.js and by the review tooling. Keep these
// rules in one place so the lint and its tests agree.

const ARABIC_YEH = '\u064A';
const PERSIAN_YEH = '\u06CC';
const ARABIC_KAF = '\u0643';
const PERSIAN_KAF = '\u06A9';
const TATWEEL = '\u0640';
const ARABIC_INDIC = /[\u0660-\u0669]/g;
const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹';

// Allowed characters in transliteration fields. Documented in
// src/languages/packs/README.md.
const TRANSLIT_ALLOWED = new Set(
  " abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!\"'(),-./:?·āēīōū—→∪|".split('')
);

const PERSIAN_SCRIPT = /[\u0600-\u06FF\u0750-\u077F]/;

export function normalizePersianText(value) {
  if (typeof value !== 'string') return value;
  let out = value;
  // Arabic letters that have Persian forms.
  out = out.replace(new RegExp(ARABIC_YEH, 'g'), PERSIAN_YEH);
  out = out.replace(new RegExp(ARABIC_KAF, 'g'), PERSIAN_KAF);
  // Arabic-Indic digits to Persian digits.
  out = out.replace(ARABIC_INDIC, (ch) => PERSIAN_DIGITS[ch.charCodeAt(0) - 0x0660]);
  // Remove tatweel.
  out = out.replace(new RegExp(TATWEEL, 'g'), '');
  // Collapse runs of whitespace to a single space, trim ends.
  out = out.replace(/\s{2,}/g, ' ').trim();
  // Insert ZWNJ in the می / نمی verb prefix when it is missing.
  out = out.replace(/(می|نمی)(?![\u200C])(?=[\u0621-\u064A\u0660-\u06FF\u06F0-\u06FF])/g, '$1\u200C');
  return out;
}

export function normalizePersianPack(pack) {
  if (!pack || typeof pack !== 'object') return pack;
  const visit = (node) => {
    if (Array.isArray(node)) return node.map(visit);
    if (node && typeof node === 'object') {
      const result = {};
      for (const [key, value] of Object.entries(node)) {
        result[key] = visit(value);
      }
      return result;
    }
    if (typeof node === 'string') return normalizePersianText(node);
    return node;
  };
  return visit(pack);
}

function pushError(errors, path, message) {
  errors.push({ path, message });
}

function walkStrings(pack, fn) {
  const visit = (node, path) => {
    if (typeof node === 'string') {
      fn(node, path);
      return;
    }
    if (Array.isArray(node)) {
      node.forEach((item, i) => visit(item, `${path}[${i}]`));
      return;
    }
    if (node && typeof node === 'object') {
      for (const [key, value] of Object.entries(node)) {
        visit(value, path ? `${path}.${key}` : key);
      }
    }
  };
  visit(pack, '');
}

export function lintPersianPack(pack) {
  const errors = [];
  const warnings = [];

  if (!pack || typeof pack !== 'object') {
    errors.push({ path: '', message: 'pack is not an object' });
    return { errors, warnings };
  }

  // Arabic letters with Persian forms.
  walkStrings(pack, (value, pth) => {
    if (value.includes(ARABIC_YEH)) {
      pushError(errors, pth, 'Arabic ي (U+064A) found where Persian ی (U+06CC) belongs');
    }
    if (value.includes(ARABIC_KAF)) {
      pushError(errors, pth, 'Arabic ك (U+0643) found where Persian ک (U+06A9) belongs');
    }
    if (value.includes(TATWEEL)) {
      pushError(errors, pth, 'tatweel (U+0640) found');
    }
    if (ARABIC_INDIC.test(value)) {
      pushError(errors, pth, 'Arabic-Indic digit found; use Persian digits');
    }
    ARABIC_INDIC.lastIndex = 0;
    if (/\s{2,}/.test(value)) {
      pushError(errors, pth, 'double space found');
    }
    const lastKey = (pth.split('.').pop() || '').toLowerCase();
    const persianScriptFields = new Set([
      'target', 'audiotext', 'versetarget', 'traceglyph', 'char', 'isolated',
      'initial', 'medial', 'final', 'part', 'audioText', 'verseTarget',
      'traceGlyph',
    ]);
    // Stray Latin letters inside Persian-script fields, except parenthetical notes.
    if (persianScriptFields.has(lastKey) && PERSIAN_SCRIPT.test(value)) {
      const outsideParens = value.replace(/\([^)]*\)/g, '');
      if (/[A-Za-z]{2,}/.test(outsideParens)) {
        pushError(errors, pth, 'stray Latin characters in Persian string');
      }
    }
    // می / نمی without ZWNJ.
    if (/(می|نمی)(?![\u200C])[\u0621-\u064A\u0660-\u06FF\u06F0-\u06FF]/.test(value)) {
      pushError(errors, pth, 'می / نمی prefix written without a ZWNJ');
    }
  });

  // Transliteration scheme check.
  walkStrings(pack, (value, pth) => {
    if (!/translit/i.test(pth.split('.').pop() || '')) return;
    // only the last key name matters
    const lastKey = pth.split('.').pop() || '';
    if (!/translit/i.test(lastKey)) return;
    for (const ch of value) {
      if (!TRANSLIT_ALLOWED.has(ch)) {
        pushError(errors, pth, `transliteration character outside scheme: ${JSON.stringify(ch)} (U+${ch.charCodeAt(0).toString(16).toUpperCase()})`);
      }
    }
  });

  // Empty gloss fields.
  walkStrings(pack, (value, pth) => {
    const lastKey = (pth.split('.').pop() || '').toLowerCase();
    if (lastKey === 'gloss' || lastKey === 'literalgloss') {
      if (value.trim() === '') {
        pushError(errors, pth, 'empty gloss field');
      }
    }
  });

  // Duplicate item ids within a lesson.
  const visitLessons = (node) => {
    if (Array.isArray(node)) node.forEach(visitLessons);
    else if (node && typeof node === 'object') {
      if (Array.isArray(node.items) && node.items.every((i) => i && typeof i.id === 'string')) {
        const seen = new Set();
        node.items.forEach((item, idx) => {
          if (seen.has(item.id)) {
            pushError(errors, `lessons.items[${idx}]`, `duplicate item id "${item.id}"`);
          }
          seen.add(item.id);
        });
      }
      for (const v of Object.values(node)) visitLessons(v);
    }
  };
  visitLessons(pack);

  // Warning: compare consonant skeleton counts.
  const persianToConsonant = {
    'ب': 'b', 'پ': 'p', 'ت': 't', 'ث': 's', 'ج': 'j', 'چ': 'ch', 'ح': 'h', 'خ': 'kh',
    'د': 'd', 'ذ': 'z', 'ر': 'r', 'ز': 'z', 'ژ': 'zh', 'س': 's', 'ش': 'sh', 'ص': 's',
    'ض': 'z', 'ط': 't', 'ظ': 'z', 'ع': '', 'غ': 'gh', 'ف': 'f', 'ق': 'q', 'ک': 'k',
    'گ': 'g', 'ل': 'l', 'م': 'm', 'ن': 'n', 'و': 'v', 'ه': 'h', 'ی': 'y',
  };
  const countConsonants = (str, map) => {
    let n = 0;
    for (const ch of str) {
      if (map && Object.prototype.hasOwnProperty.call(map, ch)) {
        if (map[ch]) n += 1;
      } else if (map === null) {
        // translit side: count ASCII consonants
        if (/[bcdfghjklmnpqrstvwxyz]/i.test(ch)) n += 1;
      }
    }
    return n;
  };

  // Walk items and compare.
  const visitItems = (node) => {
    if (Array.isArray(node)) node.forEach(visitItems);
    else if (node && typeof node === 'object') {
      if (typeof node.id === 'string' && node.kind && node.target && node.translit && node.english) {
        const pc = countConsonants(node.target, persianToConsonant);
        const tc = countConsonants(node.translit, null);
        if (pc > 0 && tc > 0 && Math.abs(pc - tc) > 2) {
          warnings.push({ path: node.id, message: `transliteration consonant count (${tc}) differs from Persian script (${pc})` });
        }
      }
      for (const v of Object.values(node)) visitItems(v);
    }
  };
  visitItems(pack);

  return { errors, warnings };
}
