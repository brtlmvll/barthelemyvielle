/* Persistent reception progress, independent of meshes and UI. */
(function(global){
 function reception(saved,completed=false){
  const raw=saved&&typeof saved==='object'?saved:{};
  let n=Number.isInteger(raw.n)?Math.max(0,Math.min(3,raw.n)):0;
  let r7=['idle','dirty','ready','done'].includes(raw.r7)?raw.r7:'idle';
  let cleaned=Array.from({length:8},(_,i)=>raw.cleaned?.[i]===true);
  if(completed)return{n:3,r7:'done',cleaned:Array(8).fill(true)};
  if(r7!=='idle')n=3;
  if(r7==='done')r7='ready';
  if(r7==='dirty'&&cleaned.every(Boolean))r7='ready';
  if(r7==='ready')cleaned.fill(true);
  if(r7==='idle')cleaned.fill(false);
  return{n,r7,cleaned};
 }
 function snapshot(ci){return{n:ci.n,r7:ci.r7,cleaned:ci.deb.map(d=>!!d.got)}}
 global.GCMissionState={reception,snapshot};
})(window);
