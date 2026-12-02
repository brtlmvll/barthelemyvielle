/* GC Shift: restrained proximity greetings and direct character taps. */
(function(global){
 'use strict';
 function create({THREE:T,canvas,camera,scene,npcs,player,blocked,voice,talk,preview=()=>{},now=()=>performance.now()}){
  const ray=new T.Raycaster(),ndc=new T.Vector2(),point=new T.Vector3(),box=new T.Box3();
  const state=new WeakMap();let nextScan=0,lastVoice=-Infinity;
  const visible=o=>{for(let p=o;p;p=p.parent)if(!p.visible)return false;return true};
  const allowed=n=>n.o&&n.o!==player()&&visible(n.o)&&n.n!=='Silhouette du parvis';
  const distance=n=>{const p=player();return p?Math.hypot(n.o.position.x-p.position.x,n.o.position.z-p.position.z):Infinity};
  function memory(n){if(!state.has(n))state.set(n,{inside:false,last:-Infinity});return state.get(n)}
  function greet(n,t){voice(n);memory(n).last=t;lastVoice=t}
  function update(t){
   if(t<nextScan)return;nextScan=t+180;if(blocked()||!player()){preview(null);return}
   let closest=null,best=Infinity,nearby=null,nearDistance=2.8;
   for(const n of npcs){if(!allowed(n))continue;const m=memory(n),d=distance(n);
    if(d>3.3)m.inside=false;
    if(!n.cat&&!n.dog&&d<nearDistance){nearby=n;nearDistance=d}
    if(d<2.4&&!m.inside&&d<best){closest=n;best=d}
   }
   preview(nearby);
   if(closest){const m=memory(closest);
    // One short greeting on arrival, no repeated chatter while standing nearby.
    if(t-m.last>=12000&&t-lastVoice>=1000){m.inside=true;greet(closest,t)}
   }
  }
  function actorBox(n){
   const o=n.o,h=n.cat?.85:n.dog?1.2:(o.userData.characterVisual?.userData.character?.height||2.65);
   o.getWorldPosition(point);const r=n.cat?.42:n.dog?.5:.48;
   box.min.set(point.x-r,point.y+.05,point.z-r);box.max.set(point.x+r,point.y+h,point.z+r);return box;
  }
  function pick(x,y){
   if(blocked()||!player())return null;
   const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return null;
   ndc.set((x-rect.left)/rect.width*2-1,-(y-rect.top)/rect.height*2+1);
   camera.updateMatrixWorld(true);ray.setFromCamera(ndc,camera);
   const candidates=[];
   for(const n of npcs){if(!allowed(n)||distance(n)>10)continue;
    actorBox(n);const hit=ray.ray.intersectBox(box,new T.Vector3());
    if(hit){candidates.push({n,depth:hit.distanceTo(ray.ray.origin),direct:true});continue}
    // Enlarge small screen targets to at least 44 px, without creating DOM overlays.
    const min=new T.Vector2(Infinity,Infinity),max=new T.Vector2(-Infinity,-Infinity);let inFront=true;
    for(let i=0;i<8;i++){point.set(i&1?box.max.x:box.min.x,i&2?box.max.y:box.min.y,i&4?box.max.z:box.min.z).project(camera);if(point.z>=1||point.z<=-1){inFront=false;break}
     const sx=rect.left+(point.x+1)*rect.width/2,sy=rect.top+(1-point.y)*rect.height/2;min.x=Math.min(min.x,sx);min.y=Math.min(min.y,sy);max.x=Math.max(max.x,sx);max.y=Math.max(max.y,sy)}
    if(!inFront)continue;const cx=(min.x+max.x)/2,cy=(min.y+max.y)/2,hw=Math.max(22,(max.x-min.x)/2),hh=Math.max(22,(max.y-min.y)/2);
    if(Math.abs(x-cx)<=hw&&Math.abs(y-cy)<=hh){box.getCenter(point);candidates.push({n,depth:point.distanceTo(ray.ray.origin),direct:false})}
   }
   candidates.sort((a,b)=>Number(b.direct)-Number(a.direct)||a.depth-b.depth);
   const hits=candidates.length?ray.intersectObjects(scene.children.filter(visible),true):[];
   for(const c of candidates){
    // A visible wall or another character in front prevents talking through it.
    let obstruction=false;
    for(const hit of hits){const o=hit.object;if(!o.isMesh||!visible(o)||o.userData.ink)continue;
     if(['CircleGeometry','RingGeometry'].includes(o.geometry.type))continue;
     const materials=Array.isArray(o.material)?o.material:[o.material];if(materials.every(m=>m.depthWrite===false||m.opacity<.35))continue;
     let ancestor=o;while(ancestor&&ancestor!==c.n.o)ancestor=ancestor.parent;
     if(ancestor)break;
     if(hit.distance<c.depth-.08){obstruction=true;break}
    }
    if(!obstruction)return c.n;
   }
   return null;
  }
  function activate(n){
   if(!n||blocked()||!allowed(n)||distance(n)>10)return false;
   greet(n,now());memory(n).inside=true;preview(null);if(!n.cat&&!n.dog)talk(n);return true;
  }
  return{pick,activate,update};
 }
 function track(p,e){p.travel=Math.max(p.travel||0,Math.hypot(e.clientX-p.sx,e.clientY-p.sy))}
 function isTap(p,e,t){return !!p&&!!(p.npc||p.target)&&!p.multi&&e.type!=='pointercancel'&&e.type!=='lostpointercapture'&&t-p.t0<550&&Math.max(p.travel||0,Math.hypot(e.clientX-p.sx,e.clientY-p.sy))<=12}
 global.GCNpcInteraction={create,track,isTap};
})(window);
