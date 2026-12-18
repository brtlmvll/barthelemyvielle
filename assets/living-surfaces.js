(()=>{'use strict';
const NS='http://www.w3.org/2000/svg',prefix=location.pathname.includes('/projects/')?'../':'',reduced=matchMedia('(prefers-reduced-motion: reduce)'),windows=[],seen=new WeakMap();
let paused=reduced.matches;try{paused=paused||sessionStorage.getItem('bv-motion')==='off';}catch{}
// T12: small responses on the existing V1 windows; captions and hit areas stay put.
let scrollImpulse=0,raf=0,timer=0,scrollEndTimer=0,previous=0,geometryDirty=true,continuous=false;
const scrollPositions=new WeakMap(),finePointer=matchMedia('(hover: hover) and (pointer: fine)');
const readySources=new Set();
const debug=new URLSearchParams(location.search).has('motion-debug')?{frames:0,masks:0,measures:0,work:[],intervals:[],steadyWork:[],steadyIntervals:[],node:null}:null;
const forms=[[[3,9],[26,2],[64,3],[93,9],[99,33],[97,71],[90,94],[62,99],[23,96],[3,87],[1,55],[2,28]],[[8,3],[35,1],[72,4],[96,14],[98,46],[95,79],[82,97],[51,99],[16,94],[2,76],[1,43],[4,18]],[[5,13],[29,3],[61,1],[90,5],[98,29],[99,66],[92,91],[64,98],[27,99],[5,87],[1,57],[2,31]]];
if(!document.body.matches('.studies-v3,.stonefield-page')){const texture=document.createElement('div');texture.className='site-texture';texture.setAttribute('aria-hidden','true');document.body.prepend(texture);}
if(document.querySelector('.study-window,.study-image,.image-open')){const css=document.createElement('link');css.rel='stylesheet';css.href=prefix+'assets/surface-response.css?v=20261218-coverage';document.head.append(css);}
const existingButton=document.querySelector('.study-motion'),button=existingButton||document.createElement('button');if(!existingButton)button.className='motion-control';button.type='button';
function state(){const off=paused||reduced.matches;document.documentElement.classList.toggle('motion-paused',off);document.documentElement.classList.toggle('study-paused',off);button.textContent=reduced.matches?'Motion reduced':off?'Motion off ◦':'Motion on ·';button.setAttribute('aria-pressed',String(!off));button.setAttribute('aria-label',reduced.matches?'System reduced motion enabled':off?'Resume motion':'Pause motion');button.disabled=reduced.matches;if(off){scrollImpulse=0;windows.forEach(resetMotion);sleep();report();}else{geometryDirty=true;wake();}}
button.addEventListener('click',()=>{paused=!paused;try{sessionStorage.setItem('bv-motion',paused?'off':'on');}catch{}state();});if(!existingButton)(document.querySelector('.sitebar')||document.querySelector('#bar')||document.body).append(button);reduced.addEventListener('change',state);state();
function el(name,attrs={}){const node=document.createElementNS(NS,name);for(const [key,value]of Object.entries(attrs))node.setAttribute(key,value);return node;}
const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{const w=seen.get(e.target);if(w){w.visible=e.isIntersecting;if(w.visible)e.target.classList.add('surface-seen');else resetMotion(w);}});geometryDirty=true;wake();},{threshold:.04});
let colours={};fetch(prefix+'assets/preview-metadata.json').then(r=>r.json()).then(data=>{colours=data;windows.forEach(w=>applyColour(w,w.current));geometryDirty=true;wake();}).catch(()=>{});
function applyColour(w,url){if(w.preserve)return;const meta=colours[url?.replace(/^\.\.\//,'')];if(!meta)return;w.host.style.setProperty('--image-ground',meta.background);if(!w.home&&!w.layoutSet){w.host.style.setProperty('--preview-ratio',Math.max(.68,Math.min(2.1,meta.ratio)));w.layoutSet=true;geometryDirty=true;}if(w.home)w.path.style.setProperty('--image-ground',meta.background);}
function setSource(w,url){if(!url||url===w.current||url===w.pending)return;const token=(w.sourceToken||0)+1;w.sourceToken=token;w.pending=url;const apply=()=>{if(w.sourceToken!==token)return;w.pending='';if((paused||reduced.matches||windows.some(v=>v.visible&&(v.motion?.active||v.motion?.target.classList.contains('is-moving')))||Math.abs(scrollImpulse)>.003)&&w.current)return;w.current=url;w.image.src=url;applyColour(w,url);if(w.home&&(w.host.dataset.section||w.host.dataset.go)==='work'){const p=projects.find(p=>p.previews.some(u=>prefix+u===url));if(p)w.host.querySelector('.sub').textContent=p.name+' / '+p.category;}wake();};if(readySources.has(url)){apply();return;}const preload=new Image();preload.decoding='async';preload.onload=()=>{readySources.add(url);apply();};preload.onerror=()=>{if(w.sourceToken===token)w.pending='';};preload.src=url;}
function register(host,home=false,preserve=false){if(seen.has(host))return seen.get(host);const svg=el('svg',{class:home?'window-svg':'surface-definitions',viewBox:'0 0 100 100','aria-hidden':'true'}),id='surface-'+windows.length,defs=el('defs'),clip=el('clipPath',{id,clipPathUnits:'objectBoundingBox'}),clipPath=el('path',{transform:'scale(.01)'});clip.append(clipPath);defs.append(clip);svg.append(defs);let image,path;
 if(home){const old=host.querySelector('svg');if(!old)return;path=el('path',{class:'window-fill'});image=document.createElement('img');image.className='window-image';image.alt='';image.style.clipPath=`url(#${id})`;svg.append(path);old.replaceWith(svg);host.querySelector('.wrap').append(image);host.classList.add('window-host');}
 else{image=host.querySelector('img');if(!image&&!preserve)return;path=clipPath;if(!preserve){host.prepend(svg);host.classList.add('window-surface');host.style.clipPath=`url(#${id})`;}else host.classList.add('v1-preserved-window');}
 const homeIndex=home?[...document.querySelectorAll('.m')].indexOf(host):-1;
 const w={host,home,preserve,homeIndex,path,clip:clipPath,image,seed:windows.length,base:forms[(home?homeIndex:windows.length)%3],hover:false,arrival:home&&!paused&&!reduced.matches?0:1,visible:false,urls:[],current:home?'':image?.getAttribute('src'),next:performance.now()+900+(windows.length%5)*110,burst:0,token:0,paintAt:0};windows.push(w);seen.set(host,w);image?.addEventListener('load',()=>{geometryDirty=true;wake();});observer.observe(host);applyColour(w,w.current);
 const target=home?host.querySelector('.wrap'):host;
 w.motion={target,x:0,y:0,angle:0,scale:1,pointer:null,bounds:null,active:false};
 target.classList.add('v1-responsive-window');
 const contact=host.closest('.study-card')||host;
 target.addEventListener('transitionend',event=>{if(event.target===target&&event.propertyName==='transform')releaseMotion(w);});
 const enter=e=>{w.hover=true;w.next=performance.now()+120;w.motion.active=e.type==='focusin'||(finePointer.matches&&e.pointerType==='mouse');w.motion.pointer=e.type==='focusin'?null:{x:e.clientX,y:e.clientY};geometryDirty=true;wake();};
 const leave=()=>{w.hover=false;w.token++;w.motion.active=false;w.motion.pointer=null;wake();};
 contact.addEventListener('pointermove',e=>{if(paused||reduced.matches||!finePointer.matches||e.pointerType!=='mouse')return;w.motion.pointer={x:e.clientX,y:e.clientY};wake();},{passive:true});
 contact.addEventListener('pointerenter',enter);contact.addEventListener('pointerleave',leave);contact.addEventListener('focusin',enter);contact.addEventListener('focusout',leave);paint(w,0);return w;
}
function pathData(points,round=.12){const near=(p,q)=>p.map((v,i)=>(v+(q[i]-v)*round).toFixed(3)).join(' ');let d='M'+near(points[0],points.at(-1));points.forEach((p,i)=>{if(i)d+=' L'+near(p,points[(i+points.length-1)%points.length]);d+=' Q'+p.map(v=>v.toFixed(3)).join(' ')+' '+near(p,points[(i+1)%points.length]);});return d+' Z';}
function paint(w,time){
 if(w.preserve)return;
 const opening=reduced.matches?1:1-Math.pow(1-w.arrival,3);
 const points=w.base.map((p,i)=>p.map((v,a)=>{
  const drift=Math.sin(time*.00048+w.seed+i*.71)*.18+Math.sin(time*.00023+i*1.9)*.09;
  const point=v+drift;
  return a===1?50+(point-50)*(.82+.18*opening):point;
 }));
 const d=pathData(points,w.home?.1:.24);w.clip.setAttribute('d',d);if(w.home)w.path.setAttribute('d',d);if(debug)debug.masks++;
}
function resetMotion(w){const m=w.motion;if(!m)return;m.x=0;m.y=0;m.angle=0;m.scale=1;m.target.classList.remove('is-moving');m.target.classList.remove('is-hovered');m.target.classList.remove('has-offset');m.target.style.removeProperty('--v1-x');m.target.style.removeProperty('--v1-y');m.target.style.removeProperty('--v1-angle');m.target.style.removeProperty('--v1-scale');}
function releaseMotion(w){if(!w.motion.active){w.motion.target.classList.remove('is-moving');wake();}}
// Measure together, only after scroll/resize/source changes; never read layout in pointermove.
function measureWindows(visible){for(const w of visible){const m=w.motion,r=m.target.getBoundingClientRect(),width=m.target.clientWidth,height=m.target.clientHeight,transform=getComputedStyle(m.target).transform,matrix=transform==='none'?null:new DOMMatrixReadOnly(transform);m.bounds={left:r.left-(matrix?.m41||0)+(r.width-width)/2,top:r.top-(matrix?.m42||0)+(r.height-height)/2,width,height};}geometryDirty=false;if(debug)debug.measures++;}
function moveWindow(w,dt){
 const m=w.motion;if(!m||!m.bounds||paused||reduced.matches)return false;
 const r=m.bounds,active=m.active,p=m.pointer;
 const px=p?Math.max(-1,Math.min(1,(p.x-r.left)/Math.max(1,r.width)*2-1)):0,py=p?Math.max(-1,Math.min(1,(p.y-r.top)/Math.max(1,r.height)*2-1)):0;
 const drift=w.home?0:Math.max(-3.5,Math.min(3.5,(innerHeight/2-r.top-r.height/2)/innerHeight*8))+scrollImpulse*(.52+(w.seed%3)*.10);
 const tx=active?px*3:0,ty=(active?-5+py*1.1:0)+drift,angle=active?px*.85:w.home?0:scrollImpulse*(w.seed%2?-.07:.07),scale=active?1.022:1;
 m.target.classList.toggle('is-hovered',active);
 if(Math.abs(tx-m.x)<.001&&Math.abs(ty-m.y)<.001&&Math.abs(angle-m.angle)<.001&&Math.abs(scale-m.scale)<.00001)return false;
 m.target.classList.add('is-moving');
 [m.x,m.y,m.angle,m.scale]=[tx,ty,angle,scale];
 m.target.classList.toggle('has-offset',Math.abs(m.x)+Math.abs(m.y)+Math.abs(m.angle)+Math.abs(m.scale-1)>.00001);
 m.target.style.setProperty('--v1-x',m.x.toFixed(3)+'px');m.target.style.setProperty('--v1-y',m.y.toFixed(3)+'px');m.target.style.setProperty('--v1-angle',m.angle.toFixed(3)+'deg');m.target.style.setProperty('--v1-scale',m.scale.toFixed(5));
 // The compositor interpolates the transform; no JS easing loop is needed.
 return false;
}
document.addEventListener('scroll',event=>{if(paused||reduced.matches)return;const root=event.target===document?document.documentElement:event.target,top=root===document.documentElement?scrollY:root.scrollTop;if(typeof top!=='number')return;const before=scrollPositions.get(root);scrollPositions.set(root,top);if(before!==undefined)scrollImpulse=Math.max(-2.5,Math.min(2.5,(top-before)*.08));geometryDirty=true;clearTimeout(scrollEndTimer);scrollEndTimer=setTimeout(()=>{scrollImpulse=0;geometryDirty=true;wake();},110);wake();},{passive:true,capture:true});
window.addEventListener('resize',()=>{geometryDirty=true;wake();},{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)sleep();else{geometryDirty=true;wake();}});
window.addEventListener('pagehide',sleep);window.addEventListener('pageshow',()=>{geometryDirty=true;wake();});
function attach(){document.querySelectorAll('.card-image,.pcover').forEach(h=>register(h));document.querySelectorAll('.m').forEach(h=>register(h,true));document.querySelectorAll('.study-window,.study-image,.image-open').forEach(h=>register(h,false,true));}
attach();document.addEventListener('catalogue-ready',()=>{attach();configure();geometryDirty=true;wake();});
let projects=[];function configure(){for(const w of windows){if(w.home){const key=w.host.dataset.section||w.host.dataset.go;const list=key==='studies'?projects.filter(p=>p.kind==='study'):key==='work'?projects.filter(p=>p.kind!=='study'):projects.filter(p=>p.category==='Photography');if(key==='work'){const priority=['logo-bank','de-saint-aise','trendt','u-exist','golem','medivm'];list.splice(0,list.length,...list.filter(p=>priority.includes(p.slug)));list.sort((a,b)=>(priority.includes(a.slug)?priority.indexOf(a.slug):99)-(priority.includes(b.slug)?priority.indexOf(b.slug):99));}w.urls=key==='studies'?['moss','hshtgs','factions','fathaer','manifestes-clvstr','dead-cat-bounce','ridgeworks','astersea'].map(s=>projects.find(p=>p.slug===s&&p.kind==='study')?.previews?.[0]).filter(Boolean).map(u=>prefix+u):key==='about'?['assets/studies-archives/manifestes-clvstr-69.webp'].map(u=>prefix+u):list.flatMap(p=>key==='studies'?p.previews:[...p.previews.slice(1,2),...p.previews.slice(0,1)]).map(u=>prefix+u).filter(u=>!/manifestes-clvstr-69/.test(u));}
 else if(w.preserve){if(w.image&&w.host.matches('.study-window')){try{w.urls=JSON.parse(w.host.dataset.slides||'[]');}catch{w.urls=[];}}}
 else{if(w.host.dataset.cycle){try{w.urls=JSON.parse(w.host.dataset.cycle).map(u=>prefix+u);}catch{}}else{const href=w.host.closest('a')?.getAttribute('href'),slug=href?.split('/').pop().replace(/\.html$/,'');const p=projects.find(p=>p.slug===slug);if(p)w.urls=p.previews.map(u=>prefix+u);}}if(w.home)w.host.classList.toggle('has-preview',w.urls.length>0);if(w.urls.length&&!w.current)setSource(w,w.urls[0]);}}
fetch(prefix+'assets/project-catalogue.json').then(r=>r.json()).then(data=>{projects=data;configure();geometryDirty=true;wake();}).catch(()=>{});
// No idle animation loop: RAF only while a surface is easing; one timer for the next image.
function sleep(){if(raf)cancelAnimationFrame(raf);clearTimeout(timer);clearTimeout(scrollEndTimer);scrollImpulse=0;raf=0;timer=0;previous=0;continuous=false;}
function wake(){clearTimeout(timer);timer=0;if(!raf&&!paused&&!reduced.matches&&!document.hidden)raf=requestAnimationFrame(frame);}
function report(){if(!debug)return;if(!debug.node){debug.node=document.createElement('output');debug.node.id='motion-diagnostics';debug.node.hidden=true;document.body.append(debug.node);}const mean=a=>a.length?a.reduce((s,n)=>s+n,0)/a.length:0;Object.assign(debug.node.dataset,{interpolation:'compositor',frames:String(debug.frames),maskPaints:String(debug.masks),geometryPasses:String(debug.measures),loopMeanMs:mean(debug.work).toFixed(3),loopMaxMs:Math.max(0,...debug.work).toFixed(3),interactiveMeanMs:mean(debug.steadyWork).toFixed(3),interactiveMaxMs:Math.max(0,...debug.steadyWork).toFixed(3),interactiveSamples:String(debug.steadyWork.length),paused:String(paused||reduced.matches),rafPending:String(!!raf)});}
function frame(now){
 const started=performance.now(),gap=previous?now-previous:0,wasContinuous=continuous;raf=0;
 if(paused||reduced.matches||document.hidden){sleep();report();return;}
 const dt=gap?Math.min(40,gap):16.667;previous=now;
 const visible=windows.filter(w=>w.host.isConnected&&w.visible&&!w.host.closest('.sheet:not(.open)'));
 if(geometryDirty)measureWindows(visible);
 let animate=false,nextImage=Infinity;
 for(const w of visible){
  if(w.arrival<1){w.arrival=Math.min(1,w.arrival+dt/460);if(now-w.paintAt>=33||w.arrival===1){paint(w,0);w.paintAt=now;}animate=animate||w.arrival<1;}
  animate=moveWindow(w,dt)||animate;
 }
 const interacting=animate||Math.abs(scrollImpulse)>.003||visible.some(w=>w.motion.active||w.motion.target.classList.contains('is-moving'));
 for(const w of visible){if(w.urls.length<2)continue;if(interacting){w.next=Math.max(w.next,now+450);continue;}if(now>=w.next){w.next=now+2400+(w.seed%3)*110;setSource(w,w.urls[(w.urls.indexOf(w.current)+1)%w.urls.length]);}nextImage=Math.min(nextImage,w.next);}
 continuous=animate;
 if(animate){if(!raf)raf=requestAnimationFrame(frame);}else{previous=0;if(Number.isFinite(nextImage))timer=setTimeout(wake,Math.max(50,nextImage-now));}
 if(debug){const work=performance.now()-started,steady=now>2000&&visible.every(w=>w.arrival===1);debug.frames++;debug.work.push(work);if(debug.work.length>300)debug.work.shift();if(steady){debug.steadyWork.push(work);if(debug.steadyWork.length>300)debug.steadyWork.shift();}if(wasContinuous&&gap>0){debug.intervals.push(gap);if(debug.intervals.length>300)debug.intervals.shift();if(steady){debug.steadyIntervals.push(gap);if(debug.steadyIntervals.length>300)debug.steadyIntervals.shift();}}report();}
}
if(debug)report();wake();
})();

