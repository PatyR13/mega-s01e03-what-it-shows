# kb — the support knowledge base

**kb** = knowledge base. What the support desk knows about how our products break, written
down where the code can keep it honest.

One desk takes reports for every product we run: `sched-prod` (calendar invites for about
300k people) and the rest. When something
goes wrong, the reports reach the desk first. This kb is how the desk triages them, what each
incident turned out to be, and why we decided what we decided.

## What's here

```
src/routes/kb/      the pages (.svx: Markdown with components)
  triage/           how the desk handles incoming reports
  incidents/        one page per big ticket
  decisions/        numbered decision records
src/lib/kb/         components and the logic they run
src/lib/layouts/    the frame every page shares
src/lib/data/       exports from the ticket system
```

## Conventions

- Words in the page, logic in `src/lib` (imported as `#lib/…`). A number that can be computed belongs in a component.
- Every page starts with frontmatter: `title`, `owner`, `status`, `reviewed`.
- A decision is never edited after it is accepted. A new record replaces it.
- A page you add is signed: its frontmatter carries your `signature` and it ends with `<RenderStamp {signature} />`, so the desk knows who wrote it.

## Owners

Support desk. Decision records: whoever signed them.

---

Exported 2026-10-04 from the `support` repo, `apps/kb/` → `src/`.


## S01E03 review and local renderer

The added review is `src/routes/kb/incidents/4471-review/+page.svx`.
The proposed replacement decision is `src/routes/kb/decisions/0002-dedupe-by-cause/+page.svx`.
The original accepted decision and supplied classification remain unchanged.
Draft GitHub issue bodies are in `issues/`. The source of computed review figures is
`src/lib/kb/review.ts`; `evidence/report-audit.json` includes each report's cause membership.

### Prerequisites and setup

Use Node.js 22.18 or newer (native TypeScript stripping is needed for the audit scripts),
and npm 10 or newer. No environment variables, credentials, API keys or external assets
are required to run this KB. GitHub CLI is needed only for approved publication.
From this directory, run:

```powershell
npm install --cache .npm-cache
npm run analyze
npm test
npm run dev
```

Open http://127.0.0.1:5173/kb/ and follow the review link.
Once `package-lock.json` exists, use `npm ci --cache .npm-cache` on a clean checkout.

```powershell
npm run build
npm run preview
```

The static adapter writes the rendered pages and assets into `rendered/`.
The review's HTML is `rendered/kb/incidents/4471-review/index.html`.
The preview serves the built application at http://127.0.0.1:4173/kb/.
Include the rendered tree in the approved public repo so readers can inspect the actual
component output, not just Markdown source. Capture browser screenshots in `evidence/`
after the build has been verified.

Tests use Node's built-in runner and live in `tests/*.test.mjs`. They verify report-ID
conservation, count reconciliation, intake disagreement, flagged-report accounting and
the distinction between subject matches and causes. There is no coverage threshold,
formatter or linter configured. Follow the supplied TypeScript and Svelte conventions.

### Verification status

Verified on Node 26.13.1 / npm 11.20.0: clean installation from the lockfile using
`npm ci --offline --cache ../support-kb/.npm-cache --no-audit --no-fund` in a fresh
verification directory, analysis, all three tests, and production build. Playwright
confirmed the review is indexed, all review links return successfully, the signature
renders as `DR-YWJB-CH2R`, and changing the channel changes the dedupe verdict while
changing only the subject does not. No JavaScript page errors were observed.
Screenshots are `evidence/review-desktop.png` and `evidence/triage-stale.png`.
On 7 December 2026, both added pages were signed with the exact course-issued ticket,
the review incorporated the desk's closure outcomes, and the static build and browser
checks passed again. The author signature is intentionally published as required by the
course; private proof files and exchange logs remain outside this repository.
The build emits a non-blocking alias deprecation warning; the original `#lib` imports
are preserved. The browser's optional favicon request returns 404.

### Publishing

Publication needs the student's approval. Proposed repo name: `mega-s01e03-what-it-shows`.
Publish only this project, its course data, audit, built pages, screenshots and two issues.
Do not include parent workspace configuration, browser files, npm caches, credentials or
local session notes. The public repo can be deleted after course acceptance; public copies
may persist. Publication is performed separately after approval.
