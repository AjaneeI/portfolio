import assert from 'node:assert/strict';
import test from 'node:test';
import { getWorkshopState, partitionWorkshops } from '../app/events/workshop-state.mjs';

const gtm = { id: 'gtm', ends: '2026-12-03T16:45:00-05:00', registrationStatus: 'open' };
const ai = { id: 'ai', ends: '2026-12-11T13:30:00-05:00', registrationStatus: 'waitlist' };

test('an open workshop stops registration at its exact Eastern end instant', () => {
  const before = getWorkshopState(gtm, Date.parse('2026-12-03T21:44:59.999Z'));
  assert.equal(before.isPast, false);
  assert.equal(before.actionLabel, 'Register');
  assert.equal(before.availability, 'https://schema.org/InStock');
  const ended = getWorkshopState(gtm, Date.parse('2026-12-03T21:45:00Z'));
  assert.equal(ended.isPast, true);
  assert.equal(ended.actionLabel, 'View event');
  assert.equal(ended.availability, undefined);
});

test('a full workshop presents a waitlist and sold-out availability until it ends', () => {
  const future = getWorkshopState(ai, Date.parse('2026-12-02T12:00:00Z'));
  assert.equal(future.actionLabel, 'Join waitlist');
  assert.equal(future.availability, 'https://schema.org/SoldOut');
  const ended = getWorkshopState(ai, Date.parse('2026-12-11T18:30:00Z'));
  assert.equal(ended.actionLabel, 'View event');
  assert.equal(ended.availability, undefined);
});

test('ended workshops leave upcoming and remain available as past records', () => {
  const during = partitionWorkshops([gtm, ai], Date.parse('2026-12-03T21:45:00Z'));
  assert.deepEqual(during.upcoming.map(x => x.id), ['ai']);
  assert.deepEqual(during.past.map(x => x.id), ['gtm']);
  const after = partitionWorkshops([gtm, ai], Date.parse('2026-12-11T18:30:00Z'));
  assert.deepEqual(after.upcoming, []);
  assert.deepEqual(after.past.map(x => x.id), ['ai', 'gtm']);
  assert.deepEqual(partitionWorkshops([], Date.parse('2026-12-02T12:00:00Z')), { upcoming: [], past: [] });
});

