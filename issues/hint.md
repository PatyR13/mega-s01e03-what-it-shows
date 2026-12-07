# Match booking-v3 date hints to the tenant date order

Report count: **33 unique reports** in #4471.

## Resolution: wontfix

The support desk's engineering update marks #4471 closed on 5 October 2026.
Hint outcome: **WON'T FIX**: booking-v3 form retired.
GitHub closure reason: not planned. Resolution label: `wontfix`.

Source: https://hq.mega.dev/challenges/what-it-shows (engineering update, checked 7 December 2026).
The form was retired; no hint fix is claimed. The proposed implementation below is historical and is no longer planned. The original report count remains evidence of the separate problem.

## Original report and proposed verification

The desk merged these reports into parser ticket #4471, but the supplied `causeOf` model identifies a distinct **hint** problem.

booking-v3 displays `MM/DD/YYYY` for day-first tenants while the form reads dates in the tenant's order. Someone following the displayed hint can submit the wrong date even if the form's tenant-aware interpretation works as designed. A shared parser fix alone does not align this hint.

Affected form tenants: alder.physio (de-DE), copper.studio (es-ES), pale.harbour (pt-PT). Examples: R-41230 describes 6 January becoming 1 June at copper.studio; R-41241 describes 6 August becoming 8 June at alder.physio; R-41251 describes 7 January becoming 1 July at pale.harbour.

Expected: hint, validation and interpretation agree with the tenant's date convention. Reproduction to verify against the product: open a booking-v3 form for a day-first tenant, follow its month-first hint for a date where both components are at most 12, and compare the parsed booking date with the intended date. This is an evidence-based reproduction proposal; the production application is not in this export.

Proposed scope: derive the displayed hint from the same tenant date convention used to interpret the input; test affected locales, ambiguous dates, invalid dates and unaffected month-first tenants. Keep app/email parser reports separate, including reports from these same tenants.

Acceptance: a day-first booking-v3 form displays the correct day-first format; following that hint produces the intended booking and invite date; parser-only paths and month-first tenants do not regress.

Evidence: `src/lib/data/reports-4471.json`, the tenant directory, `src/lib/kb/causes.ts`, and `evidence/report-audit.json` (full ID membership). Count each report ID once; overlapping export rows are not new reports. Counts reflect the 4 October 2026 export. See the signed KB review at `src/routes/kb/incidents/4471-review/+page.svx` and its built HTML in `rendered/kb/incidents/4471-review/index.html`.
