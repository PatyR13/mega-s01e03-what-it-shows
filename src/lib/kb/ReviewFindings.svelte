<script lang="ts">
  import reports from '#lib/data/reports-4471.json';
  import notes from '#lib/data/desk-notes.json';
  import { type Report } from '#lib/kb/causes';
  import { tenantOf } from '#lib/kb/locales';
  import { review } from '#lib/kb/review';

  const result = review(reports as Report[], tenantOf, notes.oneDayMove);
</script>

<h2>Count the reports, then assign causes</h2>
<p>{result.totalRows} export rows contain {result.uniqueReports} unique reports for #4471;
  {result.overlapRows} rows repeat an ID. The supplied tenant-and-channel model assigns them to
  {result.groups.length} causes. Intake tags disagree with that model on {result.conflicts.length} reports.</p>

<table>
  <thead><tr><th>Cause</th><th>Unique reports</th><th>Tenants</th><th>Received</th></tr></thead>
  <tbody>
    {#each result.groups as group (group.cause)}
      <tr><td>{group.cause}</td><td>{group.reports.length}</td><td>{group.tenants}</td><td>{group.firstSeen} to {group.lastSeen}</td></tr>
    {/each}
  </tbody>
</table>

<h2>Reports arrived before the merge</h2>
<p>The first merge date is {result.firstMerge}. Before that day, {result.beforeFirstMerge} reports had already arrived.
  The desk merged {result.mergedOnFirstDay} reports that day, while {result.receivedOnFirstMergeDay} reports arrived that day.
  Another {result.receivedAfterFirstMergeDay} reports arrived after it. The merge spike is desk activity, not an onset date or evidence of a fix.</p>

<h2>Symptoms needing follow-up</h2>
<p>The desk notes flag {result.flagged.length} reports. All remain counted under parser by the supplied model.
  Their bodies do not establish another root cause; preserve them for investigation rather than double-counting them as another confirmed bug.</p>
<table>
  <thead><tr><th>ID</th><th>Tenant / channel</th><th>Reporter’s words</th></tr></thead>
  <tbody>
    {#each result.flagged as report (report.id)}
      <tr><td>{report.id}</td><td>{report.tenant} / {report.channel}</td><td>{report.body}</td></tr>
    {/each}
  </tbody>
</table>
