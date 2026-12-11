import { execFileSync } from 'child_process';
import path from 'path';

test('import-recordings dry-runs on a tiny fixture bundle', () => {
  const root = process.cwd();
  const script = path.join(root, 'scripts/import-recordings.mjs');
  const bundle = path.join(root, 'src/languages/tutor/fixtures/bundle.json');
  const out = execFileSync(process.execPath, [script, '--bundle', bundle, '--dry-run'], { encoding: 'utf8' });
  expect(out).toContain('Imported 1 recording');
  expect(out).toContain('No text corrections');
});

test('remove-recordings runs without error for an unknown speaker', () => {
  const root = process.cwd();
  const script = path.join(root, 'scripts/remove-recordings.mjs');
  const out = execFileSync(process.execPath, [script, '--speaker', 'Nobody'], { encoding: 'utf8' });
  expect(out).toContain('Removed 0 recording(s)');
});
