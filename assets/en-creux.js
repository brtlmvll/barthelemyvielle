(() => {
  'use strict';
  const viewer = document.querySelector('.image-viewer');
  if (!viewer || typeof viewer.showModal !== 'function') return;
  const image = viewer.querySelector('.viewer-image');
  const caption = viewer.querySelector('.viewer-caption');
  const close = viewer.querySelector('button');
  let trigger = null;
  document.querySelectorAll('[data-full]').forEach(button => {
    button.addEventListener('click', () => {
      trigger = button;
      image.src = button.dataset.full;
      image.alt = button.dataset.alt;
      caption.textContent = button.dataset.caption;
      viewer.showModal();
      close.focus();
    });
  });
  function dismiss() { viewer.close(); }
  close.addEventListener('click', dismiss);
  image.addEventListener('click', dismiss);
  viewer.addEventListener('close', () => {
    image.removeAttribute('src');
    image.alt = '';
    if (trigger) trigger.focus();
  });
})();
