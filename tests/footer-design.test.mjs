import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = f => readFileSync(new URL('../'+f,import.meta.url),'utf8');

test('each localized estate page has the same decorative footer and keeps cookie settings',()=>{
  for(const name of ['index.html','koncepcio.html','concept.html','konzept.html']){
    const s=read(name), f=s.split('<footer class="estate-footer">')[1].split('</footer>')[0];
    assert.ok(s.includes('href="footer-design.css?v='+(name==='index.html'?'3':'2')+'"'),name);
    assert.match(f,/id="szasz-cookie-settings"/,name);
    assert.match(f,/logo_full_white\.svg/,name);
    if(name==='index.html') for(const id of ['impresszum','aszf','adatkezeles','cookie','kamerak','hazirend']) assert.match(f,new RegExp('href="#'+id+'"'));
  }
  const css=read('footer-design.css');
  assert.match(css,/footer\.estate-footer::before\s*\{[^}]*pointer-events: none/);
  assert.match(css,/forced-colors: active/);
  assert.doesNotMatch(css,/url\(|@import|\bheight:.*v[hp]/);
});

test('footer menu marks are decorative, compact, and support high contrast',()=>{
  const css=read('footer-design.css');
  assert.match(css,/:is\(\.footer-col li, \.compliance-links\) > :is\(a, button\.szasz-privacy-link\)::before\s*\{[^}]*content: ""[^}]*var\(--gold-lt\)[^}]*rotate\(45deg\)[^}]*pointer-events: none/);
  assert.match(css,/border-color: LinkText/);
  assert.doesNotMatch(css,/footer[^{}]*\.footer-contact[^{}]*::before/);
});

test('the legal links and the cookie settings are nested under the Legal column',()=>{
  const footer=read('index.html').split('<footer class="estate-footer">')[1].split('</footer>')[0];
  const legal=footer.split('data-t="footer-jogi"')[1].split('</div>')[0];
  const row=legal.split('<nav class="compliance-links"')[1]?.split('</nav>')[0];
  assert.ok(row);
  assert.equal((row.match(/<a href="#/g)||[]).length,6);
  assert.equal((footer.match(/id="szasz-cookie-settings"/g)||[]).length,1);
  assert.match(row,/id="szasz-cookie-settings"/);
});

test('the cookie control shares the legal links type scale, height and marker',()=>{
  const s=read('index.html'), css=read('footer-design.css');
  assert.match(s,/footer \.compliance-links a,footer \.compliance-links button\.szasz-privacy-link\{[^}]*min-height:var\(--szasz-control-height\)[^}]*font-size:clamp\([^}]*line-height:1\.35[^}]*text-transform:none/);
  assert.match(css,/\.compliance-links > :is\(a, button\.szasz-privacy-link\)::before/);
});
