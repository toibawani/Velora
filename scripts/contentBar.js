/**
 * One definition of a finished read.
 *
 * The inventory and the content check used to disagree: the inventory called a
 * lesson done at 700 words, and the gate refused anything under 1,200. Two bars
 * meant "done" depended on which script you asked, which is the worst property
 * a quality measure can have.
 *
 * This file is the single source. Both scripts import it, and
 * docs/CONTENT_STANDARD.md explains it for a reader. A change here changes both
 * measurements at once, which is the point.
 *
 * The structural measure is the number of sections, not a list of heading
 * names. An earlier version required the headings "one idea", "work example"
 * and "remember it", which forced every lesson into one skeleton and was
 * exactly the templating the editorial brief forbids. Five sections means there
 * is room for a mechanism, an example and an ending; what those sections are
 * called is the writer's choice.
 */
const LESSON_BAR = {
  words: 1200,
  sources: 2,
  links: 2,
  sections: 5,
};

const ENTRY_BAR = {
  words: 250,
  sources: 1,
  links: 1,
  sections: 3,
};

/** True when a measured row clears the bar for its unit. */
const meetsBar = (row, unit = 'lesson') => {
  const bar = unit === 'entry' ? ENTRY_BAR : LESSON_BAR;
  return (
    (row.words || 0) >= bar.words &&
    (row.sources || 0) >= bar.sources &&
    (row.links || 0) >= bar.links &&
    (row.sections || 0) >= bar.sections
  );
};

module.exports = { LESSON_BAR, ENTRY_BAR, meetsBar };
