import fs from 'fs';
import os from 'os';
import path from 'path';
import { buildReviewRows, exportReviewCsv, importReviewCsv } from './review';

const pack = {
  units: [
    {
      id: 'u1',
      title: 'Unit',
      lessons: [
        {
          id: 'l1',
          title: 'Lesson',
          items: [
            { id: 'a', kind: 'word', target: 'سلام', translit: 'salām', english: 'hi', register: 'both' },
          ],
          exercises: [],
        },
      ],
    },
  ],
};

test('buildReviewRows includes items', () => {
  const rows = buildReviewRows(pack, 'fa');
  expect(rows.length).toBe(1);
  expect(rows[0].persian).toBe('سلام');
});

test('export/import round trip', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'review-'));
  const { filePath } = exportReviewCsv({ pack, langId: 'fa', outDir: dir });
  let csv = fs.readFileSync(filePath, 'utf8');
  // mark OK
  csv = csv.replace(',,,,,,,\r\n', ''); // noop safety
  const lines = csv.split('\n');
  const header = lines[0].replace(/^\uFEFF/, '');
  const cols = header.split(',');
  const statusIdx = cols.indexOf('reviewer_status');
  // find row for item a and set status OK
  const outLines = lines.map((line) => {
    if (line.startsWith('a,')) {
      const cells = line.split(',');
      cells[statusIdx] = 'OK';
      return cells.join(',');
    }
    return line;
  });
  const modified = outLines.join('\n');
  const result = importReviewCsv({ pack, csvText: modified, reviewer: 'Tester', apply: true });
  expect(result.ok).toBe(true);
  expect(pack.units[0].lessons[0].items[0].reviewed).toBe(true);
  expect(pack.units[0].lessons[0].items[0].reviewedBy).toBe('Tester');
});
