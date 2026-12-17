import fs from 'fs';
import path from 'path';

/**
 * One player, no machine voices.
 *
 * A component that makes its own Audio object can overlap another, skip the
 * loading state, or ignore the approved-only rule. A component that calls
 * speechSynthesis teaches a pronunciation nobody checked. Both are caught here
 * by reading the source, because the rule is about where the call lives.
 */

const ROOT = path.join(__dirname, '..');
const PLAYER = path.join(ROOT, 'languages/tutor/audio.js');

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (/\.(js|jsx)$/.test(entry.name) && !/\.test\.(js|jsx)$/.test(entry.name)) out.push(full);
  }
  return out;
}

const persianFiles = [
  ...walk(path.join(ROOT, 'languages/tutor')),
  ...walk(path.join(ROOT, 'languages/steps')),
  ...walk(path.join(ROOT, 'components/languages')),
  path.join(ROOT, 'pages/LanguageHome.js'),
  path.join(ROOT, 'pages/LanguageLesson.js'),
  path.join(ROOT, 'pages/LanguageWords.js'),
  path.join(ROOT, 'pages/LanguageWarmup.js'),
  path.join(ROOT, 'pages/LanguageAlphabet.js'),
  path.join(ROOT, 'pages/LanguageStudio.js'),
].filter((file) => fs.existsSync(file));

describe('Persian audio policy', () => {
  it('creates an Audio object in exactly one place', () => {
    const offenders = persianFiles.filter(
      (file) => file !== PLAYER && /new\s+Audio\s*\(/.test(fs.readFileSync(file, 'utf8'))
    );
    expect(offenders.map((file) => path.relative(ROOT, file))).toEqual([]);
  });

  it('never calls speech synthesis for Persian', () => {
    const offenders = persianFiles.filter((file) => /speechSynthesis|SpeechSynthesisUtterance/.test(fs.readFileSync(file, 'utf8')));
    expect(offenders.map((file) => path.relative(ROOT, file))).toEqual([]);
  });

  it('keeps synthetic clips off unless the setting is on', () => {
    const source = fs.readFileSync(PLAYER, 'utf8');
    expect(source).toContain('syntheticAllowed()');
    expect(source).toContain("status === 'approved'");
  });
});
