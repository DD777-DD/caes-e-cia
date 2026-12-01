const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const read = file => fs.readFileSync(file, 'utf8');
const portal = read('dist/index.html');
const caji = read('dist/caji/index.html');
const simoes = read('dist/simoes-filho/index.html');
const campaign = read('dist/december-campaign.js');
const css = read('dist/december-campaign.css');
const app = read('dist/app.js');

const common = ['oferta_dominium', 'oferta_banho', 'oferta_consulta'];
for (const key of common) {
  assert.match(caji, new RegExp(`data-wa="${key}"`));
  assert.match(simoes, new RegExp(`data-wa="${key}"`));
  assert.match(app, new RegExp(`${key}:`), `Mensagem de WhatsApp para ${key}`);
}
for (const key of ['oferta_finotrato10', 'oferta_finotrato15']) {
  assert.doesNotMatch(caji, new RegExp(`data-wa="${key}"`),
    'Oferta Finotrato não pode ser exibida na unidade do Caji.');
  assert.match(simoes, new RegExp(`data-wa="${key}"`));
  assert.match(app, new RegExp(`${key}:`));
}
for (const [name, html] of [['portal', portal], ['caji', caji], ['simoes', simoes]]) {
  assert.match(html, /december-campaign\.js\?v=1/);
  assert.match(html, /december-campaign\.css\?v=1/);
  assert.match(html, name === 'portal' ? /id="destaques-dezembro"/ : /id="ofertas-dezembro"/);
}
assert.ok(caji.indexOf('id="ofertas-dezembro"') < caji.indexOf('id="conheca"'));
assert.ok(simoes.indexOf('id="ofertas-dezembro"') < simoes.indexOf('id="conheca"'));
assert.match(css, /\.december-offers,\.december-home,\.december-promo-link\{display:none!important\}/);
assert.ok(fs.statSync('dist/assets/ofertas-dezembro-2026.png').size > 100_000);

const prices = [
  ['Finotrato Prime · 10 kg', 'R$ 125,00'],
  ['Finotrato Prime · 15 kg', 'R$ 199,90'],
  ['Dominium Premium', 'R$ 89,90'],
  ['Consulta veterinária', 'R$ 100,00'],
];
for (const [label, price] of prices) {
  assert.ok(simoes.includes(label) && simoes.includes(price), `${label}: ${price}`);
}
assert.ok(caji.includes('Hidratação e escovação dental grátis'));
assert.ok(simoes.includes('Hidratação e escovação dental grátis'));

function liveAt(dateISOString) {
  let enabled = false;
  class MockDate extends Date {
    constructor(...args) { super(...(args.length ? args : [dateISOString])); }
  }
  vm.runInNewContext(campaign, {
    Intl, Date: MockDate,
    document: {documentElement: {classList: {add(name) {
      assert.equal(name, 'december-2026-live'); enabled = true;
    }}}}
  });
  return enabled;
}
assert.equal(liveAt('2026-12-01T02:59:59Z'), false, 'Antes da meia-noite em Salvador, não deve exibir.');
assert.equal(liveAt('2026-12-01T03:00:00Z'), true, 'À meia-noite de 1º de dezembro, deve exibir.');
assert.equal(liveAt('2027-01-01T02:59:59Z'), true, 'Até o fim do dia 31 de dezembro, deve exibir.');
assert.equal(liveAt('2027-01-01T03:00:00Z'), false, 'Em janeiro, deve ocultar automaticamente.');

console.log('PASS: cinco ofertas, separação por unidade, WhatsApp e validade em dezembro no fuso da Bahia.');
