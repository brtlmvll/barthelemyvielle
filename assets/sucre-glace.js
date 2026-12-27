(() => {
'use strict';
const rows=JSON.parse(document.querySelector('#sg-gallery').textContent);
const dialog=document.querySelector('#sg-viewer'),image=document.querySelector('#sg-large'),caption=document.querySelector('#sg-caption'),position=document.querySelector('#sg-position'),source=document.querySelector('#sg-source'),zoom=document.querySelector('#sg-zoom'),stage=document.querySelector('#sg-stage');
let current=0;
function resetZoom(){dialog.classList.remove('is-zoomed');zoom.setAttribute('aria-pressed','false');zoom.textContent='Zoom +';stage.scrollLeft=0;stage.scrollTop=0;}
function show(index){current=(index+rows.length)%rows.length;const x=rows[current];resetZoom();image.src='/assets/sucre-glace/'+(x.full_file||x.file);image.alt=x.alt;caption.textContent=x.title+' / '+x.status;position.textContent=(current+1)+' / '+rows.length;source.href=image.src;zoom.hidden=x.id!=='stylescape';}
document.querySelectorAll('[data-sg-index],[data-sg-id]').forEach(button=>button.addEventListener('click',()=>{const index=button.dataset.sgId?rows.findIndex(x=>x.id===button.dataset.sgId):Number(button.dataset.sgIndex);if(index<0)return;show(index);dialog.showModal();}));
zoom.addEventListener('click',()=>{const on=zoom.getAttribute('aria-pressed')!=='true';dialog.classList.toggle('is-zoomed',on);zoom.setAttribute('aria-pressed',String(on));zoom.textContent=on?'Vue entière':'Zoom +';if(on)stage.focus({preventScroll:true});else{stage.scrollLeft=0;stage.scrollTop=0;}});
document.querySelector('#sg-close').onclick=()=>dialog.close();document.querySelector('#sg-prev').onclick=()=>show(current-1);document.querySelector('#sg-next').onclick=()=>show(current+1);
dialog.addEventListener('close',resetZoom);dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});dialog.addEventListener('keydown',event=>{if(dialog.classList.contains('is-zoomed'))return;if(event.key==='ArrowRight'){event.preventDefault();show(current+1);}if(event.key==='ArrowLeft'){event.preventDefault();show(current-1);}});
})();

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

