// Rekko site script. The only job: turn the Google Play button on.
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
