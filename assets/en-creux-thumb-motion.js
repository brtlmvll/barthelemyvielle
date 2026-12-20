/* T41: reuse the Work surface and direct-child image; no separate animation loop. */
(() => {
  'use strict';
  const images = [...document.querySelectorAll('.private-thumbnail > img[data-en-creux-motion]')];
  if (!images.length) return;
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let pageActive = true;
  const entries = images.map(image => ({image, visible: false, failed: false}));

  function update() {
    const enabled = pageActive && !document.hidden && !reduced.matches && !root.classList.contains('motion-paused');
    for (const entry of entries) {
      const image = entry.image;
      const source = enabled && entry.visible && !entry.failed ? image.dataset.animated : image.dataset.poster;
      if (source && image.getAttribute('src') !== source) image.setAttribute('src', source);
    }
  }

  for (const entry of entries) {
    entry.image.addEventListener('error', () => {
      if (entry.image.getAttribute('src') === entry.image.dataset.animated) {
        entry.failed = true;
        update();
      }
    });
  }
  // Without IntersectionObserver retain the poster rather than start invisible motion.
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(changes => {
      for (const change of changes) {
        const entry = entries.find(item => item.image === change.target);
        if (entry) entry.visible = change.isIntersecting && change.intersectionRatio > 0;
      }
      update();
    }, {threshold: 0});
    entries.forEach(entry => observer.observe(entry.image));
  }
  new MutationObserver(update).observe(root, {attributes: true, attributeFilter: ['class']});
  reduced.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  window.addEventListener('pagehide', () => { pageActive = false; update(); });
  window.addEventListener('pageshow', () => { pageActive = true; update(); });
  update();
})();
