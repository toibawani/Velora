# Native review guide

This guide is for a Persian-speaking reviewer.

VELORA teaches spoken Tehrani Persian plus formal written forms. Content is drafted by the team and needs your check.

How to review:
1. Run `npm run languages:review-export -- --lang fa`.
2. Open the CSV in Excel, Numbers, or Google Sheets. It has a BOM so Persian text shows correctly.
3. For each row, set `reviewer_status` to one of:
   - OK: the row is correct.
   - FIX: the row needs a correction. Put the corrected Persian in `reviewer_correction`.
   - UNSURE: you are not sure. Leave it for later.
4. Add comments in `reviewer_comment` if needed.
5. Save the CSV.
6. Dry run: `npm run languages:review-import -- --lang fa --file <csv> --reviewer "Your Name"`.
7. Apply: add `--apply` to write changes.

Only rows marked OK or FIX-with-correction are marked reviewed. UNSURE stays not reviewed. The app shows "Reviewed by a native speaker" only where reviewed is true.