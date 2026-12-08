import fs from 'fs';
import path from 'path';

test('data-export includes every user-owned table in apply_all.sql', () => {
  const applyAll = fs.readFileSync(path.join(__dirname, '../../supabase/apply_all.sql'), 'utf8');
  const exportSrc = fs.readFileSync(path.join(__dirname, '../../api/data-export.js'), 'utf8');

  // Extract table names from apply_all.sql CREATE TABLE statements
  const tableMatches = [...applyAll.matchAll(/create table if not exists public\.(\w+)/gi)];
  const tables = [...new Set(tableMatches.map(m => m[1]))];

  // Tables that have a user_id column (user-owned data)
  const userOwnedTables = tables.filter(t => {
    // Check if the table has a user_id column in its CREATE TABLE block
    const tableBlock = applyAll.split(new RegExp(`create table if not exists public\\.${t}`, 'i'))[1];
    if (!tableBlock) return false;
    const nextTable = tableBlock.indexOf('create table');
    const block = nextTable > 0 ? tableBlock.slice(0, nextTable) : tableBlock;
    return /user_id/i.test(block);
  });

  // Extract table names from the export endpoint
  const exportTables = [...exportSrc.matchAll(/'(\w+)'/g)].map(m => m[1]);

  const missing = userOwnedTables.filter(t => !exportTables.includes(t));
  expect(missing).toEqual([]);
});
