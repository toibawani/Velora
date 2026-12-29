/**
 * A Supabase-shaped backend for the headless browser and for the API handlers.
 *
 * The browser audits need a signed-in reader, and no real account or secret is
 * available on a pull request. This module intercepts every request to the
 * configured Supabase origin and answers it the way Supabase would, then seeds
 * the session into localStorage under the key supabase-js actually reads.
 *
 * It is stateful on purpose. Users, passwords, confirmation, table rows and the
 * deleted flag live in this process, so a journey can sign up, confirm, write,
 * export, delete, and then check that the account is really gone. A fixture that
 * forgets cannot prove a deletion.
 *
 * It lives in scripts/ on purpose: there is no test-only branch in src/ and no
 * way for production code to skip authentication. Nothing here is compiled into
 * the app.
 *
 * Usage:
 *   const fixture = require('./lib/fixtureBackend');
 *   fixture.resetState();
 *   await fixture.installFixture(page, { mode: 'signed-in' });
 *   ...
 *   fixture.assertNoUnmatched();
 *
 * The same `handle()` answers Node's fetch for the API handlers, so
 * scripts/journeyCheck.js can run the real api/*.js code against this model.
 */
const FIXTURE_URL = process.env.REACT_APP_SUPABASE_URL || 'https://ci-fixture.supabase.co';
const ORIGIN = new URL(FIXTURE_URL).origin;
const PROJECT_REF = new URL(FIXTURE_URL).hostname.split('.')[0];
const STORAGE_KEY = `sb-${PROJECT_REF}-auth-token`;
/** supabase-js keeps the PKCE verifier here, JSON encoded like the session. */
const VERIFIER_KEY = `${STORAGE_KEY}-code-verifier`;

const ANON_KEY = 'ci-fixture-anon-key';
const SERVICE_KEY = 'fixture-service-role-key';

const READER_ID = '00000000-0000-4000-8000-00000000a11c';
const OTHER_ID = '00000000-0000-4000-8000-00000000b0b0';

/** Every table that holds rows owned by an account, and the column that owns them. */
const OWNER_COLUMN = {
  profiles: 'id',
  progress_events: 'user_id',
  explanations: 'user_id',
  reports: 'reporter_id',
  mind_chats: 'user_id',
  topic_notes: 'user_id',
  next_up: 'user_id',
  game_results: 'user_id',
  events: 'user_id',
  streak_days: 'user_id',
  feedback: 'user_id',
  minds_quota: 'user_id',
};

const UNIQUE_KEY = {
  profiles: ['id'],
  mind_chats: ['user_id', 'mind_slug'],
  topic_notes: ['id'],
  next_up: ['id'],
  game_results: ['id'],
  progress_events: ['user_id', 'topic_id', 'kind', 'day'],
  streak_days: ['user_id', 'day'],
  feedback: ['id'],
  explanations: ['id'],
  reports: ['id'],
  events: ['id'],
  minds_quota: ['user_id', 'day'],
};

let state = null;
let nextId = 1;

const userObject = (record) => ({
  id: record.id,
  aud: 'authenticated',
  role: 'authenticated',
  email: record.email,
  email_confirmed_at: record.confirmed ? record.confirmedAt || '2026-01-01T00:00:00.000Z' : null,
  confirmed_at: record.confirmed ? record.confirmedAt || '2026-01-01T00:00:00.000Z' : null,
  last_sign_in_at: '2026-01-01T00:00:00.000Z',
  app_metadata: { provider: 'email', providers: ['email'] },
  user_metadata: { display_name: record.displayName || '' },
  identities: [],
  created_at: record.createdAt || '2026-01-01T00:00:00.000Z',
  updated_at: '2026-01-01T00:00:00.000Z',
  ...(record.newEmail ? { new_email: record.newEmail } : {}),
});

const sessionFor = (userId, label = '') => {
  const record = state.users.get(userId);
  if (!record) return null;
  const token = `fixture-access-${label || userId}`;
  const refresh = `fixture-refresh-${label || userId}`;
  state.tokens.set(token, userId);
  return {
    access_token: token,
    token_type: 'bearer',
    expires_in: 315360000,
    expires_at: Math.floor(Date.now() / 1000) + 315360000,
    refresh_token: refresh,
    user: userObject(record),
  };
};

const seed = () => {
  state = {
    users: new Map(),
    tokens: new Map(),
    links: new Map(),
    rows: Object.fromEntries(Object.keys(OWNER_COLUMN).map((table) => [table, []])),
    deleted: new Set(),
    unmatched: [],
    requests: [],
  };
  nextId = 1;

  state.users.set(READER_ID, {
    id: READER_ID,
    email: 'fixture-reader@example.com',
    password: 'fixture-password',
    confirmed: true,
    displayName: 'Fixture Reader',
  });
  state.users.set(OTHER_ID, {
    id: OTHER_ID,
    email: 'fixture-other@example.com',
    password: 'fixture-password',
    confirmed: true,
    displayName: 'Someone Else',
  });

  state.rows.profiles.push(
    { id: READER_ID, display_name: 'Fixture Reader' },
    { id: OTHER_ID, display_name: 'Someone Else' }
  );
  state.rows.topic_notes.push(
    { id: 'seed-note-a', user_id: READER_ID, topic_id: 'physics:motion', body: 'My own seed note about motion.' },
    { id: 'seed-note-b', user_id: OTHER_ID, topic_id: 'physics:motion', body: 'A note that belongs to someone else.' }
  );
  state.rows.game_results.push(
    { id: 'seed-game-b', user_id: OTHER_ID, game_id: 'quiz', score: 999 }
  );
};

const resetState = () => seed();
resetState();

const bearer = (headers) => {
  const header = headers?.authorization || headers?.Authorization || '';
  const match = /^Bearer\s+(.+)$/i.exec(String(header));
  return match ? match[1].trim() : '';
};

const caller = (headers) => {
  const token = bearer(headers);
  if (!token) return null;
  const id = state.tokens.get(token);
  if (!id || state.deleted.has(id)) return null;
  return state.users.get(id) || null;
};

const isService = (headers) => {
  const key = headers?.apikey || headers?.['apikey'] || '';
  return key === SERVICE_KEY;
};

const parseBody = (body) => {
  if (body === undefined || body === null || body === '') return null;
  if (typeof body === 'object') return body;
  try {
    return JSON.parse(body);
  } catch {
    return null;
  }
};

const findUserByEmail = (email) =>
  [...state.users.values()].find(
    (record) => record.email.toLowerCase() === String(email || '').toLowerCase()
  ) || null;

const newId = () => {
  nextId += 1;
  return `00000000-0000-4000-8000-${String(nextId).padStart(12, '0')}`;
};

/** Add a user the way the signup trigger would: profile row included. */
const addUser = ({ email, password, displayName = '', confirmed = false }) => {
  const id = newId();
  const record = { id, email, password, confirmed, displayName, createdAt: new Date().toISOString() };
  state.users.set(id, record);
  state.rows.profiles.push({ id, display_name: displayName || email.split('@')[0] });
  return record;
};

/** An email link. type: 'signup' | 'recovery'; expired links answer like GoTrue. */
const issueCode = ({ email, type = 'signup', expired = false, invalid = false }) => {
  const code = `fixture-code-${Math.random().toString(36).slice(2, 12)}`;
  state.links.set(code, { email, type, expired, invalid });
  return code;
};

const confirmUser = (record) => {
  record.confirmed = true;
  record.confirmedAt = new Date().toISOString();
};

const cascadeDelete = (userId) => {
  const explanations = (state.rows.explanations || [])
    .filter((row) => row.user_id === userId)
    .map((row) => row.id);
  Object.entries(OWNER_COLUMN).forEach(([table, column]) => {
    state.rows[table] = (state.rows[table] || []).filter((row) => {
      if (row[column] !== userId) return true;
      return false;
    });
  });
  state.rows.reports = (state.rows.reports || []).filter(
    (row) => !explanations.includes(row.explanation_id)
  );
};

const deleteUser = (userId) => {
  cascadeDelete(userId);
  state.users.delete(userId);
  state.deleted.add(userId);
  for (const [token, owner] of state.tokens) {
    if (owner === userId) state.tokens.delete(token);
  }
};

const json = (status, body, extra = {}) => ({
  status,
  body,
  headers: { 'Content-Type': 'application/json', ...extra },
});

const authError = (status, code, message) =>
  json(status, { code, msg: message, error: code, error_description: message });

const rowMatchesFilters = (row, params) => {
  for (const [key, raw] of params.entries()) {
    if (['select', 'order', 'limit', 'offset', 'apikey'].includes(key)) continue;
    if (!raw.startsWith('eq.')) continue;
    const expected = raw.slice(3);
    if (String(row[key]) !== expected) return false;
  }
  return true;
};

const applyOrderAndLimit = (rows, params) => {
  let out = rows;
  const order = params.get('order');
  if (order) {
    const [column, direction] = order.split('.');
    out = [...out].sort((a, b) => {
      const left = String(a[column] ?? '');
      const right = String(b[column] ?? '');
      return direction === 'desc' ? right.localeCompare(left) : left.localeCompare(right);
    });
  }
  const limit = Number(params.get('limit'));
  if (Number.isFinite(limit) && limit > 0) out = out.slice(0, limit);
  return out;
};

const assignDefaults = (table, row, owner) => {
  const out = { ...row };
  const column = OWNER_COLUMN[table];
  if (column && column !== 'id') out[column] = owner.id;
  if (table === 'profiles') out.id = out.id || owner.id;
  if (!out.id && table !== 'streak_days' && table !== 'minds_quota') out.id = `fixture-${nextId++}`;
  if (table === 'game_results' && out.score === undefined) out.score = 0;
  if (table === 'topic_notes') out.created_at = out.created_at || new Date().toISOString();
  return out;
};

const matchUnique = (table, row) => {
  const key = UNIQUE_KEY[table];
  if (!key) return -1;
  return (state.rows[table] || []).findIndex((existing) =>
    key.every((column) => String(existing[column]) === String(row[column]))
  );
};

/**
 * One answer for one Supabase request.
 * request: { method, url, headers, body } — body is a string or an object.
 */
const handle = ({ method, url, headers = {}, body }) => {
  const parsed = new URL(url);
  const { pathname, searchParams } = parsed;
  const data = parseBody(body);
  state.requests.push(`${method} ${pathname}`);

  if (method === 'OPTIONS') return { status: 204, body: '', headers: {} };

  /* ------------------------------------------------------------------ auth -- */
  if (pathname === '/auth/v1/health') return json(200, { name: 'GoTrue', version: 'fixture' });

  if (pathname === '/auth/v1/settings') {
    return json(200, {
      external: { email: true, phone: false, google: false },
      disable_signup: false,
      mailer_autoconfirm: false,
    });
  }

  if (pathname === '/auth/v1/signup') {
    const email = String(data?.email || '').trim();
    const password = String(data?.password || '');
    if (!email || !password) return authError(400, 'validation_failed', 'Email and password are required');
    const existing = findUserByEmail(email);
    if (existing && state.deleted.has(existing.id)) return authError(400, 'user_already_exists', 'User already registered');
    if (existing) return authError(400, 'user_already_exists', 'User already registered');
    const displayName = data?.data?.display_name || '';
    const record = addUser({ email, password, displayName, confirmed: false });
    // Confirmation is on: a user, no session. That is what SignUp.js expects.
    return json(200, { user: userObject(record), session: null });
  }

  if (pathname === '/auth/v1/token') {
    const grant = searchParams.get('grant_type');
    if (grant === 'password') {
      const record = findUserByEmail(data?.email);
      if (!record || state.deleted.has(record.id) || record.password !== data?.password) {
        return authError(400, 'invalid_login_credentials', 'Invalid login credentials');
      }
      if (!record.confirmed) return authError(400, 'email_not_confirmed', 'Email not confirmed');
      return json(200, sessionFor(record.id, `pwd-${record.id}`));
    }
    if (grant === 'refresh_token') {
      const refresh = String(data?.refresh_token || '');
      const id = refresh.replace(/^fixture-refresh-/, '');
      const record = state.users.get(id);
      if (!record || state.deleted.has(id)) {
        return authError(400, 'invalid_grant', 'Invalid Refresh Token: Refresh Token Not Found');
      }
      return json(200, sessionFor(id, `refresh-${id}`));
    }
    if (grant === 'pkce') {
      const link = state.links.get(String(data?.auth_code || ''));
      if (!link || link.invalid || link.expired) {
        return authError(400, 'invalid_grant', 'Email link is invalid or has expired');
      }
      state.links.delete(String(data?.auth_code || ''));
      const record = findUserByEmail(link.email);
      if (!record || state.deleted.has(record.id)) {
        return authError(400, 'invalid_grant', 'Email link is invalid or has expired');
      }
      confirmUser(record);
      return json(200, sessionFor(record.id, `link-${record.id}`));
    }
    return authError(400, 'unsupported_grant_type', 'Unsupported grant type');
  }

  if (pathname === '/auth/v1/resend') {
    const email = data?.email || searchParams.get('email');
    return email ? json(200, {}) : authError(400, 'validation_failed', 'Email required');
  }

  if (pathname === '/auth/v1/recover') {
    const email = data?.email || searchParams.get('email');
    if (email) issueCode({ email, type: 'recovery' });
    return json(200, {});
  }

  if (pathname === '/auth/v1/logout') {
    const token = bearer(headers);
    if (token) state.tokens.delete(token);
    return { status: 204, body: '', headers: {} };
  }

  if (pathname === '/auth/v1/user') {
    const record = caller(headers);
    if (!record) return authError(401, 401, 'invalid claim: missing sub claim');
    if (method === 'PUT') {
      if (data?.email && data.email !== record.email) {
        const existing = findUserByEmail(data.email);
        if (existing && existing.id !== record.id) {
          return authError(422, 'email_exists', 'A user with this email address has already been registered');
        }
        record.newEmail = data.email;
      }
      if (data?.password) record.password = String(data.password);
      if (data?.data?.display_name) record.displayName = String(data.data.display_name);
      return json(200, userObject(record));
    }
    return json(200, userObject(record));
  }

  if (pathname === '/auth/v1/verify') {
    const token = searchParams.get('token');
    const link = state.links.get(token);
    if (link) {
      const record = findUserByEmail(link.email);
      if (record) confirmUser(record);
      state.links.delete(token);
      return json(200, { access_token: 'fixture-access-verify', token_type: 'bearer', expires_in: 3600 });
    }
    return authError(403, 'otp_expired', 'Email link is invalid or has expired');
  }

  if (pathname === '/auth/v1/admin/users') {
    if (!isService(headers)) return authError(401, 'no_authorization', 'Missing service role');
    if (method === 'POST') {
      const email = String(data?.email || '').trim();
      const password = String(data?.password || 'fixture-password');
      if (!email) return authError(400, 'validation_failed', 'Email is required');
      const existing = findUserByEmail(email);
      if (existing) {
        if (data?.email_confirm) {
          confirmUser(existing);
          existing.password = password;
          return json(200, { user: userObject(existing) });
        }
        return authError(422, 'email_exists', 'A user with this email address has already been registered');
      }
      const record = addUser({ email, password, displayName: data?.user_metadata?.display_name || '', confirmed: Boolean(data?.email_confirm) });
      if (data?.email_confirm) confirmUser(record);
      return json(200, { user: userObject(record) });
    }
    return authError(405, 'method_not_allowed', 'Method not allowed');
  }

  if (pathname.startsWith('/auth/v1/admin/users/')) {
    if (!isService(headers)) return authError(401, 'no_authorization', 'Missing service role');
    const id = pathname.split('/').pop();
    const record = state.users.get(id);
    if (!record) return authError(404, 'user_not_found', 'User not found');
    // The admin client reads the user before it deletes it. Answering that GET
    // as a delete removed the account on the first call and turned the real
    // DELETE into a 404, which made a successful deletion look like a failure.
    if (method === 'GET') return json(200, userObject(record));
    if (method === 'DELETE') {
      deleteUser(id);
      return json(200, {});
    }
    return authError(405, 'method_not_allowed', 'Method not allowed');
  }

  /* --------------------------------------------------------------- rpc -- */
  if (pathname === '/rest/v1/rpc/minds_quota_state') {
    const record = caller(headers);
    if (!record) return authError(401, '42501', 'not authenticated');
    const day = new Date().toISOString().slice(0, 10);
    const row = (state.rows.minds_quota || []).find((item) => item.user_id === record.id && item.day === day);
    return json(200, [
      { used: row ? row.used : 0, daily_limit: 40, reset_at: new Date(Date.now() + 86400000).toISOString() },
    ]);
  }

  if (pathname === '/rest/v1/rpc/consume_minds_message') {
    const service = isService(headers);
    let record = caller(headers);
    if (!record && service) {
      const uid = data?.p_user_id;
      record = uid ? (state.users.get(uid) || { id: uid }) : null;
    }
    if (!record) return authError(401, '42501', 'not authenticated');
    const userId = record.id;
    const day = new Date().toISOString().slice(0, 10);
    let row = (state.rows.minds_quota || []).find((item) => item.user_id === userId && item.day === day);
    const userCap = Number(data?.p_user_cap) || 40;
    const globalCap = Number(data?.p_global_cap) || 1000;
    // The database function takes both caps. This fixture cannot count across
    // users without a shared table, so it applies the tighter of the two rather
    // than quietly ignoring one of the parameters it was handed.
    const limit = Math.min(userCap, globalCap);
    if (!row) {
      row = { user_id: userId, day, used: 1 };
      state.rows.minds_quota.push(row);
    } else if (row.used < limit) {
      row.used += 1;
    }
    return json(200, [
      {
        consumed: row.used <= limit,
        used: row.used,
        daily_limit: limit,
        reset_at: new Date(Date.now() + 86400000).toISOString(),
      },
    ]);
  }

  /* --------------------------------------------------------------- rest -- */
  if (pathname.startsWith('/rest/v1/')) {
    const table = pathname.slice('/rest/v1/'.length);
    if (!state.rows[table]) {
      return json(404, { code: 'PGRST205', message: `Could not find the table 'public.${table}'` });
    }
    // The service role bypasses row level security, so it sees the whole table
    // and the caller's own filters decide the rows. That is how data-export
    // reads insert-only tables such as events; it always adds the owner filter.
    const service = isService(headers);
    const record = caller(headers) || (service ? { id: null } : null);
    if (!record) return authError(401, 'PGRST301', 'JWT expired');

    const ownerColumn = OWNER_COLUMN[table];
    const scoped = service
      ? state.rows[table]
      : state.rows[table].filter((row) => String(row[ownerColumn]) === String(record.id));

    if (method === 'GET' || method === 'HEAD') {
      const rows = applyOrderAndLimit(scoped.filter((row) => rowMatchesFilters(row, searchParams)), searchParams);
      const accept = headers.accept || headers.Accept || '';
      if (accept.includes('application/vnd.pgrst.object+json')) {
        if (rows.length !== 1) {
          return json(
            406,
            {
              code: 'PGRST116',
              details: `The result contains ${rows.length} rows`,
              hint: null,
              message: 'JSON object requested, multiple (or no) rows returned',
            },
            { 'Content-Range': `*/${rows.length}` }
          );
        }
        return json(200, rows[0]);
      }
      return json(200, rows, { 'Content-Range': `0-${Math.max(0, rows.length - 1)}/${rows.length}` });
    }

    if (method === 'POST') {
      const incoming = Array.isArray(data) ? data : [data];
      const prefer = String(headers.prefer || '');
      const upsert = prefer.includes('resolution=merge-duplicates');
      const stored = incoming.filter(Boolean).map((row) => assignDefaults(table, row, record));
      stored.forEach((row) => {
        if (upsert) {
          const index = matchUnique(table, row);
          if (index >= 0) {
            state.rows[table][index] = { ...state.rows[table][index], ...row };
            return;
          }
        }
        state.rows[table].push(row);
      });
      const wantsRows = prefer.includes('return=representation');
      return json(201, wantsRows ? stored : null, { 'Content-Range': `0-${Math.max(0, stored.length - 1)}/${stored.length}` });
    }

    if (method === 'PATCH') {
      const updated = [];
      state.rows[table] = state.rows[table].map((row) => {
        const owned = String(row[ownerColumn]) === String(record.id);
        if (!owned || !rowMatchesFilters(row, searchParams)) return row;
        const next = { ...row, ...data };
        updated.push(next);
        return next;
      });
      return json(200, updated);
    }

    if (method === 'DELETE') {
      const before = state.rows[table].length;
      state.rows[table] = state.rows[table].filter((row) => {
        const owned = String(row[ownerColumn]) === String(record.id);
        if (!owned) return true;
        return !rowMatchesFilters(row, searchParams);
      });
      return json(204, null, { 'Content-Range': `*/${before - state.rows[table].length}` });
    }
  }

  state.unmatched.push(`${method} ${pathname}`);
  return json(500, { error: 'fixture has no answer for this request', url });
};

/* ------------------------------------------------------------- browser --- */

const cors = (request) => {
  const origin = request.headers().origin || 'http://127.0.0.1';
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': request.headers()['access-control-request-headers'] || '*',
    'Access-Control-Max-Age': '600',
    Vary: 'Origin',
  };
};

/**
 * Answer every request to the fixture origin from `handle()`.
 *
 * `mode: 'signed-in'` seeds the reader's session on every document; a signed-out
 * page has no token and therefore reads 401 from the model, exactly as the old
 * boolean fixture did.
 */
async function installFixture(page, { mode = 'signed-in', verifier = null, delayMs = 0, delayPath = '/auth/v1/token' } = {}) {
  // Seed or clear once per tab, not on every document. A seeder that runs on
  // every navigation would resurrect a session the page just signed out of, and
  // a clearer that runs on every navigation would delete the session a login
  // just wrote. sessionStorage is per tab, so each audit starts from its own
  // state and then keeps whatever the app does.
  if (mode === 'signed-in') {
    const session = sessionFor(READER_ID, 'seed');
    await page.evaluateOnNewDocument(
      (key, value) => {
        try {
          if (window.sessionStorage.getItem('velora-fixture-ready')) return;
          window.localStorage.setItem(key, JSON.stringify(value));
          window.sessionStorage.setItem('velora-fixture-ready', '1');
        } catch {
          // Storage blocked: the run will fail loudly on the login redirect.
        }
      },
      STORAGE_KEY,
      session
    );
  } else {
    await page.evaluateOnNewDocument((key) => {
      try {
        if (window.sessionStorage.getItem('velora-fixture-ready')) return;
        window.localStorage.removeItem(key);
        window.sessionStorage.setItem('velora-fixture-ready', '1');
      } catch {
        // Nothing to do.
      }
    }, STORAGE_KEY);
  }

  if (verifier) {
    await page.evaluateOnNewDocument(
      (key, value) => {
        try {
          window.localStorage.setItem(key, JSON.stringify(value));
        } catch {
          // The callback will report a failed link instead.
        }
      },
      VERIFIER_KEY,
      verifier
    );
  }

  await page.setRequestInterception(true);
  page.on('request', (request) => {
    const url = request.url();
    if (!url.startsWith(ORIGIN)) {
      request.continue();
      return;
    }
    const answered = handle({
      method: request.method(),
      url,
      headers: request.headers(),
      body: request.postData(),
    });
    const respond = () =>
      request.respond({
        status: answered.status,
        contentType: 'application/json',
        headers: { ...cors(request), ...answered.headers },
        body: answered.body === null || answered.body === undefined ? '' : JSON.stringify(answered.body),
      });
    // Slow-network checks ask for one class of request to arrive late, so a
    // pending state can be observed rather than guessed from the code.
    if (delayMs > 0 && url.includes(delayPath)) {
      setTimeout(() => {
        respond().catch(() => {});
      }, delayMs);
      return;
    }
    respond().catch(() => {});
  });
}

function assertNoUnmatched() {
  if (state.unmatched.length === 0) return;
  const list = [...new Set(state.unmatched)].join('\n  ');
  throw new Error(`fixture backend received requests it does not answer:\n  ${list}`);
}

/* The signed-in session the audits and older scripts expect. */
const seedSession = () => sessionFor(READER_ID, 'seed');
const USER = userObject(state.users.get(READER_ID));

module.exports = {
  ANON_KEY,
  SERVICE_KEY,
  ORIGIN,
  STORAGE_KEY,
  VERIFIER_KEY,
  USER,
  SESSION: seedSession(),
  READER_ID,
  OTHER_ID,
  OWNER_COLUMN,
  installFixture,
  assertNoUnmatched,
  handle,
  resetState,
  sessionFor,
  issueCode,
  confirmUser,
  addUser,
  findUserByEmail,
  userObject,
  deleteUser,
  getState: () => state,
  rowsFor: (table, userId) => {
    const column = OWNER_COLUMN[table];
    return (state.rows[table] || []).filter((row) => String(row[column]) === String(userId));
  },
  allRows: () => state.rows,
};
