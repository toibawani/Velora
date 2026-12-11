import { normalizePersianAnswer, normalizeLatinAnswer, answerMatches, tilesMatch } from './normalize';

describe('normalizePersianAnswer', () => {
  it('treats Arabic kaf and yeh as their Persian letters', () => {
    expect(normalizePersianAnswer('كتاب')).toBe(normalizePersianAnswer('کتاب'));
    expect(normalizePersianAnswer('مي‌روم')).toBe(normalizePersianAnswer('می‌روم'));
  });

  it('treats a half-space and a space as the same boundary', () => {
    expect(normalizePersianAnswer('می روم')).toBe(normalizePersianAnswer('می‌روم'));
  });

  it('drops diacritics', () => {
    expect(normalizePersianAnswer('کِتاب')).toBe(normalizePersianAnswer('کتاب'));
  });

  it('reads Persian and Arabic-Indic digits as the same number', () => {
    expect(normalizePersianAnswer('۱۴۰۵')).toBe('1405');
    expect(normalizePersianAnswer('١٤٠٥')).toBe('1405');
  });

  it('ignores punctuation and extra spaces', () => {
    expect(normalizePersianAnswer('  سلام،  دنیا! ')).toBe('سلام دنیا');
  });
});

describe('normalizeLatinAnswer', () => {
  it('ignores case, accents and punctuation', () => {
    expect(normalizeLatinAnswer('Bāzār!')).toBe('bazar');
  });
});

describe('answerMatches', () => {
  it('accepts any listed variant', () => {
    expect(answerMatches('bazar', ['بازار', 'bāzār', 'bazar'], { persian: false })).toBe(true);
  });

  it('rejects an empty answer', () => {
    expect(answerMatches('   ', ['x'])).toBe(false);
  });
});

describe('tilesMatch', () => {
  it('compares logical order, not display order', () => {
    expect(tilesMatch(['t2', 't1'], ['t2', 't1'])).toBe(true);
    expect(tilesMatch(['t1', 't2'], ['t2', 't1'])).toBe(false);
  });
});
