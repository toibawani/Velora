/**
 * One list of tables, enforced.
 *
 * `supabase/apply_all.sql` is what an owner pastes; `supabase/migrations/` is
 * the history the bundle was assembled from. Two files describing the schema is
 * how a table once existed in one and not the other, so this test reads both and
 * refuses a difference. It also refuses the three things that would make the
 * bundle unsafe to run twice: a table without `if not exists`, a policy or
 * trigger created without dropping the old one, and any statement that can
 * delete rows.
 */
import fs from 'fs';
import path from 'path';

const ROOT = path.join(__dirname, '..');
const bundle = fs.readFileSync(path.join(ROOT, 'supabase', 'apply_all.sql'), 'utf8');
const migrations = fs
  .readdirSync(path.join(ROOT, 'supabase', 'migrations'))
  .filter((name) => name.endsWith('.sql'))
  .map((name) => fs.readFileSync(path.join(ROOT, 'supabase', 'migrations', name), 'utf8'))
  .join('\n');

const tablesIn = (sql) =>
  [...sql.matchAll(/create\s+table\s+(?:if\s+not\s+exists\s+)?public\.([a-z_]+)/gi)]
    .map((match) => match[1])
    .sort();

const functionsIn = (sql) =>
  [...sql.matchAll(/create\s+or\s+replace\s+function\s+public\.([a-z_]+)/gi)]
    .map((match) => match[1])
    .sort();

test('the bundle and the migrations create the same tables', () => {
  expect([...new Set(tablesIn(bundle))].sort()).toEqual([...new Set(tablesIn(migrations))].sort());
});

test('the bundle and the migrations define the same functions', () => {
  expect([...new Set(functionsIn(bundle))].sort()).toEqual([...new Set(functionsIn(migrations))].sort());
});

test('every create table in the bundle is guarded', () => {
  const unguarded = [...bundle.matchAll(/create\s+table\s+(?!if\s+not\s+exists)[^\n]*/gi)].map(
    (match) => match[0],
  );
  expect(unguarded).toEqual([]);
});

test('every policy and trigger is dropped before it is created', () => {
  const policies = [...bundle.matchAll(/create\s+policy\s+([a-z_]+)/gi)].map((m) => m[1]);
  const droppedPolicies = new Set(
    [...bundle.matchAll(/drop\s+policy\s+if\s+exists\s+([a-z_]+)/gi)].map((m) => m[1]),
  );
  expect(policies.filter((name) => !droppedPolicies.has(name))).toEqual([]);

  const triggers = [...bundle.matchAll(/create\s+trigger\s+([a-z_]+)/gi)].map((m) => m[1]);
  const droppedTriggers = new Set(
    [...bundle.matchAll(/drop\s+trigger\s+if\s+exists\s+([a-z_]+)/gi)].map((m) => m[1]),
  );
  expect(triggers.filter((name) => !droppedTriggers.has(name))).toEqual([]);
});

test('the bundle cannot remove a row', () => {
  expect(bundle).not.toMatch(/^\s*(drop\s+table|truncate|delete\s+from)\b/im);
});
