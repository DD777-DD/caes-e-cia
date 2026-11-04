/* Lauro: serviços em camadas, faixa contínua e movimento orgânico da marca. */
window.CaesMotion?.register(({ gsap, ScrollTrigger, ambient, reveal, magnet, cleanups }) => {
  const compact = matchMedia('(max-width: 850px)').matches;
  gsap.from('.hero-copy > *', { y: 30, opacity: 0, duration: .9, stagger: .085, ease: 'power3.out' });
  gsap.from('.logo-stage', { scale: .84, opacity: 0, duration: 1.2, ease: 'power3.out', delay: .15 });
  gsap.from('.art-caption', { y: 20, opacity: 0, duration: .9, delay: .65, ease: 'power3.out' });
  gsap.to('.hero-art', {
    yPercent: compact ? 4 : 12, opacity: .35, ease: 'none',
    scrollTrigger: { trigger: '.hero-art', start: 'center 35%', end: 'bottom top', scrub: .8 }
  });
  const hero = document.querySelector('.hero-art');
  if (hero) {
    ambient(hero, gsap.timeline({ repeat: -1, yoyo: true })
      .to('.hero-logo', { y: -8, rotation: 3.5, duration: 3.8, ease: 'sine.inOut' }, 0)
      .to('.paw-one', { y: -9, rotation: 30, duration: 3, ease: 'sine.inOut' }, 0)
      .to('.paw-two', { y: 6, rotation: -18, duration: 3.4, ease: 'sine.inOut' }, 0));
    ambient(hero, gsap.timeline({ repeat: -1 })
      .to('.orbit-one', { rotation: 369, duration: 32, ease: 'none' }, 0)
      .to('.orbit-two', { rotation: -373, duration: 38, ease: 'none' }, 0));
  }
  const careTrack = document.querySelector('.care-strip .wrap');
  if (careTrack) {
    const originals = [...careTrack.children];
    const group = document.createElement('div');
    group.className = 'care-strip-group';
    originals.forEach(item => group.append(item));
    const duplicate = group.cloneNode(true);
    duplicate.setAttribute('aria-hidden', 'true');
    careTrack.append(group, duplicate);
    careTrack.classList.add('is-ticker');
    const ticker = gsap.to(careTrack, { xPercent: -50, duration: 28, repeat: -1, ease: 'none' });
    ambient(careTrack.closest('.care-strip'), ticker, { pauseOnHover: true });
    cleanups.push(() => {
      careTrack.replaceChildren(...originals);
      careTrack.classList.remove('is-ticker');
    });
  }

  reveal('.about-grid > div, .services .section-top > *, .relationship-grid > div:last-child, .location-copy, .address-card, .final-section .wrap');
  reveal('.service', { y: 48, duration: 1, scale: .97 });
  gsap.utils.toArray('.service').forEach((card, index) => {
    gsap.fromTo(card.querySelector('.service-illustration'), { scale: .8, rotation: index === 1 ? -6 : 6 }, {
      scale: 1, rotation: 0, ease: 'none',
      scrollTrigger: { trigger: card, start: 'top 95%', end: 'top 45%', scrub: .6 }
    });
  });
  const stacking = gsap.matchMedia();
  stacking.add('(min-width: 1024px) and (min-height: 650px)', () => {
    const grid = document.querySelector('.services-grid');
    const title = document.querySelector('.services .section-top');
    ScrollTrigger.create({
      trigger: title, start: 'top 150px',
      end: () => `+=${Math.max(0, grid.offsetHeight - title.offsetHeight - 48)}`,
      pin: true, pinSpacing: false, invalidateOnRefresh: true
    });
    const cards = gsap.utils.toArray('.service');
    cards.slice(0, -1).forEach((card, index) => {
      gsap.to(card, {
        scale: .94, opacity: .35, transformOrigin: 'center top', ease: 'none',
        scrollTrigger: { trigger: cards[index + 1], start: 'top 70%', end: 'top 185px', scrub: .6 }
      });
    });
  });
  cleanups.push(() => stacking.revert());

  const talk = document.querySelector('.talk-art');
  if (talk) {
    reveal(talk, { y: 40, scale: .88, duration: 1.1 });
    ambient(talk, gsap.timeline({ repeat: -1, yoyo: true })
      .to('.bubble-main', { y: -8, rotation: -6, duration: 3.2, ease: 'sine.inOut' }, 0)
      .to('.bubble-small', { y: 5, rotation: 7, duration: 2.8, ease: 'sine.inOut' }, 0));
  }
  gsap.fromTo('.big-pin', { y: 20, scale: .8 }, {
    y: -6, scale: 1, ease: 'none',
    scrollTrigger: { trigger: '.location-art', start: 'top 95%', end: 'bottom 45%', scrub: .6 }
  });
  magnet('.button');
});
