import { z } from 'zod';

/**
 * One place for what a field accepts.
 *
 * The same schemas validate the form, the payload sent to Supabase, and the
 * rows that come back. A row that does not match is reported, never rendered.
 */
export const emailSchema = z
  .string()
  .trim()
  .min(1, 'Enter your email.')
  .max(254, 'That email is too long.')
  .email('Enter an email like name@example.com.');

/**
 * Eight characters is the floor, and the floor is the only rule. Long
 * passphrase-friendly limits, no "must contain a symbol" theatre: Supabase
 * Auth stores the hash, and an arbitrary composition rule would only make the
 * password worse and the form more annoying.
 */
export const passwordSchema = z
  .string()
  .min(8, 'Use at least 8 characters.')
  .max(200, 'That password is too long.');

export const displayNameSchema = z
  .string()
  .trim()
  .min(2, 'Use at least 2 characters.')
  .max(40, 'Use 40 characters or fewer.');

export const signUpSchema = z
  .object({
    displayName: displayNameSchema,
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: z.string().min(1, 'Repeat the password.'),
  })
  .refine((value) => value.password === value.confirmPassword, {
    path: ['confirmPassword'],
    message: 'The two passwords do not match.',
  });

export const logInSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Enter your password.'),
});

export const resetSchema = z.object({ email: emailSchema });

export const newPasswordSchema = z
  .object({
    password: passwordSchema,
    confirmPassword: z.string().min(1, 'Repeat the password.'),
  })
  .refine((value) => value.password === value.confirmPassword, {
    path: ['confirmPassword'],
    message: 'The two passwords do not match.',
  });

/** The first message for a field, or null. */
export const fieldError = (schema, value) => {
  const result = schema.safeParse(value);
  return result.success ? null : result.error.issues[0].message;
};

/**
 * Every message a form may show for a whole submission, keyed by field.
 *
 * zod's flatten() puts the refine() error on the right field, so "the two
 * passwords do not match" lands under confirm password rather than on the form.
 */
export const schemaErrors = (schema, value) => {
  const result = schema.safeParse(value);
  if (result.success) return {};
  const flat = result.error.flatten().fieldErrors;
  return Object.fromEntries(
    Object.entries(flat).map(([key, messages]) => [key, messages?.[0] || null])
  );
};

/* ------------------------------------------------------------- server rows --- */

export const profileRow = z.object({
  id: z.string().uuid(),
  display_name: z.string().min(1).max(40),
  created_at: z.string().optional(),
});

export const progressRow = z.object({
  topic_id: z.string().min(1).max(200),
  seconds_spent: z.number().int().min(0).max(31536000),
  last_opened_at: z.string(),
  completed: z.boolean(),
});

export const sessionRow = z.object({
  id: z.string(),
  topic_id: z.string().min(1).max(200),
  started_at: z.string(),
  seconds: z.number().int().min(0).max(86400),
});

export const noteRow = z.object({
  id: z.string(),
  topic_id: z.string().min(1).max(200),
  body: z.string().min(1).max(10000),
  created_at: z.string(),
  updated_at: z.string().optional(),
});

export const questionRow = z.object({
  id: z.string(),
  topic_id: z.string().max(200).nullable().optional(),
  body: z.string().min(1).max(2000),
  created_at: z.string(),
});

export const nextUpRow = z.object({
  id: z.string(),
  body: z.string().min(1).max(2000),
  topic_id: z.string().max(200).nullable().optional(),
  done: z.boolean(),
  created_at: z.string(),
});

export const gameResultRow = z.object({
  id: z.string(),
  game_id: z.string().min(1).max(120),
  score: z.number().int().min(0).max(1000000),
  played_at: z.string(),
});

/** One stored turn in a Mind conversation, as written to mind_chats.messages. */
export const chatMessageSchema = z.object({
  role: z.enum(['user', 'assistant']),
  content: z.string().max(4000),
  ts: z.number().optional(),
  grounded: z.array(z.string()).optional(),
  sources: z.array(z.string()).optional(),
  error: z.boolean().optional(),
});

export const chatRowSchema = z.object({
  mind_slug: z.string().min(1).max(80),
  messages: z.array(chatMessageSchema).max(200),
  updated_at: z.string().optional(),
});

/** Validate a list of rows, dropping only the rows that are malformed. */
export const parseRows = (schema, rows) => {
  if (!Array.isArray(rows)) return [];
  const good = [];
  rows.forEach((row) => {
    const result = schema.safeParse(row);
    if (result.success) good.push(result.data);
  });
  return good;
};
