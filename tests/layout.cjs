/* Contratos de regressao para os erros visuais reportados no Caji. */
const assert = require('node:assert/strict');
const fs = require('node:fs');

const css = fs.readFileSync('dist/refinement.css', 'utf8');
const motion = fs.readFileSync('dist/lauro-motion.js', 'utf8');
const core = fs.readFileSync('dist/motion-core.js', 'utf8');
const caji = fs.readFileSync('dist/caji/index.html', 'utf8');
const portal = fs.readFileSync('dist/index.html', 'utf8');
const simoes = fs.readFileSync('dist/simoes-filho/index.html', 'utf8');

assert.match(css, /\.services \.section-top\{[^}]*position:sticky/,
  'Somente o texto de apresentacao deve acompanhar o scroll em telas grandes.');
assert.doesNotMatch(css, /\.motion-ready:not\(\.motion-paused\) \.service/,
  'Os cartoes nao podem ser fixados/empilhados pelo CSS.');
assert.doesNotMatch(motion, /pinSpacing|\bpin:\s*true|cards\.slice|gsap\.to\(card,/,
  'ScrollTrigger nao deve fixar ou tornar transparentes os cartoes.');
assert.doesNotMatch(motion, /reveal\(['"]\.service['"]/,
  'Cartoes de servico devem ser visiveis sem depender de gatilhos de revelacao.');
assert.doesNotMatch(core, /y:\s*32,\s*opacity:\s*0/,
  'Navegacao por ancora nao deve deixar secoes ocultas.');
assert.match(caji, /href="#cuidados"/);
assert.match(caji, /id="cuidados"/);
assert.match(caji, /refinement\.css\?v=5/,
  'A nova versao dos estilos deve invalidar o cache antigo.');
for (const html of [portal, caji, simoes]) {
  assert.match(html, /mascot-greeting\.js\?v=1/,
    'Todas as entradas devem disponibilizar a saudacao cinematografica.');
}
assert.match(portal, /mascot-speech-cat/);
assert.match(caji, /mascot-speech-dog/);
assert.match(css, /@media\(prefers-reduced-motion:reduce\)/,
  'A experiencia deve respeitar preferencias de movimento reduzido.');
for (const name of ['fachada-caji.webp', 'racoes-caji.webp', 'interior-caji.webp']) {
  assert.ok(fs.statSync(`dist/assets/${name}`).size > 10_000,
    `A fotografia ${name} deve existir em formato otimizado.`);
  assert.match(caji, new RegExp(name.replace('.', '\\.')),
    `A fotografia ${name} deve estar integrada a pagina do Caji.`);
}
assert.doesNotMatch(caji, /PROMOÇÃO|R\$\s*12,00/,
  'Material promocional da foto nao deve ser apresentado como preco atual.');
console.log('PASS: cartoes sem empilhamento, texto legivel, ancoras e cache atualizado.');
