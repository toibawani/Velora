import fs from 'fs';
import path from 'path';

const ROOT = path.join(__dirname, '../..');
const applyAll = fs.readFileSync(path.join(ROOT, 'supabase/apply_all.sql'), 'utf8');
const exportSource = fs.readFileSync(path.join(ROOT, 'api/data-export.js'), 'utf8');
const deleteSource = fs.readFileSync(path.join(ROOT, 'api/delete-account.js'), 'utf8');

/** Every CREATE TABLE block in the bundle, keyed by table name. */
const tableBlocks = () => {
  const blocks = {};
  const re = /create table if not exists public\.(\w+)\s*\(([\s\S]*?)\n\);/gi;
  let match;
  while ((match = re.exec(applyAll))) {
    blocks[match[1]] = match[2];
  }
  return blocks;
};

test('the export names the real owner column for every account table', () => {
  const blocks = tableBlocks();
  expect(Object.keys(blocks).length).toBeGreaterThan(10);

  // Every table that references auth.users owns rows. The column that carries
  // the reference is the column the export must filter on.
  const owners = {};
  Object.entries(blocks).forEach(([table, block]) => {
    const line = block
      .split('\n')
      .find((text) => /references\s+auth\.users/i.test(text));
    if (!line) return;
    const column = line.trim().split(/\s+/)[0];
    owners[table] = column;
  });

  expect(Object.keys(owners).sort()).toEqual(
    expect.arrayContaining([
      'profiles',
      'progress_events',
      'explanations',
      'reports',
      'mind_chats',
      'topic_notes',
      'next_up',
      'game_results',
      'events',
      'streak_days',
      'feedback',
      'minds_quota',
    ])
  );

  Object.entries(owners).forEach(([table, column]) => {
    const listed = new RegExp(`\\b${table}:\\s*'${column}'`).test(exportSource);
    expect({ table, column, listed }).toEqual({ table, column, listed: true });
  });
});

test('every account table cascades when the auth user is deleted', () => {
  const blocks = tableBlocks();
  const missing = Object.entries(blocks)
    .filter(([, block]) => /references\s+auth\.users/i.test(block))
    .filter(([, block]) => {
      const line = block.split('\n').find((text) => /references\s+auth\.users/i.test(text));
      return !/on delete cascade/i.test(line);
    })
    .map(([table]) => table);

  expect(missing).toEqual([]);
});

test('delete-account deletes the verified auth user and never reads a body id', () => {
  expect(deleteSource).toMatch(/admin\.auth\.admin\.deleteUser\(user\.id\)/);
  // The body supplies the password to confirm with, and never whose account.
  expect(deleteSource).not.toMatch(/body\??\.(user_?id|id)\b/i);
});

test('the export strips anything that looks like a credential', () => {
  expect(exportSource).toMatch(/SENSITIVE/);
  expect(exportSource).toMatch(/withoutSecrets/);
});
