# Browser coverage

What runs in a real browser, and what does not.

## Automated, in real Chrome (headless)

- `npm run test:axe` — axe-core WCAG 2.2 AA on every route, signed out and
  signed in, dark and light. 58 pages when the fixture build is used. Fails on
  serious or critical findings.
- `npm run test:ui` (ui:check) — every route at 360px: tap targets, horizontal
  overflow, focus ring, gradient/shadow/radius tokens.
- `npm run test:account` — nine account paths against the fixture.
- `npm run test:journey` — full sign-up to delete-account journey, 21 checks.
- `npm run test:layout` — layout audit at four widths.

## Not automated, not done

- Safari, Firefox, and real phones: unverified. The audits run headless Chrome
  on macOS.
- Screen readers (NVDA, JAWS, VoiceOver): not run. See docs/A11Y.md.
- A signed-in Lighthouse run: not recorded (Q7). Public routes only.
