import { z } from 'zod';

const nonEmpty = z.string().trim().min(1);

export const optionSchema = z.object({
  id: nonEmpty,
  target: nonEmpty,
  translit: z.string().trim().default(''),
  english: z.string().trim().default(''),
});

const base = {
  id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  wordId: z.string().trim().optional(),
};

export const noticeSchema = z.object({
  ...base,
  type: z.literal('notice'),
  prompt: nonEmpty,
  words: z
    .array(
      z.object({
        wordId: z.string().trim().optional(),
        target: nonEmpty,
        translit: z.string().trim().default(''),
        english: nonEmpty,
      })
    )
    .min(2)
    .max(3),
  why: z.string().trim().min(1),
});

export const listenRepeatSchema = z.object({
  ...base,
  type: z.literal('listen-repeat'),
  prompt: nonEmpty.optional(),
  target: nonEmpty,
  translit: z.string().trim().default(''),
  english: nonEmpty,
});

export const saySchema = z.object({
  ...base,
  type: z.literal('say'),
  prompt: nonEmpty,
  target: nonEmpty,
  translit: z.string().trim().default(''),
  english: nonEmpty,
  why: z.string().trim().optional(),
});

export const understandSchema = z.object({
  ...base,
  type: z.literal('understand'),
  prompt: nonEmpty.optional(),
  wordId: z.string().trim().optional(),
  audioText: nonEmpty,
  audioTranslit: z.string().trim().default(''),
  options: z.array(optionSchema).min(2).max(3),
  answerId: nonEmpty,
  why: z.string().trim().min(1),
});

export const rolePlaySchema = z.object({
  ...base,
  type: z.literal('role-play'),
  situation: nonEmpty,
  partner: z.object({
    speaker: nonEmpty,
    target: nonEmpty,
    translit: z.string().trim().default(''),
    english: nonEmpty,
    wordId: z.string().trim().optional(),
  }),
  reply: z.object({
    target: nonEmpty,
    translit: z.string().trim().default(''),
    english: nonEmpty,
    wordId: z.string().trim().optional(),
  }),
});

export const matchPairsSchema = z.object({
  ...base,
  type: z.literal('match-pairs'),
  prompt: nonEmpty,
  pairs: z
    .array(
      z.object({
        id: nonEmpty,
        target: nonEmpty,
        translit: z.string().trim().default(''),
        english: nonEmpty,
      })
    )
    .min(4)
    .max(5),
  why: z.string().trim().min(1),
});

export const letterSpotSchema = z.object({
  ...base,
  type: z.literal('letter-spot'),
  prompt: nonEmpty,
  options: z
    .array(
      z.object({
        id: nonEmpty,
        char: nonEmpty,
        name: nonEmpty,
      })
    )
    .min(3)
    .max(6),
  answerId: nonEmpty,
  why: z.string().trim().min(1),
});

export const readStorySchema = z.object({
  ...base,
  type: z.literal('read-story'),
  title: nonEmpty,
  lines: z
    .array(
      z.object({
        target: nonEmpty,
        translit: z.string().trim().default(''),
        english: nonEmpty,
        wordId: z.string().trim().optional(),
      })
    )
    .min(1),
});

export const stepSchema = z.discriminatedUnion('type', [
  noticeSchema,
  listenRepeatSchema,
  saySchema,
  understandSchema,
  rolePlaySchema,
  matchPairsSchema,
  letterSpotSchema,
  readStorySchema,
]);

export const stepsSchema = z.array(stepSchema).min(1);

export function parseSteps(steps) {
  const parsed = stepsSchema.safeParse(steps);
  if (parsed.success) return { ok: true, steps: parsed.data, errors: [] };
  return {
    ok: false,
    steps: [],
    errors: parsed.error.issues.map((issue) => ({ path: issue.path.join('.'), message: issue.message })),
  };
}
