# Respect tenant date order in the shared parser

Report count: **379 unique reports** in #4471.

## Resolution: fixed

The support desk's engineering update marks #4471 closed on 5 October 2026.
Parser outcome: **FIXED**: `fix(dates): parse dd/mm for eu locales`.
GitHub closure reason: completed. Resolution label: `fixed`.

Source: https://hq.mega.dev/challenges/what-it-shows (engineering update, checked 7 December 2026).
This records the desk's reported fix; it does not claim that this repository implements or independently verifies the production patch. The original report count and flagged symptoms below remain historical evidence.

## Original report and proposed verification

The desk merged these reports into #4471 and marked the ticket known. The supplied `causeOf` model classifies them as **parser**, using tenant locale and channel rather than intake tags.

The shared parser reads month first for day-first tenants. A reported 7 April booking becomes 4 July (R-41200, harbour.dental, app, en-GB, booking-v2). R-41201 reports the inverse swap. R-41205 is another parser report even though intake tagged it as hint.

Expected: preserve the calendar date intended by the tenant. Reproduction to verify against the product: submit 07/04/2026 through a day-first tenant's app or email path and compare the stored date and generated invite with 7 April. Also cover booking-v2 forms and unambiguous days above 12. This is an evidence-based reproduction proposal; the production application is not in this export.

Proposed scope: correct shared parsing using the tenant's date convention; reject invalid dates; preserve month-first tenant behavior. Check app, email and booking-v2 form inputs. A booking-v3 hint correction is tracked separately.

Uncertainty: desk notes flag R-41202, R-41209, R-41236, R-41344 and R-41620 for unusual timing or one-day symptoms. They remain included in this count by the supplied model. Investigate with original inputs and time zones; do not claim a confirmed timezone bug or count these five twice.

Acceptance: reproduce the recorded swaps; add regression cases across tenant locales and relevant channels; verify generated calendar dates; investigate the flagged symptoms separately before asserting that this parser change resolves them.

Evidence: `src/lib/data/reports-4471.json`, the tenant directory, `src/lib/kb/causes.ts`, and `evidence/report-audit.json` (full ID membership). Count each report ID once; overlapping export rows are not new reports. Counts reflect the 4 October 2026 export. See the signed KB review at `src/routes/kb/incidents/4471-review/+page.svx` and its built HTML in `rendered/kb/incidents/4471-review/index.html`.
