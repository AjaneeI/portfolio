import assert from 'node:assert/strict';
import test from 'node:test';
import { createWorker } from './worker-test-runtime.mjs';
import { series } from '../app/events/series-config.mjs';

const site = 'https://ajaneeigharo.com';
const calendar = 'https://lu.ma/applied-ai-in-practice';
const monogram = `${site}/applied-ai-in-practice-ap-monogram-hires.webp`;
const workshops = [
  {
    path: '/events/gtm-engineering',
    luma: 'https://luma.com/1sts0xgz',
    title: 'GTM Engineering: Building AI-Powered Workflows with Claude & MCP',
    dateLabel: 'Thursday, December 3, 2026',
    starts: '2026-12-03T15:30:00-05:00',
    ends: '2026-12-03T16:45:00-05:00',
    speakers: ['Amrutha Killada'],
    bios: ['go-to-market leader and educator'],
    concepts: [/potential customers/i, /go-to-market strategy/i, /customer acquisition/i],
    availability: 'InStock',
  },
  {
    path: '/events/becoming-ai-first',
    luma: 'https://luma.com/gzrgw7b0',
    title: 'Becoming AI-First: Context Engineering, AI Agents & Custom Skills',
    dateLabel: 'Friday, December 11, 2026',
    starts: '2026-12-11T12:00:00-05:00',
    ends: '2026-12-11T13:30:00-05:00',
    speakers: ['Alex Turgeon', 'Logan Reilly'],
    bios: ['President of Valere', 'Director of Service at Valere', 'Chief Operating Officer of Dactic'],
    concepts: [/redesign/i, /undocumented/i, /recurring task/i, /human review/i],
    availability: 'SoldOut',
  },
];

async function getPage(worker, path) {
  const response = await worker.fetch(new Request(`http://localhost${path}`, { headers: { accept: 'text/html' } }));
  assert.equal(response.status, 200, path);
  assert.match(response.headers.get('cache-control') ?? '', /no-store/, path);
  return response.text();
}

function schemaNodes(html) {
  return [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .flatMap(match => {
      const data = JSON.parse(match[1]);
      return data['@graph'] ?? [data];
    });
}

function textContent(html) {
  return html.replace(/<!--[^]*?-->/g, '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
}

test('completed workshop routes show factual, standalone recaps with historical links', async t => {
  const worker = createWorker(undefined, { now: Date.parse('2026-12-12T17:00:00Z') });
  t.after(() => worker.dispose());
  for (const workshop of workshops) {
    await t.test(workshop.path, async () => {
      const html = await getPage(worker, workshop.path);
      const page = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');
      const main = page.match(/<main\b[\s\S]*?<\/main>/)?.[0];
      assert.ok(main);
      const heading = main.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1];
      assert.equal(textContent(heading ?? ''), workshop.title);
      assert.ok(main.includes(`<time dateTime="${workshop.starts}">${workshop.dateLabel}</time>`));
      const copy = textContent(main);
      assert.match(copy, /Workshop recap/);
      assert.match(copy, /Venture Development Center.*Wheatley Peters Hall.*Boston/);
      assert.match(copy, /Ajanee Igharo.*Founder & Series Lead/);
      assert.match(copy, /(?:thanks|thank you).*contributors/i);
      for (const bio of workshop.bios) assert.ok(copy.includes(bio), bio);
      const topics = main.match(/<section\b[^>]*id="topics"[^>]*>([\s\S]*?)<\/section>/)?.[1];
      const concepts = topics?.match(/<ul[^>]*>([\s\S]*?)<\/ul>/)?.[1];
      assert.ok(concepts, 'session concepts form a list');
      for (const concept of workshop.concepts) assert.match(textContent(concepts), concept);
      const links = [...main.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
      const historicalLink = links.find(link => link[1] === workshop.luma);
      assert.ok(historicalLink?.[0].includes('data-workshop-action="archive"'));
      assert.ok(textContent(historicalLink[2]).startsWith('View event'));
      assert.ok(links.some(link => link[1] === '/#work'), 'links to engineering projects');
      assert.doesNotMatch(copy, /Plan your visit|How should I prepare|will lead|Workshop resources|coming soon/i);
      assert.doesNotMatch(main, /data-workshop-action="registration"|<video\b|<iframe\b|\.pdf["?]/i);
    });
  }
});

test('recap metadata and structured data preserve canonicals and distinguish event from article', async t => {
  const worker = createWorker(undefined, { now: Date.parse('2026-12-12T17:00:00Z') });
  t.after(() => worker.dispose());
  for (const workshop of workshops) {
    await t.test(workshop.path, async () => {
      const html = await getPage(worker, workshop.path);
      const url = site + workshop.path;
      const head = html.slice(0, html.indexOf('</head>'));
      assert.ok(head.includes(`<link rel="canonical" href="${url}"`));
      assert.match(head.match(/<title>([^<]+)<\/title>/)?.[1] ?? '', /Workshop Recap/i);
      assert.ok(head.includes('property="og:type" content="article"'));
      assert.ok(head.includes(`property="og:image" content="${monogram}"`));
      const nodes = schemaNodes(html);
      const event = nodes.find(node => node['@type'] === 'Event');
      const article = nodes.find(node => node['@type'] === 'Article');
      const breadcrumbs = nodes.find(node => node['@type'] === 'BreadcrumbList');
      assert.ok(event);
      assert.ok(article);
      assert.ok(breadcrumbs);
      assert.equal(event['@id'], `${url}#event`);
      assert.equal(event.name, workshop.title);
      assert.equal(event.startDate, workshop.starts);
      assert.equal(event.endDate, workshop.ends);
      assert.equal(event.offers, undefined);
      assert.notEqual(event.eventStatus, 'https://schema.org/EventCompleted');
      assert.equal(event.image, monogram);
      assert.equal(event.location.name, 'Venture Development Center, UMass Boston');
      assert.deepEqual(event.performer.map(person => person.name), workshop.speakers);
      assert.equal(article['@id'], `${url}#article`);
      assert.equal(article.mainEntityOfPage['@id'], url);
      assert.equal(article.about['@id'], event['@id']);
      assert.equal(article.dateModified, '2026-12-12');
      assert.equal(article.datePublished, undefined);
      for (const role of ['author', 'publisher']) assert.equal(article[role]['@id'], `${site}/#person`);
      assert.equal(event.organizer['@id'], article.author['@id']);
      assert.deepEqual(breadcrumbs.itemListElement.map(item => item.item), [site, `${site}/events`, url]);
    });
  }
});

test('upcoming workshop actions and structured offers register through the series calendar', async t => {
  const worker = createWorker(undefined, { now: Date.parse('2026-12-02T17:00:00Z') });
  t.after(() => worker.dispose());
  for (const workshop of workshops) {
    await t.test(workshop.path, async () => {
      const html = await getPage(worker, workshop.path);
      const nodes = schemaNodes(html);
      const offer = nodes.find(node => node['@type'] === 'Event').offers;
      const head = html.slice(0, html.indexOf('</head>'));
      assert.doesNotMatch(head.match(/<title>([^<]+)<\/title>/)?.[1] ?? '', /Recap/i);
      assert.ok(head.includes('property="og:type" content="website"'));
      if (series.mode === 'archive') {
        assert.equal(offer, undefined);
        assert.doesNotMatch(html, /data-workshop-action="registration"/);
        return;
      }
      assert.equal(offer.url, calendar);
      assert.equal(offer.availability, `https://schema.org/${workshop.availability}`);
      assert.ok(!nodes.some(node => node['@type'] === 'Article'));
      const action = html.match(/<a\b[^>]*data-workshop-action="registration"[^>]*>/)?.[0];
      assert.ok(action?.includes(`href="${calendar}"`));
      const details = html.match(/<a\b[^>]*data-workshop-action="details"[^>]*>/)?.[0];
      assert.ok(details?.includes(`href="${workshop.luma}"`), 'retains event details link');
      assert.ok(html.includes('No coding experience is required.'));
    });
  }
});
