# What counts as a finished lesson

One definition, used by two scripts:

- `scripts/inventory.js` measures every topic and writes `docs/CONTENT_INVENTORY.md`.
- `scripts/contentCheck.js` is the gate that fails the build.

Both import `scripts/contentBar.js`. If the numbers below change, they change in
one file and both measurements move together.

## The lesson bar

| Measure | Required |
|---|---|
| Words | 1,200 or more, counted from the story, sections, uncertainty and career text |
| Sources | 2 or more, each with a label and a real `https://` address |
| Inline definitions | 2 or more `[[term]]` or `{{term}}` links |
| Structural parts | 5 or more, from the list below |

The structural parts are: one idea, worked example, common mistake, remember it,
go deeper, difficult words, argument, uncertainty. The uncertainty part also
counts a heading that names what is not settled, still argued or an open
question, which is the phrasing the newer lessons use.

## The entry bar

A deep-read entry is one concept, not a full lesson. It needs 250 words, one
source, one inline definition and three parts (plain language, mechanism, why it
matters). Lessons and entries are counted separately and never added together.

## Legacy lessons

128 lessons written before this standard do not meet it. They are listed in
`scripts/content-baseline.json`, one `subject/topicId` per line, and reported as
debt. The gate fails if a lesson that is not on the list is short, and it fails
if a listed lesson has been rewritten and left on the list. `npm run
content:check -- --strict` ignores the list and measures the whole corpus.

The number in the list is the honest state of the content, not a waiver.

## Why these numbers

- 1,200 is the point where a lesson can carry a hook, a mechanism, a worked
  example and an honest ending. Below it, sections tend to be summaries.
- Two sources is the minimum for a claim that can be checked against something
  other than itself.
- Two inline definitions means a reader meets at least two hard words with an
  explanation in place. A lesson with more is better.
- Five parts is the smallest structure that can contain a misconception, a
  worked example and a next step without one of them being squeezed out.

Word count is not a measure of quality. It is a floor that a padded lesson can
pass, so the gate is paired with the editorial rules in the brief: a hook, one
central tension, specific facts, a corrected misconception, a connection and an
honest ending. A lesson that clears the floor and reads like a textbook is still
a failure, and only a reader can see that.
