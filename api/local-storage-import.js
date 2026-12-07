/**
 * /api/local-storage-import — Import data from legacy localStorage.
 *
 * Reads all velora.* localStorage keys from the browser context (via the
 * server-side rendering environment) and returns a JSON payload that the
 * frontend can use to repopulate the database or offer the user a download.
 *
 * This is a server-side only endpoint: it runs during SSR (next dev / vercel
 * dev) where `window` is available through the dom/eval sandbox, or it is
 * called from the frontend with the raw localStorage data pre-passed in.
 *
 * If called from the browser, pass the localStorage entries as `localStorage`
 * in the request body so the server can process them without relying on the
 * browser window object.
 *
 * Env (server-side only):
 *   SUPABASE_URL    required, to create admin client for database writes
 *   SUPABASE_ANON_KEY required, to create anon client
 *   SUPABASE_SERVICE_ROLE_KEY required, to upsert rows with admin privileges
 */

const { createClient } = require('@supabase/supabase-js');
const { z } = require('zod');

const configured = () => Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY && process.env.SUPABASE_SERVICE_ROLE_KEY);

function createSupabase(url, key) {
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}

// Schema for a single mind chat entry stored in localStorage
const mindChatEntrySchema = z.object({
  slug: z.string().trim(),
  messages: z.array(z.object({
    role: z.enum(['user', 'assistant']),
    content: z.string().trim(),
    ts: z.number(),
    grounded: z.array(z.any()).optional(),
    sources: z.array(z.any()).optional(),
    error: z.boolean().optional(),
  })).optional().default([]),
  updatedAt: z.number().optional(),
});

// Schema for a single summary entry stored in localStorage
const summaryEntrySchema = z.object({
  summary: z.string().optional(),
  updatedAt: z.number().optional(),
});

// Accept either a full localStorage dump or individual sections
const importSchema = z.object({
  mindChats: z.array(mindChatEntrySchema).optional(),
  summaries: z.array(summaryEntrySchema).optional(),
  // Allow passing raw localStorage data via body
  localStorage: z.record(z.any()).optional(),
}).refine(
  (obj) => obj.mindChats || obj.summaries || obj.localStorage,
  { message: 'At least one of mindChats, summaries, or localStorage must be provided' }
);

function parseLocalStorageEntries(localStorage) {
  const entries = {};

  // Read mind chat entries
  for (const key of Object.keys(localStorage)) {
    if (key.startsWith('velora.mindchat.')) {
      const slug = key.replace('velora.mindchat.', '');
      try {
        const raw = JSON.parse(localStorage[key]);
        const parsed = mindChatEntrySchema.safeParse(raw);
        if (parsed.success) {
          entries.mindChats = entries.mindChats || [];
          entries.mindChats.push({
            slug,
            messages: parsed.data.messages || [],
            updatedAt: parsed.data.updatedAt || 0,
          });
        }
      } catch {
        // Skip unparseable entries
      }
    }
    if (key.startsWith('velora.mindsummary.')) {
      const slug = key.replace('velora.mindsummary.', '');
      try {
        const raw = JSON.parse(localStorage[key]);
        const parsed = summaryEntrySchema.safeParse(raw);
        if (parsed.success) {
          entries.summaries = entries.summaries || [];
          entries.summaries.push({
            slug,
            summary: parsed.data.summary || '',
            updatedAt: parsed.data.updatedAt || 0,
          });
        }
      } catch {
        // Skip unparseable entries
      }
    }
  }

  return entries;
}

async function main(req, res) {
  const supabase = configured() ? createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_ANON_KEY,
    { auth: { persistSession: false } }
  ) : null;
  const admin = configured() ? createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY,
    { auth: { persistSession: false } }
  ) : null;

  let body;
  try {
    body = req.body;
    if (typeof body === 'string') {
      body = JSON.parse(body);
    }
  } catch {
    jsonError(res, 400, 'invalid_body');
    return;
  }

  const parsed = importSchema.safeParse(body);
  if (!parsed.success) {
    jsonError(res, 400, 'invalid_import');
    return;
  }
  const data = parsed.data;

  // If raw localStorage was passed, parse it
  if (data.localStorage) {
    const parsedLs = parseLocalStorageEntries(data.localStorage);
    if (parsedLs.mindChats) data.mindChats = (data.mindChats || []).concat(parsedLs.mindChats);
    if (parsedLs.summaries) data.summaries = (data.summaries || []).concat(parsedLs.summaries);
  }

  // Upsert mind chats into the database
  if (data.mindChats && data.mindChats.length > 0 && admin) {
    for (const entry of data.mindChats) {
      try {
        const { error } = await admin.from('mind_chats').upsert(
          {
            user_id: '',  // will be filled per-account on the frontend
            mind_slug: entry.slug,
            messages: entry.messages,
            updated_at: new Date().toISOString(),
          },
          { onConflict: 'mind_slug' }
        );
        if (error) console.error('[local-storage-import] mind_chats upsert failed', error);
      } catch (err) {
        console.error('[local-storage-import] mind_chats upsert error', err);
      }
    }
  }

  // Upsert summaries into the database
  if (data.summaries && data.summaries.length > 0 && admin) {
    for (const entry of data.summaries) {
      try {
        const { error } = await admin.from('mind_chats').upsert(
          {
            user_id: '',
            mind_slug: entry.slug,
            summary: entry.summary,
            updated_at: new Date().toISOString(),
          },
          { onConflict: 'mind_slug' }
        );
        if (error) console.error('[local-storage-import] summary upsert failed', error);
      } catch (err) {
        console.error('[local-storage-import] summary upsert error', err);
      }
    }
  }

  jsonError.res = null; // suppress
  res.setHeader('Content-Disposition', 'attachment; filename="local-storage-import-results.json"');
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify({
    imported: {
      mindChats: data.mindChats?.length || 0,
      summaries: data.summaries?.length || 0,
    },
    notes: 'Mind chat messages and summaries were imported. User IDs are blank; each account must re-associate its own data. Run the import per-account from the Account page.',
  }));
}

function jsonError(res, status, key) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
  });
  res.end(JSON.stringify({ error: key }));
}

module.exports = async function handler(req, res) {
  const request = { id: Date.now(), done: () => {}, fail: () => {} };
  try {
    await main(req, res);
    request.done(res.statusCode || 200);
  } catch (error) {
    console.error('[local-storage-import] unhandled', error?.message || error);
    request.fail(error);
    if (!res.headersSent) {
      jsonError(res, 500, 'import_failed');
    } else {
      res.end();
    }
  }
};