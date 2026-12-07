import { readFileSync, readdirSync, mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { review } from '../src/lib/kb/review.ts';

const root = new URL('../', import.meta.url);
const json = (path) => JSON.parse(readFileSync(new URL(path, root), 'utf8'));
export function analyze() {
  const reports = json('src/lib/data/reports-4471.json');
  const notes = json('src/lib/data/desk-notes.json');
  const tenants = readdirSync(new URL('src/lib/data/tenants/', root))
    .map((file) => json(`src/lib/data/tenants/${file}`));
  const byHandle = new Map(tenants.map((t) => [t.handle, t]));
  return review(reports, (r) => byHandle.get(r.tenant), notes.oneDayMove);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const result = analyze();
  const summary = {
    ...result,
    groups: result.groups.map((g) => ({ ...g, reports: g.reports.length, reportIds: g.reports.map((r) => r.id) })),
    conflicts: result.conflicts.map((r) => r.id)
  };
  mkdirSync(new URL('evidence/', root), { recursive: true });
  writeFileSync(new URL('evidence/report-audit.json', root), JSON.stringify(summary, null, 2) + '\n');
  console.log(JSON.stringify({
    totalRows: result.totalRows,
    uniqueReports: result.uniqueReports,
    overlapRows: result.overlapRows,
    groups: result.groups.map((g) => ({ cause: g.cause, reports: g.reports.length, tenants: g.tenants, taggedAs: g.taggedAs })),
    intakeDisagreements: result.conflicts.length,
    flaggedReports: result.flagged.length,
    firstMerge: result.firstMerge,
    beforeFirstMerge: result.beforeFirstMerge,
    mergedOnFirstDay: result.mergedOnFirstDay,
    receivedOnFirstMergeDay: result.receivedOnFirstMergeDay,
    receivedAfterFirstMergeDay: result.receivedAfterFirstMergeDay
  }, null, 2));
}
