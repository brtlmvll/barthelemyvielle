(()=>{'use strict';const rows=JSON.parse(document.querySelector('#sg-gallery').textContent),dialog=document.querySelector('#sg-viewer'),image=document.querySelector('#sg-large'),caption=document.querySelector('#sg-caption'),position=document.querySelector('#sg-position'),source=document.querySelector('#sg-source');let current=0;function show(index){current=(index+rows.length)%rows.length;const x=rows[current];image.src='/assets/sucre-glace/'+x.file;image.alt=x.alt;caption.textContent=x.title+' / '+x.status;position.textContent=(current+1)+' / '+rows.length;source.href=image.src;}document.querySelectorAll('[data-sg-index]').forEach(button=>button.addEventListener('click',()=>{show(Number(button.dataset.sgIndex));dialog.showModal();}));document.querySelector('#sg-close').onclick=()=>dialog.close();document.querySelector('#sg-prev').onclick=()=>show(current-1);document.querySelector('#sg-next').onclick=()=>show(current+1);dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});dialog.addEventListener('keydown',event=>{if(event.key==='ArrowRight'){event.preventDefault();show(current+1);}if(event.key==='ArrowLeft'){event.preventDefault();show(current-1);}});})();

document.querySelectorAll('.sg-print').forEach(button => {
  button.addEventListener('click', () => {
    const zoom = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(zoom));
    button.querySelector('span').textContent = zoom ? 'Plaquette entière −' : 'Voir la trame ＋';
  });
});
document.querySelectorAll('[data-fruit]').forEach(button => {
  button.addEventListener('click', () => {
    button.parentElement.querySelectorAll('button').forEach(choice => {
      choice.setAttribute('aria-pressed', String(choice === button));
    });
    document.querySelector('.sg-stamps').dataset.mode = button.dataset.fruit;
  });
});


(() => {
  const header = document.querySelector('.sg-page .sitebar');
  if (!header) return;
  const root = document.documentElement;
  root.classList.add('sg-anchor-layout');
  const measure = () => root.style.setProperty('--sg-header-height', `${Math.ceil(header.getBoundingClientRect().height) + 12}px`);
  measure();
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(header);
  else window.addEventListener('resize', measure, { passive: true });
})();
