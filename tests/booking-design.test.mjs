import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('Apps Script form embeds the same tokens as the main website', () => {
  const page = read('google-apps-script/Booking.html');
  assert.equal(page.match(/<style id="szasz-shared-design">\n([\s\S]*?)<\/style>/)?.[1], read('site-design.css'));
  assert.match(page, /background:var\(--forest\)/);
  assert.match(page, /accent-color:var\(--gold\)/);
  assert.match(page, /select option \{ background:var\(--forest-dk\)/);
});
