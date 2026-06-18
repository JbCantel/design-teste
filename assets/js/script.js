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

  function initBeforeAfter() {
    const compare = document.querySelector('[data-compare]');
    const wrap = document.querySelector('[data-compare-before-wrap]');
    const handle = document.querySelector('[data-compare-handle]');
    if (!compare || !wrap || !handle) return;

    let dragging = false;

    function setPosition(clientX) {
      const rect = compare.getBoundingClientRect();
      let percent = ((clientX - rect.left) / rect.width) * 100;
      percent = Math.max(0, Math.min(100, percent));
      wrap.style.width = `${percent}%`;
      handle.style.left = `${percent}%`;
    }

    handle.addEventListener('pointerdown', () => { dragging = true; });
    window.addEventListener('pointerup', () => { dragging = false; });
    window.addEventListener('pointermove', (e) => {
      if (dragging) setPosition(e.clientX);
    });
    compare.addEventListener('click', (e) => setPosition(e.clientX));
  }

  function initCounters() {
    const stats = document.querySelectorAll('[data-count-to]');
    if (!stats.length) return;

    function animateCount(el) {
      const target = parseInt(el.dataset.countTo, 10);
      if (prefersReducedMotion || !window.gsap) {
        el.textContent = target;
        return;
      }
      gsap.to(el, {
        textContent: target,
        duration: 1.2,
        ease: 'power1.out',
        snap: { textContent: 1 },
      });
    }

    if (!window.ScrollTrigger) {
      stats.forEach(animateCount);
      return;
    }
    stats.forEach((el) => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        once: true,
        onEnter: () => animateCount(el),
      });
    });
  }

  function initTestimonials() {
    if (!window.Swiper || !document.querySelector('.testimonials-swiper')) return;
    new Swiper('.testimonials-swiper', {
      slidesPerView: 1,
      spaceBetween: 24,
      pagination: { el: '.swiper-pagination', clickable: true },
      breakpoints: {
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      },
    });
  }

  function initMagneticButton() {
    const btn = document.querySelector('[data-magnetic]');
    if (!btn || prefersReducedMotion || !window.gsap) return;

    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(btn, { x: x * 0.3, y: y * 0.3, duration: 0.3, ease: 'power2.out' });
    });
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.4, ease: 'power2.out' });
    });
  }

  function initContactForm() {
    const form = document.querySelector('[data-contact-form]');
    const feedback = document.querySelector('[data-form-feedback]');
    if (!form || !feedback) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        feedback.textContent = 'Preencha todos os campos obrigatórios.';
        return;
      }
      feedback.textContent = 'Lorem ipsum — formulário de teste, nenhum dado foi enviado.';
      form.reset();
    });
  }

  // INIT:FUNCTIONS

  initHeroMotion();
  initServiceReveal();
  initBeforeAfter();
  initCounters();
  initTestimonials();
  initMagneticButton();
  initContactForm();

  // INIT:CALLS
});
