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

export const passwordSchema = z
  .string()
  .min(10, 'Use at least 10 characters.')
  .max(200, 'That password is too long.');

export const displayNameSchema = z
  .string()
  .trim()
  .min(2, 'Use at least 2 characters.')
  .max(40, 'Use 40 characters or fewer.');

export const signUpSchema = z.object({
  displayName: displayNameSchema,
  email: emailSchema,
  password: passwordSchema,
});

export const logInSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Enter your password.'),
});

export const resetSchema = z.object({ email: emailSchema });

export const newPasswordSchema = z.object({ password: passwordSchema });

/** The first message for a field, or null. */
export const fieldError = (schema, value) => {
  const result = schema.safeParse(value);
  return result.success ? null : result.error.issues[0].message;
};

/* ------------------------------------------------------------- server rows --- */

export const profileRow = z.object({
  user_id: z.string().uuid(),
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
