document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Custom cursor (desktop only)
  const cursor = document.querySelector('[data-cursor]');
  if (cursor && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    window.addEventListener('mousemove', (e) => {
      cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    });
  }

  // Header background on scroll
  const header = document.querySelector('[data-header]');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    });
  }

  // Smooth scroll (Lenis) — skip entirely if reduced motion is requested
  let lenis = null;
  if (!prefersReducedMotion && window.Lenis) {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenis.on('scroll', () => window.ScrollTrigger && window.ScrollTrigger.update());
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  function initHeroMotion() {
    const title = document.querySelector('.hero__title');
    if (!title || !window.Splitting) return;

    Splitting({ target: title, by: 'chars' });

    if (prefersReducedMotion || !window.gsap) return;

    gsap.from(title.querySelectorAll('.char'), {
      yPercent: 100,
      opacity: 0,
      duration: 0.6,
      ease: 'power3.out',
      stagger: 0.02,
      delay: 0.2,
    });
    gsap.from('.hero__subtitle, .hero__cta', {
      y: 20,
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out',
      delay: 0.8,
      stagger: 0.1,
    });
    gsap.to('.hero__scroll-cue span', {
      y: 10,
      opacity: 0.3,
      duration: 0.9,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
    });
  }

  function initServiceReveal() {
    if (prefersReducedMotion || !window.gsap || !window.ScrollTrigger) return;
    gsap.from('.service-card', {
      y: 30,
      opacity: 0,
      duration: 0.5,
      ease: 'power2.out',
      stagger: 0.12,
      scrollTrigger: {
        trigger: '.services__grid',
        start: 'top 80%',
      },
    });
  }

  // INIT:FUNCTIONS

  initHeroMotion();
  initServiceReveal();

  // INIT:CALLS
});
