import assert from 'node:assert/strict';
import test from 'node:test';
import { createWorker } from './worker-test-runtime.mjs';

function section(html, id) {
  return html.match(new RegExp('<section[^>]*id="' + id + '"[^>]*>[\\s\\S]*?</section>'))?.[0] ?? '';
}
function schemaNodes(html) {
  return [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .flatMap(match => { const data = JSON.parse(match[1]); return data['@graph'] ?? [data]; })
    ;
}
function eventNode(html) {
  return schemaNodes(html).find(node => node["@type"] === "Event");
}

for (const [name, now, expectedUpcoming, expectedPast] of [
  ['before the first event ends', '2026-12-03T21:44:59.999Z', ['gtm-engineering', 'becoming-ai-first'], []],
  ['at the first end instant', '2026-12-03T21:45:00Z', ['becoming-ai-first'], ['gtm-engineering']],
  ['after both workshops end', '2026-12-11T18:30:00Z', [], ['becoming-ai-first', 'gtm-engineering']],
]) {
  test('rendered workshop state stays consistent ' + name, async () => {
    const worker = createWorker(undefined, { now: Date.parse(now) });
    try {
      async function page(path) {
        const res = await worker.fetch(new Request('http://localhost' + path, { headers: { accept: 'text/html' } }));
        assert.equal(res.status, 200);
        assert.match(res.headers.get('cache-control') ?? '', /no-store/, path + ' must not cache expired event state');
        return res.text();
      }
      const listing = await page('/events');
      const itemList = schemaNodes(listing).find(node => node['@type'] === 'ItemList');
      assert.deepEqual(itemList.itemListElement.map(item => item.url.split('/').pop()), [...expectedUpcoming, ...expectedPast], 'structured order matches visible workshop order');
      const upcoming = section(listing, 'upcoming-workshops');
      const past = section(listing, 'past-workshops');
      for (const id of expectedUpcoming) assert.ok(upcoming.includes('id="' + id + '"'), id + ' upcoming');
      for (const id of expectedPast) {
        assert.ok(past.includes('id="' + id + '"'), id + ' archived');
        assert.ok(!upcoming.includes('id="' + id + '"'), id + ' absent from upcoming');
      }
      const home = await page('/');
      const series = section(home, 'series');
      assert.ok(home.includes('I’m joining Stellix as an AI Knowledge Platform Analyst on December 7, 2026.'));
      assert.ok(series.includes('Founded &amp; led by Ajanee Igharo'));
      assert.match(series, expectedUpcoming.length ? /Upcoming workshops/ : /Recent workshops/);
      assert.match(series, expectedUpcoming.length ? /aria-label="Join waitlist: Becoming AI-First/ : /aria-label="View event: Becoming AI-First/);
      for (const [id, slug] of [['gtm-engineering', '1sts0xgz'], ['becoming-ai-first', 'gzrgw7b0']]) {
        const detail = await page('/events/' + id);
        const event = eventNode(detail);
        assert.ok(event, id + ' single-event schema');
        assert.ok(detail.includes('https://luma.com/' + slug), id + ' stable event link');
        if (expectedPast.includes(id)) {
          assert.equal(event.offers, undefined, id + ' no expired registration offer');
          assert.match(detail, /This workshop has ended/);
          assert.match(detail, /data-workshop-action="archive"/);
          assert.doesNotMatch(detail, /Use Luma for registration/);
          assert.match(detail, />View event\s*</);
        } else {
          assert.equal(event.offers.availability, id === 'gtm-engineering' ? 'https://schema.org/InStock' : 'https://schema.org/SoldOut');
          if (id === 'becoming-ai-first') assert.match(detail, />Join waitlist\s*</);
        }
      }
    } finally {
      await worker.dispose();
    }
  });
}

