/* =========================================================
   SCROLL — add .is-scrolled to header once user leaves top
   ========================================================= */
const siteHeader = document.querySelector('.site-header');
if (siteHeader) {
  const onScroll = () =>
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 0);

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // initialise in case page loads mid-scroll (e.g. back-button)
}

/* =========================================================
   HERO SENTENCE FADE-IN
   IntersectionObserver fires once when .hero enters the
   viewport, then staggers opacity on each .hero__sentence.
   Delays (ms): 500 · 3000 · 5500 · 8000 · 10500 · 13000
   ========================================================= */
(function () {
  const prefersReducedMotion =
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const hero = document.querySelector('.hero');
  const sentences = hero
    ? Array.from(hero.querySelectorAll('.hero__sentence'))
    : [];

  if (!hero || !sentences.length) return;

  // Reduced-motion: immediately visible, skip observer entirely
  if (prefersReducedMotion) {
    sentences.forEach((s) => { s.style.opacity = '1'; });
    return;
  }

  const delays = [500, 3000, 5500, 8000, 10500, 13000];
  let fired = false; // guard — ensures the stagger only ever runs once

  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries[0].isIntersecting || fired) return;
      fired = true;
      observer.unobserve(hero);

      sentences.forEach((sentence, i) => {
        setTimeout(() => {
          sentence.style.opacity = '1';
        }, delays[i]);
      });
    },
    { threshold: 0.1 }
  );

  observer.observe(hero);
}());
