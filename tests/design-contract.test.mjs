import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const concepts = ['koncepcio.html', 'concept.html', 'konzept.html'];
test('Estate pages share one palette, type scale and focus contract', () => {
  for (const page of ['index.html', ...concepts]) {
    const html = read(page);
    assert.equal((html.match(/href="site-design\.css"/g) || []).length, 1, page);
    assert.equal((html.match(/src="analytics-consent\.js"/g) || []).length, 1, page);
    assert.ok(!/--forest:\s*#|family=Inter/.test(html), page);
  }
  assert.match(read('site-design.css'), /:focus-visible/);
  assert.match(read('site-design.css'), /prefers-reduced-motion: reduce/);
});
test('Translated concept pages use one layout and flag only their own language', () => {
  for (const page of concepts) {
    const html = read(page);
    assert.match(html, /href="concept-layout\.css"/);
    assert.doesNotMatch(html, /<style\b/);
    const selected = html.match(/<a href="([^"]+)" class="active" aria-current="page">/g) || [];
    assert.deepEqual(selected, [`<a href="${page}" class="active" aria-current="page">`]);
  }
});
test('Booking and consent controls remain present without preloaded forms', () => {
  const html = read('index.html');
  assert.match(html, /aria-controls="mobile-menu"/);
  assert.match(html, /footer \.compliance-links\{display:flex;flex-flow:row wrap/);
  assert.match(html, /id="gas-booking-open"/);
  const iframe = html.match(/<iframe id="gas-booking-frame"[^>]+>/)?.[0];
  assert.ok(iframe);
  assert.doesNotMatch(iframe, /\ssrc=/);
});
