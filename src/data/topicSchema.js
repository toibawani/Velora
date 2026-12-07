import { z } from 'zod';

/**
 * What a topic must be before it can render as live.
 *
 * The Atlas already distinguishes "written" from "not written yet". This schema
 * adds the part a boolean cannot: where the writing comes from. A topic without
 * a source is not reviewed, and a topic that is not reviewed does not render as
 * live — it renders as a draft with the reason on the page.
 *
 * `lastReviewed` is a date, not a timestamp: "I checked this against the source
 * on this day" is the claim, and an hour adds nothing.
 */
export const topicSourceSchema = z.object({
  title: z.string().trim().min(2).max(300),
  url: z.string().url().optional(),
  // An honest placeholder when a source could not be verified. A citation that
  // was invented is worse than one that says it needs checking.
  note: z.string().trim().max(500).optional(),
});

export const simulationSchema = z.object({
  id: z.string().trim().min(1).max(120),
  label: z.string().trim().min(1).max(200),
  assumptions: z.string().trim().min(10).max(1200),
});

export const topicSchema = z.object({
  id: z.string().trim().min(1).max(160),
  title: z.string().trim().min(2).max(300),
  field: z.enum([
    'science',
    'philosophy',
    'history',
    'political-science',
    'geography',
    'literature',
  ]),
  body: z.string().trim().min(200),
  simulation: simulationSchema.optional(),
  sources: z.array(topicSourceSchema).min(1, 'A live topic needs at least one source.'),
  status: z.enum(['draft', 'reviewed']),
  lastReviewed: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD.')
    .optional(),
});

/** A reviewed topic that also validates is the only kind that renders live. */
export function topicState(topic) {
  const parsed = topicSchema.safeParse(topic);
  if (!parsed.success) {
    return { live: false, reason: 'This topic needs a source and a review before it can open.' };
  }
  if (parsed.data.status !== 'reviewed') {
    return { live: false, reason: 'This topic is a draft. Its sources have not been checked.' };
  }
  if (!parsed.data.lastReviewed) {
    return { live: false, reason: 'This topic has no review date.' };
  }
  return { live: true, reason: null, topic: parsed.data };
}

/** Validate a list and return the live ones, so one bad row hides one row. */
export const liveTopics = (topics) =>
  (Array.isArray(topics) ? topics : [])
    .map((topic) => ({ topic, state: topicState(topic) }))
    .filter((entry) => entry.state.live)
    .map((entry) => entry.topic);

/**
 * A citation is only a citation when it can be checked. Anything else is
 * labelled in the data and on the page.
 */
export const needsSource = (source) =>
  !source ||
  !source.title ||
  /needs source/i.test(`${source.title} ${source.note || ''}`);
