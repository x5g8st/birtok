import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = f => readFileSync(new URL('../'+f,import.meta.url),'utf8');

test('each localized estate page has the same decorative footer and keeps cookie settings',()=>{
  for(const name of ['index.html','koncepcio.html','concept.html','konzept.html']){
    const s=read(name), f=s.split('<footer class="estate-footer">')[1].split('</footer>')[0];
    assert.match(s,/href="footer-design\.css\?v=1"/,name);
    assert.match(f,/id="szasz-cookie-settings"/,name);
    assert.match(f,/logo_full_white\.svg/,name);
    if(name==='index.html') for(const id of ['impresszum','aszf','adatkezeles','cookie','kamerak','hazirend']) assert.match(f,new RegExp('href="#'+id+'"'));
  }
  const css=read('footer-design.css');
  assert.match(css,/footer\.estate-footer::before\s*\{[^}]*pointer-events: none/);
  assert.match(css,/forced-colors: active/);
  assert.doesNotMatch(css,/url\(|@import|\bheight:.*v[hp]/);
});
