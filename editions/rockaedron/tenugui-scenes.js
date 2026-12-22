(()=>{'use strict';
  const dialog=document.querySelector('[data-tenugui-photo-dialog]');
  if(!dialog)return;
  const image=dialog.querySelector('[data-tenugui-photo-image]');
  const close=dialog.querySelector('[data-close-tenugui-photo]');
  let opener;
  document.querySelectorAll('[data-tenugui-scene]').forEach(button=>button.addEventListener('click',()=>{
    opener=button;
    dialog.querySelector('#tenugui-photo-title').textContent=button.dataset.sceneTitle;
    image.style.setProperty('--scene-aspect',button.style.getPropertyValue('--scene-aspect'));
    const art=button.querySelector('svg').cloneNode(true);
    art.removeAttribute('aria-hidden');art.setAttribute('role','img');art.setAttribute('aria-label',button.dataset.sceneTitle+' · Tenugui Rockaedron');
    image.replaceChildren(art);dialog.showModal();
  }));
  close.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>opener?.focus({preventScroll:true}));
  dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();});
})();
