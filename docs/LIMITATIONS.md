# Limitations

What VELORA does, what it does not do, and what has actually been checked.
This file is the source of truth when README or REPORT sounds more certain.

## Sourcing

- Every written lesson carries at least two source entries, and
  `src/data/curriculum.test.js` fails if one is missing. A source entry is a
  label and an `https://` link, not a full citation with page numbers.
- On 9 December 2026 all 284 unique source URLs were requested. 284 returned
  HTTP 200. The audit found 22 dead links (wrong OpenStax section numbers,
  retired SEP entry names, Wikisource titles that do not exist) and they were
  replaced with pages that exist and cover the same material.
- The check is a status check. It proves the page loads. It does not prove that
  every sentence in a lesson is supported by the page, and no line-by-line
  editorial pass has been done.
- **Wikipedia-only lessons: none.** Every written lesson has at least one
  non-Wikipedia source. Wikipedia is still used as a pointer on many lessons,
  and three lessons lost a primary text in the URL repair above and now cite a
  Wikipedia article for the historical claim: Heat (Rumford), Laws of
  Thermodynamics (Clausius, 1850) and Entropy (Clausius, 1865). Those three are
  upgrade debt: a primary or scholarly source should replace the encyclopedia
  article when one is added.
- The repository has no `sources:check` command. The audit above was run by a
  script outside the repo, so it is a dated result, not a gate that runs on
  every commit.
