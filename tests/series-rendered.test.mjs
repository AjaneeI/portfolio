import assert from 'node:assert/strict';
import test from 'node:test';
import { createWorker } from './worker-test-runtime.mjs';
import { series } from '../app/events/series-config.mjs';

async function listingAt(now) {
  const worker = createWorker(undefined, { now: Date.parse(now) });
  try {
    const response = await worker.fetch(new Request('http://localhost/events', { headers: { accept: 'text/html' } }));
    assert.equal(response.status, 200);
    assert.match(response.headers.get('cache-control') ?? '', /no-store/);
    return (await response.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');
  } finally { await worker.dispose(); }
}

test('completed workshop discovery leads to preserved recaps and calendar-first programming', async () => {
  const html = await listingAt('2026-12-12T17:00:00Z');
  assert.match(html, /src="\/applied-ai-in-practice-ap-monogram-hires.webp"/);
  for (const href of ['/events/gtm-engineering', '/events/becoming-ai-first', '/resume', '/#work', '/work/agentic-analytics-lab', 'https://www.linkedin.com/in/ajaneeigharo/']) {
    assert.ok(html.includes(`href="${href}"`), href);
  }
  if (series.mode !== 'archive') assert.match(html, /href="https:\/\/lu.ma\/applied-ai-in-practice"/);
  assert.match(html, /id="past-workshops"/);
  assert.doesNotMatch(html, /id="upcoming-workshops"/);
  if (series.mode === 'archive') assert.doesNotMatch(html, /data-contact-purpose="speaker"/);
  else assert.match(html, /data-contact-purpose="speaker"/);
});

test('Moore event uses the series calendar and expires at its end on both public routes', async () => {
  for (const [now, visible] of [['2027-02-10T18:59:59.999Z', series.mode !== 'archive'], ['2027-02-10T19:00:00Z', false]]) {
    const worker = createWorker(undefined, { now: Date.parse(now) });
    try {
      for (const [path, heading] of [['/', 'home-moore-title'], ['/events', 'moore-event-title']]) {
        const response = await worker.fetch(new Request('http://localhost' + path, { headers: { accept: 'text/html' } }));
        assert.equal(response.status, 200);
        const html = (await response.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');
        const event = [...html.matchAll(/<article\b[^>]*>[\s\S]*?<\/article>/g)]
          .map(match => match[0]).find(article => article.includes(`aria-labelledby="${heading}"`));
        assert.equal(Boolean(event), visible, `${path}: Moore event visibility at ${now}`);
        if (visible) {
          assert.match(event, /href="https:\/\/lu\.ma\/applied-ai-in-practice"/);
          assert.match(event, /<a\b[^>]*href="https:\/\/lu\.ma\/applied-ai-in-practice"[^>]*data-workshop-action="registration"/, `${path}: registration intent must be distinguishable from calendar browsing`);
          assert.match(event, /2027-02-10T13:00:00-05:00/);
          assert.doesNotMatch(event, /href="https:\/\/luma\.com\/o8obgptx"/);
        }
      }
    } finally { await worker.dispose(); }
  }
});

test('the May boundary removes future-program invitations while preserving the legacy', async () => {
  const before = await listingAt('2027-06-01T03:59:59.999Z');
  const after = await listingAt('2027-06-01T04:00:00Z');
  if (series.mode === 'archive') assert.doesNotMatch(before, /<iframe\b/);
  else assert.match(before, /<iframe\b/);
  assert.doesNotMatch(after, /<iframe\b|data-contact-purpose="(?:speaker|collaboration|sponsorship)"/);
  for (const path of ['/events/gtm-engineering', '/events/becoming-ai-first', '/resume', '/#work']) {
    assert.ok(after.includes(`href="${path}"`), path);
  }
  assert.match(after, /Historical archive/);
  assert.doesNotMatch(after, /coming soon|next season|annual series/i);
});

test('series fonts do not add font preloads to an unrelated homepage on a warm worker', async () => {
  const worker = createWorker();
  const fonts = html => [...html.matchAll(/<link\b[^>]*>/g)].map(m => m[0])
    .filter(tag => tag.includes('rel="preload"') && tag.includes('as="font"')).sort();
  try {
    const get = async path => (await worker.fetch(new Request('http://localhost' + path, { headers: { accept: 'text/html' } }))).text();
    const before = fonts(await get('/'));
    await get('/events');
    assert.deepEqual(fonts(await get('/')), before);
  } finally { await worker.dispose(); }
});

test('educational summary links are limited to completed workshops with a recap', async () => {
  const html = await listingAt('2026-12-04T17:00:00Z');
  assert.match(html, /href="\/events\/gtm-engineering#topics"/);
  assert.doesNotMatch(html, /href="\/events\/becoming-ai-first#topics"/);
});
