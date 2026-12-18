(()=>{'use strict';
const path=location.pathname,isIndex=/\/projects\/(?:index(?:\.html)?)?$/.test(path),isStudies=/\/studies(?:\.html)?$/.test(path),filter=new URLSearchParams(location.search).get('filter'),isResearch=/\/(manifestes-clvstr|marques-fictives|field-notes|ridgeworks|estaing-isaby|garden-and-city|hshtgs|contour-counterform|spatial-scores|directional-grammar|night-signals)(?:\.html)?$/.test(path),groups=['Identity','Print & Surface','Artwork & Print','Treatments','3D & Motion','Photography'];
const depth=!path.includes('/projects/')?0:isIndex?(filter&&filter!=='All'?2:1):isStudies?1:isResearch?2:3;document.documentElement.dataset.depth=depth;
for(const a of document.querySelectorAll('.sitebar nav a')){const current=isStudies||isResearch?a.textContent==='Studies':a.textContent==='Work';if(current)a.setAttribute('aria-current','page');}
// Work is rendered in the source HTML. Filtering never replaces image nodes.
if(isIndex&&document.body.classList.contains('work-focus')){
 document.documentElement.dataset.depth=1;
 const rows=[...document.querySelectorAll('.work-row')],links=[...document.querySelectorAll('[data-work-filter]')],featured=document.querySelector('.work-featured'),title=document.querySelector('#work-index-title'),count=document.querySelector('.work-index-count');
 const valid=new Set(links.map(a=>a.dataset.workFilter));
 function apply(){
  const requested=new URLSearchParams(location.search).get('filter'),chosen=valid.has(requested)?requested:'All';
  featured.hidden=chosen!=='All';
  let visible=0;for(const row of rows){row.hidden=chosen==='All'?row.dataset.selected==='true':row.dataset.category!==chosen;if(!row.hidden){visible++;row.querySelector('.work-row-number').textContent=String(visible).padStart(2,'0');}}
  title.textContent=chosen==='All'?'Further work':chosen;
  count.textContent=visible+(visible===1?' project':' projects');
  for(const a of links){if(a.dataset.workFilter===chosen)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');}
 }
 for(const a of links)a.addEventListener('click',event=>{if(event.button||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();history.pushState(null,'',a.href);apply();title.scrollIntoView({block:'start'});});
 window.addEventListener('popstate',apply);apply();return;
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
if(!isIndex&&!isStudies){if(depth===3)fetch('../assets/project-catalogue.json').then(r=>r.json()).then(items=>{const slug=path.split('/').pop().replace(/\.html$/,''),p=items.find(p=>p.slug===slug),back=document.querySelector('.project-top .back');if(p&&back){back.href='index.html?filter='+encodeURIComponent(p.category);back.textContent='← '+p.category;}}).catch(()=>{});return;}
const grid=document.querySelector('.project-grid');if(!grid)return;
if(isIndex&&filter&&filter!=='All'){document.documentElement.classList.add('collection-loading');const h=document.querySelector('h1');h.textContent=filter;h.classList.add('field-title');document.title=filter+' — Barthélémy Vielle';}
Promise.all([fetch('../assets/project-catalogue.json').then(r=>r.json()),fetch('../assets/preview-metadata.json').then(r=>r.json()).catch(()=>({}))]).then(([items,media])=>{
 const availableGroups=groups.filter(g=>items.some(p=>p.kind!=='study'&&p.category===g));
 if(isIndex&&filter&&filter!=='All'&&!availableGroups.includes(filter)){location.replace('studies.html');return;}
 const cover={Identity:'terrarivm-generalis','Print & Surface':'print-diorama','Artwork & Print':'medivm',Treatments:'longchamp','3D & Motion':'maskne-protect',Photography:'field-notes'};
 let entries;if(isStudies)entries=items.filter(p=>p.kind==='study').sort((a,b)=>['marques-fictives','manifestes-clvstr','estaing-isaby','hshtgs'].indexOf(a.slug)-['marques-fictives','manifestes-clvstr','estaing-isaby','hshtgs'].indexOf(b.slug)).map(p=>({...p,href:p.slug+'.html',sub:p.images.length+' plates'}));
 else if(depth===1){const priority=["logo-bank","de-saint-aise","trendt","u-exist","golem","medivm","koridor-2","terrarivm-generalis","99-cts-records","maskne-protect","kosmo","slot-b","kazuho","golfinho","longchamp","destrier","smthg-smthg-rcrds","common-wave","rockaedron","petit-producteur","ludgate-squatter"];entries=items.filter(p=>p.kind!=='study').sort((a,b)=>(priority.includes(a.slug)?priority.indexOf(a.slug):99)-(priority.includes(b.slug)?priority.indexOf(b.slug):99)).map(p=>({...p,href:p.slug+'.html',sub:p.category}));}
 else entries=items.filter(p=>p.category===filter).sort((a,b)=>Number(b.slug==='logo-bank')-Number(a.slug==='logo-bank')).map(p=>({...p,href:p.slug+'.html',sub:p.kind==='study'?'Research':p.images.length+' '+(p.images.length===1?'image':'images')}));
 grid.dataset.count=entries.length;grid.classList.add('terrain-cluster');grid.dataset.cluster=isStudies?'studies':'projects';
 const sameCards=depth===1&&grid.children.length===entries.length&&Array.from(grid.children).every((node,i)=>node.getAttribute('href')?.split('/').pop().replace(/\.html$/,'')===entries[i].slug);
 if(!sameCards)grid.innerHTML=entries.map((p,i)=>`<a class="project-card terrain-stone stone-${i%6}" href="${esc(p.href)}"><div class="card-image" style="--preview-ratio:${Math.max(.68,Math.min(2.1,p.previewRatio||media[p.previews[0]]?.ratio||1.12))}" data-cycle="${esc(JSON.stringify(p.previews))}">${p.motionPreview?`<picture><source media="(prefers-reduced-motion: no-preference)" srcset="../${esc(p.motionPreview)}"><img src="../${esc(p.previews[0])}" alt="" loading="${i<3?'eager':'lazy'}" decoding="async"></picture>`:`<img src="../${esc(p.previews[0])}" alt="" loading="${i<3?'eager':'lazy'}" decoding="async">`}</div><div class="card-caption"><span>${esc(p.name)} <span class="entry-arrow" aria-hidden="true">↗︎</span></span><span>${esc(p.sub)}</span></div></a>`).join('');
 const intro=document.querySelector('.index-intro'),heading=intro?.querySelector('h1'),eyebrow=intro?.querySelector('.eyebrow'),lead=intro?.querySelector('.lede'),count=intro?.querySelector('.index-count');
 if(isStudies){heading.textContent='Studies';if(lead)lead.textContent='Graphic systems, images and spatial experiments.';if(count)count.textContent=entries.length===1?'Research':entries.length+' research paths';}
 else if(depth===1){heading.textContent='Selected work.';eyebrow.textContent='CLVSTR / Selected projects';if(lead)lead.textContent='Identities, printed matter, images & motion.';if(count)count.textContent=items.filter(p=>p.kind!=='study').length+' projects / '+availableGroups.length+' fields';}
 else{heading.textContent=filter;eyebrow.innerHTML='<a href="index.html">← Fields of work</a>';if(lead)lead.textContent='Selected projects / '+String(groups.indexOf(filter)+1).padStart(2,'0');if(count)count.textContent=entries.length+(entries.length===1?' project':' projects');}
 let bar=document.querySelector('.filters,.terrain-breadcrumb');if(!bar){bar=document.createElement('nav');intro?.after(bar);}bar.className='terrain-breadcrumb';bar.setAttribute('aria-label',isStudies?'Studies navigation':'Work navigation');
 bar.innerHTML=isStudies?'<span>Archive studies / Selected series</span><a href="index.html">Selected work ↗︎</a>':'<div class="field-nav"><a href="index.html" '+(depth===1?'aria-current="page"':'')+'>All</a>'+availableGroups.map(g=>`<a href="index.html?filter=${encodeURIComponent(g)}" ${g===filter?'aria-current="page"':''}>${esc(g)}</a>`).join('')+'</div>';
 document.documentElement.classList.remove('collection-loading');document.dispatchEvent(new Event('catalogue-ready'));
}).catch(()=>document.documentElement.classList.remove('collection-loading'));
})();




