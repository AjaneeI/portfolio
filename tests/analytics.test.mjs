import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const source = readFileSync(new URL('../public/portfolio-analytics.js', import.meta.url), 'utf8');
function setup({ hostname = 'ajaneeigharo.com', privateSignal = false, search = '?private=example' } = {}) {
  const listeners = {}, scripts = [], window = {};
  class Element { constructor(href, purpose, action, destination) { this.href = href; this.purpose = purpose; this.action = action; this.destination = destination; } closest() { return this; } getAttribute(name) { return name === "data-contact-purpose" ? this.purpose : name === "data-workshop-action" ? this.action : name === "data-series-destination" ? this.destination : null; } }
  const document = { referrer: 'https://chatgpt.com/?sensitive=example', head: { appendChild: s => scripts.push(s) }, createElement: () => ({}), addEventListener: (name, callback) => listeners[name] = callback };
  const context = { window, document, location: { hostname, origin: `https://${hostname}`, pathname: '/events', search }, navigator: { globalPrivacyControl: privateSignal }, URL, URLSearchParams, Element, Date };
  vm.runInNewContext(source, context);
  return { scripts, window, click: (href, purpose, action, destination) => listeners.click?.({ target: new Element(href, purpose, action, destination) }), again: () => vm.runInNewContext(source, context) };
}
test('contact purpose accepts only fixed hiring or consulting labels without mailto contents', () => {
  const s = setup();
  for (const purpose of ['hiring', 'consulting', 'private@example.com']) s.click('mailto:private@example.com?subject=private', purpose);
  const events = Array.from(s.window.dataLayer, x => Array.from(x)).filter(x => x[0] === 'event');
  assert.deepEqual(events.map(x => x[2].contact_purpose), ['hiring', 'consulting', undefined]);
  assert.doesNotMatch(JSON.stringify(events), /private|mailto|subject/);
});

test('series inquiry purposes remain bounded labels without message contents', () => {
  const s = setup();
  for (const purpose of ['speaker', 'collaboration', 'sponsorship', 'media']) s.click('mailto:private@example.com?subject=private', purpose);
  const events = Array.from(s.window.dataLayer, x => Array.from(x)).filter(x => x[0] === 'event');
  assert.deepEqual(events.map(x => x[2].contact_purpose), ['speaker', 'collaboration', 'sponsorship', 'media']);
  assert.doesNotMatch(JSON.stringify(events), /private|mailto|subject/);
});

test('series navigation records only an allowlisted internal destination category', () => {
  const s = setup();
  s.click('/#work', undefined, undefined, 'portfolio');
  s.click('/work/agentic-analytics-lab?private=example', undefined, undefined, 'project');
  s.click('/resume', undefined, undefined, 'resume');
  s.click('https://external.example/private', undefined, undefined, 'project');
  s.click('/resume', undefined, undefined, 'private');
  s.click('/private', undefined, undefined, 'resume');
  const events = Array.from(s.window.dataLayer, x => Array.from(x)).filter(x => x[0] === 'event');
  assert.deepEqual(events.map(x => x[1]), ['series_portfolio_click', 'series_portfolio_click', 'series_portfolio_click']);
  assert.deepEqual(events.map(x => x[2].destination_category), ['portfolio', 'project', 'resume']);
  assert.doesNotMatch(JSON.stringify(events), /private|external|example|agentic|https/);
});

test('historical informational links do not count as registration intent', () => {
  const s = setup();
  s.click('https://luma.com/1sts0xgz', undefined, 'details');
  const events = Array.from(s.window.dataLayer, x => Array.from(x)).filter(x => x[0] === 'event');
  assert.equal(events.length, 0);
});

test('calendar registration buttons retain registration intent separately from calendar browsing', () => {
  const s = setup();
  s.click('https://lu.ma/applied-ai-in-practice');
  s.click('https://lu.ma/applied-ai-in-practice', undefined, 'registration');
  const events = Array.from(s.window.dataLayer, x => Array.from(x)).filter(x => x[0] === 'event');
  assert.deepEqual(events.map(x => x[1]), ['calendar_click', 'workshop_registration_click']);
  assert.deepEqual(events.map(x => x[2].destination_category), ['series_calendar', 'workshop_registration']);
});
test('tracks intended actions without custom email, URL or query payloads', () => {
  const s = setup();
  for (const url of ['https://luma.com/calendar/cal-Hn5j7FxO7A7Ensp','https://luma.com/1sts0xgz','https://luma.com/gzrgw7b0','/Ajanee_Igharo_Applied_AI_Engineer_Resume.pdf?v=private','mailto:someone@example.com']) s.click(url);
  s.click('/resume');
  const rows = Array.from(s.window.dataLayer, x => Array.from(x));
  assert.deepEqual(rows.filter(x => x[0] === 'event').map(x => x[1]), ['calendar_click','workshop_registration_click','workshop_registration_click','resume_download','contact_click']);
  assert.equal(rows[1][2].allow_google_signals, false);
  assert.equal(rows[1][2].page_location, 'https://ajaneeigharo.com/events');
  assert.equal(rows[1][2].page_referrer, 'https://chatgpt.com');
  assert.doesNotMatch(JSON.stringify(rows), /sensitive|private|someone@example|mailto:/);
  assert.equal(s.scripts.length, 1);
  s.again(); assert.equal(s.scripts.length, 1);
});
test('private previews and global privacy control do not load Analytics', () => {
  for (const options of [{hostname:'localhost'}, {hostname:'private.chatgpt.site'}, {privateSignal:true}]) {
    const s = setup(options); assert.equal(s.scripts.length, 0); assert.equal(s.window.dataLayer, undefined);
  }
});

test('approved campaign tags survive query stripping without transmitting arbitrary values', () => {
  const s=setup({search:'?utm_source=linkedin&utm_medium=social&utm_campaign=aal_walkthrough&email=someone@example.com&utm_content=private'});
  const config=Array.from(s.window.dataLayer[1])[2];
  assert.equal(config.campaign_source,'linkedin');
  assert.equal(config.campaign_medium,'social');
  assert.equal(config.campaign_name,'aal_walkthrough');
  assert.equal(config.page_location,'https://ajaneeigharo.com/events');
  assert.doesNotMatch(JSON.stringify(config),/someone|private|utm_|email/);
});
test('unapproved or incomplete campaign combinations do not override attribution', () => {
  for(const search of ['?utm_source=someone@example.com&utm_medium=social&utm_campaign=aal_walkthrough','?utm_source=linkedin&utm_medium=social&utm_campaign=private','?utm_source=linkedin','?utm_source=email&utm_medium=social&utm_campaign=aal_walkthrough']) {
    const s=setup({search});
    const config=Array.from(s.window.dataLayer[1])[2];
    assert.equal(config.campaign_source,undefined);
    assert.equal(config.campaign_medium,undefined);
    assert.equal(config.campaign_name,undefined);
    assert.doesNotMatch(JSON.stringify(config),/someone|private|utm_/);
  }
});

test('archived event views do not count as registration intent while open and waitlist clicks still do', () => {
  const s = setup();
  s.click('https://luma.com/1sts0xgz', undefined, 'archive');
  s.click('https://luma.com/gzrgw7b0', undefined, 'archive');
  s.click('https://luma.com/1sts0xgz', undefined, 'registration');
  s.click('https://luma.com/gzrgw7b0', undefined, 'registration');
  const events = Array.from(s.window.dataLayer, x => Array.from(x)).filter(x => x[0] === 'event');
  assert.deepEqual(events.map(x => x[1]), ['workshop_registration_click', 'workshop_registration_click']);
  assert.deepEqual(events.map(x => x[2].workshop_slug), ['gtm-engineering', 'becoming-ai-first']);
});
