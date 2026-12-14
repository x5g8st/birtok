import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const concepts = ['koncepcio.html', 'concept.html', 'konzept.html'];
test('Estate pages share one palette, type scale and focus contract', () => {
  for (const page of ['index.html', ...concepts]) {
    const html = read(page);
    assert.equal((html.match(/href="site-design\.css\?v=typography-2"/g) || []).length, 1, page);
    assert.equal((html.match(/src="analytics-consent\.js"/g) || []).length, 1, page);
    assert.match(html,/href="desktop-rail\.css\?v=1"/,page);
    assert.ok(!/--forest:\s*#|family=Inter/.test(html), page);
  }
  assert.match(read('site-design.css'), /:focus-visible/);
  assert.match(read('site-design.css'), /prefers-reduced-motion: reduce/);
});
test('Translated concept pages use one layout and flag only their own language', () => {
  for (const page of concepts) {
    const html = read(page);
    assert.match(html, /href="concept-layout\.css\?v=desktop-rail-3"/);
    assert.doesNotMatch(html, /<style\b/);
    const selected = html.match(/<a href="([^"]+)" class="active" aria-current="page">/g) || [];
    assert.deepEqual(selected, [`<a href="${page}" class="active" aria-current="page">`]);
  }
});
test('Booking and consent controls remain present with an inline form', () => {
  const html = read('index.html');
  assert.match(html, /aria-controls="mobile-menu"/);
  assert.match(html, /footer \.compliance-links\{display:flex;flex-flow:row wrap/);
  assert.doesNotMatch(html, /id="gas-booking-open"/);
  const iframe = html.match(/<iframe id="gas-booking-frame"[^>]+>/)?.[0];
  assert.ok(iframe);
  assert.match(iframe, /\ssrc="https:\/\/script\.google\.com\//);
});

test('navigation and corresponding titles and descriptions use shared type roles', () => {
  const tokens=read('site-design.css'), home=read('index.html'), concept=read('concept-layout.css');
  for(const name of ['nav-size','nav-expanded-size','language-size','page-title-size','section-title-size','copy-size','copy-leading']) {
    assert.match(tokens,new RegExp('--szasz-'+name+':'));
  }
  assert.match(home,/nav#main-nav a\{[^}]*font-size:var\(--szasz-nav-size\)/);
  assert.match(home,/\.mobile-menu a\{[^}]*font-size:var\(--szasz-nav-expanded-size\)/);
  assert.match(concept,/\.back-link\{[^}]*font-size:var\(--szasz-nav-size\)/);
  for(const sheet of [home,concept]) {
    assert.match(sheet,/\.hero h1[^{}]*\{[^}]*font-size:var\(--szasz-page-title-size\)/);
    assert.match(sheet,/font-size:var\(--szasz-section-title-size\)/);
    assert.match(sheet,/font-size:var\(--szasz-copy-size\)[^}]*line-height:var\(--szasz-copy-leading\)/);
    assert.match(sheet,/font-size:var\(--szasz-language-size\)/);
    assert.doesNotMatch(sheet,/:lang\((hu|en|de)\)[^{}]*\{[^}]*font-size/);
  }
  assert.doesNotMatch(concept,/\.hero p\.lead\{[^}]*font-size:1rem/);
});

test('desktop introductions start on the main rail without widening copy or moving mobile', () => {
  const home=read('index.html'), shared=read('desktop-rail.css'), concept=read('concept-layout.css');
  assert.match(home,/\.container-narrow\{max-width:800px;margin:0 auto\}/);
  assert.match(shared,/@media \(min-width:1024px\) \{\s*#main-content \.container > \.container-narrow,\s*#main-content \.container > \.lang-content > \.container-narrow \{margin-inline-start:0;\}/);
  assert.match(shared,/--szasz-content-max: 1140px/);
  assert.match(concept,/main > \.container, footer\.estate-footer > \.footer-inner \{max-width:var\(--szasz-content-max\)/);
  assert.match(home,/<\/div>\s*<p class="booking-exclusive-note"[^>]*>[^<]+<\/p>\s*<div class="booking-layout">/);
  for (const id of ['parad','elmenyek','helyszin','fontos','foglalas']) {
    assert.match(home,new RegExp('<section id="'+id+'"[^>]*>\\s*<div class="container">\\s*<div class="[^"]*container-narrow'));
  }
});
