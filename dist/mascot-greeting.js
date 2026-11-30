/* Uma pequena cena de boas-vindas: mascotes conversam sem alterar a marca original. */
window.CaesMotion?.register(({ gsap, on, fine }) => {
  const stage = document.querySelector('.portal-brand-stage, .hero-art, .local-logo-stage');
  if (!stage) return;
  const speech = (name, words) => {
    const existing = stage.querySelector(`.mascot-speech-${name}`);
    if (existing) return existing;
    const bubble = document.createElement('span');
    bubble.className = `mascot-speech mascot-speech-${name}`;
    bubble.setAttribute('aria-hidden', 'true');
    bubble.textContent = words;
    stage.append(bubble);
    return bubble;
  };
  const cat = speech('cat', 'Miau! Chegou visita.');
  const dog = speech('dog', 'Au! Que bom te ver.');

  const greeting = gsap.timeline({ delay: 1.08, paused: true });
  greeting
    .fromTo(cat, { autoAlpha: 0, y: 18, scale: .84, rotation: -6 }, {
      autoAlpha: 1, y: 0, scale: 1, rotation: -3,
      duration: .46, ease: 'back.out(1.6)'
    }, 0)
    .to(cat, { autoAlpha: 0, y: -12, duration: .35, ease: 'power2.inOut' }, 1.22)
    .fromTo(dog, { autoAlpha: 0, y: 18, scale: .84, rotation: 5 }, {
      autoAlpha: 1, y: 0, scale: 1, rotation: 2,
      duration: .48, ease: 'back.out(1.6)'
    }, 1.03)
    .to(dog, { autoAlpha: 0, y: -12, duration: .4, ease: 'power2.inOut' }, 2.45);
  greeting.play();

  // A conversa pode ser revista no desktop, sem prender o visitante numa abertura.
  if (fine) on(stage, 'pointerenter', () => {
    if (greeting.progress() === 1) greeting.restart();
  });
});
