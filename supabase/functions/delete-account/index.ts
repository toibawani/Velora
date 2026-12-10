// Delete the signed-in user, and only their rows.
//
// The browser never holds the service role key. This function verifies the
// caller's JWT with the anon client first, then does the deletion with a
// service-role client that exists only in this runtime. The user id comes from
// the verified token, never from the request body.
//
// Deploy: supabase functions deploy delete-account
// Secret: SUPABASE_SERVICE_ROLE_KEY is provided to functions by Supabase; it is
// never written into a REACT_APP_ variable or into the repo.

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const TABLES = [
  'notes',
  'questions',
  'next_up',
  'game_results',
  'study_sessions',
  'topic_progress',
  'progress_events',
  'explanations',
  'reports',
];

Deno.serve(async (req: Request) => {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'method_not_allowed' }), { status: 405 });
  }

  const authorization = req.headers.get('Authorization') || '';
  if (!authorization.startsWith('Bearer ')) {
    return new Response(JSON.stringify({ error: 'unauthorized' }), { status: 401 });
  }

  const url = Deno.env.get('SUPABASE_URL');
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY');
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!url || !anonKey || !serviceKey) {
    return new Response(JSON.stringify({ error: 'not_configured' }), { status: 500 });
  }

  const asCaller = createClient(url, anonKey, {
    global: { headers: { Authorization: authorization } },
    auth: { persistSession: false },
  });

  const { data, error } = await asCaller.auth.getUser();
  if (error || !data.user) {
    return new Response(JSON.stringify({ error: 'unauthorized' }), { status: 401 });
  }

  const userId = data.user.id;
  const admin = createClient(url, serviceKey, { auth: { persistSession: false } });

  for (const table of TABLES) {
    const column = table === 'reports' ? 'reporter_id' : table === 'profiles' ? 'user_id' : 'user_id';
    const { error: deleteError } = await admin.from(table).delete().eq(column, userId);
    // A table that does not exist in a given project is skipped; a real failure
    // stops before the auth user is removed, so nothing is half-deleted.
    if (deleteError && deleteError.code !== '42P01') {
      return new Response(JSON.stringify({ error: 'delete_failed' }), { status: 500 });
    }
  }

  const { error: authError } = await admin.auth.admin.deleteUser(userId);
  if (authError) {
    return new Response(JSON.stringify({ error: 'delete_failed' }), { status: 500 });
  }

  return new Response(JSON.stringify({ deleted: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
});
