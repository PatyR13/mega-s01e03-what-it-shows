import test from 'node:test';
import assert from 'node:assert/strict';
import { analyze } from '../scripts/analyze.mjs';
import { causeOf, sameCause } from '../src/lib/kb/causes.ts';

test('all unique reports are assigned once despite overlapping export pages', () => {
  const result = analyze();
  assert.equal(result.totalRows, 427);
  assert.equal(result.overlapRows, 15);
  assert.equal(result.uniqueReports, 412);
  const ids = result.groups.flatMap((g) => g.reports.map((r) => r.id));
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(ids.length, result.uniqueReports);
  assert.deepEqual(result.groups.map((g) => [g.cause, g.reports.length]), [['parser', 379], ['hint', 33]]);
});

test('browser guesses and unusual timing symptoms do not silently change the supplied cause model', () => {
  const result = analyze();
  assert.equal(result.conflicts.length, 38);
  assert.equal(result.flagged.length, 5);
  const parserIds = new Set(result.groups.find((g) => g.cause === 'parser').reports.map((r) => r.id));
  assert.ok(result.flagged.every((r) => parserIds.has(r.id)));
});

test('a shared subject cannot merge app and v3 form causes, and an unknown tenant stays unresolved', () => {
  const tenant = { handle: 'alder.physio', name: 'Alder Physio', locale: 'de-DE', form: 'booking-v3' };
  assert.equal(causeOf({ channel: 'form' }, tenant), 'hint');
  assert.equal(causeOf({ channel: 'app' }, tenant), 'parser');
  assert.equal(sameCause({ channel: 'form' }, tenant, { channel: 'app' }, tenant), false);
  assert.equal(sameCause({ channel: 'app' }, tenant, { channel: 'email' }, tenant), true);
  assert.equal(sameCause({ channel: 'email' }, undefined, { channel: 'email' }, undefined), false);
});
