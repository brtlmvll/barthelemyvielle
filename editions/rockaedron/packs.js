(() => {
  'use strict';
  const animals = JSON.parse(document.getElementById('pack-animals').textContent);
  const dialog = document.getElementById('pack-dialog');
  const choices = dialog.querySelector('[data-pack-choices]');
  const counter = dialog.querySelector('[data-pack-counter]');
  const hint = dialog.querySelector('[data-pack-hint]');
  const summary = dialog.querySelector('[data-pack-summary]');
  const keep = dialog.querySelector('[data-keep-pack]');
  const saveStatus = dialog.querySelector('[data-pack-save-status]');
  const storageKey = 'rockaedron-pack-compositions-v1';
  const knownIds = new Set(animals.map(animal => animal.id));
  const saved = new Map();
  let size = 3, selected = new Set();
  try {
    const data = JSON.parse(sessionStorage.getItem(storageKey) || '{}');
    for (const n of [3, 6, 12]) {
      const ids = data?.[n];
      if (Array.isArray(ids) && ids.length === n && new Set(ids).size === n && ids.every(id => knownIds.has(id))) saved.set(n, ids);
    }
  } catch (_) { /* A blocked storage never prevents composition. */ }

  function portrait(animal) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', animal.crop.join(' '));
    svg.setAttribute('aria-hidden', 'true');
    const [x, y, width, height] = animal.crop;
    const defs = document.createElementNS(ns, 'defs');
    const clip = document.createElementNS(ns, 'clipPath');
    const clipId = `pack-choice-${animal.id}`;
    clip.id = clipId;
    const rect = document.createElementNS(ns, 'rect');
    for (const [key, value] of Object.entries({x, y, width, height})) rect.setAttribute(key, value);
    clip.append(rect); defs.append(clip);
    const image = document.createElementNS(ns, 'image');
    image.setAttribute('href', 'bestiaire/sources/sculpte-v2.png');
    image.setAttribute('width', '1024'); image.setAttribute('height', '1024');
    image.setAttribute('clip-path', `url(#${clipId})`);
    svg.append(defs, image);
    return svg;
  }

  const inputs = new Map();
  for (const animal of animals) {
    const label = document.createElement('label'); label.className = 'pack-choice';
    const input = document.createElement('input');
    input.type = 'checkbox'; input.value = animal.id; input.name = 'pack-animal';
    input.setAttribute('aria-label', animal.name);
    const visual = document.createElement('span'); visual.className = 'pack-choice-visual'; visual.append(portrait(animal));
    const name = document.createElement('span'); name.className = 'pack-choice-name'; name.textContent = animal.name;
    input.addEventListener('change', () => {
      if (input.checked && selected.size < size) selected.add(animal.id);
      else selected.delete(animal.id);
      saveStatus.textContent = '';
      render();
    });
    label.append(input, visual, name); choices.append(label); inputs.set(animal.id, input);
  }

  function render() {
    const complete = selected.size === size;
    counter.textContent = `${selected.size} / ${size} animaux`;
    hint.textContent = size === 12 ? 'Collection complète' : complete ? 'Composition complète · vous pouvez encore la modifier.' : `Choisissez encore ${size - selected.size} ${size - selected.size > 1 ? 'animaux' : 'animal'}.`;
    for (const [id, input] of inputs) {
      input.checked = selected.has(id);
      input.disabled = size === 12 || (complete && !selected.has(id));
    }
    summary.replaceChildren();
    dialog.querySelector('[data-pack-empty]').hidden = selected.size > 0;
    dialog.querySelector('#pack-recap-title').textContent = size === 12 ? 'Les douze animaux' : 'Votre composition';
    for (const animal of animals.filter(animal => selected.has(animal.id))) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = `bestiaire/?animal=${encodeURIComponent(animal.id)}#fiche`;
      link.textContent = `${animal.name} ↗`;
      link.setAttribute('aria-label', `Voir la fiche ${animal.name}`);
      item.append(link); summary.append(item);
    }
    keep.disabled = !complete;
    keep.textContent = size === 12 ? 'Garder cette collection' : 'Garder cette composition';
  }

  function updateCards() {
    document.querySelectorAll('[data-pack-saved]').forEach(label => {
      const n = Number(label.dataset.packSaved);
      label.hidden = !saved.has(n);
      label.textContent = `Composition gardée · ${n} / ${n}`;
    });
  }

  function openPack(n) {
    size = n;
    selected = new Set(n === 12 ? animals.map(animal => animal.id) : saved.get(n) || []);
    dialog.querySelector('#pack-title').textContent = n === 12 ? 'Collection 12' : `Pack ${n}`;
    dialog.querySelector('#pack-intro').textContent = n === 12 ? 'Les douze animaux du Bestiaire, réunis dans une collection complète.' : `Composez votre pack de ${n} animaux parmi les douze du Bestiaire.`;
    saveStatus.textContent = '';
    render(); dialog.showModal(); dialog.scrollTop = 0;
    dialog.querySelector('[data-close-pack]').focus({preventScroll: true});
  }

  document.querySelectorAll('[data-pack]').forEach(link => link.addEventListener('click', event => {
    event.preventDefault(); openPack(Number(link.dataset.pack));
  }));
  dialog.querySelector('[data-close-pack]').addEventListener('click', () => dialog.close());
  dialog.querySelector('[data-return-pack]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  keep.addEventListener('click', () => {
    if (selected.size !== size) return;
    saved.set(size, animals.filter(animal => selected.has(animal.id)).map(animal => animal.id));
    let persisted = true;
    try { sessionStorage.setItem(storageKey, JSON.stringify(Object.fromEntries(saved))); }
    catch (_) { persisted = false; }
    updateCards();
    saveStatus.textContent = persisted ? 'Composition gardée pour cette visite, dans ce navigateur.' : 'Composition gardée sur cette page uniquement.';
  });
  updateCards();
})();
