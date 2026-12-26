(() => {
  'use strict';
  const products = JSON.parse(document.getElementById('collection-data').textContent);
  const grid = document.querySelector('[data-products]');
  const detail = document.querySelector('[data-product-dialog]');
  const selectionDialog = document.querySelector('[data-selection-dialog]');
  const selected = new Map();
  const formatPrice = n => new Intl.NumberFormat('fr-FR', {style:'currency',currency:'EUR',maximumFractionDigits:0}).format(n);
  let activeProduct, toastTimeout;

  function applyCrop(el, values, sourceWidth = 1024) {
    const [x,y,w,h] = values;
    el.style.setProperty('--sprite-width', `${sourceWidth/w*100}%`);
    el.style.setProperty('--sprite-left', `${-x/w*100}%`);
    el.style.setProperty('--sprite-top', `${-y/h*100}%`);
    el.style.setProperty('--crop-ratio', `${w}/${h}`);
    el.style.setProperty('--crop-aspect', w/h);
  }
  document.querySelectorAll('[data-crop]').forEach(el => applyCrop(el, el.dataset.crop.split(',').map(Number)));

  function picture(product) {
    const wrapper = document.createElement('div');
    const textile = product.category === 'tenugui';
    wrapper.className = textile ? 'sprite tenugui-art' : 'sprite paper-art';
    applyCrop(wrapper, product.crop, product.sourceSize?.[0] || 1024);
    const image = document.createElement('img');
    image.src = product.source || 'assets/collection-etude.png';
    image.alt = product.alt || `${product.label} · ${product.name} · vue en noir et blanc.`;
    image.width = product.sourceSize?.[0] || 1024; image.height = product.sourceSize?.[1] || 1536;
    image.loading = 'lazy';
    wrapper.append(image);
    if(textile) {const tile = document.createElement('div'); tile.className = 'tenugui-tile'; tile.append(wrapper); return tile;}
    return wrapper;
  }
  function openProduct(product) {
    activeProduct = product;
    document.getElementById('detail-title').textContent = product.name;
    document.querySelector('[data-detail-category]').textContent = product.label;
    document.querySelector('[data-detail-price]').textContent = Number.isFinite(product.price) ? `${formatPrice(product.price)} · prix d’étude` : 'Format et prix à définir';
    document.querySelector('[data-detail-description]').textContent = product.description;
    document.querySelector('[data-detail-status]').textContent = product.status || 'Étude de produit. Formats, finitions et tarifs restent à confirmer.';
    document.querySelector('[data-detail-image]').replaceChildren(picture(product));
    detail.showModal();
  }
  function addProduct(product) {
    selected.set(product.id, (selected.get(product.id) || 0) + 1);
    document.querySelector('[data-count]').textContent = `(${[...selected.values()].reduce((a,b) => a+b, 0)})`;
    renderSelection();
    const toast = document.querySelector('[data-toast]');
    toast.textContent = `${product.name} ajouté à votre sélection.`;
    toast.classList.add('visible');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove('visible'), 2600);
  }
  products.forEach(product => {
    const article = document.createElement('article');
    article.className = product.category === 'tenugui' ? 'product tenugui-product' : 'product'; article.dataset.category = product.category; article.dataset.gridId = product.id;
    const imageButton = document.createElement('button');
    imageButton.type = 'button'; imageButton.className = 'product-image';
    imageButton.setAttribute('aria-label', `Découvrir ${product.name}`);
    imageButton.append(picture(product)); imageButton.addEventListener('click', () => openProduct(product));
    const meta = document.createElement('div'); meta.className = 'product-meta';
    const text = document.createElement('div');
    const heading = document.createElement('h3');
    const title = document.createElement('button'); title.type = 'button'; title.className = 'product-title'; title.textContent = product.name;
    title.addEventListener('click', () => openProduct(product)); heading.append(title);
    const category = document.createElement('p'); category.className = 'product-category'; category.textContent = product.label;
    const price = document.createElement('p'); price.className = 'price'; price.textContent = Number.isFinite(product.price) ? formatPrice(product.price) : 'Étude de collection';
    text.append(category, heading, price);
    const add = document.createElement('button'); add.type = 'button'; add.className = 'add'; add.textContent = '+';
    add.setAttribute('aria-label', `Ajouter ${product.name} à la sélection`); add.addEventListener('click', () => addProduct(product));
    meta.append(text, add); article.append(imageButton, meta); (product.category === 'tenugui' ? document.querySelector('[data-tenugui-products]') : grid).append(article);
  });
  // Move the existing nodes into editorial order, preserving their handlers.
  for (const id of grid.dataset.order.split(',')) {
    const item = [...grid.children].find(el => el.dataset.gridId === id);
    if (item) grid.append(item);
  }
  function filter(category) {
    document.querySelectorAll('[data-filter]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
    let count = 0;
    grid.querySelectorAll('[data-grid-id]').forEach(item => {const visible = category === 'all' || item.dataset.category === category || (category === 'papier' && item.classList.contains('product')); item.hidden = !visible; if(visible) count++;});
    document.querySelector('[data-product-count]').textContent = `${count} ${category === 'all' || category === 'packs' ? 'offre' : 'édition'}${count > 1 ? 's' : ''} à découvrir`;
  }
  filter('all');
  document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => filter(button.dataset.filter)));
  document.querySelectorAll('[data-nav-filter]').forEach(link => link.addEventListener('click', () => filter(link.dataset.navFilter)));
  document.querySelector('[data-close-product]').addEventListener('click', () => detail.close());
  document.querySelector('[data-detail-add]').addEventListener('click', () => {if(activeProduct) {addProduct(activeProduct); detail.close();}});

  function renderSelection() {
    const target = document.querySelector('[data-selection-items]'); target.replaceChildren();
    let total = 0, unpriced = 0, priced = 0;
    if(!selected.size) {
      const empty = document.createElement('p'); empty.className = 'empty'; empty.textContent = 'Votre sélection est encore vide. Explorez la collection pour y garder vos pièces préférées.'; target.append(empty);
    }
    for (const [id, quantity] of selected) {
      const product = products.find(p => p.id === id);
      if(Number.isFinite(product.price)) {total += product.price * quantity; priced += quantity;} else {unpriced += quantity;}
      const row = document.createElement('div'); row.className = 'selection-row';
      const text = document.createElement('div');
      const name = document.createElement('strong'); name.textContent = product.name;
      const caption = document.createElement('p'); caption.textContent = `${product.label} · quantité ${quantity}`;
      const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'remove'; remove.textContent = 'Retirer';
      remove.setAttribute('aria-label', `Retirer ${product.name}`);
      remove.addEventListener('click', () => { selected.delete(id); document.querySelector('[data-count]').textContent = `(${[...selected.values()].reduce((a,b) => a+b, 0)})`; renderSelection(); selectionDialog.querySelector('[data-close-selection]').focus(); });
      const price = document.createElement('span'); price.textContent = Number.isFinite(product.price) ? formatPrice(product.price * quantity) : 'Prix à définir';
      text.append(name, caption, remove); row.append(picture(product), text, price); target.append(row);
    }
    const summary = document.querySelector('[data-total]'); summary.replaceChildren();
    const label = document.createElement('span'); label.textContent = unpriced ? 'Sous-total papier indicatif' : 'Total indicatif';
    const amount = document.createElement('span'); amount.textContent = formatPrice(total);
    summary.append(label, amount); summary.hidden = !priced;
    const pending = document.querySelector('[data-unpriced-note]');
    pending.hidden = !unpriced;
    pending.textContent = unpriced ? `${unpriced} tenugui : prix à définir, non inclus dans le sous-total.` : '';
  }
  document.querySelector('.selection-toggle').addEventListener('click', () => {renderSelection();selectionDialog.showModal();});
  document.querySelector('[data-close-selection]').addEventListener('click', () => selectionDialog.close());
  document.querySelector('[data-continue]').addEventListener('click', () => selectionDialog.close());
  [detail, selectionDialog].forEach(dialog => dialog.addEventListener('click', event => {if(event.target === dialog) {const r = dialog.getBoundingClientRect();if(event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();}}));
})();




