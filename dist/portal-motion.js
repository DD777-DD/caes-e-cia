/* O portal introduz a marca e conduz a escolha da unidade. */
window.CaesMotion?.register(({ gsap, reveal, ambient, magnet }) => {
  gsap.from('.portal-copy > *', { y: 30, opacity: 0, duration: .95, stagger: .1, ease: 'power3.out' });
  gsap.from('.portal-brand-stage img', { scale: .8, opacity: 0, duration: 1.2, delay: .15, ease: 'power3.out' });
  const figure = document.querySelector('.portal-brand-stage');
  if (figure) {
    ambient(figure, gsap.to(figure.querySelector('img'), {
      y: -10, rotation: 1, duration: 3.8, repeat: -1, yoyo: true, ease: 'sine.inOut'
    }));
  }
  reveal('.unit-intro > *, .unit-card', { y: 40, duration: 1 });
  magnet('.portal-copy .button');
});
