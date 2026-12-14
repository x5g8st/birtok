import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const book = html.split('<section id="foglalas"')[1].split('</section>')[0];

test('the public calendar loads inline without a gate or external-open link', () => {
  const match=book.match(/<div class="availability-card"[^>]+>[\s\S]*?<\/iframe>/);
  assert.ok(match);
  assert.match(match[0], /<iframe[^>]+src="https:\/\/script\.google\.com\/macros\/s\/[^"]+\/exec\?view=availability&amp;lang=hu"/);
  assert.doesNotMatch(book, /szasz-availability-link|availability-direct/);
});
test('the in-page map is not behind a disclosure or a third-party iframe', () => {
  const map=html.split('<section id="kapcsolat"')[1].split('</section>')[0];
  assert.match(map, /<div class="two-col helyszin-layout">[\s\S]*<figure class="estate-location-map"/);
  assert.doesNotMatch(map, /<details|<iframe|external-embed-gate/);
});
test('check-in is explained in all languages and booking doesn’t collect ID', () => {
  const notice=book.match(/id="booking-checkin-notice"[^>]*>(.*?)<\/div>/s)[1];
  for(const lang of ['hu','en','de']) assert.match(notice,new RegExp('data-policy-lang="'+lang+'"[^>]*>[^<]*14[^<]*'));
  assert.doesNotMatch(book, /Google Apps Script|<input[^>]+name="(?:passport|identity|document)/i);
  for(const lang of ['hu','en','de']) assert.match(book,new RegExp('data-gas-consent-lang="'+lang+'"[^>]*>[^<]+<a[^>]+href="#adatkezeles"'));
  const trust=html.split('<section id="adatkezeles"')[1].split('</section>')[0];
  assert.equal((trust.match(/<h2>3\. Trust Center · /g)||[]).length,3);
  assert.equal((trust.match(/Google Apps Script/g)||[]).length,3);
});
