(() => {
  'use strict';
  const viewer = document.querySelector('.image-viewer');
  if (!viewer || typeof viewer.showModal !== 'function') return;
  const image = viewer.querySelector('.viewer-image');
  const caption = viewer.querySelector('.viewer-caption');
  const close = viewer.querySelector('.viewer-close');
  const previous = viewer.querySelector('.viewer-prev');
  const next = viewer.querySelector('.viewer-next');
  const count = viewer.querySelector('.viewer-count');
  const gallery = JSON.parse(document.getElementById('en-creux-gallery').textContent);
  let trigger = null;
  let index = 0;
  let touch = null;
  let suppressClickUntil = 0;
  function show(position, openingCaption) {
    index = (position + gallery.length) % gallery.length;
    const item = gallery[index];
    image.src = item.src;
    image.alt = item.alt;
    caption.textContent = openingCaption || item.caption;
    count.textContent = String(index + 1).padStart(2, '0') + ' / ' + String(gallery.length).padStart(2, '0');
    count.setAttribute('aria-label', 'Image ' + (index + 1) + ' of ' + gallery.length);
  }
  document.querySelectorAll('[data-full]').forEach(button => {
    button.addEventListener('click', () => {
      trigger = button;
      const position = gallery.findIndex(item => item.src === button.dataset.full);
      show(position < 0 ? 0 : position, button.dataset.caption);
      viewer.showModal();
      close.focus();
    });
  });
  function dismiss() { viewer.close(); }
  close.addEventListener('click', dismiss);
  previous.addEventListener('click', () => show(index - 1));
  next.addEventListener('click', () => show(index + 1));
  document.addEventListener('keydown', event => {
    if (!viewer.open) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(index + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  image.addEventListener('click', () => {
    if (performance.now() >= suppressClickUntil) dismiss();
  });
  image.addEventListener('pointerdown', event => {
    if (event.pointerType === 'touch' && event.isPrimary) touch = {x:event.clientX, y:event.clientY};
  });
  image.addEventListener('pointercancel', () => { touch = null; });
  image.addEventListener('pointerup', event => {
    if (!touch) return;
    const dx = event.clientX - touch.x, dy = event.clientY - touch.y;
    touch = null;
    if (Math.abs(dx) >= 60 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      suppressClickUntil = performance.now() + 400;
      show(index + (dx < 0 ? 1 : -1));
    }
  });
  viewer.addEventListener('close', () => {
    image.removeAttribute('src');
    image.alt = '';
    if (trigger) trigger.focus();
  });
})();
