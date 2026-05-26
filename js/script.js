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
