# Persian tutorial: learner audit

Date: 11 December 2026. Branch `feature/persian-tutorial`, build from commit `2669f5b`.
Method: the built app, Chrome, 390 × 844, signed in, light theme. A script drove
every one of the 22 lessons twice: once answering only from what the lesson had
shown, once with every third answer deliberately wrong. The script read the pack
for answers; it did not read the screen to decide them. Data: `/tmp/audit.json`
(not committed). Screenshots of the run are in `docs/screenshots/persian-tutorial/`.

This is the "before" picture. It is not kind.

## Headline

Average teacher score: **1.7 / 5**. Every lesson finishes, on both passes, with
no console error. That is the only good number here.

A beginner leaving this course can recognise a few dozen words when the English is
in front of them. They cannot say or write one new sentence without tiles, and
they have never heard Persian from this app.

## Lesson by lesson

| Lesson | What a beginner can do after it | Score |
| --- | --- | --- |
| Guests in English | Read three loanwords (کاروان، شال، خاکی) and build two of them from loose letters. Cannot use one in a phrase. | 3 |
| Street and Page: Two Voices | Tell a formal phrase from its spoken form when both are printed. The difference the lesson is about is a sound, and there is no sound. | 2 |
| Right to Left & The Boat Family | Name ب and پ by their dots, and assemble ممنون from letters once the letter-join bug is fixed (before the fix, that step could not be answered at all). | 2 |
| The Stubborn Seven | Pick out a long vowel and match four words to meanings. "Hidden short vowels" stays a claim on a card, never something heard. | 2 |
| Reading Real Words | Read آب and نان and match four words. Three words are taught; the other seven steps circle them. | 2 |
| Tea, Names, and Warm Greetings | Pick "hello" and "thank you" from four English options. Nothing asks for a reply, so they cannot greet anyone. | 2 |
| Numbers & The Bazaar | Match ۰–۹ to digits and pick "How much is this?" from options. Cannot count or ask a price from memory. | 2 |
| Directions & Taking a Taxi | Recognise straight / right / left while the English is on screen. No step asks for a direction. | 2 |
| Taarof | One production step in ten. The rest is choosing the polite phrase whose English gloss is closest. | 1 |
| Verbs at the End | Order tiles into "I am good". Word order is explained well and then only recognised. | 2 |
| Ezafe & Plurals | Build one two-word ezafe phrase from tiles. Plurals are named in the explanation and never produced. | 2 |
| Present, Past, Future | Assemble one past-tense sentence from whole-word tiles. The tense is chosen for them by the prompt. | 2 |
| Compound Verbs & Register | Match four phrases; register is explained, then only recognised. | 2 |
| Morning at the Sangak Bakery | Answer "which word appears in this passage?" by scanning. Every line is already translated, so nothing is read. | 1 |
| Tea Under the Plane Trees | Same scanning task. The dialogue is glossed line by line before the question. | 1 |
| A Rainy Train to Shiraz | Same. The past-tense narrative is never reconstructed or retold. | 1 |
| The Ghazal | Match one word from a couplet to its meaning. The couplet is translated whole, so the poem is never read. | 1 |
| Ruba'i & Masnavi | Same, plus one tile-build of a phrase copied from the card above it. | 1 |
| Persian Meter | Tap a word that appears in the verse. Meter is described and never heard or counted. | 1 |
| Idioms of the Heart | Pick the idiom that matches an English gloss. Cannot use one in a turn. | 2 |
| Formal Prose & News | Recognise formal words. "Convert back to spoken" is a promise in the can-do line, not a step. | 2 |
| Farsi, Dari & Tajik | Match three dialect words to meanings. No sentence, no sound, no comparison task. | 2 |

## Problems, worst first

1. **No audio at all.** 17 of 17 listening steps said "No recording yet. Read the
   word, then pick its meaning." A listening course with no listening is the
   largest gap; the exercise silently becomes another reading drill.
2. **Stories and poems are pre-translated.** Every line carries its English next
   to it, and the question only asks which word appears. That is a lookup task,
   not reading. 12 read-story steps, 0 of them require understanding a line.
3. **Recognition is most of the course.** Of 220 steps: 67 read-pick, 25
   listen-pick (dead), 19 match-pairs, 12 read-story. 123 steps (56%) are
   choose-from-options. Production is 36 steps (16%): 33 tile-build, 3 letter-join,
   plus 25 trace steps that check nothing.
4. **Thin vocabulary.** Lessons teach 1–6 words. Six lessons (all stories and
   poetry) teach 0 word-level items; their only "words" are whole lines. Twelve
   lessons teach three or four words, then recycle them for ten steps.
5. **Absurd distractors.** Options were drawn from the whole 159-word lexicon with
   no category check. A caravan question offered "Whirlpool (gerd 'round' + āb
   'water')" and "Yes, the mountain is hidden." A learner can win by picking the
   only sensible English, without knowing Persian.
6. **The answer was first too often.** In read-pick, the answer sat at position 1
   in 32 of 67 steps (48%). A learner who always taps the first option scores
   nearly half. Fixed in this pass.
7. **Two letter-join steps could not be solved.** ممنون and نان repeat letters, and
   the answer ids pointed at the first matching tile twice, so the assembled word
   never matched. Fixed in this pass.
8. **Transliteration leaks the answer.** Every read-pick from Persian shows the
   transliteration under the word, and every match-pairs card shows it. That is
   scaffolding for week one, but it never fades, so "read Persian" stays "read
   Latin".
9. **Trace is a tap, not a test.** 25 steps ask the learner to draw and then press
   "I traced it". Nothing checks the stroke, and the model can be shown before
   drawing.
10. **The same word returns too often.** In the poetry lessons one word appeared
    as the answer four times in ten steps. Repetition is not spacing.
11. **Feedback copy lies on the last return.** A missed step returns at most twice,
    but the panel says "It will come back once more before the end" every time,
    including the last time, when it does not.
12. **Nothing checks a week later.** Word boxes exist and due dates are set, but
    no lesson ends with a recall of earlier lessons, and no checkpoint exists per
    unit. The warm-up card only appears when boxes are due, which needs days of use.
13. **One scene per conversation lesson.** Six scene steps in the whole course, all
    multiple choice. The learner never has to produce the line the situation needs.
14. **No layout break at 390px.** The player, options, tiles and feedback fit. Long
    Persian lines wrap and stay right-aligned. The only visual fault found was a
    letter-tile row that overflows on the longest word (7 letters) at 390px, fixed
    with wrapping in this pass.

## What this audit changes

The next commits do these, in this order: real clips for all 159 words, a notice
step that shows two or three words before they are tested, a spell exercise that
makes the learner build a word from letters that include wrong ones, hand-built
lessons 1 and 2, and grounded words for every other lesson so each teaches at
least six. Scores after the pass are at the end of `docs/PERSIAN_TUTORIAL_PLAN.md`.
