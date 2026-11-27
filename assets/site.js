// Rekko site script. The only job: turn the Google Play button on.
//
// To launch Google Play: change PLAY_LIVE to true and publish. Every
// "Google Play: coming soon" button on the site (marked data-play) becomes
// a working "Get it on Google Play" link. With false, they stay disabled.
const PLAY_LIVE = false;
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
