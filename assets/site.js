// Rekko site script: turns the Google Play button on, and closes the
// weekly check-in loop once when it scrolls into view.
//
// Google Play is live. The site links to it directly in the HTML. If a button
// is ever marked data-play and PLAY_LIVE is true, this turns it into a working
// "Get it on Google Play" link.
const PLAY_LIVE = true;
const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.userekko.app';

if (PLAY_LIVE) {
  document.querySelectorAll('[data-play]').forEach(function (el) {
    const link = document.createElement('a');
    link.className = el.className.replace('is-disabled', '').trim();
    link.href = PLAY_URL;
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = 'Get it on Google Play';
    el.replaceWith(link);
  });
}

// The loop: hidden only once this runs, so it is fully drawn without scripting
// and with reduced motion. Plays once, never again on scroll back.
const loop = document.querySelector('.loop');
if (loop && 'IntersectionObserver' in window &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver(function (entries) {
    if (entries[0].isIntersecting) {
      loop.classList.add('is-drawn');
      io.disconnect();
    }
  }, { threshold: 0.35 });
  io.observe(loop);
}

// Screenshot slots: add ?slots to the address to label every app screenshot
// with its file name and size, for swapping in new ones.
if (new URLSearchParams(location.search).has('slots')) {
  document.documentElement.classList.add('show-slots');
}
