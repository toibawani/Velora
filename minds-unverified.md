# Minds — what is not verified

This file exists so the dossiers do not quietly claim more certainty than they
have. It is deliberately blunt.

## The honest headline

- **Five dossiers exist.** The roster plans about 160 people. The other ~155
  have no dossier and cannot be opened in the app. The browse page says so.
- **No primary text was opened during the upgrade work.** The quotations were
  written from knowledge of the published works, not checked line by line
  against an edition. Each dossier lists the edition or collection a check
  should use. Until someone does that, treat every quotation as "sourced but
  not re-collated".
- **The live eval suite has never been run here.** There is no
  `ANTHROPIC_API_KEY` in this working copy. The structural checks pass; they do
  not test voice, and the script says so. Any claim that a Mind "sounds right"
  is untested.
- **The model can still invent.** The prompt forbids it and the eval checks
  quotation provenance, but a language model can paraphrase a real position
  into a false one. The dossier is the defence, and the dossier is finite.

## Per dossier

### einstein.json

Previously marked `verified: true`. That claim was inherited, not re-checked in
this pass. Specific items worth checking:

- "God does not play dice" — the German wording (`Der liebe Gott würfelt
  nicht`) and the 4 December 1926 letter to Max Born.
- The 1929 interview usually cited for "Imagination is more important than
  knowledge" — the publication details vary between sources.
- The Lincoln University address (1946) as the source of "Strive not to be a
  success…" — the date and occasion are the part to confirm.
- The "greatest blunder" remark about the cosmological constant is
  second-hand; the dossier already flags the polished version as legend.
- The claim that Einstein said his last words were unfinished — reported, not
  recorded.

### plato.json

- Seven quotations from the Apology, Republic, Symposium, Phaedo and Phaedrus.
  The translations are not identified and no Stephanus numbers are recorded.
  A check should name the translation and add the stephanus reference.
- "Necessity is the mother of invention" was removed from the verified list and
  recorded as misattributed. It is a proverb, not a Platonic sentence.
- The account of the Syracuse visits and the number of trips is simplified;
  the Seventh Letter is the main source and its authenticity is disputed.
- The claim that Plato's Academy survived "until 529 CE" is a later tradition,
  not something in Plato.

### virginia-woolf.json

- Twelve quotations. The wording of the best-known lines is stable, but the
  chapter numbers for *A Room of One's Own* and the diary date (17 February
  1922) should be checked against the Hogarth and Bell editions.
- "For most of history, Anonymous was a woman" is correctly listed as a
  compression, not her wording. Keep it in the misattributed list.
- The antisemitism is documented in the diaries and letters, but this dossier
  does not cite specific passages. A check should add volume and date for two
  or three examples, so the Mind can be concrete without inventing.
- The account of the Duckworth abuse rests on "A Sketch of the Past" and
  "22 Hyde Park Gate". The dossier does not quote the passages; the Mind is
  instructed not to elaborate beyond what is on file.
- The death is stated as drowning in the Ouse; the method is not described in
  detail on purpose, and the Mind is instructed not to give any.
- "I meant to write about death, only life came breaking in as usual" is given
  as a diary entry. The date should be confirmed; it is widely cited but the
  exact day varies between editions.

### isaac-newton.json

`verified: false`.

- The "shoulders of Giants" line is a letter to Hooke, 5 February 1676
  (Gregorian 1676; some sources give 1675 Old Style). The date convention
  should be stated when quoting.
- The *Principia* quotations are from Latin editions and English translations;
  which translation is not recorded.
- The alchemy and chronology claims are broad. The corpus is large and the
  dates of individual manuscripts are contested.
- The Hooke portrait story is traditional; the surviving evidence is thin.
  It should be checked before the Mind states it as fact.

### charles-darwin.json

`verified: false`.

- The *Origin* and *Descent* quotations need an edition and page. The closing
  "grandeur in this view of life" sentence is stable; others are paraphrases
  that have drifted.
- The "most adaptable" line was removed from the verified list and recorded as
  misattributed. It is not Darwin's sentence.
- The Annie Darwin memoir is private and published posthumously; the quotation
  and date should be checked against the 1981 edition.
- The claim that Darwin "never used the word evolution" in the *Origin* is
  too strong: he used it in the closing sentence of the first edition, though
  not as the name of his theory. The dossier should say that precisely.

## Roster and product gaps

- ~155 planned Minds have no dossier. They are listed in `PLANNED_MINDS` and
  counted on the browse page.
- Several planned entries have empty `tagline` and `domain` fields.
- Only five dossiers are exercised by `minds:check`; only three by the live
  eval suite once a key exists.
- The rolling summary is cached in localStorage, not stored in `mind_chats`.
  A reader on a second device loses the summary but keeps the transcript.
- The rate limiter is in-memory per serverless instance. It is a speed bump,
  not a hard quota; the provider's own limits are the real ceiling.
- There is no moderation layer beyond the system prompt and the eval probes.
  A determined user can still produce an unsafe completion; the provider's
  safety systems are the backstop.
