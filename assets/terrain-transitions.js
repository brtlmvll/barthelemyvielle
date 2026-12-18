(()=>{'use strict';
const reduce=matchMedia('(prefers-reduced-motion:reduce)'),animations=new Set();let leaving=false;
const off=()=>{try{return reduce.matches||sessionStorage.getItem('bv-motion')==='off';}catch{return reduce.matches;}};
function motion(el,frames,options){const a=el.animate(frames,options);animations.add(a);a.finished.then(()=>animations.delete(a),()=>animations.delete(a));return a;}
/* Page curtain (same as the home Information wipe): a dark panel covers from the left, the next page is revealed to the right.
   Driven here rather than by native view transitions so it plays the same in every browser. */
const root=document.documentElement,WIPE=420;
function bvGo(href){if(off()){location.assign(href);return;}if(leaving)return;leaving=true;try{sessionStorage.setItem('bv-wipe','1');}catch{}root.classList.remove('bv-enter');root.classList.add('bv-leave');setTimeout(()=>location.assign(href),WIPE+20);}
window.bvGo=bvGo;
if(root.classList.contains('bv-enter'))setTimeout(()=>root.classList.remove('bv-enter'),WIPE+200);
addEventListener('pageshow',e=>{leaving=false;for(const a of animations)a.cancel();root.classList.remove('bv-leave');if(e.persisted)root.classList.remove('bv-enter');});
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||a.target||a.hasAttribute('download'))return;const u=new URL(a.href,location.href);if(u.origin!==location.origin||!/^https?:$/.test(u.protocol)||u.pathname===location.pathname&&u.search===location.search)return;e.preventDefault();bvGo(u.href);});
// T15: V1 windows are handled only by living-surfaces.js.
// Do not mount the legacy canvas halo or replay a second blur entrance.
})();
