import { z } from 'zod';
import { stepsSchema } from './steps/schema.js';

const nonEmpty = z.string().trim().min(1);

export const cefrEnum = z.enum(['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2']);

export const registerVariantSchema = z.object({
  target: nonEmpty,
  translit: z.string().trim().default(''),
  note: z.string().trim().optional(),
});

export const breakdownPartSchema = z.object({
  part: nonEmpty,
  translit: z.string().trim().default(''),
  gloss: nonEmpty,
});

export const letterMetaSchema = z.object({
  name: nonEmpty,
  translit: nonEmpty,
  isolated: nonEmpty,
  initial: nonEmpty,
  medial: nonEmpty,
  final: nonEmpty,
  joinsAfter: z.boolean(),
  family: nonEmpty,
  sound: nonEmpty,
});

export const itemSchema = z.object({
  id: nonEmpty,
  kind: z.enum(['phrase', 'word', 'letter', 'reading', 'verse', 'grammar_example', 'idiom']),
  target: nonEmpty,
  translit: z.string().trim().default(''),
  english: nonEmpty,
  register: z.enum(['both', 'spoken', 'formal']).default('both'),
  spoken: registerVariantSchema.optional(),
  formal: registerVariantSchema.optional(),
  literalGloss: z.string().trim().optional(),
  etymology: z.string().trim().optional(),
  breakdown: z.array(breakdownPartSchema).optional(),
  audioUrl: z.string().url().nullable().optional().default(null),
  audioPath: z.string().trim().nullable().optional().default(null),
  pronunciationHint: z.string().trim().optional(),
  sourceNote: z.string().trim().optional(),
  letterMeta: letterMetaSchema.optional(),
  reviewedBy: z.string().trim().optional(),
  reviewedAt: z.string().trim().optional(),
});

const listenPickExercise = z.object({
  id: nonEmpty,
  type: z.literal('listen_pick'),
  prompt: nonEmpty,
  audioText: nonEmpty,
  audioTranslit: z.string().trim().default(''),
  audioUrl: z.string().url().nullable().optional().default(null),
  options: z
    .array(
      z.object({
        id: nonEmpty,
        target: nonEmpty,
        translit: z.string().trim().default(''),
        english: nonEmpty,
      })
    )
    .min(2),
  answerId: nonEmpty,
  explanation: nonEmpty,
});

const buildSentenceExercise = z.object({
  id: nonEmpty,
  type: z.literal('build_sentence'),
  prompt: nonEmpty,
  english: nonEmpty,
  register: z.enum(['both', 'spoken', 'formal']).default('both'),
  tokens: z
    .array(
      z.object({
        id: nonEmpty,
        target: nonEmpty,
        translit: z.string().trim().default(''),
      })
    )
    .min(2),
  answerIds: z.array(nonEmpty).min(2),
  explanation: nonEmpty,
});

const matchExercise = z.object({
  id: nonEmpty,
  type: z.literal('match'),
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
    .min(3),
  explanation: nonEmpty,
});

const readAloudExercise = z.object({
  id: nonEmpty,
  type: z.literal('read_aloud'),
  prompt: nonEmpty,
  target: nonEmpty,
  translit: z.string().trim().default(''),
  english: nonEmpty,
  acceptedVariants: z.array(nonEmpty).min(1),
  audioUrl: z.string().url().nullable().optional().default(null),
  explanation: nonEmpty,
});

const dialogueCompleteExercise = z.object({
  id: nonEmpty,
  type: z.literal('dialogue_complete'),
  prompt: nonEmpty,
  context: nonEmpty,
  lines: z
    .array(
      z.object({
        speaker: nonEmpty,
        target: nonEmpty,
        translit: z.string().trim().default(''),
        english: nonEmpty,
        register: z.enum(['both', 'spoken', 'formal']).optional(),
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
        register: z.enum(['both', 'spoken', 'formal']).optional(),
      })
    )
    .min(2),
  answerId: nonEmpty,
  explanation: nonEmpty,
});

const letterConnectExercise = z.object({
  id: nonEmpty,
  type: z.literal('letter_connect'),
  prompt: nonEmpty,
  mode: z.enum(['trace', 'connect']),
  targetWord: nonEmpty,
  translit: z.string().trim().default(''),
  english: nonEmpty,
  traceGlyph: z.string().trim().optional(),
  letters: z
    .array(
      z.object({
        char: nonEmpty,
        name: nonEmpty,
        sound: nonEmpty,
        isolated: nonEmpty,
        joinsAfter: z.boolean(),
      })
    )
    .min(1),
  explanation: nonEmpty,
});

const soundRhythmExercise = z.object({
  id: nonEmpty,
  type: z.literal('sound_rhythm'),
  prompt: nonEmpty,
  mode: z.enum(['vowel_contrast', 'meter']),
  verseTarget: z.string().trim().optional(),
  verseTranslit: z.string().trim().optional(),
  meterName: z.string().trim().optional(),
  pattern: z
    .array(
      z.object({
        label: nonEmpty,
        kind: z.enum(['short', 'long']),
        syllable: nonEmpty,
      })
    )
    .min(2),
  choices: z
    .array(
      z.object({
        id: nonEmpty,
        label: nonEmpty,
        detail: z.string().trim().default(''),
      })
    )
    .min(2)
    .optional(),
  answerId: z.string().trim().optional(),
  explanation: nonEmpty,
});

export const exerciseSchema = z.discriminatedUnion('type', [
  listenPickExercise,
  buildSentenceExercise,
  matchExercise,
  readAloudExercise,
  dialogueCompleteExercise,
  letterConnectExercise,
  soundRhythmExercise,
]);

export const stepType = z.enum([
  'hook',
  'see',
  'hear',
  'say',
  'build',
  'pick',
  'match',
  'trace',
  'mini_dialogue',
  'keepsake',
]);

export const stepSchema = z
  .object({
    type: stepType,
  })
  .passthrough();

export const lessonSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
    title: nonEmpty,
    cefr: cefrEnum,
    minutes: z.number().int().min(1).max(30),
    reviewed: z.boolean(),
    reviewedBy: z.string().trim().optional(),
    reviewedAt: z.string().trim().optional(),
    curiosity: z
      .object({
        title: nonEmpty,
        story: nonEmpty,
      })
      .optional(),
    canDo: nonEmpty,
    nodeLabel: z.string().trim().optional(),
    registerNote: z.string().trim().optional(),
    culturalNote: z.string().trim().optional(),
    sourceNote: z.string().trim().optional(),
    items: z.array(itemSchema).default([]),
    exercises: z.array(exerciseSchema).default([]),
    steps: stepsSchema.optional(),
  })
  .refine(
    (lesson) =>
      (Array.isArray(lesson.steps) && lesson.steps.length > 0) ||
      (lesson.items.length > 0 && lesson.exercises.length >= 2),
    { message: 'lesson needs steps or items plus at least two exercises' }
  );

export const unitSchema = z.object({
  id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  number: z.number().int().min(0),
  title: nonEmpty,
  nativeTitle: z.string().trim().optional(),
  cefr: cefrEnum,
  subtitle: nonEmpty,
  summary: nonEmpty,
  dialectNote: z.string().trim().optional(),
  lessons: z.array(lessonSchema).min(1),
});

export const wordBankCategorySchema = z.object({
  id: nonEmpty,
  title: nonEmpty,
  description: z.string().trim().optional(),
  items: z.array(itemSchema).min(1),
});

export const languagePackSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
    name: nonEmpty,
    nativeName: nonEmpty,
    isoCode: z.string().min(2).max(5),
    speechLocale: z.string().min(2).max(15),
    dir: z.enum(['rtl', 'ltr']),
    requiresTranslit: z.boolean().default(false),
    status: z.enum(['available', 'coming_soon']),
    reviewed: z.boolean(),
    reviewNote: z.string().trim().min(20),
    comingSoonNote: z.string().trim().optional(),
    dialectSummary: z.string().trim().optional(),
    units: z.array(unitSchema),
    wordBank: z.array(wordBankCategorySchema).optional().default([]),
  })
  .superRefine((pack, ctx) => {
    if (pack.status === 'coming_soon') {
      if (pack.units.length > 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['units'],
          message: 'coming_soon packs must contain zero lessons (no fake lessons)',
        });
      }
      if (!pack.comingSoonNote) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['comingSoonNote'],
          message: 'coming_soon packs must include a comingSoonNote',
        });
      }
      return;
    }

    if (pack.units.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['units'],
        message: 'available language packs cannot have empty units',
      });
    }

    const seenLessonIds = new Set();
    pack.units.forEach((unit, uIdx) => {
      unit.lessons.forEach((lesson, lIdx) => {
        if (seenLessonIds.has(lesson.id)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['units', uIdx, 'lessons', lIdx, 'id'],
            message: `duplicate lesson id "${lesson.id}"`,
          });
        }
        seenLessonIds.add(lesson.id);

        lesson.items.forEach((item, iIdx) => {
          if (pack.requiresTranslit && !item.translit) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              path: ['units', uIdx, 'lessons', lIdx, 'items', iIdx, 'translit'],
              message: `missing transliteration on item "${item.id}"`,
            });
          }
          if (pack.requiresTranslit && item.spoken && !item.spoken.translit) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              path: ['units', uIdx, 'lessons', lIdx, 'items', iIdx, 'spoken', 'translit'],
              message: `missing transliteration on spoken variant of "${item.id}"`,
            });
          }
          if (pack.requiresTranslit && item.formal && !item.formal.translit) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              path: ['units', uIdx, 'lessons', lIdx, 'items', iIdx, 'formal', 'translit'],
              message: `missing transliteration on formal variant of "${item.id}"`,
            });
          }
          if ((item.kind === 'verse' || item.etymology) && !item.sourceNote && !lesson.sourceNote) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              path: ['units', uIdx, 'lessons', lIdx, 'items', iIdx, 'sourceNote'],
              message: `verse/etymology item "${item.id}" requires a sourceNote on item or lesson`,
            });
          }
        });

        lesson.exercises.forEach((ex, eIdx) => {
          if (pack.requiresTranslit) {
            if (ex.type === 'listen_pick') {
              if (!ex.audioTranslit) {
                ctx.addIssue({
                  code: z.ZodIssueCode.custom,
                  path: ['units', uIdx, 'lessons', lIdx, 'exercises', eIdx, 'audioTranslit'],
                  message: `missing audioTranslit on listen_pick exercise "${ex.id}"`,
                });
              }
              ex.options.forEach((opt, oIdx) => {
                if (!opt.translit) {
                  ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    path: ['units', uIdx, 'lessons', lIdx, 'exercises', eIdx, 'options', oIdx, 'translit'],
                    message: `missing translit on option "${opt.id}"`,
                  });
                }
              });
            }
            if (ex.type === 'build_sentence') {
              ex.tokens.forEach((tok, tIdx) => {
                if (!tok.translit) {
                  ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    path: ['units', uIdx, 'lessons', lIdx, 'exercises', eIdx, 'tokens', tIdx, 'translit'],
                    message: `missing translit on token "${tok.id}"`,
                  });
                }
              });
            }
            if (ex.type === 'match') {
              ex.pairs.forEach((pair, pIdx) => {
                if (!pair.translit) {
                  ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    path: ['units', uIdx, 'lessons', lIdx, 'exercises', eIdx, 'pairs', pIdx, 'translit'],
                    message: `missing translit on match pair "${pair.id}"`,
                  });
                }
              });
            }
            if (ex.type === 'read_aloud' && !ex.translit) {
              ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ['units', uIdx, 'lessons', lIdx, 'exercises', eIdx, 'translit'],
                message: `missing translit on read_aloud "${ex.id}"`,
              });
            }
            if (ex.type === 'letter_connect' && !ex.translit) {
              ctx.addIssue({
                code: z.ZodIssueCode.custom,
                path: ['units', uIdx, 'lessons', lIdx, 'exercises', eIdx, 'translit'],
                message: `missing translit on letter_connect "${ex.id}"`,
              });
            }
          }
          if (ex.type === 'listen_pick' && !ex.options.some((o) => o.id === ex.answerId)) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              path: ['units', uIdx, 'lessons', lIdx, 'exercises', eIdx, 'answerId'],
              message: `answerId "${ex.answerId}" not in options`,
            });
          }
          if (ex.type === 'dialogue_complete' && !ex.options.some((o) => o.id === ex.answerId)) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              path: ['units', uIdx, 'lessons', lIdx, 'exercises', eIdx, 'answerId'],
              message: `answerId "${ex.answerId}" not in options`,
            });
          }
          if (ex.type === 'build_sentence') {
            const tokenIds = new Set(ex.tokens.map((t) => t.id));
            ex.answerIds.forEach((id) => {
              if (!tokenIds.has(id)) {
                ctx.addIssue({
                  code: z.ZodIssueCode.custom,
                  path: ['units', uIdx, 'lessons', lIdx, 'exercises', eIdx, 'answerIds'],
                  message: `answerId "${id}" missing from tokens`,
                });
              }
            });
          }
        });
      });
    });
  });

export function validateLanguagePack(pack) {
  return languagePackSchema.safeParse(pack);
}
