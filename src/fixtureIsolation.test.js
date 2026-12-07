/**
 * The fixture backend is a test harness, not a product feature.
 *
 * It must never leak into src/: a build that carries a "signed in for tests"
 * branch is a build that can skip authentication. This test fails if any of the
 * fixture's identifying strings appear under src/ or public/.
 */
import fs from 'fs';
import path from 'path';

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'src');
const PUBLIC = path.join(ROOT, 'public');

const filesUnder = (dir) => {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return filesUnder(full);
    // This test names the markers it looks for; skip its own text.
    if (full === __filename) return [];
    return /\.(js|jsx|ts|tsx|html)$/.test(entry.name) ? [full] : [];
  });
};

const MARKERS = [
  'ci-fixture.supabase.co',
  'ci-fixture-anon-key',
  'fixture-access-token',
  'fixture-reader@example.com',
  'sb-ci-fixture-auth-token',
];

test('no fixture marker appears in src/ or public/', () => {
  const hits = [];
  [...filesUnder(SRC), ...filesUnder(PUBLIC)].forEach((file) => {
    const text = fs.readFileSync(file, 'utf8');
    MARKERS.forEach((marker) => {
      if (text.includes(marker)) hits.push(`${path.relative(ROOT, file)}: ${marker}`);
    });
  });
  expect(hits).toEqual([]);
});

test('the fixture lives in scripts/lib and is not imported by src', () => {
  const srcText = filesUnder(SRC)
    .map((file) => fs.readFileSync(file, 'utf8'))
    .join('\n');
  expect(srcText).not.toContain('fixtureBackend');
  expect(fs.existsSync(path.join(ROOT, 'scripts', 'lib', 'fixtureBackend.js'))).toBe(true);
});
