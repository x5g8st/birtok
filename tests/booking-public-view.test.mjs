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
  for(const lang of ['hu','en','de']) {
    const block=notice.split('data-policy-lang="'+lang+'"')[1].split('</p>')[0];
    assert.match(block, /<span>[^<]*14[^<]*<\/span>/);
    assert.equal((block.match(/<span>/g)||[]).length,4);
  }
  assert.doesNotMatch(book, /Google Apps Script|<input[^>]+name="(?:passport|identity|document)/i);
  for(const lang of ['hu','en','de']) assert.match(book,new RegExp('data-policy-lang="'+lang+'"[^>]*>[\\s\\S]*?<a[^>]+href="#adatkezeles"'));
  const trust=html.split('<section id="adatkezeles"')[1].split('</section>')[0];
  assert.equal((trust.match(/<h2>3\. Trust Center · /g)||[]).length,3);
  assert.equal((trust.match(/Google Apps Script/g)||[]).length,3);
});

test('the calendar legend follows the iframe and explains the existing cross marker', () => {
  const pos=book.indexOf('class="availability-key"');
  assert.ok(pos>book.indexOf('</iframe>'));
  const key=book.slice(pos,book.indexOf('id="inquiry-section"'));
  assert.match(key, /class="availability-mark is-booked" aria-hidden="true">×/);
  assert.match(key, /data-t="availability-booked">Foglalt/);
  assert.match(key, /data-t="availability-open">Szabadnak jelzett nap/);
  assert.match(key, /data-t="availability-past">Elmúlt nap/);
  for(const name of ['availability-key','availability-booked','availability-open','availability-past','availability-confirm']) {
    assert.equal(html.split("'"+name+"':").length-1,3);
  }
  assert.match(book, /class="availability-sub sentence-lines"><span data-t="availability-sub">[^<]+<\/span><span data-t="availability-confirm">/);
});

test('the enquiry stays on the page without a new-tab fallback', () => {
  assert.doesNotMatch(book, /gas-booking-gate|gas-booking-open/);
  assert.match(book, /<iframe id="gas-booking-frame" src="https:\/\/script\.google\.com\/macros\/s\/[^"]+\/exec\?lang=hu"/);
  assert.match(book, /href="mailto:hello@szaszbirtok.hu"/);
  assert.doesNotMatch(html, /gas-direct-(?:open|link)|data-gas-help-lang/);
});

test('calendar is horizontally bounded and height is sized for six rows and mobile wrapping', () => {
  assert.match(html, /\.availability-card\{max-width:52rem;margin:2rem auto/);
  assert.match(html, /#szasz-availability-frame \{display:block;width:100%;height:496px;/);
  assert.match(html, /@media\(max-width:640px\) \{#szasz-availability-frame \{height:520px;/);
  assert.match(html, /@media\(max-width:440px\) \{#szasz-availability-frame \{height:544px;/);
  assert.doesNotMatch(html, /#szasz-availability-frame \{[^}]*78vh/);
});

test('the estate map is a first-party road map with visible source and directions', () => {
  const section = html.slice(html.indexOf('<section id="kapcsolat"'), html.indexOf('<footer class="estate-footer"'));
  assert.match(section, /src="szaszbirtok-helyszin-terkep\.svg" width="720" height="600"/);
  assert.match(section, /https:\/\/www\.openstreetmap\.org\/copyright/);
  assert.equal((section.match(/class="helyszin-btn"/g)||[]).length,3);
  assert.equal((section.match(/destination=47\.9143605,20\.0584472/g)||[]).length,1);
  assert.doesNotMatch(section, /map-directions-link/);
  assert.doesNotMatch(section, /<iframe|Sematikus|map-schematic-note/);
});

test('booking and calendar are adjacent on desktop and stacked on narrow screens', () => {
  assert.match(book, /class="booking-layout">[\s\S]*class="availability-card"[\s\S]*id="inquiry-section"/);
  assert.match(html, /@media \(min-width:1024px\) \{\s*\.booking-layout \{grid-template-columns:minmax\(0, 5fr\) minmax\(0, 7fr\)/);
  assert.match(html, /\.booking-layout \{display:grid;min-width:0;/);
});
