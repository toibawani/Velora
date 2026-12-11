import { z } from 'zod';

/**
 * Lesson steps, as a discriminated union.
 *
 * The first version of the pack stored steps as `z.object({type}).passthrough()`,
 * which meant a step could be missing its answer and nothing noticed until a
 * learner reached it. Every field a component reads is declared here.
 */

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

const whyField = z.string().trim().optional();

export const teachStepSchema = z.object({
  ...base,
  type: z.literal('teach'),
  title: z.string().trim().optional(),
  target: nonEmpty,
  translit: z.string().trim().default(''),
  english: nonEmpty,
  why: whyField,
});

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

export const listenPickSchema = z.object({
  ...base,
  type: z.literal('listen-pick'),
  prompt: nonEmpty,
  audioText: nonEmpty,
  audioTranslit: z.string().trim().default(''),
  options: z.array(optionSchema).min(3).max(4),
  answerId: nonEmpty,
  why: z.string().trim().min(1),
});

export const readPickSchema = z.object({
  ...base,
  type: z.literal('read-pick'),
  prompt: nonEmpty,
  direction: z.enum(['fa-en', 'en-fa']),
  wordId: z.string().trim().optional(),
  options: z.array(optionSchema).min(3).max(4),
  answerId: nonEmpty,
  why: z.string().trim().min(1),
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

export const tileBuildSchema = z.object({
  ...base,
  type: z.literal('tile-build'),
  prompt: nonEmpty,
  lang: z.enum(['fa', 'en']),
  tiles: z
    .array(
      z.object({
        id: nonEmpty,
        target: nonEmpty,
        translit: z.string().trim().default(''),
      })
    )
    .min(2)
    .max(9),
  answerIds: z.array(nonEmpty).min(2),
  why: z.string().trim().min(1),
});

export const spellSchema = z.object({
  ...base,
  type: z.literal('spell'),
  prompt: nonEmpty,
  english: nonEmpty,
  translit: z.string().trim().default(''),
  audioText: z.string().trim().optional(),
  tiles: z
    .array(
      z.object({
        id: nonEmpty,
        char: nonEmpty,
      })
    )
    .min(3)
    .max(14),
  answerIds: z.array(nonEmpty).min(2),
  why: z.string().trim().min(1),
});

export const typeInSchema = z.object({
  ...base,
  type: z.literal('type-in'),
  prompt: nonEmpty,
  english: nonEmpty,
  translit: z.string().trim().default(''),
  audioText: z.string().trim().optional(),
  answer: nonEmpty,
  keyboard: z.array(nonEmpty).min(4),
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

export const sceneSchema = z.object({
  ...base,
  type: z.literal('scene'),
  prompt: nonEmpty,
  situation: nonEmpty,
  lines: z
    .array(
      z.object({
        speaker: nonEmpty,
        target: nonEmpty,
        translit: z.string().trim().default(''),
        english: nonEmpty,
      })
    )
    .min(1),
  options: z
    .array(
      z.object({
        id: nonEmpty,
        target: nonEmpty,
        translit: z.string().trim().default(''),
        english: nonEmpty,
      })
    )
    .min(2)
    .max(3),
  answerId: nonEmpty,
  why: z.string().trim().min(1),
});

export const letterJoinSchema = z.object({
  ...base,
  type: z.literal('letter-join'),
  prompt: nonEmpty,
  targetWord: nonEmpty,
  translit: z.string().trim().default(''),
  english: nonEmpty,
  letters: z
    .array(
      z.object({
        id: nonEmpty,
        char: nonEmpty,
        name: nonEmpty,
      })
    )
    .min(2)
    .max(8),
  answerIds: z.array(nonEmpty).min(2),
  why: z.string().trim().min(1),
});

export const traceSchema = z.object({
  ...base,
  type: z.literal('trace'),
  prompt: nonEmpty,
  glyph: nonEmpty,
  translit: z.string().trim().default(''),
  english: z.string().trim().optional(),
  why: whyField,
});

export const readStorySchema = z.object({
  ...base,
  type: z.literal('read-story'),
  title: nonEmpty,
  paragraphs: z
    .array(
      z.object({
        target: nonEmpty,
        translit: z.string().trim().default(''),
        english: nonEmpty,
      })
    )
    .min(1),
  question: z.object({
    prompt: nonEmpty,
    options: z.array(optionSchema).min(3).max(4),
    answerId: nonEmpty,
    why: z.string().trim().min(1),
  }),
});

export const stepSchema = z.discriminatedUnion('type', [
  teachStepSchema,
  noticeSchema,
  listenPickSchema,
  readPickSchema,
  matchPairsSchema,
  tileBuildSchema,
  letterSpotSchema,
  sceneSchema,
  letterJoinSchema,
  spellSchema,
  typeInSchema,
  traceSchema,
  readStorySchema,
]);

export const stepsSchema = z.array(stepSchema).min(1);

/** Wraps a parse result as { ok, steps, errors } so callers need no try/catch. */
export function parseSteps(steps) {
  const parsed = stepsSchema.safeParse(steps);
  if (parsed.success) return { ok: true, steps: parsed.data, errors: [] };
  return {
    ok: false,
    steps: [],
    errors: parsed.error.issues.map((issue) => ({
      path: issue.path.join('.'),
      message: issue.message,
    })),
  };
}
