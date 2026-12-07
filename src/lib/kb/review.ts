import { groupByCause, uniqueById, type Report, type Tenant } from './causes.ts';

/** Use the exported classification unchanged; keep reported symptoms separate from causes. */
export function review(reports: Report[], tenantOf: (r: Report) => Tenant | undefined, noteIds: readonly string[]) {
  const rows = reports.filter((r) => r.mergedInto === 4471);
  const unique = uniqueById(reports).filter((r) => r.mergedInto === 4471);
  const groups = groupByCause(unique, tenantOf);
  const firstMerge = unique.flatMap((r) => r.mergedAt ? [r.mergedAt.slice(0, 10)] : []).sort()[0];
  const flagged = unique.filter((r) => noteIds.includes(r.id));
  const conflicts = groups.flatMap((g) => g.reports.filter((r) => r.meta.intakeTag !== g.cause));
  return {
    totalRows: rows.length,
    uniqueReports: unique.length,
    overlapRows: rows.length - unique.length,
    groups,
    firstMerge,
    beforeFirstMerge: unique.filter((r) => r.receivedAt.slice(0, 10) < firstMerge).length,
    mergedOnFirstDay: unique.filter((r) => r.mergedAt?.slice(0, 10) === firstMerge).length,
    receivedOnFirstMergeDay: unique.filter((r) => r.receivedAt.slice(0, 10) === firstMerge).length,
    receivedAfterFirstMergeDay: unique.filter((r) => r.receivedAt.slice(0, 10) > firstMerge).length,
    conflicts,
    flagged
  };
}
