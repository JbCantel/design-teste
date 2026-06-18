# Landing Page Estética Automotiva (Teste Visual) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single static landing page (`index.html` + `assets/css/style.css` + `assets/js/script.js`) that demonstrates a premium, white-based automotive-detailing aesthetic with black/red accents, lorem ipsum content, and GSAP/Lenis/Swiper/Splitting motion details — no backend, no LGPD pages, no real form submission.

**Architecture:** One HTML page with 8 stacked sections (hero, marquee+services, before/after gallery, differentiators, testimonials, final CTA, contact, footer) plus a floating WhatsApp button. One CSS file (variables + per-section blocks appended in page order). One JS file (Lenis smooth scroll + a registry of `init*()` functions called once on `DOMContentLoaded`). All animation/carousel libraries loaded via CDN `<script>`/`<link>` tags — no build step, no npm.

**Tech Stack:** HTML5, CSS3 (custom properties, `clip-path`, `clamp()`), vanilla ES6+ JS, GSAP 3.12.5 + ScrollTrigger, Lenis 1.1.13, Swiper 11, Splitting.js 1.0.6 — all via CDN.

## Global Constraints

- Palette: `--color-white: #FAFAFA`, `--color-white-pure: #FFFFFF`, `--color-black: #0A0A0A`, `--color-red: #E10600`. Red is used only for accents (CTAs, icons, borders, hover) — never as a large background fill.
- Typography: Oswald (display/headlines) + Inter (body) via Google Fonts — exactly these two families.
- No backend, no PHP, no `.env`, no real form submission, no LGPD/cookie banner, no "obrigado" page — this is a visual test only.
- All imagery via Unsplash URLs (no local image downloads).
- Must respect `prefers-reduced-motion: reduce` — disable scroll-driven/parallax animation and shorten transitions when set.
- Must be responsive at 320px, 768px, 1024px, 1440px (no horizontal scroll, no overlapping text).
- WhatsApp popup uses placeholder number `5511999999999` and message `Olá, vim pelo site`.
- File locations are fixed: `index.html`, `assets/css/style.css`, `assets/js/script.js` at the project root (`design-teste/`).

---

### Task 1: Project scaffold, CDN libraries, design tokens, smooth scroll

**Files:**
- Create: `index.html`
- Create: `assets/css/style.css`
- Create: `assets/js/script.js`

**Interfaces:**
- Produces: HTML anchor comments `<!-- SECTIONS:END -->` (insertion point for every later section, always insert immediately *before* this comment, in page order), `<!-- FOOTER:PLACEHOLDER -->`, `<!-- WHATSAPP:PLACEHOLDER -->`.
- Produces: JS anchor comments `// INIT:FUNCTIONS` (later tasks add `function initX() {...}` above this comment) and `// INIT:CALLS` (later tasks add `initX();` above this comment, inside the `DOMContentLoaded` listener).
- Produces: CSS custom properties (`--color-white`, `--color-white-pure`, `--color-black`, `--color-red`, `--color-gray-200`, `--color-gray-600`, `--font-display`, `--font-body`, `--container-width`, `--space-xs/sm/md/lg/xl`, `--transition-base`) — every later task's CSS uses these instead of hardcoded values.
- Produces: a `.container` utility class (`max-width: var(--container-width); margin-inline: auto; padding-inline: var(--space-sm);`) used by every section.

- [ ] **Step 1: Create `index.html`**

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Estética Automotiva Premium — Teste Visual</title>

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">

  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/splitting@1.0.6/dist/splitting.min.css">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/splitting@1.0.6/dist/splitting-cells.min.css">

  <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
  <div class="cursor-dot" data-cursor></div>

  <header class="site-header" data-header>
    <div class="container site-header__inner">
      <a href="#hero" class="site-header__logo">AUTO<span>LUX</span></a>
      <nav class="site-header__nav">
        <a href="#servicos">Serviços</a>
        <a href="#galeria">Galeria</a>
        <a href="#depoimentos">Depoimentos</a>
        <a href="#contato">Contato</a>
      </nav>
    </div>
  </header>

  <main>
    <!-- SECTIONS:END -->
  </main>

  <!-- FOOTER:PLACEHOLDER -->

  <!-- WHATSAPP:PLACEHOLDER -->

  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
  <script src="https://unpkg.com/lenis@1.1.13/dist/lenis.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/splitting@1.0.6/dist/splitting.min.js"></script>
  <script src="assets/js/script.js"></script>
</body>
</html>
```

- [ ] **Step 2: Create `assets/css/style.css`**

```css
/* ===== TOKENS & RESET ===== */
:root {
  --color-white: #FAFAFA;
  --color-white-pure: #FFFFFF;
  --color-black: #0A0A0A;
  --color-red: #E10600;
  --color-gray-200: #E5E5E5;
  --color-gray-600: #6B6B6B;

  --font-display: 'Oswald', sans-serif;
  --font-body: 'Inter', sans-serif;

  --container-width: 1200px;
  --space-xs: 0.5rem;
  --space-sm: 1rem;
  --space-md: 2rem;
  --space-lg: 4rem;
  --space-xl: 8rem;

  --transition-base: 0.3s ease;
}

* { box-sizing: border-box; }
html { scroll-behavior: auto; }
body {
  margin: 0;
  font-family: var(--font-body);
  color: var(--color-black);
  background: var(--color-white);
  -webkit-font-smoothing: antialiased;
}
h1, h2, h3 {
  font-family: var(--font-display);
  text-transform: uppercase;
  letter-spacing: 0.02em;
  margin: 0;
}
p { margin: 0; line-height: 1.6; }
a { color: inherit; text-decoration: none; }
img { max-width: 100%; display: block; }

.container {
  max-width: var(--container-width);
  margin-inline: auto;
  padding-inline: var(--space-sm);
}

/* ===== CUSTOM CURSOR ===== */
.cursor-dot {
  position: fixed;
  top: 0;
  left: 0;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--color-red);
  pointer-events: none;
  z-index: 9999;
  transform: translate(-50%, -50%);
  transition: transform 0.15s ease, opacity 0.2s ease;
  opacity: 0;
}
@media (hover: hover) and (pointer: fine) {
  .cursor-dot { opacity: 1; }
}

/* ===== HEADER ===== */
.site-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  padding: var(--space-sm) 0;
  transition: background var(--transition-base), padding var(--transition-base);
}
.site-header.is-scrolled {
  background: var(--color-white-pure);
  box-shadow: 0 2px 12px rgba(0,0,0,0.06);
  padding: var(--space-xs) 0;
}
.site-header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.site-header__logo {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.25rem;
  color: var(--color-white-pure);
  letter-spacing: 0.05em;
}
.site-header.is-scrolled .site-header__logo { color: var(--color-black); }
.site-header__logo span { color: var(--color-red); }
.site-header__nav { display: flex; gap: var(--space-md); }
.site-header__nav a {
  color: var(--color-white-pure);
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  position: relative;
  padding-bottom: 4px;
}
.site-header.is-scrolled .site-header__nav a { color: var(--color-black); }
.site-header__nav a::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: 0;
  width: 0;
  height: 2px;
  background: var(--color-red);
  transition: width var(--transition-base);
}
.site-header__nav a:hover::after { width: 100%; }
@media (max-width: 768px) {
  .site-header__nav { display: none; }
}
```

- [ ] **Step 3: Create `assets/js/script.js`**

```js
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

  // INIT:FUNCTIONS

  // INIT:CALLS
});
```

- [ ] **Step 4: Verify scaffold loads cleanly**

Open `index.html` with VS Code Live Server (right-click → "Open with Live Server"). In the browser, open DevTools console.

Expected: page renders solid white with a fixed transparent header showing "AUTOLUX" in white text (invisible against white background is fine for now — hero background isn't built yet). Console shows no errors. Network tab shows GSAP, ScrollTrigger, Lenis, Swiper, Splitting all loaded with 200 status.

- [ ] **Step 5: Commit**

```bash
git add index.html assets/css/style.css assets/js/script.js
git commit -m "feat: scaffold project, CDN libs, design tokens, smooth scroll init"
```

---

### Task 2: Hero section (markup + static styles)

**Files:**
- Modify: `index.html` (insert before `<!-- SECTIONS:END -->`)
- Modify: `assets/css/style.css` (append to end of file)

**Interfaces:**
- Consumes: `.container` utility, color/spacing tokens from Task 1.
- Produces: section `#hero` with class `.hero`, child elements `.hero__bg`, `.hero__overlay`, `.hero__line`, `.hero__content`, `.hero__title` (with `data-splitting`), `.hero__subtitle`, `.hero__cta`, `.hero__scroll-cue` — Task 3 attaches animations to these exact selectors.

- [ ] **Step 1: Insert hero markup into `index.html`**

Insert immediately before `<!-- SECTIONS:END -->`:

```html
    <section id="hero" class="hero">
      <div class="hero__bg" style="background-image: url('https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=1920&auto=format&fit=crop');"></div>
      <div class="hero__overlay"></div>
      <span class="hero__line" aria-hidden="true"></span>
      <div class="container hero__content">
        <h1 class="hero__title" data-splitting>Lorem Ipsum Dolor Sit Amet</h1>
        <p class="hero__subtitle">Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        <a href="#contato" class="btn btn--primary hero__cta">Lorem Ipsum Agora</a>
      </div>
      <div class="hero__scroll-cue" aria-hidden="true">
        <span></span>
      </div>
    </section>

    <!-- SECTIONS:END -->
```

- [ ] **Step 2: Append hero CSS to `assets/css/style.css`**

```css
/* ===== BUTTONS ===== */
.btn {
  display: inline-block;
  padding: 0.9rem 2rem;
  font-family: var(--font-display);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-size: 0.95rem;
  border-radius: 2px;
  transition: transform var(--transition-base), box-shadow var(--transition-base);
}
.btn--primary {
  background: var(--color-red);
  color: var(--color-white-pure);
}
.btn--primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(225, 6, 0, 0.35);
}

/* ===== HERO ===== */
.hero {
  position: relative;
  height: 100vh;
  min-height: 600px;
  display: flex;
  align-items: center;
  overflow: hidden;
}
.hero__bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
}
.hero__overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(10,10,10,0.75) 0%, rgba(10,10,10,0.35) 55%, rgba(10,10,10,0.85) 100%);
}
.hero__line {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 8%;
  width: 2px;
  background: var(--color-red);
  z-index: 1;
}
.hero__content {
  position: relative;
  z-index: 2;
  color: var(--color-white-pure);
  max-width: 700px;
}
.hero__title {
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  line-height: 1.05;
  margin-bottom: var(--space-md);
}
.hero__subtitle {
  font-size: 1.1rem;
  color: var(--color-gray-200);
  margin-bottom: var(--space-md);
  max-width: 520px;
}
.hero__scroll-cue {
  position: absolute;
  bottom: var(--space-md);
  left: 50%;
  transform: translateX(-50%);
  width: 26px;
  height: 42px;
  border: 2px solid var(--color-white-pure);
  border-radius: 14px;
  z-index: 2;
}
.hero__scroll-cue span {
  position: absolute;
  top: 6px;
  left: 50%;
  width: 4px;
  height: 8px;
  background: var(--color-red);
  border-radius: 2px;
  transform: translateX(-50%);
}
@media (max-width: 768px) {
  .hero__line { left: 5%; }
}
```

- [ ] **Step 3: Verify visually**

Refresh the Live Server page. Expected: fullscreen hero with the Unsplash car image, dark gradient overlay, white "Lorem Ipsum Dolor Sit Amet" headline, red vertical line near the left edge, red "Lorem Ipsum Agora" button, and a scroll-cue pill at the bottom center. Header text should now be visible (white) over the dark hero. Resize browser to 320px and 1440px — layout should not overflow horizontally.

- [ ] **Step 4: Commit**

```bash
git add index.html assets/css/style.css
git commit -m "feat: add hero section markup and static styles"
```

---

### Task 3: Hero motion (text reveal, scroll-cue animation, custom cursor activation)

**Files:**
- Modify: `assets/js/script.js` (add function above `// INIT:FUNCTIONS`, add call above `// INIT:CALLS`)

**Interfaces:**
- Consumes: `.hero__title[data-splitting]`, `.hero__scroll-cue`, `prefersReducedMotion` and `cursor` variables already declared in the `DOMContentLoaded` scope from Task 1.
- Produces: `initHeroMotion()` — no later task depends on its internals, only that it runs once on load.

- [ ] **Step 1: Add `initHeroMotion` above `// INIT:FUNCTIONS` in `assets/js/script.js`**

```js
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
```

- [ ] **Step 2: Call it above `// INIT:CALLS`**

```js
  initHeroMotion();
```

- [ ] **Step 3: Verify visually**

Refresh the page. Expected: on load, the hero headline letters animate in from below with a slight stagger, the subtitle/button fade up shortly after, and the scroll-cue dot pulses up and down continuously. Open DevTools → toggle "Emulate CSS prefers-reduced-motion: reduce" (Rendering tab) → reload: headline should appear instantly with no animation, scroll-cue should be static.

- [ ] **Step 4: Commit**

```bash
git add assets/js/script.js
git commit -m "feat: add hero text reveal and scroll-cue animation"
```

---

### Task 4: Marquee strip + Serviços section

**Files:**
- Modify: `index.html` (insert before `<!-- SECTIONS:END -->`)
- Modify: `assets/css/style.css` (append)
- Modify: `assets/js/script.js` (add function + call)

**Interfaces:**
- Consumes: `.container`, design tokens, `gsap`/`ScrollTrigger` globals already registered in Task 1.
- Produces: `.marquee` band, `#servicos` section with `.service-card` elements (class only — no JS-exposed API needed by later tasks).

- [ ] **Step 1: Insert marquee + services markup**

Insert immediately before `<!-- SECTIONS:END -->`:

```html
    <div class="marquee" aria-hidden="true">
      <div class="marquee__track">
        <span>DETAILING — POLIMENTO — VITRIFICAÇÃO — PPF — LAVAGEM TÉCNICA — </span>
        <span>DETAILING — POLIMENTO — VITRIFICAÇÃO — PPF — LAVAGEM TÉCNICA — </span>
      </div>
    </div>

    <section id="servicos" class="services">
      <div class="container">
        <h2 class="section-title">Lorem Ipsum Serviços</h2>
        <div class="services__grid">
          <article class="service-card">
            <div class="service-card__icon">01</div>
            <h3>Lavagem Técnica</h3>
            <p>Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod.</p>
          </article>
          <article class="service-card">
            <div class="service-card__icon">02</div>
            <h3>Polimento</h3>
            <p>Tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam.</p>
          </article>
          <article class="service-card">
            <div class="service-card__icon">03</div>
            <h3>Vitrificação</h3>
            <p>Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.</p>
          </article>
          <article class="service-card">
            <div class="service-card__icon">04</div>
            <h3>PPF</h3>
            <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.</p>
          </article>
        </div>
      </div>
    </section>

    <!-- SECTIONS:END -->
```

- [ ] **Step 2: Append marquee + services CSS**

```css
/* ===== MARQUEE ===== */
.marquee {
  background: var(--color-black);
  color: var(--color-white-pure);
  overflow: hidden;
  white-space: nowrap;
  padding: var(--space-sm) 0;
}
.marquee__track {
  display: inline-flex;
  animation: marquee-scroll 18s linear infinite;
}
.marquee__track span {
  font-family: var(--font-display);
  letter-spacing: 0.08em;
  font-size: 0.9rem;
  color: var(--color-red);
}
@keyframes marquee-scroll {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
@media (prefers-reduced-motion: reduce) {
  .marquee__track { animation: none; }
}

/* ===== SERVICES ===== */
.services {
  padding: var(--space-xl) 0;
  background: var(--color-white);
}
.section-title {
  font-size: clamp(1.8rem, 4vw, 2.8rem);
  margin-bottom: var(--space-lg);
}
.services__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-md);
}
.service-card {
  background: var(--color-white-pure);
  padding: var(--space-md);
  border: 1px solid var(--color-gray-200);
  border-left: 3px solid transparent;
  transition: border-color var(--transition-base), transform var(--transition-base), box-shadow var(--transition-base);
}
.service-card:hover {
  border-left-color: var(--color-red);
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0,0,0,0.08);
}
.service-card__icon {
  font-family: var(--font-display);
  font-size: 1.5rem;
  color: var(--color-red);
  margin-bottom: var(--space-sm);
}
.service-card h3 { font-size: 1.1rem; margin-bottom: var(--space-xs); }
.service-card p { color: var(--color-gray-600); font-size: 0.9rem; }
@media (max-width: 1024px) {
  .services__grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 480px) {
  .services__grid { grid-template-columns: 1fr; }
}
```

- [ ] **Step 3: Add `initServiceReveal` above `// INIT:FUNCTIONS`**

```js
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
```

- [ ] **Step 4: Call it above `// INIT:CALLS`**

```js
  initServiceReveal();
```

- [ ] **Step 5: Verify visually**

Refresh. Expected: a thin black strip with red scrolling text right under the hero, looping seamlessly with no visible jump. Below it, a white "Serviços" section with 4 cards in a row (2 columns at tablet width, 1 column under 480px). Scrolling the cards into view animates them up and fades them in with a slight stagger. With `prefers-reduced-motion: reduce` emulated, marquee text is static and cards appear without animation.

- [ ] **Step 6: Commit**

```bash
git add index.html assets/css/style.css assets/js/script.js
git commit -m "feat: add marquee strip and services section"
```

---

### Task 5: Galeria antes/depois (draggable comparator)

**Files:**
- Modify: `index.html` (insert before `<!-- SECTIONS:END -->`)
- Modify: `assets/css/style.css` (append)
- Modify: `assets/js/script.js` (add function + call)

**Interfaces:**
- Consumes: design tokens.
- Produces: `.compare` widget driven by `initBeforeAfter()` — self-contained, nothing later depends on its internals.

- [ ] **Step 1: Insert gallery markup**

Insert immediately before `<!-- SECTIONS:END -->`:

```html
    <section id="galeria" class="gallery">
      <div class="container">
        <h2 class="section-title section-title--light">Lorem Ipsum Antes &amp; Depois</h2>
        <div class="compare" data-compare>
          <img class="compare__after" src="https://images.unsplash.com/photo-1605515298946-d062f2e9da53?q=80&w=1600&auto=format&fit=crop" alt="Lorem ipsum depois">
          <div class="compare__before-wrap" data-compare-before-wrap>
            <img class="compare__before" src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1600&auto=format&fit=crop" alt="Lorem ipsum antes">
          </div>
          <div class="compare__handle" data-compare-handle>
            <span>&#8596;</span>
          </div>
          <span class="compare__label compare__label--before">Antes</span>
          <span class="compare__label compare__label--after">Depois</span>
        </div>
      </div>
    </section>

    <!-- SECTIONS:END -->
```

- [ ] **Step 2: Append gallery CSS**

```css
/* ===== GALLERY ===== */
.gallery {
  padding: var(--space-xl) 0;
  background: var(--color-black);
}
.section-title--light { color: var(--color-white-pure); }
.compare {
  position: relative;
  width: 100%;
  max-width: 900px;
  margin-inline: auto;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 4px;
  cursor: ew-resize;
  user-select: none;
}
.compare__after, .compare__before {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.compare__before-wrap {
  position: absolute;
  inset: 0;
  width: 50%;
  overflow: hidden;
}
.compare__before { width: 900px; max-width: none; }
.compare__handle {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 3px;
  background: var(--color-red);
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
}
.compare__handle span {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--color-red);
  color: var(--color-white-pure);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
}
.compare__label {
  position: absolute;
  bottom: var(--space-sm);
  font-family: var(--font-display);
  font-size: 0.8rem;
  letter-spacing: 0.08em;
  color: var(--color-white-pure);
  background: rgba(10,10,10,0.55);
  padding: 0.25rem 0.6rem;
}
.compare__label--before { left: var(--space-sm); }
.compare__label--after { right: var(--space-sm); }
```

- [ ] **Step 3: Add `initBeforeAfter` above `// INIT:FUNCTIONS`**

```js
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
```

- [ ] **Step 4: Call it above `// INIT:CALLS`**

```js
  initBeforeAfter();
```

- [ ] **Step 5: Verify visually**

Refresh. Expected: a black section with a 16:9 image comparator. Dragging the red handle (or clicking anywhere in the image) reveals more/less of the "before" image versus the "after" image underneath. Works with both mouse drag and click. Resize to 320px — comparator should shrink with the container, no overflow.

- [ ] **Step 6: Commit**

```bash
git add index.html assets/css/style.css assets/js/script.js
git commit -m "feat: add before/after gallery comparator"
```

---

### Task 6: Diferenciais (split layout + animated counters)

**Files:**
- Modify: `index.html` (insert before `<!-- SECTIONS:END -->`)
- Modify: `assets/css/style.css` (append)
- Modify: `assets/js/script.js` (add function + call)

**Interfaces:**
- Consumes: design tokens, `gsap`/`ScrollTrigger`.
- Produces: `.stat[data-count-to]` elements driven by `initCounters()`.

- [ ] **Step 1: Insert differentiators markup**

Insert immediately before `<!-- SECTIONS:END -->`:

```html
    <section id="diferenciais" class="differentiators">
      <div class="container differentiators__grid">
        <div class="differentiators__image">
          <img src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=1200&auto=format&fit=crop" alt="Lorem ipsum diferenciais">
        </div>
        <div class="differentiators__content">
          <h2 class="section-title">Lorem Ipsum Diferenciais</h2>
          <p class="differentiators__text">Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
          <div class="stats">
            <div class="stat">
              <span class="stat__number" data-count-to="500">0</span>
              <span class="stat__label">Lorem Ipsum</span>
            </div>
            <div class="stat">
              <span class="stat__number" data-count-to="12">0</span>
              <span class="stat__label">Dolor Sit</span>
            </div>
            <div class="stat">
              <span class="stat__number" data-count-to="98">0</span>
              <span class="stat__label">Amet Consectetur</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTIONS:END -->
```

- [ ] **Step 2: Append differentiators CSS**

```css
/* ===== DIFFERENTIATORS ===== */
.differentiators { padding: var(--space-xl) 0; }
.differentiators__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-lg);
  align-items: center;
}
.differentiators__image img { border-radius: 4px; }
.differentiators__text { color: var(--color-gray-600); margin: var(--space-md) 0 var(--space-lg); }
.stats { display: flex; gap: var(--space-lg); }
.stat { display: flex; flex-direction: column; }
.stat__number {
  font-family: var(--font-display);
  font-size: 2.5rem;
  color: var(--color-red);
}
.stat__label { font-size: 0.85rem; color: var(--color-gray-600); text-transform: uppercase; letter-spacing: 0.05em; }
@media (max-width: 768px) {
  .differentiators__grid { grid-template-columns: 1fr; }
  .stats { flex-wrap: wrap; gap: var(--space-md); }
}
```

- [ ] **Step 3: Add `initCounters` above `// INIT:FUNCTIONS`**

```js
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
```

- [ ] **Step 4: Call it above `// INIT:CALLS`**

```js
  initCounters();
```

- [ ] **Step 5: Verify visually**

Refresh and scroll to the "Diferenciais" section. Expected: image on one side, text + three stat counters on the other; counters animate from 0 up to 500/12/98 as the section enters the viewport. With reduced motion emulated, numbers should display final values immediately (no count-up).

- [ ] **Step 6: Commit**

```bash
git add index.html assets/css/style.css assets/js/script.js
git commit -m "feat: add differentiators section with animated counters"
```

---

### Task 7: Depoimentos (Swiper carousel)

**Files:**
- Modify: `index.html` (insert before `<!-- SECTIONS:END -->`)
- Modify: `assets/css/style.css` (append)
- Modify: `assets/js/script.js` (add function + call)

**Interfaces:**
- Consumes: global `Swiper` constructor from CDN (Task 1).
- Produces: `.testimonials-swiper` initialized — no later task depends on it.

- [ ] **Step 1: Insert testimonials markup**

Insert immediately before `<!-- SECTIONS:END -->`:

```html
    <section id="depoimentos" class="testimonials">
      <div class="container">
        <h2 class="section-title">Lorem Ipsum Depoimentos</h2>
        <div class="swiper testimonials-swiper">
          <div class="swiper-wrapper">
            <div class="swiper-slide testimonial-card">
              <div class="testimonial-card__stars">★★★★★</div>
              <p>"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt."</p>
              <span class="testimonial-card__name">Cliente Lorem</span>
            </div>
            <div class="swiper-slide testimonial-card">
              <div class="testimonial-card__stars">★★★★★</div>
              <p>"Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip."</p>
              <span class="testimonial-card__name">Cliente Ipsum</span>
            </div>
            <div class="swiper-slide testimonial-card">
              <div class="testimonial-card__stars">★★★★★</div>
              <p>"Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore."</p>
              <span class="testimonial-card__name">Cliente Dolor</span>
            </div>
          </div>
          <div class="swiper-pagination"></div>
        </div>
      </div>
    </section>

    <!-- SECTIONS:END -->
```

- [ ] **Step 2: Append testimonials CSS**

```css
/* ===== TESTIMONIALS ===== */
.testimonials { padding: var(--space-xl) 0; background: var(--color-white); }
.testimonials-swiper { padding-bottom: var(--space-lg); }
.testimonial-card {
  background: var(--color-white-pure);
  border: 1px solid var(--color-gray-200);
  padding: var(--space-md);
  height: auto;
}
.testimonial-card__stars { color: var(--color-red); margin-bottom: var(--space-sm); letter-spacing: 0.1em; }
.testimonial-card p { color: var(--color-black); margin-bottom: var(--space-sm); }
.testimonial-card__name { font-family: var(--font-display); font-size: 0.85rem; color: var(--color-gray-600); }
.testimonials-swiper .swiper-pagination-bullet-active { background: var(--color-red); }
```

- [ ] **Step 3: Add `initTestimonials` above `// INIT:FUNCTIONS`**

```js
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
```

- [ ] **Step 4: Call it above `// INIT:CALLS`**

```js
  initTestimonials();
```

- [ ] **Step 5: Verify visually**

Refresh and scroll to "Depoimentos". Expected: a Swiper carousel showing 1 card on mobile width, 2 at tablet, 3 at desktop, with clickable pagination dots (active dot red). Cards show 5 red stars, lorem text, and a name.

- [ ] **Step 6: Commit**

```bash
git add index.html assets/css/style.css assets/js/script.js
git commit -m "feat: add testimonials carousel"
```

---

### Task 8: CTA final (magnetic button)

**Files:**
- Modify: `index.html` (insert before `<!-- SECTIONS:END -->`)
- Modify: `assets/css/style.css` (append)
- Modify: `assets/js/script.js` (add function + call)

**Interfaces:**
- Consumes: `.btn`, `.btn--primary` from Task 2.
- Produces: `.cta-final__btn[data-magnetic]` driven by `initMagneticButton()`.

- [ ] **Step 1: Insert CTA final markup**

Insert immediately before `<!-- SECTIONS:END -->`:

```html
    <section class="cta-final">
      <div class="container cta-final__inner">
        <h2 class="cta-final__title">Lorem Ipsum Dolor Sit Amet Consectetur</h2>
        <a href="#contato" class="btn btn--primary cta-final__btn" data-magnetic>Lorem Ipsum CTA</a>
      </div>
    </section>

    <!-- SECTIONS:END -->
```

- [ ] **Step 2: Append CTA final CSS**

```css
/* ===== CTA FINAL ===== */
.cta-final {
  background: var(--color-black);
  padding: var(--space-xl) 0;
  text-align: center;
}
.cta-final__inner { display: flex; flex-direction: column; align-items: center; gap: var(--space-md); }
.cta-final__title {
  color: var(--color-white-pure);
  font-size: clamp(1.6rem, 4vw, 2.6rem);
  max-width: 700px;
}
.cta-final__btn { display: inline-block; }
```

- [ ] **Step 3: Add `initMagneticButton` above `// INIT:FUNCTIONS`**

```js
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
```

- [ ] **Step 4: Call it above `// INIT:CALLS`**

```js
  initMagneticButton();
```

- [ ] **Step 5: Verify visually**

Refresh and scroll to the black CTA band. Expected: moving the mouse over the red button makes it shift slightly toward the cursor, springing back to center when the mouse leaves. With reduced motion emulated, the button stays static.

- [ ] **Step 6: Commit**

```bash
git add index.html assets/css/style.css assets/js/script.js
git commit -m "feat: add final CTA section with magnetic button"
```

---

### Task 9: Contato (visual-only form)

**Files:**
- Modify: `index.html` (insert before `<!-- SECTIONS:END -->`)
- Modify: `assets/css/style.css` (append)
- Modify: `assets/js/script.js` (add function + call)

**Interfaces:**
- Consumes: design tokens, `.btn--primary`.
- Produces: `#contact-form[data-contact-form]` handled by `initContactForm()` — front-end only, no network request.

- [ ] **Step 1: Insert contact markup**

Insert immediately before `<!-- SECTIONS:END -->`:

```html
    <section id="contato" class="contact">
      <div class="container contact__grid">
        <div class="contact__info">
          <h2 class="section-title">Lorem Ipsum Contato</h2>
          <p>Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt.</p>
          <ul class="contact__list">
            <li>📍 Rua Lorem Ipsum, 123 — Cidade Exemplo</li>
            <li>📞 (11) 99999-9999</li>
            <li>✉️ contato@loremipsum.com.br</li>
          </ul>
        </div>
        <form class="contact__form" id="contact-form" data-contact-form novalidate>
          <div class="form-group">
            <label for="name">Nome</label>
            <input type="text" id="name" name="name" required>
          </div>
          <div class="form-group">
            <label for="email">E-mail</label>
            <input type="email" id="email" name="email" required>
          </div>
          <div class="form-group">
            <label for="phone">Telefone</label>
            <input type="tel" id="phone" name="phone" required>
          </div>
          <div class="form-group">
            <label for="message">Mensagem</label>
            <textarea id="message" name="message" rows="4" required></textarea>
          </div>
          <button type="submit" class="btn btn--primary">Lorem Ipsum Enviar</button>
          <p class="contact__form-feedback" data-form-feedback aria-live="polite"></p>
        </form>
      </div>
    </section>

    <!-- SECTIONS:END -->
```

- [ ] **Step 2: Append contact CSS**

```css
/* ===== CONTACT ===== */
.contact { padding: var(--space-xl) 0; background: var(--color-white); }
.contact__grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: var(--space-lg); }
.contact__list { list-style: none; padding: 0; margin-top: var(--space-md); color: var(--color-gray-600); display: flex; flex-direction: column; gap: var(--space-xs); }
.contact__form { display: flex; flex-direction: column; gap: var(--space-sm); }
.form-group { display: flex; flex-direction: column; gap: 0.3rem; }
.form-group label { font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.04em; color: var(--color-gray-600); }
.form-group input, .form-group textarea {
  border: 1px solid var(--color-gray-200);
  padding: 0.7rem;
  font-family: var(--font-body);
  font-size: 1rem;
  border-radius: 2px;
  transition: border-color var(--transition-base);
}
.form-group input:focus, .form-group textarea:focus {
  outline: none;
  border-color: var(--color-red);
}
.contact__form .btn { align-self: flex-start; border: none; cursor: pointer; }
.contact__form-feedback { font-size: 0.9rem; color: var(--color-red); min-height: 1.2em; }
@media (max-width: 768px) {
  .contact__grid { grid-template-columns: 1fr; }
}
```

- [ ] **Step 3: Add `initContactForm` above `// INIT:FUNCTIONS`**

```js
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
```

- [ ] **Step 4: Call it above `// INIT:CALLS`**

```js
  initContactForm();
```

- [ ] **Step 5: Verify visually**

Refresh and scroll to "Contato". Expected: two-column layout (info + form) collapsing to one column under 768px. Submitting the form empty shows the validation message in red; filling all fields and submitting shows the "formulário de teste" message and clears the fields. No network request fires (check DevTools Network tab — no POST request on submit).

- [ ] **Step 6: Commit**

```bash
git add index.html assets/css/style.css assets/js/script.js
git commit -m "feat: add visual-only contact section"
```

---

### Task 10: Footer + WhatsApp floating button

**Files:**
- Modify: `index.html` (replace `<!-- FOOTER:PLACEHOLDER -->` and `<!-- WHATSAPP:PLACEHOLDER -->`)
- Modify: `assets/css/style.css` (append)

**Interfaces:**
- Consumes: `.container`, design tokens.
- Produces: none consumed by later tasks (this is the last structural piece).

- [ ] **Step 1: Replace `<!-- FOOTER:PLACEHOLDER -->` in `index.html`**

```html
  <footer class="site-footer">
    <div class="container site-footer__inner">
      <a href="#hero" class="site-header__logo">AUTO<span>LUX</span></a>
      <nav class="site-footer__nav">
        <a href="#servicos">Serviços</a>
        <a href="#galeria">Galeria</a>
        <a href="#depoimentos">Depoimentos</a>
        <a href="#contato">Contato</a>
      </nav>
      <p class="site-footer__copy">© 2026 Lorem Ipsum Estética Automotiva. Todos os direitos reservados.</p>
    </div>
  </footer>
```

- [ ] **Step 2: Replace `<!-- WHATSAPP:PLACEHOLDER -->` in `index.html`**

```html
  <a
    href="https://wa.me/5511999999999?text=Ol%C3%A1%2C%20vim%20pelo%20site"
    class="whatsapp-fab"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Conversar no WhatsApp"
  >
    <svg viewBox="0 0 32 32" width="28" height="28" fill="currentColor" aria-hidden="true">
      <path d="M16 0C7.16 0 0 7.16 0 16c0 2.82.74 5.46 2.03 7.75L0 32l8.46-2.22A15.9 15.9 0 0 0 16 32c8.84 0 16-7.16 16-16S24.84 0 16 0Zm0 29.09c-2.56 0-4.96-.7-7.02-1.93l-.5-.3-5.02 1.32 1.34-4.9-.33-.5A12.93 12.93 0 0 1 3.09 16C3.09 8.87 8.87 3.09 16 3.09S28.91 8.87 28.91 16 23.13 28.91 16 28.91Zm7.1-9.68c-.39-.2-2.3-1.13-2.66-1.26-.36-.13-.62-.2-.88.2-.26.39-1 1.26-1.23 1.52-.23.26-.45.29-.84.1-2.27-1.13-3.76-2.02-5.26-4.58-.4-.68.4-.63 1.14-2.1.13-.26.06-.49-.07-.68-.13-.2-.95-2.28-1.3-3.13-.34-.82-.7-.71-.96-.72-.25-.01-.53-.01-.81-.01-.28 0-.74.1-1.13.49-.39.39-1.5 1.46-1.5 3.56 0 2.1 1.53 4.13 1.74 4.42.21.29 2.93 4.47 7.1 6.1 3.5 1.36 3.5.91 4.13.85.63-.06 2.3-.94 2.62-1.85.33-.91.33-1.69.23-1.85-.1-.16-.36-.26-.75-.46Z"/>
    </svg>
  </a>
```

- [ ] **Step 3: Append footer + WhatsApp CSS**

```css
/* ===== FOOTER ===== */
.site-footer {
  background: var(--color-black);
  color: var(--color-white-pure);
  padding: var(--space-lg) 0;
}
.site-footer .site-header__logo { color: var(--color-white-pure); }
.site-footer__inner { display: flex; flex-direction: column; align-items: center; gap: var(--space-sm); text-align: center; }
.site-footer__nav { display: flex; gap: var(--space-md); flex-wrap: wrap; justify-content: center; }
.site-footer__nav a { font-size: 0.9rem; color: var(--color-gray-200); }
.site-footer__nav a:hover { color: var(--color-red); }
.site-footer__copy { font-size: 0.8rem; color: var(--color-gray-600); margin-top: var(--space-sm); }

/* ===== WHATSAPP FAB ===== */
.whatsapp-fab {
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: var(--color-red);
  color: var(--color-white-pure);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
  box-shadow: 0 6px 18px rgba(0,0,0,0.25);
  animation: whatsapp-pulse 2.4s ease-in-out infinite;
}
@keyframes whatsapp-pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(225,6,0,0.4), 0 6px 18px rgba(0,0,0,0.25); }
  50% { box-shadow: 0 0 0 10px rgba(225,6,0,0), 0 6px 18px rgba(0,0,0,0.25); }
}
@media (prefers-reduced-motion: reduce) {
  .whatsapp-fab { animation: none; }
}
```

- [ ] **Step 4: Verify visually**

Refresh. Expected: black footer with logo, nav links, and copyright text. A red circular WhatsApp button fixed at the bottom-right of the viewport with a subtle pulsing glow, clicking it opens `https://wa.me/5511999999999?text=...` in a new tab. With reduced motion emulated, the pulse stops.

- [ ] **Step 5: Commit**

```bash
git add index.html assets/css/style.css
git commit -m "feat: add footer and WhatsApp floating button"
```

---

### Task 11: Global polish pass (grain texture, reduced-motion audit, responsive QA, link check)

**Files:**
- Modify: `assets/css/style.css` (append)

**Interfaces:**
- Consumes: nothing new — this is a verification + texture-only task, no new JS interfaces.

- [ ] **Step 1: Append grain texture overlay CSS**

```css
/* ===== GRAIN TEXTURE (dark sections only) ===== */
.hero::after,
.gallery::after,
.cta-final::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.04;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
.gallery, .cta-final { position: relative; }
```

- [ ] **Step 2: Manual responsive QA**

In the browser DevTools responsive mode, check each of these widths and confirm no horizontal scrollbar and no overlapping text/elements: 320px, 768px, 1024px, 1440px. Pay special attention to: hero headline wrapping, services grid column count, the before/after comparator width, the stats row wrapping, and the contact form columns.

Expected: all pass at every listed width.

- [ ] **Step 3: Manual reduced-motion audit**

In DevTools Rendering tab, enable "Emulate CSS prefers-reduced-motion: reduce" and reload the page from the top. Click through every section.

Expected: no Lenis smooth-scroll easing (scroll feels native/instant), hero text appears without stagger, marquee text is static, service cards appear without animation, counters show final numbers immediately, magnetic button does not move, WhatsApp button does not pulse.

- [ ] **Step 4: Internal link check**

Click every nav link in the header and footer (`Serviços`, `Galeria`, `Depoimentos`, `Contato`) and the hero/CTA buttons pointing to `#contato`.

Expected: each link scrolls smoothly to the correct section with a matching `id` — no dead links, no console 404s.

- [ ] **Step 5: Final full-page visual pass**

Scroll from top to bottom at 1440px width and confirm the palette rule from the spec: white is the dominant background across the page, with black and red appearing only in the marquee, gallery, CTA-final, footer, and as accents (buttons, icons, borders, hover states) elsewhere — no section should read as "mostly red."

- [ ] **Step 6: Commit**

```bash
git add assets/css/style.css
git commit -m "polish: add grain texture overlay; QA pass on responsiveness, reduced-motion, and links"
```

---

## Self-Review Notes

- **Spec coverage:** Hero (Task 2-3), Serviços (Task 4), Galeria antes/depois (Task 5), Diferenciais (Task 6), Depoimentos (Task 7), CTA final (Task 8), Contato visual (Task 9), Footer (Task 10), WhatsApp popup (Task 10), marquee/cursor/magnetic-button/grain details (Tasks 3, 4, 8, 11), `prefers-reduced-motion` (every motion-adding task + audited in Task 11), responsive breakpoints (audited in Task 11) — all spec sections have a corresponding task.
- **Placeholder scan:** no TBD/TODO; every step has runnable code.
- **Type/selector consistency:** anchor comments (`<!-- SECTIONS:END -->`, `// INIT:FUNCTIONS`, `// INIT:CALLS`) are introduced once in Task 1 and referenced identically in every later task; class/data-attribute names (`.hero__title`, `[data-compare]`, `[data-magnetic]`, `[data-contact-form]`, etc.) are defined and consumed within the same task pair, no cross-task name drift.
