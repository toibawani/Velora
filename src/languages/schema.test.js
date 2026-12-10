import { validateLanguagePack } from './schema';
import { LANGUAGES } from './registry';
import fs from 'fs';
import path from 'path';

test('all registered packs validate against schema', () => {
  for (const entry of LANGUAGES) {
    const file = path.join(process.cwd(), 'src', 'languages', 'packs', `${entry.id}.json`);
    const pack = JSON.parse(fs.readFileSync(file, 'utf8'));
    const result = validateLanguagePack(pack);
    if (!result.success) {
      throw new Error(`${entry.id}: ${result.error.issues.map((i) => i.message).join('; ')}`);
    }
  }
});

test('coming_soon packs have zero units', () => {
  for (const entry of LANGUAGES.filter((l) => l.status === 'coming_soon')) {
    const file = path.join(process.cwd(), 'src', 'languages', 'packs', `${entry.id}.json`);
    const pack = JSON.parse(fs.readFileSync(file, 'utf8'));
    expect(pack.units).toHaveLength(0);
  }
});

test('persian pack is available with lessons', () => {
  const file = path.join(process.cwd(), 'src', 'languages', 'packs', 'persian.json');
  const pack = JSON.parse(fs.readFileSync(file, 'utf8'));
  expect(pack.status).toBe('available');
  expect(pack.units.length).toBeGreaterThan(0);
  expect(pack.reviewed).toBe(false);
});