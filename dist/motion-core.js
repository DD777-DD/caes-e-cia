/* Movimento progressivo: conteúdo e destinos continuam disponíveis sem JavaScript. */
(() => {
  'use strict';
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  if (!gsap || !ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const registrations = [];
  let enabled = !reduced.matches;
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'motion-toggle';
  toggle.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="pause-mark" d="M9 6v12M15 6v12"/><path class="play-mark" d="m9 6 9 6-9 6Z"/></svg><span></span>';
  document.body.append(toggle);
  document.body.classList.add('motion-ready');

  const syncLabel = () => {
    const label = enabled ? 'Pausar animações' : 'Ativar animações';
    toggle.setAttribute('aria-label', label);
    toggle.setAttribute('title', label);
    toggle.setAttribute('aria-pressed', String(!enabled));
    toggle.querySelector('span').textContent = label;
    document.body.classList.toggle('motion-paused', !enabled);
  };
  const mount = registration => {
    registration.context?.revert();
    registration.context = null;
    if (!enabled) return;
    registration.context = gsap.context(() => {
      const cleanups = [];
      const on = (target, event, handler, options) => {
        target.addEventListener(event, handler, options);
        cleanups.push(() => target.removeEventListener(event, handler, options));
      };
      const ambient = (element, animation, { pauseOnHover = false } = {}) => {
        if (!element) return;
        let visible = false;
        let hovered = false;
        animation.pause();
        const sync = () => visible && !hovered && !document.hidden ? animation.resume() : animation.pause();
        const observer = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          sync();
        }, { rootMargin: '10% 0px', threshold: .02 });
        observer.observe(element);
        cleanups.push(() => observer.disconnect());
        on(document, 'visibilitychange', sync);
        if (pauseOnHover && fine.matches) {
          on(element, 'pointerenter', () => { hovered = true; sync(); });
          on(element, 'pointerleave', () => { hovered = false; sync(); });
        }
      };
      const reveal = (elements, options = {}) => {
        gsap.utils.toArray(elements).forEach(element => {
          // A navegacao por ancora e os saltos de scroll nao podem ocultar conteudo.
          // Mover alguns pixels e seguro; iniciar com opacity:0 nao e.
          const { opacity: _ignoredOpacity, ...safeOptions } = options;
          gsap.from(element, {
            y: 24, duration: .7, ease: 'power3.out', ...safeOptions,
            scrollTrigger: { trigger: element, start: 'top 91%', once: true }
          });
        });
      };
      const magnet = elements => {
        if (!fine.matches) return;
        gsap.utils.toArray(elements).forEach(element => {
          const moveX = gsap.quickTo(element, 'x', { duration: .5, ease: 'power3.out' });
          const moveY = gsap.quickTo(element, 'y', { duration: .5, ease: 'power3.out' });
          on(element, 'pointermove', event => {
            if (event.pointerType === 'touch') return;
            const rect = element.getBoundingClientRect();
            moveX((event.clientX - rect.left - rect.width / 2) * .06);
            moveY((event.clientY - rect.top - rect.height / 2) * .1);
          }, { passive: true });
          const rest = () => { moveX(0); moveY(0); };
          on(element, 'pointerleave', rest);
          on(element, 'blur', rest);
        });
      };
      registration.setup({ gsap, ScrollTrigger, on, ambient, reveal, magnet, cleanups, fine: fine.matches });
      return () => cleanups.reverse().forEach(cleanup => cleanup());
    });
  };
  const sync = () => {
    syncLabel();
    registrations.forEach(mount);
    ScrollTrigger.refresh();
  };
  toggle.addEventListener('click', () => { enabled = !enabled; sync(); });
  reduced.addEventListener('change', () => { enabled = !reduced.matches; sync(); });
  syncLabel();

  const ambientObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.target.classList.toggle('is-in-view', entry.isIntersecting));
  }, { rootMargin: '10% 0px' });
  document.querySelectorAll('.location-marquee, .portal-brand-stage, .local-logo-stage').forEach(element => ambientObserver.observe(element));
  document.addEventListener('visibilitychange', () => document.body.classList.toggle('tab-hidden', document.hidden));
  window.CaesMotion = {
    register(setup) {
      const registration = { setup, context: null };
      registrations.push(registration);
      mount(registration);
    }
  };
  const progress = document.createElement('span');
  progress.className = 'motion-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.append(progress);
  window.CaesMotion.register(({ gsap }) => {
    gsap.fromTo(progress, { scaleX: 0 }, {
      scaleX: 1, transformOrigin: 'left center', ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: .3 }
    });
  });
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
})();
