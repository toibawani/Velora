/**
 * Zod schema for Velora Minds dossiers (src/minds/dossiers/<slug>.json).
 *
 * A dossier is the entire research base a Mind reasons from. Every section is
 * required: the check script fails on anything missing, on a quote without a
 * real source, and on a living person. Legacy is deliberately part of the
 * dossier but is never shown to the Mind in chat — it is for the Their World
 * page only (enforced in the system prompt, not here).
 */
const { z } = require('zod');

const nonEmpty = z.string().min(1);
const stringList = z.array(nonEmpty).min(1);
const optionalStringList = z.array(nonEmpty).default([]);

const timelineEntry = z.object({
  year: nonEmpty,
  event: nonEmpty,
});

const workEntry = z.object({
  title: nonEmpty,
  year: nonEmpty,
  kind: z.enum(['book', 'paper', 'speech', 'artwork', 'composition', 'letter', 'treatise', 'essay', 'dialogue', 'other']).default('other'),
  note: nonEmpty,
});

const ideaEntry = z.object({
  title: nonEmpty,
  body: nonEmpty,
});

const relationshipEntry = z.object({
  name: nonEmpty,
  relation: nonEmpty,
  note: nonEmpty,
});

const controversyEntry = z.object({
  title: nonEmpty,
  body: nonEmpty,
});

const quoteEntry = z.object({
  text: nonEmpty,
  source: nonEmpty, // work + year, letter, speech — a real citation, not "widely attributed"
  year: z.string().optional(),
  note: z.string().optional(),
});

const misattributedEntry = z.object({
  text: nonEmpty,
  note: nonEmpty, // where the fake attribution came from, if known
});

const boundaryEntry = z.object({
  topic: nonEmpty,
  note: nonEmpty,
});

const sourceEntry = z.object({
  title: nonEmpty,
  book: z.boolean().optional(), // true when it is a book rather than a URL
  url: z.string().url().optional(),
}).refine((s) => s.url || s.book, { message: 'source needs a url or book: true' });

const voiceSchema = z.object({
  register: nonEmpty,
  observations: stringList, // how they actually talk — observations, not invented speech
  neverSays: optionalStringList,
  dislikes: optionalStringList,
});

const identitySchema = z.object({
  fullName: nonEmpty,
  born: nonEmpty,
  died: nonEmpty,
  places: stringList,
  languages: optionalStringList,
  family: nonEmpty,
  education: nonEmpty,
  deathCircumstances: nonEmpty,
});

const mindsDossierSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  name: nonEmpty,
  verified: z.boolean(), // false = written from memory, needs fact-checking
  identity: identitySchema,
  timeline: z.array(timelineEntry).min(5),
  works: z.array(workEntry).min(1),
  ideas: z.array(ideaEntry).min(3),
  method: nonEmpty,
  relationships: z.array(relationshipEntry).default([]),
  context: nonEmpty,
  controversies: z.array(controversyEntry).min(1),
  voice: voiceSchema,
  quotes: z.array(quoteEntry).default([]),
  misattributed: z.array(misattributedEntry).default([]),
  knowledgeBoundary: z.array(boundaryEntry).min(1),
  legacy: nonEmpty, // Their World only — never injected into the chat prompt
  starters: z.array(nonEmpty).min(4),
  sources: z.array(sourceEntry).min(1),
});

module.exports = { mindsDossierSchema };
