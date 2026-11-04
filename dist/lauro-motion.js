/* Camada de movimento orgânico da Unidade de Lauro. Complementa as interações existentes. */
(() => {
  'use strict';
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  if (!gsap || !ScrollTrigger || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gsap.registerPlugin(ScrollTrigger);

  const progress = document.createElement('span');
  progress.className = 'motion-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.append(progress);

  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.set(progress, { scaleX: 0, transformOrigin: 'left center' });
    gsap.to(progress, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: .35 }
    });

    gsap.from('.hero-copy > :not(.actions)', {
      y: 38,
      opacity: 0,
      duration: .9,
      stagger: .075,
      ease: 'power3.out'
    });

    gsap.to('.hero-art', {
      yPercent: 8,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.15 }
    });

    gsap.from('.care-strip span', {
      y: 24,
      opacity: 0,
      duration: .7,
      stagger: .08,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.care-strip', start: 'top 92%', once: true }
    });

    document.querySelectorAll('.service').forEach((card, index) => {
      const art = card.querySelector('.service-illustration');
      if (!art) return;
      gsap.fromTo(art, { scale: .82, rotation: index === 1 ? -5 : 5 }, {
        scale: 1.06,
        rotation: 0,
        ease: 'none',
        scrollTrigger: { trigger: card, start: 'top 92%', end: 'center 55%', scrub: .75 }
      });
    });

    gsap.fromTo('.talk-art', { xPercent: -5 }, {
      xPercent: 4,
      ease: 'none',
      scrollTrigger: { trigger: '.relationship', start: 'top bottom', end: 'bottom top', scrub: 1.2 }
    });

    gsap.fromTo('.big-pin', { scale: .78, y: 24 }, {
      scale: 1.06,
      y: -8,
      ease: 'none',
      scrollTrigger: { trigger: '.location-art', start: 'top 90%', end: 'bottom 35%', scrub: .8 }
    });

    const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (finePointer) {
      document.querySelectorAll('.button').forEach(button => {
        button.addEventListener('pointermove', event => {
          const rect = button.getBoundingClientRect();
          const x = (event.clientX - rect.left - rect.width / 2) * .08;
          const y = (event.clientY - rect.top - rect.height / 2) * .12;
          gsap.to(button, { x, y, duration: .35, ease: 'power3.out', overwrite: 'auto' });
        }, { passive: true });
        button.addEventListener('pointerleave', () => {
          gsap.to(button, { x: 0, y: 0, duration: .6, ease: 'elastic.out(1,.45)', overwrite: 'auto' });
        });
      });
    }

    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      gsap.set('.hero-copy > *, .hero-art, .care-strip span, .service-illustration, .talk-art, .big-pin, .button', { clearProps: 'transform,opacity' });
    };
  });
})();
