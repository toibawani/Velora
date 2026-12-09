/**
 * A Supabase-shaped backend for the headless browser.
 *
 * The browser audits need a signed-in reader, and no real account or secret is
 * available on a pull request. This module intercepts every request to the
 * configured Supabase origin and answers it the way Supabase would, then seeds
 * the session into localStorage under the key supabase-js actually reads.
 *
 * It lives in scripts/ on purpose: there is no test-only branch in src/ and no
 * way for production code to skip authentication. Nothing here is compiled into
 * the app.
 *
 * Usage:
 *   const { installFixture, assertNoUnmatched } = require('./lib/fixtureBackend');
 *   await installFixture(page, { mode: 'signed-in' });
 *   ...
 *   assertNoUnmatched();
 */
const FIXTURE_URL = process.env.REACT_APP_SUPABASE_URL || 'https://ci-fixture.supabase.co';
const ORIGIN = new URL(FIXTURE_URL).origin;
const PROJECT_REF = new URL(FIXTURE_URL).hostname.split('.')[0];
const STORAGE_KEY = `sb-${PROJECT_REF}-auth-token`;

const USER = {
  id: '00000000-0000-4000-8000-00000000a11c',
  aud: 'authenticated',
  role: 'authenticated',
  email: 'fixture-reader@example.com',
  email_confirmed_at: '2026-01-01T00:00:00.000Z',
  confirmed_at: '2026-01-01T00:00:00.000Z',
  last_sign_in_at: '2026-01-01T00:00:00.000Z',
  app_metadata: { provider: 'email', providers: ['email'] },
  user_metadata: { display_name: 'Fixture Reader' },
  identities: [],
  created_at: '2026-01-01T00:00:00.000Z',
  updated_at: '2026-01-01T00:00:00.000Z',
};

const SESSION = {
  access_token: 'fixture-access-token',
  token_type: 'bearer',
  expires_in: 315360000,
  expires_at: Math.floor(Date.now() / 1000) + 315360000,
  refresh_token: 'fixture-refresh-token',
  user: USER,
};

const unmatched = [];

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

const reply = (request, status, body, extra = {}) => {
  request.respond({
    status,
    contentType: 'application/json',
    headers: { ...cors(request), ...extra },
    body: body === undefined ? '' : JSON.stringify(body),
  });
};

async function installFixture(page, { mode = 'signed-in' } = {}) {
  const signedIn = mode === 'signed-in';

  if (signedIn) {
    // Runs before any app script on every document, so a reload keeps the
    // session even if another part of the audit resets app storage.
    await page.evaluateOnNewDocument(
      (key, session) => {
        try {
          window.localStorage.setItem(key, JSON.stringify(session));
        } catch {
          // Storage blocked: the run will fail loudly on the login redirect.
        }
      },
      STORAGE_KEY,
      SESSION
    );
  } else {
    await page.evaluateOnNewDocument((key) => {
      try {
        window.localStorage.removeItem(key);
      } catch {
        // Nothing to do.
      }
    }, STORAGE_KEY);
  }

  await page.setRequestInterception(true);
  page.on('request', (request) => {
    const url = request.url();
    if (!url.startsWith(ORIGIN)) {
      request.continue();
      return;
    }
    const { pathname, searchParams } = new URL(url);
    const method = request.method();

    if (method === 'OPTIONS') {
      request.respond({ status: 204, headers: cors(request), body: '' });
      return;
    }

    if (pathname === '/auth/v1/health') {
      reply(request, 200, { name: 'GoTrue', version: 'fixture' });
      return;
    }

    if (pathname === '/auth/v1/settings') {
      reply(request, 200, {
        external: { email: true, phone: false, google: false },
        disable_signup: false,
        mailer_autoconfirm: false,
      });
      return;
    }

    if (pathname === '/auth/v1/user') {
      if (method === 'PUT') {
        // GoTrue's updateUser sends a JSON body. Email stays the active address
        // until the new one is confirmed, so the answer carries new_email while
        // email is unchanged — which is what the account page reads.
        let body = {};
        try {
          body = JSON.parse(request.postData() || '{}');
        } catch {
          body = {};
        }
        if (body.email) {
          reply(request, 200, { ...USER, new_email: body.email });
        } else if (body.password || body.data) {
          reply(request, 200, USER);
        } else {
          reply(request, 400, { error: 'nothing_to_update' });
        }
        return;
      }
      if (signedIn) reply(request, 200, USER);
      else reply(request, 401, { code: 401, msg: 'invalid claim: missing sub claim' });
      return;
    }

    if (pathname === '/auth/v1/token') {
      const grant = searchParams.get('grant_type');
      let body = {};
      try {
        body = JSON.parse(request.postData() || '{}');
      } catch {
        body = {};
      }
      if (signedIn && grant === 'refresh_token') {
        reply(request, 200, { ...SESSION, expires_at: Math.floor(Date.now() / 1000) + 315360000 });
      } else if (
        grant === 'password' &&
        (body.password === 'fixture-password' || searchParams.get('password') === 'fixture-password')
      ) {
        // One known password, so the account screens can prove that a correct
        // current password is accepted and a wrong one is refused. The real
        // project never sees this string; the fixture answers only the CI origin.
        reply(request, 200, SESSION);
      } else {
        reply(request, 400, { error: 'invalid_grant', error_description: 'fixture' });
      }
      return;
    }

    if (pathname === '/auth/v1/logout') {
      request.respond({ status: 204, headers: cors(request), body: '' });
      return;
    }

    if (pathname === '/auth/v1/signup') {
      const { email, password } = searchParams;
      // Simulate sign-up returning a user without a session (confirmation on)
      if (email && password) {
        reply(request, 200, {
          user: USER,
          session: null,
        });
      } else {
        reply(request, 400, { error: 'missing_email_or_password' });
      }
      return;
    }

    if (pathname === '/auth/v1/resend') {
      // Simulate resend-verification button. The address is in the JSON body.
      let body = {};
      try {
        body = JSON.parse(request.postData() || '{}');
      } catch {
        body = {};
      }
      const email = body.email || searchParams.get('email');
      if (email) {
        reply(request, 200, { sent: true });
      } else {
        reply(request, 400, { error: 'missing_email' });
      }
      return;
    }

    if (pathname === '/auth/v1/update') {
      // Simulate updateUser for email or password
      if (email) {
        USER.email = email;
        USER.email_confirmed_at = null;
        USER.confirmed_at = null;
        reply(request, 200, USER);
      } else if (password) {
        // password update always succeeds in fixture
        reply(request, 200, { ...USER, password_updated: true });
      } else {
        reply(request, 400, { error: 'nothing_to_update' });
      }
      return;
    }

    if (pathname === '/auth/v1/verify') {
      // Simulate confirmation callback: ok, expired, invalid
      const mode = searchParams.get('mode') || 'ok';
      if (mode === 'ok') {
        USER.email_confirmed_at = new Date().toISOString();
        USER.confirmed_at = new Date().toISOString();
        reply(request, 200, USER);
      } else if (mode === 'expired') {
        reply(request, 200, { expired: true, user: USER });
      } else if (mode === 'invalid') {
        reply(request, 200, { invalid: true, user: USER });
      } else {
        reply(request, 200, USER);
      }
      return;
    }

    if (pathname === '/auth/v1/recover') {
      // Simulate password-reset request. GoTrue takes the address in the JSON
      // body, not the query string.
      let body = {};
      try {
        body = JSON.parse(request.postData() || '{}');
      } catch {
        body = {};
      }
      const email = body.email || searchParams.get('email');
      if (email) {
        reply(request, 200, { sent: true });
      } else {
        reply(request, 400, { error: 'missing_email' });
      }
      return;
    }

    if (pathname === '/auth/v1/recoveries') {
      // Simulate recovery-link landing with new password
      const { type, token, password } = searchParams;
      if (type === 'recover' && token && password) {
        // Successful recovery: new password set + signed in
        USER.email_confirmed_at = new Date().toISOString();
        USER.confirmed_at = new Date().toISOString();
        reply(request, 200, { user: USER, signedIn: true });
      } else {
        reply(request, 400, { error: 'invalid_recovery' });
      }
      return;
    }

    if (pathname.startsWith('/rest/v1/')) {
      if (!signedIn) {
        reply(request, 401, { code: '401', message: 'JWT expired' });
        return;
      }
      const accept = request.headers().accept || '';
      if (accept.includes('application/vnd.pgrst.object+json')) {
        // PostgREST's answer when .maybeSingle() finds no row.
        reply(
          request,
          406,
          {
            code: 'PGRST116',
            details: 'The result contains 0 rows',
            hint: null,
            message: 'JSON object requested, multiple (or no) rows returned',
          },
          { 'Content-Range': '*/0' }
        );
        return;
      }
      // Empty array for selects; accepted for inserts/upserts/deletes too.
      reply(request, 200, []);
      return;
    }

    unmatched.push(url);
    reply(request, 500, { error: 'fixture has no answer for this request', url });
  });
}

function assertNoUnmatched() {
  if (unmatched.length === 0) return;
  const list = [...new Set(unmatched)].join('\n  ');
  throw new Error(`fixture backend received requests it does not answer:\n  ${list}`);
}

module.exports = { installFixture, assertNoUnmatched, STORAGE_KEY, SESSION, USER, ORIGIN };
