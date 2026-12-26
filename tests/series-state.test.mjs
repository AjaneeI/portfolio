import assert from 'node:assert/strict';
import test from 'node:test';

// Removing the lifecycle guard must fail the commitment boundary, not just a copy check.
const lifecycle = await import('../app/events/series-config.mjs').catch(() => ({}));

test('series switches to its historical archive at the New York June cutoff', () => {
  assert.equal(typeof lifecycle.getSeriesState, 'function', 'series lifecycle must exist');
  const active = { ...lifecycle.series, mode: 'active' };
  assert.equal(lifecycle.getSeriesState(Date.parse('2027-06-01T03:59:59.999Z'), active).isArchive, false);
  assert.equal(lifecycle.getSeriesState(Date.parse('2027-06-01T04:00:00Z'), active).isArchive, true);
  assert.equal(lifecycle.getSeriesState(Date.parse('2028-01-01T00:00:00Z'), active).isArchive, true);
});

test('one configuration switch archives early without extending the commitment', () => {
  assert.equal(typeof lifecycle.getSeriesState, 'function', 'series lifecycle must exist');
  const config = { ...lifecycle.series, mode: 'archive' };
  assert.equal(lifecycle.getSeriesState(Date.parse('2026-12-12T17:00:00Z'), config).isArchive, true);
  assert.equal(lifecycle.getSeriesState(Date.parse('2027-06-02T00:00:00Z'), { ...config, mode: 'active' }).isArchive, true);
});
