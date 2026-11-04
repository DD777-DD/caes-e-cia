/* Movimento editorial da Unidade de Simões Filho. O conteúdo permanece funcional sem JavaScript. */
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

  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.set(progress, { scaleX: 0, transformOrigin: 'left center' });
    gsap.to(progress, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: .35 }
    });
    const heroCopy = [
      '.unit-hero .eyebrow',
      '.unit-hero .hero-brand',
      '.unit-hero h1',
      '.unit-hero .lead',
      '.unit-hero .actions'
    ];

    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .from('.header', { y: -26, opacity: 0, duration: .75 })
      .from(heroCopy, { y: 42, opacity: 0, duration: .85, stagger: .09 }, '-=.45')
      .from('.local-logo-stage', { x: 52, scale: .88, rotation: 4, opacity: 0, duration: 1.15 }, '-=.9')
      .from('.local-badge', { scale: .65, rotation: -18, opacity: 0, duration: .8 }, '-=.55');

    const logo = document.querySelector('.local-logo-stage img');
    if (logo) {
      let visible = false;
      const float = gsap.to(logo, {
        y: -12,
        rotation: 1.8,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        paused: true
      });
      const syncFloat = () => visible && !document.hidden ? float.play() : float.pause();
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        syncFloat();
      }, { rootMargin: '15% 0px', threshold: .05 });
      observer.observe(logo);
      document.addEventListener('visibilitychange', syncFloat);
    }

    gsap.to('.local-logo-stage', {
      yPercent: 9,
      ease: 'none',
      scrollTrigger: { trigger: '.unit-hero', start: 'top top', end: 'bottom top', scrub: 1.1 }
    });

    gsap.from('.unit-story-grid > div:first-child', {
      x: -64, opacity: 0, duration: 1,
      scrollTrigger: { trigger: '.unit-story', start: 'top 78%', once: true }
    });
    gsap.from('.unit-story-grid > div:last-child', {
      x: 64, opacity: 0, duration: 1, delay: .08,
      scrollTrigger: { trigger: '.unit-story', start: 'top 78%', once: true }
    });

    gsap.from('.unit-facts .section-top > *', {
      y: 45, opacity: 0, duration: .9, stagger: .12,
      scrollTrigger: { trigger: '.unit-facts', start: 'top 76%', once: true }
    });
    gsap.from('.facts-grid article', {
      y: 76, scale: .9, opacity: 0, rotation: index => index === 1 ? 0 : index ? 2 : -2,
      duration: 1.05, stagger: .14, ease: 'power3.out',
      scrollTrigger: { trigger: '.facts-grid', start: 'top 82%', once: true }
    });

    gsap.from('.local-contact-grid > div:first-child', {
      x: -58, opacity: 0, duration: 1,
      scrollTrigger: { trigger: '.local-contact', start: 'top 78%', once: true }
    });
    gsap.from('.contact-panel', {
      x: 62, y: 28, rotation: 2.5, opacity: 0, duration: 1.1, ease: 'power3.out',
      scrollTrigger: { trigger: '.local-contact', start: 'top 78%', once: true }
    });

    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      document.querySelectorAll('.facts-grid article').forEach(card => {
        card.addEventListener('pointermove', event => {
          const rect = card.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - .5;
          const y = (event.clientY - rect.top) / rect.height - .5;
          gsap.to(card, { rotationY: x * 3.5, rotationX: -y * 3.5, y: -5, transformPerspective: 900, duration: .45, ease: 'power3.out', overwrite: 'auto' });
        }, { passive: true });
        card.addEventListener('pointerleave', () => {
          gsap.to(card, { rotationY: 0, rotationX: 0, y: 0, duration: .65, ease: 'power3.out', overwrite: 'auto' });
        });
      });
    }

    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  });
})();
