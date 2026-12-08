# Games and simulations audit

Driven in real Chrome against the built app by `scripts/gamePlaythrough.js`
(`env -u PORT VELORA_FIXTURE=1 node scripts/gamePlaythrough.js --out docs/GAMES_AUDIT.md`).
The script picks whatever answer is in front of it, so wrong answers, feedback
and end states are exercised rather than the happy path. It reached the end of a
round in two games; the three that require a correct answer cannot be finished
by a wrong-answer bot, which is the design, so their end states are checked by
the component tests instead (each named below).

## What each one is, and where it is weak

### 1. Concept Check (quiz) — best in the set

- **Teaches:** 79 questions across twelve subjects, each with an explanation of
  why the answer is right.
- **Loop:** read a question, pick one of four, read the explanation, next.
- **Why it works:** the explanation arrives after the answer, including after a
  wrong one, and the order of the options is shuffled per question so the answer
  is not always in the same slot. That is the difference between a quiz and a
  memory test of the layout.
- **Weak:** a wrong answer is scored but not revisited. There is no "practise the
  ones you missed" round in the quiz itself, which is the single change that
  would make it teach rather than rank. Progress is stored.
- **Playthrough:** 158 interactions, end screen reached, score 160, stored.

### 2. Concept Scrabble — good idea, thin interaction

- **Teaches:** spell a term from a definition using a rack of letters.
- **Loop:** read the clue, tap letters in order, submit.
- **Why it works:** assembling a word is a different memory act from recognising
  it, and the rack is constrained enough to be a puzzle.
- **Weak:** the letter rack does the thinking after the first few letters; the
  remaining tiles almost spell the answer. No timer, no difficulty ramp, and
  skipping is not penalised. A reader who does not know the term is choosing
  from ten letters, not recalling.
- **Playthrough:** not finished by the bot (it cannot spell). Solving and
  skipping are covered in `ConceptScrabble.test.jsx`, including the end state and
  the recorded score.

### 3. Knowledge Chain — the best teaching mechanic

- **Teaches:** causal order. Four concepts, one order in which each causes the
  next.
- **Loop:** pick four from a pool, submit, read the links between them.
- **Why it works:** the links are shown after solving, so the reward is the
  explanation and not the score. Getting the right four in the wrong order is
  rejected, which is the whole point.
- **Weak:** only one chain at a time and no visible count of how many are left,
  so the session has no shape. Wrong orders never say which link was wrong.
- **Playthrough:** not finished by the bot. `KnowledgeChain.test.jsx` covers the
  end state, double-submit and undo.

### 4. Definition Duel — the timer earns its place

- **Teaches:** recall under mild pressure, with a hint that halves the score.
- **Loop:** definition appears, type the term, 60 seconds total.
- **Why it works:** the clock is real time, not a tick per card, and the hint
  costs something. A wrong answer names the correct term, so the round teaches
  even when it is lost.
- **Weak:** typing is the only input; on a phone the keyboard covers the
  definition. No touch alternative.
- **Playthrough:** 60 interactions, end screen reached (time expired as
  designed), stored.

### 5. Concept Puzzle — the weakest game

- **Teaches:** one missing word in a definition.
- **Loop:** fill the blank, next.
- **Why it works:** it does not, much. It is a cloze test with no feedback loop
  beyond right or wrong, and the answer is often guessable from grammar.
- **Weak:** no hint, no teaching on a wrong answer, no difficulty. This is the
  one to rebuild: a better version asks the reader to choose between two
  plausible terms and explains the difference, which is the actual confusion the
  dictionary exists to resolve.

### 6. Brain games (three tabs) — inconsistent

- Connect the Concept is a real exercise. Counterintuitive is a two-button
  true/myth quiz with a good reveal. Explain It Back is a 30-second timer with no
  way to check the answer, which is honest but not a game. The tab is worth
  keeping for the first two and reconsidering the third.

### Simulations

| Simulation | Maths | Verdict |
|---|---|---|
| Newton's second law | `a = (F − f)/m`, friction `f = μN` capped at `F` | **Was wrong, now fixed.** The readout showed μN but the acceleration used 18% of the applied force, so the displayed friction and the motion disagreed. Friction is now Coulomb friction, and a push below the static limit produces no acceleration. Tests added. |
| Projectile motion | `h = (v sinθ)²/2g`, `t = 2v sinθ/g`, `R = v² sin 2θ/g` | Correct, and a 45° launch maximises range in the test. Assumptions (no drag, flat ground) are stated on the page. |
| Vacuum vs air drop | `t = √(2h/g)` in vacuum; `t = h/v_terminal` in air | A two-regime approximation, labelled as such. The vacuum case is exact for the model. |
| Wave interference | two coherent point sources, linear superposition | Correct as an interference pattern; amplitude falloff is modelled, dispersion and reflection are stated as absent. |
| Orbital mechanics | `v_c = √(μ/r)`, `v_esc = √(2μ/r)` | Correct; orbit classification uses those two speeds. Two-body, Newtonian, stated on the page. |
| Relativity Lab | Lorentz factor and horizon geometry | Correct algebra; the page states that it is special-relativistic and does not model curved-space orbits. |

Every simulation has reset, labelled controls and an assumptions note. None of
them saves progress, which is right: there is nothing to finish.

## Ranked, best to worst

1. Concept Check — the only one that teaches on a wrong answer.
2. Knowledge Chain — the mechanic with the most to learn from.
3. Definition Duel — the timer and the hint are honest.
4. Concept Scrabble — good mechanic, rack does too much of the work.
5. Brain games — two strong tabs, one that is a timer rather than a game.
6. Concept Puzzle — rebuild or cut.

## What was changed this round

- Coulomb friction in the Newton simulation, with four tests
  (`src/utils/physics.test.js`).
- Lessons that have something to practise now link to it, from one table
  (`src/content/practiceLinks.js`, 8 lessons, test-verified against the real game
  ids). The old lesson-to-game section was hardcoded, passed an `onOpenGame` prop
  no caller supplied, and had therefore never rendered.
- A playthrough harness (`scripts/gamePlaythrough.js`) that can be rerun, and
  this document, generated from it.
