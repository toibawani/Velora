import { lintPersianPack, normalizePersianPack } from './lint';

test('lint catches Arabic yeh/kaf', () => {
  const pack = { id: 'persian', target: 'يک' };
  const { errors } = lintPersianPack(pack);
  expect(errors.some((e) => /Arabic ي|Arabic ك/.test(e.message))).toBe(true);
});

test('lint catches tatweel and double space', () => {
  const pack = { id: 'persian', target: 'سـلام  ' };
  const { errors } = lintPersianPack(pack);
  expect(errors.some((e) => /tatweel/.test(e.message))).toBe(true);
  expect(errors.some((e) => /double space/.test(e.message))).toBe(true);
});

test('lint catches Arabic-Indic digits', () => {
  const pack = { id: 'persian', target: '٤' };
  const { errors } = lintPersianPack(pack);
  expect(errors.some((e) => /Arabic-Indic/.test(e.message))).toBe(true);
});

test('lint catches mi without ZWNJ', () => {
  const pack = { id: 'persian', target: 'میرود' };
  const { errors } = lintPersianPack(pack);
  expect(errors.some((e) => /ZWNJ/.test(e.message))).toBe(true);
});

test('normalize fixes characters and ZWNJ', () => {
  const out = normalizePersianPack({ target: 'میرود ٤ ي' });
  expect(out.target).toContain('\u200C');
  expect(out.target).not.toContain('\u064A');
  expect(out.target).not.toContain('\u0664');
});
