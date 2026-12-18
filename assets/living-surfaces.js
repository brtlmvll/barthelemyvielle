(()=>{'use strict';
const NS='http://www.w3.org/2000/svg',prefix=location.pathname.includes('/projects/')?'../':'',reduced=matchMedia('(prefers-reduced-motion: reduce)'),windows=[],seen=new WeakMap();
let paused=reduced.matches;try{paused=paused||sessionStorage.getItem('bv-motion')==='off';}catch{}
// T12: small responses on the existing V1 windows; captions and hit areas stay put.
let scrollImpulse=0,lastPaint=0;
const scrollPositions=new WeakMap(),finePointer=matchMedia('(hover: hover) and (pointer: fine)');
const forms=[[[3,9],[26,2],[64,3],[93,9],[99,33],[97,71],[90,94],[62,99],[23,96],[3,87],[1,55],[2,28]],[[8,3],[35,1],[72,4],[96,14],[98,46],[95,79],[82,97],[51,99],[16,94],[2,76],[1,43],[4,18]],[[5,13],[29,3],[61,1],[90,5],[98,29],[99,66],[92,91],[64,98],[27,99],[5,87],[1,57],[2,31]]];
const texture=document.createElement('div');texture.className='site-texture';texture.setAttribute('aria-hidden','true');document.body.prepend(texture);
const button=document.createElement('button');button.className='motion-control';button.type='button';
function state(){document.documentElement.classList.toggle('motion-paused',paused);button.textContent=paused?'Motion off ◦':'Motion on ·';button.setAttribute('aria-pressed',String(!paused));button.setAttribute('aria-label',paused?'Resume motion':'Pause motion');if(paused||reduced.matches){scrollImpulse=0;windows.forEach(resetMotion);}}
button.addEventListener('click',()=>{paused=!paused;try{sessionStorage.setItem('bv-motion',paused?'off':'on');}catch{}state();});(document.querySelector('.sitebar')||document.querySelector('#bar')||document.body).append(button);reduced.addEventListener('change',()=>{paused=reduced.matches;state();});state();
function el(name,attrs={}){const node=document.createElementNS(NS,name);for(const [key,value]of Object.entries(attrs))node.setAttribute(key,value);return node;}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{const w=seen.get(e.target);if(w){w.visible=e.isIntersecting;if(w.visible)e.target.classList.add('surface-seen');}}),{threshold:.04});
let colours={};fetch(prefix+'assets/preview-metadata.json').then(r=>r.json()).then(data=>{colours=data;windows.forEach(w=>applyColour(w,w.current));}).catch(()=>{});
function applyColour(w,url){const meta=colours[url?.replace(/^\.\.\//,'')];if(!meta)return;w.host.style.setProperty('--image-ground',meta.background);if(!w.home&&!w.layoutSet){w.host.style.setProperty('--preview-ratio',Math.max(.68,Math.min(2.1,meta.ratio)));w.layoutSet=true;}if(w.home)w.path.style.setProperty('--image-ground',meta.background);}
function setSource(w,url,force=false){if(!url||url===w.current)return;const preload=new Image();preload.onload=()=>{if(paused&&w.current)return;w.current=url;w.image.src=url;applyColour(w,url);if(w.home&&(w.host.dataset.section||w.host.dataset.go)==='work'){const p=projects.find(p=>p.previews.some(u=>prefix+u===url));if(p)w.host.querySelector('.sub').textContent=p.name+' / '+p.category;}};preload.src=url;}
function register(host,home=false){if(seen.has(host))return seen.get(host);const svg=el('svg',{class:home?'window-svg':'surface-definitions',viewBox:'0 0 100 100','aria-hidden':'true'}),id='surface-'+windows.length,defs=el('defs'),clip=el('clipPath',{id,clipPathUnits:'objectBoundingBox'}),clipPath=el('path',{transform:'scale(.01)'});clip.append(clipPath);defs.append(clip);svg.append(defs);let image,path;
 if(home){const old=host.querySelector('svg');if(!old)return;path=el('path',{class:'window-fill'});image=document.createElement('img');image.className='window-image';image.alt='';image.style.clipPath=`url(#${id})`;svg.append(path);old.replaceWith(svg);host.querySelector('.wrap').append(image);host.classList.add('window-host');}
 else{image=host.querySelector('img');if(!image)return;path=clipPath;host.prepend(svg);host.classList.add('window-surface');host.style.clipPath=`url(#${id})`;}
 const homeIndex=home?[...document.querySelectorAll('.m')].indexOf(host):-1;
 const w={host,home,homeIndex,path,clip:clipPath,image,seed:windows.length,base:forms[(home?homeIndex:windows.length)%3],hover:false,arrival:home?0:1,visible:false,urls:[],current:home?'':image.getAttribute('src'),next:performance.now()+900+(windows.length%5)*110,burst:0,token:0};windows.push(w);seen.set(host,w);observer.observe(host);applyColour(w,w.current);
 const target=home?host.querySelector('.wrap'):host;
 w.motion={target,x:0,y:0,angle:0,scale:1,px:0,py:0,active:false};
 target.classList.add('v1-responsive-window');
 const enter=e=>{w.hover=true;w.next=performance.now()+120;w.motion.active=e.type==='focusin'||(finePointer.matches&&e.pointerType==='mouse');};
 const leave=()=>{w.hover=false;w.token++;w.motion.active=false;w.motion.px=0;w.motion.py=0;};
 host.addEventListener('pointermove',e=>{if(paused||reduced.matches||!finePointer.matches||e.pointerType!=='mouse')return;const r=host.getBoundingClientRect();w.motion.px=Math.max(-1,Math.min(1,(e.clientX-r.left)/r.width*2-1));w.motion.py=Math.max(-1,Math.min(1,(e.clientY-r.top)/r.height*2-1));},{passive:true});
 host.addEventListener('pointerenter',enter);host.addEventListener('pointerleave',leave);host.addEventListener('focusin',enter);host.addEventListener('focusout',leave);paint(w,0);return w;
}
function pathData(points,round=.12){const near=(p,q)=>p.map((v,i)=>(v+(q[i]-v)*round).toFixed(3)).join(' ');let d='M'+near(points[0],points.at(-1));points.forEach((p,i)=>{if(i)d+=' L'+near(p,points[(i+points.length-1)%points.length]);d+=' Q'+p.map(v=>v.toFixed(3)).join(' ')+' '+near(p,points[(i+1)%points.length]);});return d+' Z';}
function paint(w,time){
 const opening=reduced.matches?1:1-Math.pow(1-w.arrival,3);
 const points=w.base.map((p,i)=>p.map((v,a)=>{
  const drift=Math.sin(time*.00048+w.seed+i*.71)*.18+Math.sin(time*.00023+i*1.9)*.09;
  const point=v+drift;
  return a===1?50+(point-50)*(.82+.18*opening):point;
 }));
 const d=pathData(points,w.home?.1:.24);w.clip.setAttribute('d',d);if(w.home)w.path.setAttribute('d',d);
}
function resetMotion(w){const m=w.motion;if(!m)return;m.x=0;m.y=0;m.angle=0;m.scale=1;m.target.style.removeProperty('--v1-x');m.target.style.removeProperty('--v1-y');m.target.style.removeProperty('--v1-angle');m.target.style.removeProperty('--v1-scale');}
function moveWindow(w,dt){
 const m=w.motion;if(!m||paused||reduced.matches)return;
 const active=m.active,hoverY=active?-4:0;
 let drift=0;
 if(!w.home){const r=w.host.getBoundingClientRect(),centre=r.top+r.height/2-m.y;drift=Math.max(-4,Math.min(4,(innerHeight/2-centre)/innerHeight*9))+scrollImpulse*(.52+(w.seed%3)*.10);}
 const tx=active?m.px*1.5:0,ty=hoverY+drift+(active?m.py*.8:0),angle=active?m.px*.5:0,scale=active?1.012:1;
 const ease=1-Math.exp(-dt/(active?105:150));
 const next=[m.x+(tx-m.x)*ease,m.y+(ty-m.y)*ease,m.angle+(angle-m.angle)*ease,m.scale+(scale-m.scale)*ease];
 if(Math.abs(next[0]-m.x)+Math.abs(next[1]-m.y)+Math.abs(next[2]-m.angle)+Math.abs(next[3]-m.scale)<.002)return;
 [m.x,m.y,m.angle,m.scale]=next;
 m.target.style.setProperty('--v1-x',m.x.toFixed(3)+'px');m.target.style.setProperty('--v1-y',m.y.toFixed(3)+'px');m.target.style.setProperty('--v1-angle',m.angle.toFixed(3)+'deg');m.target.style.setProperty('--v1-scale',m.scale.toFixed(5));
}
document.addEventListener('scroll',event=>{if(paused||reduced.matches)return;const root=event.target===document?document.documentElement:event.target,top=root===document.documentElement?scrollY:root.scrollTop;if(typeof top!=='number')return;const before=scrollPositions.get(root);scrollPositions.set(root,top);if(before!==undefined)scrollImpulse=Math.max(-2.5,Math.min(2.5,(top-before)*.08));},{passive:true,capture:true});
function attach(){document.querySelectorAll('.card-image,.pcover').forEach(h=>register(h));document.querySelectorAll('.m').forEach(h=>register(h,true));}
attach();document.addEventListener('catalogue-ready',()=>{attach();configure();});
let projects=[];function configure(){for(const w of windows){if(w.home){const key=w.host.dataset.section||w.host.dataset.go;const list=key==='studies'?projects.filter(p=>p.kind==='study'):key==='work'?projects.filter(p=>p.kind!=='study'):projects.filter(p=>p.category==='Photography');if(key==='work'){const priority=['logo-bank','de-saint-aise','trendt','u-exist','golem','medivm'];list.splice(0,list.length,...list.filter(p=>priority.includes(p.slug)));list.sort((a,b)=>(priority.includes(a.slug)?priority.indexOf(a.slug):99)-(priority.includes(b.slug)?priority.indexOf(b.slug):99));}w.urls=key==='studies'?['moss','hshtgs','factions','fathaer','manifestes-clvstr','dead-cat-bounce','ridgeworks','astersea'].map(s=>projects.find(p=>p.slug===s&&p.kind==='study')?.previews?.[0]).filter(Boolean).map(u=>prefix+u):key==='about'?['assets/studies-archives/manifestes-clvstr-69.webp'].map(u=>prefix+u):list.flatMap(p=>key==='studies'?p.previews:[...p.previews.slice(1,2),...p.previews.slice(0,1)]).map(u=>prefix+u).filter(u=>!/manifestes-clvstr-69/.test(u));}
 else{if(w.host.dataset.cycle){try{w.urls=JSON.parse(w.host.dataset.cycle).map(u=>prefix+u);}catch{}}else{const href=w.host.closest('a')?.getAttribute('href'),slug=href?.split('/').pop().replace(/\.html$/,'');const p=projects.find(p=>p.slug===slug);if(p)w.urls=p.previews.map(u=>prefix+u);}}if(w.home)w.host.classList.toggle('has-preview',w.urls.length>0);if(w.urls.length&&!w.current)setSource(w,w.urls[0]);}}
fetch(prefix+'assets/project-catalogue.json').then(r=>r.json()).then(data=>{projects=data;configure();}).catch(()=>{});
let previous=0,elapsed=0;function frame(now){requestAnimationFrame(frame);const dt=Math.min(50,now-(previous||now));previous=now;if(document.hidden)return;if(!paused)elapsed+=dt;scrollImpulse*=Math.exp(-dt/130);const paintDue=now-lastPaint>=42;if(paintDue)lastPaint=now;for(const w of windows){if(!w.host.isConnected||!w.visible||w.host.closest('.sheet:not(.open)'))continue;if(!paused){w.arrival=Math.min(1,w.arrival+dt/460);moveWindow(w,dt);if(paintDue)paint(w,elapsed);}if(!paused&&!reduced.matches&&w.urls.length>1&&now>w.next){w.next=now+(w.hover?460:1100)+(w.seed%3)*53;const i=(w.urls.indexOf(w.current)+1)%w.urls.length;setSource(w,w.urls[i],true);}}}requestAnimationFrame(frame);
})();
