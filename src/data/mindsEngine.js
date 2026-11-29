import { MINDS, MIND_BY_ID } from './minds';
import { knowledgeFor } from './minds/knowledge';
import { objectionFor } from './minds/objections';

/**
 * The conversation engine.
 *
 * WHAT THIS IS
 * ------------
 * A deterministic retrieval engine over the documented positions in minds.js.
 * It matches a question to the positions that address it, then composes an
 * answer in the figure's register from the position's own argument, claim,
 * citation and stated tension.
 *
 * WHAT THIS IS NOT
 * ----------------
 * A language model. It cannot answer a question that no position covers, and it
 * says so rather than improvising. It does not invent quotations, and every
 * reply carries the source the position is built from.
 *
 * The composition is deliberately transparent: the reply names which position
 * it is drawing on, so a reader can check the argument against the source
 * instead of treating the prose as authority.
 */

export const MODES = [
  {
    id: 'ask',
    label: 'Ask anything',
    short: 'Ask',
    description: 'Put a question directly. The reply is built from the closest documented position.',
    instruction: 'Answer the question from the closest position, and name the position.',
  },
  {
    id: 'debate',
    label: 'Debate me',
    short: 'Debate',
    description: 'State a view and it will be challenged. The figure argues back rather than explaining.',
    instruction: 'Take the opposing view and force the reader to defend the premise.',
  },
  {
    id: 'teach',
    label: 'Teach me',
    short: 'Teach',
    description: 'Ask for the idea to be built from its foundations, in the figure\'s own terms.',
    instruction: 'Build the idea in ordered steps, defining each term as it appears.',
  },
  {
    id: 'challenge',
    label: 'Challenge my thinking',
    short: 'Challenge',
    description: 'Ask what you are missing. The reply finds the assumption and turns it over.',
    instruction: 'Identify the hidden assumption and show what follows if it is false.',
  },
  {
    id: 'work',
    label: 'Explore a work',
    short: 'Work',
    description: 'Ask about a book, essay or paper, and where the argument sits inside it.',
    instruction: 'Locate the argument in the work, and say what the work does not settle.',
  },
];

export const MODE_BY_ID = MODES.reduce((map, mode) => {
  map[mode.id] = mode;
  return map;
}, {});

const STOPWORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'but', 'if', 'then', 'than', 'that', 'this', 'these', 'those',
  'is', 'are', 'was', 'were', 'be', 'been', 'being', 'am', 'do', 'does', 'did', 'have', 'has',
  'had', 'can', 'could', 'should', 'would', 'will', 'shall', 'may', 'might', 'must', 'to', 'of',
  'in', 'on', 'at', 'by', 'for', 'with', 'about', 'into', 'from', 'as', 'it', 'its', 'you', 'your',
  'i', 'me', 'my', 'we', 'our', 'they', 'their', 'he', 'she', 'his', 'her', 'them', 'what', 'why',
  'how', 'when', 'where', 'who', 'which', 'not', 'no', 'yes', 'so', 'just', 'really', 'very',
  'think', 'say', 'said', 'mean', 'meant', 'tell', 'please', 'there', 'here', 'also', 'more',
  'most', 'some', 'any', 'all', 'one', 'two', 'like', 'want', 'need', 'know', 'make', 'made',
]);

export const tokenize = (text) =>
  String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s'-]/g, ' ')
    .split(/\s+/)
    .filter((word) => word.length > 2 && !STOPWORDS.has(word));

/**
 * A small, conservative stemmer.
 *
 * The retrieval layer used to compare raw tokens, so "ethics" did not meet
 * "morality", "measure" did not meet "measurement", and a plural missed its
 * own subject. The suffixes below are the ones that actually appear in the
 * profiles' vocabulary. It is deliberately not a full Porter stemmer: an
 * aggressive stem turns distinct terms into the same key and makes the
 * "nothing matched" result disappear.
 */
const SUFFIXES = ['ments', 'ment', 'ings', 'ing', 'ity', 'ly'];

/** Words a reader uses for a figure's term but the profiles spell differently. */
const ALIASES = {
  ethic: 'moral',
  conscious: 'mind',
  consciousness: 'mind',
  ai: 'machine',
  artificial: 'machine',
  computer: 'machine',
  computing: 'machine',
  thinking: 'mind',
};

export const stem = (word) => {
  let w = String(word || '').toLowerCase();
  if (w.endsWith('ies') && w.length > 4) w = `${w.slice(0, -3)}y`;
  for (const suffix of SUFFIXES) {
    if (w.endsWith(suffix) && w.length - suffix.length >= 3) {
      w = w.slice(0, -suffix.length);
      break;
    }
  }
  if (w.endsWith('es') && w.length > 4) w = w.slice(0, -2);
  else if (w.endsWith('s') && w.length > 3) w = w.slice(0, -1);
  return ALIASES[w] || w;
};

export const normalizeQuery = (text) => tokenize(text).map(stem);

/** Themes are retrieval keys, so only a theme hit can qualify a match. */
const matchedThemes = (position, tokens, lower) => {
  const hits = [];
  position.themes.forEach((theme) => {
    if (theme.includes(' ')) {
      if (lower.includes(theme)) hits.push(theme);
      return;
    }
    if (tokens.includes(stem(theme))) hits.push(theme);
  });
  return hits;
};

/**
 * The words that made an answer happen. Shown under a reply so a reader can
 * see that the match is lexical, not a claim of understanding.
 */
export function matchTerms(position, query) {
  const tokens = normalizeQuery(query);
  const lower = String(query || '').toLowerCase();
  const themes = matchedThemes(position, tokens, lower);
  const title = normalizeQuery(position.title).filter((word) => tokens.includes(word));
  return [...new Set([...themes, ...title])];
}

export const hasThemeHit = (position, query) =>
  matchedThemes(position, normalizeQuery(query), String(query || '').toLowerCase()).length > 0;

/**
 * Score one position against a query. Theme phrases may be multi-word, so a
 * phrase hit counts more than a token hit. Title words count too, because a
 * reader often asks about the named idea ("complementarity"), but at half a
 * theme's weight: a title is prose, and matching prose alone was how "the
 * world" pulled a question about knowledge onto a question about simultaneity.
 */
export function scorePosition(position, query) {
  const lower = String(query || '').toLowerCase();
  const tokens = normalizeQuery(query);
  const themes = matchedThemes(position, tokens, lower);

  let strong = themes.reduce((total, theme) => total + (theme.includes(' ') ? 3 : 2), 0);

  normalizeQuery(position.title).forEach((word) => {
    if (tokens.includes(word)) strong += 1;
  });

  // A weak overlap with the prose is not evidence that the question is about
  // this position: almost every paragraph contains words like "world" or "think".
  if (strong === 0) return 0;

  let weak = 0;
  tokens.forEach((word) => {
    if (position.claim.toLowerCase().includes(word)) weak += 0.4;
    if (position.argument.toLowerCase().includes(word)) weak += 0.2;
  });

  return strong + Math.min(weak, 1.5);
}

/** The best position for a query, with an explicit "nothing matched" result. */
export function findPosition(mind, query, excludeIds = []) {
  if (!mind) return { position: null, score: 0, matched: false, matchedOn: [] };
  const candidates = mind.positions
    .filter((position) => !excludeIds.includes(position.id))
    .map((position) => ({
      position,
      score: scorePosition(position, query),
      qualified: hasThemeHit(position, query),
    }))
    .sort((a, b) => b.score - a.score);

  const best = candidates[0];
  if (!best || !best.qualified || best.score < 2) {
    return { position: null, score: best?.score || 0, matched: false, matchedOn: [] };
  }
  return {
    position: best.position,
    score: best.score,
    matched: true,
    matchedOn: matchTerms(best.position, query),
  };
}

const pick = (list, index) => list[index % list.length];

/**
 * The knowledge layer answers questions inside the figure's field that are not
 * one of the five documented positions: the photoelectric effect, ring theory,
 * the Genealogy, the Black Death, radium's isolation, Ac/Ds. It is scored with
 * the same theme-and-title method as a position, and a position always wins
 * when one matches, because an argument the figure is known for is a better
 * answer than an encyclopedia entry.
 */
export function scoreKnowledge(entry, query) {
  return scorePosition(
    { themes: entry.themes, title: entry.question, claim: entry.answer.slice(0, 500), argument: entry.answer },
    query,
  );
}

export function findKnowledge(mindId, query, excludeIds = []) {
  const entries = knowledgeFor(mindId);
  const best = entries
    .filter((entry) => !excludeIds.includes(entry.id))
    .map((entry) => ({
      entry,
      score: scoreKnowledge(entry, query),
      qualified: hasThemeHit({ themes: entry.themes }, query),
    }))
    .sort((a, b) => b.score - a.score)[0];
  if (!best || !best.qualified || best.score < 2) {
    return { entry: null, score: best?.score || 0, matched: false };
  }
  return { entry: best.entry, score: best.score, matched: true };
}

/**
 * Compose a reply. `history` is the transcript, used only for turn count and to
 * avoid repeating a position the figure has already used in this conversation.
 */
export function composeReply({ mindId, mode = 'ask', query, history = [] }) {
  const mind = MIND_BY_ID[mindId];
  if (!mind) {
    return {
      text: 'There is no profile under that name in the library.',
      citation: null,
      positionId: null,
      matched: false,
      note: 'Unknown figure.',
    };
  }

  const usedIds = history
    .filter((message) => message.sender === 'bot' && message.positionId)
    .map((message) => message.positionId);
  const turn = Math.floor(history.filter((message) => message.sender === 'bot').length / 1);

  const { position, matched, matchedOn } = findPosition(mind, query, usedIds);
  // If everything has been used, allow a repeat rather than answering nothing.
  const chosen = position || findPosition(mind, query).position || mind.positions[0];

  // No documented position matched: try the domain knowledge layer before
  // admitting that the question falls outside the profile.
  if (!matched) {
    const usedKnowledge = history
      .filter((message) => message.sender === 'bot' && message.knowledgeId)
      .map((message) => message.knowledgeId);
    const { entry } = findKnowledge(mind.id, query, usedKnowledge);
    if (entry) {
      const domainOpener = pick(mind.voice.openers, turn);
      const domainCloser = pick(mind.voice.closers, turn + 1);
      const anchor = turn < 2 ? mind.voice.anchors?.[turn] : null;
      const text = [
        domainOpener,
        mode === 'debate'
          ? 'You want an argument rather than a summary, so here is the answer I would defend, and the place where it can be pushed.'
          : null,
        anchor ? `A case I keep returning to — ${anchor.year}: ${anchor.text}` : null,
        entry.answer,
        entry.caveat ? `Where it is contested: ${entry.caveat}` : null,
        `The source for this is ${entry.source.label}.`,
        domainCloser,
      ]
        .filter(Boolean)
        .join('\n\n');
      return {
        text,
        citation: entry.source,
        positionId: null,
        knowledgeId: entry.id,
        positionTitle: entry.question,
        matched: true,
        note: 'Domain answer: this question is outside the five documented positions, so it is answered from the background knowledge for this field. The source is named in the reply.',
        attribution: `This is background from ${entry.source.label}, not one of the documented positions.`,
        followUp: `A question to take further: ${pick(mind.voice.probes || ['What would change your mind?'], turn)}`,
      };
    }
  }

  const opener = pick(mind.voice.openers, turn);
  const closer = pick(mind.voice.closers, turn + 1);
  const move = mind.voice.moves?.[mode] || null;

  // A dated case from the figure's own life, used on the first two turns of a
  // conversation. It is what makes a reply sound like this person rather than a
  // position with a name attached, and it is drawn from the researched profile,
  // never invented in the engine.
  const anchor = turn < 2 ? mind.voice.anchors?.[turn] : null;
  const anchorLine = anchor ? `A case I keep returning to — ${anchor.year}: ${anchor.text}` : null;

  const attribution = matched
    ? `I am drawing on the position below, from ${chosen.citation.label}.`
    : `Your question does not map directly onto something documented. The closest position in this profile is the one below, from ${chosen.citation.label}. I will not invent an answer beyond it.`;

  // Stated in the reply itself, before any content: an unmatched question must
  // not be answered as if the figure had addressed it.
  const caveat = matched ? null : attribution;
  let text = '';
  let note = '';
  let objection = null;

  if (mode === 'debate') {
    // A recorded objection is the difference between a position and an
    // argument: the reader gets the strongest counter-argument on the record,
    // attributed, and the reply the position is entitled to. Where none is
    // recorded, the mode says nothing about an objection rather than composing
    // one, which is the rule the rest of this engine follows.
    objection = objectionFor(chosen.id);
    text = [
      `${opener} You have stated a view. Let me put the strongest objection to it.`,
      move,
      ...(caveat ? [caveat] : []),
      anchorLine,
      `${chosen.claim}`,
      `${chosen.argument}`,
      objection ? `The strongest objection on record is from ${objection.by}. ${objection.statement}` : null,
      objection ? `The reply open to this position: ${objection.reply}` : null,
      `Now defend your premise. ${chosen.tension}`,
      closer,
    ]
      .filter(Boolean)
      .join('\n\n');
    note = objection
      ? 'Debate mode: the claim, the argument, the strongest recorded objection and the reply. The tension at the end is the part the position has not resolved.'
      : 'Debate mode: the reply argues from the position rather than summarising it. No objection is recorded for this position yet, so none is invented. The tension at the end is the part the position itself has not resolved.';

  } else if (mode === 'teach') {
    text = [
      `${opener}`,
      move,
      ...(caveat ? [caveat] : []),
      anchorLine,
      `First, the claim, stated plainly: ${chosen.claim}`,
      `Second, why it follows: ${chosen.argument}`,
      `Third, where it runs into trouble: ${chosen.tension}`,
      closer,
    ]
      .filter(Boolean)
      .join('\n\n');
    note = 'Teach mode: claim, derivation, and limit. The third step is not an afterthought; it is what distinguishes an argument from a slogan.';
  } else if (mode === 'challenge') {
    text = [
      `${opener} The assumption in your question is doing more work than you think.`,
      move,
      ...(caveat ? [caveat] : []),
      anchorLine,
      `The position that bears on it is the one I call “${chosen.title}”. ${chosen.claim}`,
      `${chosen.argument}`,
      `If that is right, then the thing you are protecting may be the thing that needs to be given up. ${chosen.tension}`,
      closer,
    ]
      .filter(Boolean)
      .join('\n\n');
    note = 'Challenge mode: the reply locates a premise and follows it. It is not a verdict on you; it is an argument you can answer.';
  } else if (mode === 'work') {
    const work = mind.works[0];
    text = [
      `${opener}`,
      move,
      ...(caveat ? [caveat] : []),
      anchorLine,
      `The argument is developed in ${work.title} (${work.year}). ${work.note}`,
      `${chosen.claim}`,
      `${chosen.argument}`,
      `What the work leaves open: ${chosen.tension}`,
      closer,
    ]
      .filter(Boolean)
      .join('\n\n');
    note = 'Work mode: the position is placed in the text it comes from, with the part that remains unresolved.';
  } else {
    text = [
      `${opener}`,
      move,
      ...(caveat ? [caveat] : []),
      anchorLine,
      chosen.claim,
      chosen.argument,
      `Where this runs into difficulty: ${chosen.tension}`,
      closer,
    ]
      .filter(Boolean)
      .join('\n\n');
    note = 'Ask mode: the claim, its argument, and the tension the position itself acknowledges.';
  }

  return {
    text,
    citation: chosen.citation,
    positionId: chosen.id,
    positionTitle: chosen.title,
    ...(objection ? { objection } : {}),
    matched,
    matchedOn,
    note,
    attribution,
    followUp: `A question to take further: ${pick(mind.voice.probes || [followUpFor(chosen)], turn)}`,
  };
}

/** A follow-up drawn from the position's own unresolved edge. */
function followUpFor(position) {
  const first = position.tension.split(/(?<=\.)\s/)[0];
  return first.replace(/^This /, 'Does this ').replace(/\.$/, '?');
}

/**
 * Curated debates. Each pairs two documented positions that genuinely conflict,
 * rather than two figures who are merely different. The "fault line" sentence
 * names the disagreement precisely enough to be argued with.
 */
export const DEBATES = [
  {
    id: 'einstein-bohr',
    title: 'Is quantum mechanics complete?',
    question: 'Does the quantum state describe everything there is to know about a system, or does it describe only our information about it?',
    a: { mindId: 'einstein', positionId: 'quantum-incomplete' },
    b: { mindId: 'bohr', positionId: 'epr-reply' },
    faultLine:
      'Einstein keeps locality and reality and concludes that the description is incomplete. Bohr keeps the completeness of the quantum description and denies that the separated particles have independent properties to be disturbed. The disagreement is not about the mathematics, which both accept. It is about what the mathematics is a description of.',
    why: 'Bell\'s theorem and the entanglement experiments make this the most consequential disagreement in modern physics: whatever the answer, it cannot be the one Einstein wanted without giving up locality.',
  },
  {
    id: 'nietzsche-dostoevsky',
    title: 'Morality, suffering and the human being',
    question: 'Are moral values inventions that should be overcome, or is guilt the evidence that we are answerable to something beyond ourselves?',
    a: { mindId: 'nietzsche', positionId: 'genealogy-of-morals' },
    b: { mindId: 'dostoevsky', positionId: 'guilt-and-responsibility' },
    faultLine:
      'Nietzsche treats morality as a historical artefact whose function must be examined, and the examination is the beginning of freedom. Dostoevsky treats guilt as a relation that cannot be argued away, and the attempt to reason it away as the punishment. One sees the moral law as a human fabrication to be overcome; the other sees the attempt to overcome it as the thing that destroys the person who tries.',
    why: 'The two men never met, but they read each other. Nietzsche admired Dostoevsky\'s psychology; Dostoevsky\'s novels stage the collapse of exactly the kind of self-legislating individual Nietzsche praised.',
  },
  {
    id: 'sontag-dostoevsky',
    title: 'What should we do with the image of suffering?',
    question: 'Does representing suffering create obligation, or does it turn another person\'s pain into something we consume?',
    a: { mindId: 'sontag', positionId: 'photography-as-acquisition' },
    b: { mindId: 'dostoevsky', positionId: 'problem-of-evil' },
    faultLine:
      'Sontag begins from the suspicion that the image is an appropriation, and that the camera converts a person into something to be looked at. Dostoevsky begins from the refusal to let the suffering be absorbed into a larger harmony: the child\'s tear is not a symbol, and any account that makes it meaningful has already betrayed it. Both refuse consolation, from opposite directions: one distrusts the image, the other distrusts the explanation.',
    why: 'Sontag\'s later book reconsiders her own position on images of atrocity. Placing it against Dostoevsky\'s refusal shows what is at stake: whether attention can be a form of respect or is always a form of use.',
  },
  {
    id: 'curie-feynman',
    title: 'How do you know when you are not fooling yourself?',
    question: 'Is scientific integrity a matter of method, or of character?',
    a: { mindId: 'curie', positionId: 'isolate-then-theorise' },
    b: { mindId: 'feynman', positionId: 'cargo-cult' },
    faultLine:
      'Curie answers with procedure: isolate the substance, measure it, show the effect follows it through a chemical separation. The method is the safeguard. Feynman answers with character: the procedure can be performed perfectly and still be a ritual, and what separates science from cargo cult is the willingness to report the result that ruins the story. Curie would say the discipline is in the bench work; Feynman would say the discipline is in the person doing it.',
    why: 'The two answers are not incompatible, but they locate the failure differently, and that difference matters for how institutions train scientists and check their work.',
  },
  {
    id: 'ibnkhaldun-nietzsche',
    title: 'Power, decline and the individual',
    question: 'Is history driven by the rise and decay of collective bonds, or by exceptional individuals who legislate their own values?',
    a: { mindId: 'ibn-khaldun', positionId: 'cyclical-dynasties' },
    b: { mindId: 'nietzsche', positionId: 'self-overcoming' },
    faultLine:
      'Ibn Khaldun explains political life by a structural cycle: solidarity forms under hardship, founds a state, and is dissolved by the comfort the state produces. The individual is a bearer of the cycle. Nietzsche explains it by the rare individual who overcomes the values of his time and imposes form on himself; the collective is the herd from which the individual must separate. One sees persons as expressions of a social structure, the other sees social structures as the residue of persons who did or did not have the strength to create.',
    why: 'This is the oldest argument in the philosophy of history, and it is still unresolved because both descriptions can be made to fit the same evidence. The interesting question is which one gives you better leverage when you want to change something.',
  },
];

export const DEBATE_BY_ID = DEBATES.reduce((map, debate) => {
  map[debate.id] = debate;
  return map;
}, {});

/** Resolve a debate into full records, so the screen does not re-derive them. */
export function getDebate(debateId) {
  const debate = DEBATE_BY_ID[debateId];
  if (!debate) return null;
  const side = (ref) => {
    const mind = MIND_BY_ID[ref.mindId];
    const position = mind?.positions.find((item) => item.id === ref.positionId);
    return mind && position ? { mind, position } : null;
  };
  const a = side(debate.a);
  const b = side(debate.b);
  if (!a || !b) return null;
  return { ...debate, a, b };
}

/** Positions that share a theme with the one just discussed, for "read next". */
export function relatedPositions(mind, positionId, limit = 2) {
  if (!mind) return [];
  const current = mind.positions.find((position) => position.id === positionId);
  if (!current) return [];
  return mind.positions
    .filter((position) => position.id !== positionId)
    .map((position) => ({
      position,
      overlap: position.themes.filter((theme) => current.themes.includes(theme)).length,
    }))
    .sort((a, b) => b.overlap - a.overlap)
    .slice(0, limit)
    .map((entry) => entry.position);
}

export const MINDS_BY_THEME = (theme) => MINDS.filter((mind) => mind.themes.includes(theme));

/**
 * A seminar reply.
 *
 * The single-figure conversation answers a reader; a seminar has to answer the
 * room. Each speaker after the first is told who spoke before them and what
 * position they took, and the composing step names the disagreement instead of
 * producing three parallel monologues. The disagreement is derived from the
 * data: if the two positions share a theme word, the second speaker says that
 * the shared word is being used differently, which is exactly what is happening
 * in the Nietzsche/Dostoevsky case. Otherwise it says the answers start from
 * different places, and it names both.
 */
export function composeSeminarReply({ mindId, query, prior = [], preferredPositionId = null }) {
  const mind = MIND_BY_ID[mindId];
  if (!mind) return null;

  const previous = prior[prior.length - 1] || null;
  const excluded = prior.map((entry) => entry.positionId).filter(Boolean);
  // A curated seminar names the position it was built around, because the
  // question is deliberately broader than any one figure's vocabulary: "can we
  // know the world" matched Einstein on simultaneity through the word "world".
  const pinned = preferredPositionId
    ? mind.positions.find((item) => item.id === preferredPositionId)
    : null;
  const { position, matched, matchedOn } = findPosition(mind, query, excluded);
  const chosen = pinned || position || mind.positions[0];
  const isPinned = Boolean(pinned);

  let cross = null;
  if (previous) {
    const previousMind = MIND_BY_ID[previous.mindId];
    const surname = previousMind ? previousMind.name.split(' ').slice(-1)[0] : 'the last speaker';
    const previousPosition = previousMind?.positions.find((item) => item.id === previous.positionId);
    const shared = chosen.themes.find((theme) =>
      previousPosition ? previousPosition.themes.includes(theme) : false
    );
    cross = shared
      ? `${surname} and I are both speaking about ${shared}, and we do not mean the same thing by it. That word is where the argument actually is.`
      : `${surname} has answered from “${previous.positionTitle}”. I start somewhere else, and the distance between the two is the thing to examine.`;
  }

  const opener = pick(mind.voice.openers, prior.length);
  const closer = pick(mind.voice.closers, prior.length + 1);

  // A question the positions do not address must not be answered as though
  // they did. The nearest position is offered, and named as the nearest.
  const caveat = isPinned || matched
    ? null
    : `Nothing in my documented positions addresses that directly. The nearest is “${chosen.title}”, and I will not present it as an answer to what you actually asked.`;

  const text = [
    opener,
    cross,
    caveat,
    chosen.claim,
    chosen.argument,
    `Where this position strains: ${chosen.tension}`,
    closer,
  ]
    .filter(Boolean)
    .join('\n\n');

  return {
    mindId,
    text,
    citation: chosen.citation,
    positionId: chosen.id,
    positionTitle: chosen.title,
    matched: isPinned || matched,
    matchedOn: isPinned ? [] : matchedOn,
    followUp: pick(mind.voice.probes || ['What would change your mind?'], prior.length),
    note: previous
      ? 'Seminar reply: composed after the previous speaker, from a position this figure is documented to hold.'
      : 'Opening reply: composed from the closest documented position.',
  };
}

/**
 * The curated seminar questions. Each names a panel whose documented positions
 * genuinely bear on the question, so a reader is not handed three people who
 * happen to be famous. The panels are data, not generated: a wrong pairing
 * would produce a conversation of non-sequiturs.
 */
export const SEMINARS = [
  {
    id: 'what-can-we-know',
    question: 'Can we know the world as it is, or only as we measure it?',
    blurb:
      'The oldest question in the library, put to the three figures whose answers cannot be made to agree.',
    mindIds: ['einstein', 'bohr', 'nietzsche'],
    positions: {
      einstein: 'quantum-incomplete',
      bohr: 'complementarity',
      nietzsche: 'no-facts-only-interpretations',
    },
    faultLine:
      'Einstein keeps a reality that does not depend on being measured, and concludes that the quantum description is therefore incomplete. Bohr keeps the completeness of the description, but only relative to an apparatus, so there is no fact about the electron apart from an arrangement. Nietzsche denies the view from nowhere that both of them need in order to argue about what is really there. The split is not about evidence; it is whether knowing names a relation or a thing.',
  },
  {
    id: 'how-should-we-live',
    question: 'If nothing hands us a purpose, how should a person live?',
    blurb:
      'A moral question with three incompatible answers: create values, answer for guilt, or see the person as a bearer of a cycle.',
    mindIds: ['nietzsche', 'dostoevsky', 'ibn-khaldun'],
    positions: {
      nietzsche: 'genealogy-of-morals',
      dostoevsky: 'guilt-and-responsibility',
      'ibn-khaldun': 'cyclical-dynasties',
    },
    faultLine:
      'Nietzsche treats values as made, and the task as legislating your own; Dostoevsky treats guilt as a relation that cannot be legislated away, because it is the evidence that you are answerable to someone; Ibn Khaldun treats the person as carried by a solidarity that existed before any choice. They are not disagreeing about the same unit. One is speaking about the individual, one about the soul before another person, one about the group that makes individuality possible at all.',
  },
  {
    id: 'what-is-a-mind',
    question: 'What would it mean to understand a mind?',
    blurb:
      'Turing replaces the question with a test, Feynman insists the name is not the thing, and McClintock says understanding starts with one organism, known intimately.',
    mindIds: ['turing', 'feynman', 'mcclintock'],
    positions: {
      turing: 'imitation-game',
      feynman: 'name-versus-know',
      mcclintock: 'seeing-the-organism',
    },
    faultLine:
      'Turing replaces an unanswerable question with a test that can be run, and treats the test as the meaning of the question. Feynman shows that a test can be passed without understanding, because knowing the name is not knowing the thing. McClintock says understanding is neither a criterion nor a feeling but a practice: it starts with knowing one organism so well that its exceptions become legible. The disagreement is about what would count as success.',
  },
  {
    id: 'who-owns-discovery',
    question: 'Who does a discovery belong to?',
    blurb:
      'Curie on the patent she refused, McClintock on work that was not generalised for thirty years, Noether on an institution that judged the position rather than the work.',
    mindIds: ['curie', 'mcclintock', 'noether'],
    positions: {
      curie: 'no-patents',
      mcclintock: 'being-ignored',
      noether: 'exclusion-is-institutional',
    },
    faultLine:
      'Curie refuses ownership in the form of a patent, and treats the discovery as a public instrument. McClintock shows that ownership can be withheld even when nobody holds a patent: credit is a social act, and work can be correct and still not become usable. Noether locates the exclusion one step earlier, in the institution that decides which positions exist. They are describing three different mechanisms — property, credit, and permission — and a remedy for one does not touch the others.',
  },
  {
    id: 'image-of-suffering',
    question: 'What do we owe a stranger whose suffering we can see?',
    blurb:
      'Sontag on the photograph as acquisition, Dostoevsky on the tear that cannot be redeemed, Ibn Khaldun on the solidarity that binds a group and stops at its edge.',
    mindIds: ['sontag', 'dostoevsky', 'ibn-khaldun'],
    positions: {
      sontag: 'images-need-politics',
      dostoevsky: 'problem-of-evil',
      'ibn-khaldun': 'asabiyya',
    },
    faultLine:
      'Dostoevsky makes the obligation unconditional: one child’s suffering is not a cost that a larger harmony can repay. Sontag refuses the consolation that looking is a form of action, and asks what the image is for politically. Ibn Khaldun describes solidarity as real but bounded, strongest among people who already share a life. The split is whether obligation is universal in principle or group-shaped in practice, and whether seeing a distant person can count as doing anything at all.',
  },
  {
    id: 'unreasonable-effectiveness',
    question: 'Why does mathematics describe a world it was not built for?',
    blurb:
      'Noether on symmetry as the source of law, Turing on what a formal system can decide, Feynman on what the equations do not say.',
    mindIds: ['noether', 'turing', 'feynman'],
    positions: {
      noether: 'symmetry-and-conservation',
      turing: 'computable-numbers',
      feynman: 'nobody-understands',
    },
    faultLine:
      'Noether says the law is the symmetry: a conservation principle is what an invariance looks like when it is written down, so mathematics is not a description of the world but its structure. Turing marks the boundary of what any formal system can decide, which makes mathematics a constrained human practice rather than a transparent window. Feynman says the equations predict and still do not explain, and that this is not a temporary gap. The disagreement is whether mathematics describes the world, limits what can be said about it, or merely models it well enough to act.',
  },
];

export const SEMINAR_BY_ID = SEMINARS.reduce((map, seminar) => {
  map[seminar.id] = seminar;
  return map;
}, {});
