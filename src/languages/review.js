import fs from 'fs';
import path from 'path';

const COLUMNS = [
  'id', 'unit', 'lesson', 'type', 'persian', 'transliteration', 'english',
  'register', 'claim_to_verify', 'audio_reviewed', 'reviewer_status', 'reviewer_correction',
  'reviewer_comment',
];

function csvEscape(value) {
  const text = value == null ? '' : String(value);
  if (/[",\n\r]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

function parseCsv(text) {
  const rows = [];
  let current = [];
  let field = '';
  let inQuotes = false;
  let i = 0;
  // strip BOM
  if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);
  while (i < text.length) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 2;
          continue;
        }
        inQuotes = false;
        i += 1;
        continue;
      }
      field += ch;
      i += 1;
      continue;
    }
    if (ch === '"') {
      inQuotes = true;
      i += 1;
      continue;
    }
    if (ch === ',') {
      current.push(field);
      field = '';
      i += 1;
      continue;
    }
    if (ch === '\n') {
      current.push(field);
      rows.push(current);
      current = [];
      field = '';
      i += 1;
      continue;
    }
    if (ch === '\r') {
      i += 1;
      continue;
    }
    field += ch;
    i += 1;
  }
  if (field !== '' || current.length > 0) {
    current.push(field);
    rows.push(current);
  }
  return rows.filter((row) => row.some((cell) => cell !== ''));
}

export function buildReviewRows(pack, langId) {
  const rows = [];
  for (const unit of pack.units || []) {
    for (const lesson of unit.lessons || []) {
      for (const item of lesson.items || []) {
        rows.push({
          id: item.id,
          unit: unit.title || unit.id,
          lesson: lesson.title || lesson.id,
          type: item.kind,
          persian: item.target || '',
          transliteration: item.translit || '',
          english: item.english || '',
          register: item.register || 'both',
          claim_to_verify:
            item.etymology ||
            (item.kind === 'verse' ? `poetry line: ${item.target}` : '') ||
            item.sourceNote ||
            '',
        });
      }
      for (const ex of lesson.exercises || []) {
        if (ex.type === 'sound_rhythm' && ex.verseTarget) {
          rows.push({
            id: `${lesson.id}:verse:${ex.id}`,
            unit: unit.title || unit.id,
            lesson: lesson.title || lesson.id,
            type: 'verse',
            persian: ex.verseTarget,
            transliteration: ex.verseTranslit || '',
            english: '',
            register: '',
            claim_to_verify: 'poetry line',
          });
        }
        if (ex.type === 'dialogue_complete') {
          for (const line of ex.lines || []) {
            if (!/[\u0600-\u06FF]/.test(line.target)) continue;
            rows.push({
              id: `${lesson.id}:line:${ex.id}:${line.speaker}`,
              unit: unit.title || unit.id,
              lesson: lesson.title || lesson.id,
              type: 'verse',
              persian: line.target,
              transliteration: line.translit || '',
              english: line.english || '',
              register: line.register || '',
              claim_to_verify: 'poetry line',
            });
          }
        }
      }
    }
  }
  return rows;
}

export function exportReviewCsv({ pack, langId, outDir }) {
  const rows = buildReviewRows(pack, langId);
  const lines = [COLUMNS.join(',')];
  for (const row of rows) {
    const record = COLUMNS.map((col) => {
      if (col === 'reviewer_status' || col === 'reviewer_correction' || col === 'reviewer_comment') {
        return csvEscape('');
      }
      return csvEscape(row[col] == null ? '' : row[col]);
    });
    lines.push(record.join(','));
  }
  const dir = outDir || path.join(process.cwd(), 'evals', 'results');
  fs.mkdirSync(dir, { recursive: true });
  const filePath = path.join(dir, `languages-review-${langId}.csv`);
  fs.writeFileSync(filePath, '\uFEFF' + lines.join('\n') + '\n', 'utf8');
  return { filePath, rowCount: rows.length };
}

export function importReviewCsv({ pack, csvText, reviewer, apply }) {
  const parsed = parseCsv(csvText);
  if (parsed.length === 0) {
    return { ok: false, error: 'CSV is empty' };
  }
  const header = parsed[0];
  for (const col of COLUMNS) {
    if (!header.includes(col)) {
      return { ok: false, error: `Missing column: ${col}` };
    }
  }
  const idx = Object.fromEntries(header.map((name, i) => [name, i]));
  const now = new Date().toISOString();
  const summary = {
    total: 0,
    ok: 0,
    fix: 0,
    unsure: 0,
    applied: 0,
    skipped: 0,
    errors: [],
  };

  // Build item lookup.
  const itemsById = new Map();
  for (const unit of pack.units || []) {
    for (const lesson of unit.lessons || []) {
      for (const item of lesson.items || []) {
        if (!itemsById.has(item.id)) itemsById.set(item.id, { item, lesson, unit });
      }
    }
  }

  const changes = [];

  for (let r = 1; r < parsed.length; r += 1) {
    const row = parsed[r];
    if (row.every((c) => c === '')) continue;
    summary.total += 1;
    const id = (row[idx.id] || '').trim();
    const status = (row[idx.reviewer_status] || '').trim().toUpperCase();
    const correction = (row[idx.reviewer_correction] || '').trim();
    const comment = (row[idx.reviewer_comment] || '').trim();

    if (status === 'OK') summary.ok += 1;
    else if (status === 'FIX') summary.fix += 1;
    else if (status === 'UNSURE') summary.unsure += 1;
    else if (status !== '') {
      summary.errors.push(`row ${r + 1}: unknown status "${status}"`);
      continue;
    } else {
      // blank: skip
      summary.skipped += 1;
      continue;
    }

    const entry = itemsById.get(id);
    if (!entry) {
      // synthetic rows are not applied
      summary.skipped += 1;
      continue;
    }
    const { item } = entry;

    let reviewed = false;
    let appliedCorrection = false;
    if (status === 'OK') {
      reviewed = true;
    } else if (status === 'FIX') {
      if (correction) {
        if (apply) item.target = correction;
        appliedCorrection = true;
        reviewed = true;
      }
    }

    if (apply) {
      if (reviewed) {
        item.reviewed = true;
        item.reviewedBy = reviewer;
        item.reviewedAt = now;
      } else {
        // UNSURE or FIX without applied correction: keep not reviewed
        item.reviewed = false;
      }
      if (comment) item.reviewerComment = comment;
    }

    if (reviewed) summary.applied += appliedCorrection ? 1 : 0;
    changes.push({ id, status, appliedCorrection });
  }

  if (apply) {
    // Set lesson.reviewed based on all items reviewed.
    for (const unit of pack.units || []) {
      for (const lesson of unit.lessons || []) {
        const items = lesson.items || [];
        if (items.length && items.every((i) => i.reviewed === true)) {
          lesson.reviewed = true;
          lesson.reviewedBy = reviewer;
          lesson.reviewedAt = now;
        }
      }
    }
    const allReviewed = (pack.units || []).every((u) =>
      (u.lessons || []).every((l) => l.reviewed === true)
    );
    if (allReviewed && (pack.units || []).length > 0) {
      pack.reviewed = true;
      pack.reviewedBy = reviewer;
      pack.reviewedAt = now;
    }
  }

  return { ok: summary.errors.length === 0, summary, changes };
}
