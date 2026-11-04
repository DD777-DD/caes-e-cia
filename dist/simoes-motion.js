/* Simões Filho: revelações editoriais, profundidade e informação em destaque. */
window.CaesMotion?.register(({ gsap, on, ambient, reveal, magnet, fine }) => {
  gsap.from('.unit-hero-grid > div:first-child > *', {
    y: 34, opacity: 0, duration: .95, stagger: .09, ease: 'power3.out'
  });
  gsap.from('.local-logo-stage img', { scale: .8, opacity: 0, duration: 1.2, delay: .15, ease: 'power3.out' });
  gsap.from('.local-badge', { y: 24, opacity: 0, duration: .9, delay: .6, ease: 'power3.out' });
  gsap.to('.local-logo-stage', {
    yPercent: 10, opacity: .35, ease: 'none',
    scrollTrigger: { trigger: '.local-logo-stage', start: 'center 30%', end: 'bottom top', scrub: .9 }
  });
  const stage = document.querySelector('.local-logo-stage');
  if (stage) {
    ambient(stage, gsap.to(stage.querySelector('img'), {
      y: -9, rotation: 1.2, duration: 3.5, repeat: -1, yoyo: true, ease: 'sine.inOut'
    }));
  }
  reveal('.unit-story-grid > div, .unit-facts .section-top > *, .local-contact-grid > div');
  gsap.utils.toArray('.facts-grid article').forEach((card, index) => {
    gsap.from(card, {
      y: index === 0 ? 48 : 32, opacity: 0, scale: .96, duration: 1.1, ease: 'power3.out',
      scrollTrigger: { trigger: card, start: 'top 90%', once: true }
    });
    gsap.fromTo(card.querySelector('svg'), { scale: .8, rotation: -5 }, {
      scale: 1, rotation: 0, ease: 'none',
      scrollTrigger: { trigger: card, start: 'top 95%', end: 'center 55%', scrub: .6 }
    });
    if (!fine) return;
    const tiltX = gsap.quickTo(card, 'rotationX', { duration: .6, ease: 'power3.out' });
    const tiltY = gsap.quickTo(card, 'rotationY', { duration: .6, ease: 'power3.out' });
    gsap.set(card, { transformPerspective: 1200 });
    on(card, 'pointermove', event => {
      if (event.pointerType === 'touch') return;
      const rect = card.getBoundingClientRect();
      tiltX(-((event.clientY - rect.top) / rect.height - .5) * 3);
      tiltY(((event.clientX - rect.left) / rect.width - .5) * 3);
    }, { passive: true });
    const rest = () => { tiltX(0); tiltY(0); };
    on(card, 'pointerleave', rest);
    on(card, 'focusout', rest);
  });
  magnet('.button');
});
