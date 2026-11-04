/* Verifica o ciclo de acessibilidade do controlador, sem dependências de navegador. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('dist/motion-core.js', 'utf8');

function harness(initiallyReduced) {
  const classes = new Set();
  const elements = [];
  const makeElement = () => ({
    attributes: {}, events: {}, child: { textContent: '' },
    setAttribute(key, value) { this.attributes[key] = value; },
    querySelector() { return this.child; },
    addEventListener(event, handler) { this.events[event] = handler; }
  });
  const media = {
    matches: initiallyReduced,
    addEventListener(event, handler) { this.handler = handler; },
    change(matches) { this.matches = matches; this.handler(); }
  };
  const counts = { effects: 0, cleanups: 0, animations: 0, refreshes: 0 };
  const gsap = {
    registerPlugin() {},
    context(setup) {
      const cleanup = setup();
      return { revert() { cleanup?.(); } };
    },
    fromTo() { counts.animations++; }
  };
  const document = {
    hidden: false,
    body: {
      append(element) { elements.push(element); },
      classList: {
        add(name) { classes.add(name); },
        toggle(name, active) { active ? classes.add(name) : classes.delete(name); }
      }
    },
    createElement: makeElement,
    querySelectorAll() { return []; },
    addEventListener() {}
  };
  const window = { gsap, ScrollTrigger: { refresh() { counts.refreshes++; } } };
  vm.runInNewContext(source, {
    window, document,
    matchMedia(query) { return query.includes('prefers-reduced-motion') ? media : { matches: false }; },
    IntersectionObserver: class { observe() {} disconnect() {} }
  });
  window.CaesMotion.register(() => {
    counts.effects++;
    return undefined;
  });
  window.CaesMotion.register(({ cleanups }) => cleanups.push(() => counts.cleanups++));
  return { counts, media, classes, toggle: elements[0] };
}

const reduced = harness(true);
assert.equal(reduced.counts.effects, 0, 'A preferência reduzida deve impedir a montagem de efeitos.');
assert.equal(reduced.counts.animations, 0, 'A preferência reduzida deve impedir até o indicador de progresso.');
assert.ok(reduced.classes.has('motion-paused'));
assert.equal(reduced.toggle.attributes['aria-label'], 'Ativar animações');
reduced.media.change(false);
assert.equal(reduced.counts.effects, 1, 'A mudança de preferência deve montar os efeitos.');
reduced.toggle.events.click();
assert.equal(reduced.counts.cleanups, 1, 'Pausar deve executar a limpeza de observadores e listeners.');
assert.equal(reduced.toggle.attributes['aria-pressed'], 'true');
reduced.toggle.events.click();
assert.equal(reduced.counts.effects, 2, 'Retomar deve criar exatamente uma nova montagem.');
reduced.media.change(true);
assert.equal(reduced.counts.cleanups, 2, 'Ativar redução no sistema deve limpar os efeitos em execução.');
assert.ok(reduced.classes.has('motion-paused'));

const regular = harness(false);
assert.equal(regular.counts.effects, 1);
assert.equal(regular.toggle.attributes['aria-label'], 'Pausar animações');
regular.toggle.events.click();
assert.equal(regular.counts.cleanups, 1);
assert.ok(regular.classes.has('motion-paused'));
console.log('PASS: reduced motion at load; system changes; manual pause; cleanup; single remount; accessible labels.');
