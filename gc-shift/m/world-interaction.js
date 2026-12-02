/* Shared mouse/touch picking for mission objects, doors, checkpoints and the desk. */
(function(global){
 function create({THREE:T,canvas,camera,scene,targets,player,blocked,activate,tooFar,range=2.4}){
  const ray=new T.Raycaster(),ndc=new T.Vector2(),box=new T.Box3(),point=new T.Vector3();
  const visible=o=>{for(let p=o;p;p=p.parent)if(!p.visible)return false;return true};
  const owns=(o,t)=>{for(let p=o;p;p=p.parent)if((t.objects||[]).includes(p))return true;return false};
  function pick(x,y){
   if(blocked()||!player())return null;
   const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return null;
   camera.updateMatrixWorld(true);scene.updateMatrixWorld(true);
   ndc.set((x-rect.left)/rect.width*2-1,-(y-rect.top)/rect.height*2+1);ray.setFromCamera(ndc,camera);
   const candidates=[];
   for(const t of targets()){
    const r=t.radius||.65;box.min.set(t.x-r,.04,t.z-r);box.max.set(t.x+r,t.height||1.7,t.z+r);
    let hit=ray.ray.intersectBox(box,new T.Vector3());
    const direct=ray.intersectObjects((t.objects||[]).filter(visible),true).find(h=>visible(h.object));
    if(direct&&(!hit||direct.distance<hit.distanceTo(ray.ray.origin)))hit=direct.point;
    if(hit)candidates.push({t,depth:hit.distanceTo(ray.ray.origin)});
   }
   if(!candidates.length)return null;
   candidates.sort((a,b)=>a.depth-b.depth);
   const hits=ray.intersectObjects(scene.children.filter(visible),true);
   for(const c of candidates){let occluded=false;
    for(const h of hits){const o=h.object;if(!o.isMesh||!visible(o)||o.userData.ink)continue;
     if(owns(o,c.t))break;
     if(['CircleGeometry','RingGeometry','TorusGeometry'].includes(o.geometry.type)||h.point.y<.13)continue;
     const mats=Array.isArray(o.material)?o.material:[o.material];if(mats.every(m=>m.depthWrite===false||m.opacity<.35))continue;
     if(h.distance<c.depth-.08){occluded=true;break;}
    }
    if(!occluded)return c.t;
   }
   return null;
  }
  function use(t){if(!t||blocked()||!player())return false;
   // Re-resolve the exact target at release: completed/moved objectives cannot fire twice.
   const current=targets().find(n=>n.key===t.key);if(!current)return false;
   const p=player().position;if(Math.hypot(p.x-current.x,p.z-current.z)>range){tooFar(current);return false;}
   activate(current.action);return true;
  }
  return{pick,activate:use};
 }
 global.GCWorldInteraction={create};
})(window);
