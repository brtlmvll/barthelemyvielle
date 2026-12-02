/* GC Shift: one material and proportion policy for animated characters. Three r128. */
(function(global){
 'use strict';
 const T=global.THREE;
 const models={nox:'m/characters/nox-cheveux-v3.glb',gonzalo:'m/characters/gonzalo-artwork.glb',marouwa:'m/characters/marouwa-artwork.glb',jade:'m/characters/jade-cheveux-v3.glb',thomas:'m/characters/thomas-artwork.glb',oceane:'m/characters/oceane-artwork.glb'};
 const heights={nox:2.55,gonzalo:2.68,marouwa:2.65,jade:2.50,thomas:2.58,oceane:2.54};
 function material(source,gradientMap,vertexColors,outputEncoding=T.sRGBEncoding){
  if(!source)return source;
  if(source.map){source.map.encoding=outputEncoding===T.sRGBEncoding?T.sRGBEncoding:T.LinearEncoding;source.map.needsUpdate=true;}
  // glTF unlit face paint already contains the approved illustration's tones.
  if(source.isMeshBasicMaterial)return source;
  const m=new T.MeshToonMaterial({color:source.color?source.color.clone():0xffffff,map:source.map||null,
   gradientMap:gradientMap||null,vertexColors:!!vertexColors,transparent:!!source.transparent,opacity:source.opacity,
   alphaTest:source.alphaTest||0,side:source.side,depthWrite:source.depthWrite});
  if(source.emissive)m.emissive.copy(source.emissive);
  m.name=source.name;return m;
 }
 function bounds(root){
  root.updateMatrixWorld(true);const box=new T.Box3(),part=new T.Box3();
  root.traverse(o=>{if(!o.isMesh||o.userData.ink)return;let visible=true;for(let p=o;p;p=p.parent){if(!p.visible)visible=false;if(p===root)break}if(!visible)return;
   const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();part.copy(g.boundingBox).applyMatrix4(o.matrixWorld);box.union(part)});
  return box;
 }
 // Compatibility hook: no extra hull, stroke or outline draw pass. Face textures stay intact.
 function outline(root){return true}
 function prepare(root,{id,height,gradientMap,outputEncoding=T.sRGBEncoding}={}){
  root.traverse(o=>{if(!o.isMesh)return;
   const array=Array.isArray(o.material);const mats=array?o.material:[o.material];
   const converted=mats.map(m=>material(m,gradientMap,o.geometry.attributes.color,outputEncoding));
   o.material=array?converted:converted[0];o.castShadow=false;o.receiveShadow=false;
   if(o.name==='ArtworkFace')o.userData.ink=1;
  });
  // The animation mixer remains on root; the wrapper is never an animated node.
  const box=bounds(root),size=box.getSize(new T.Vector3()),target=height||heights[id]||2.55;
  if(!Number.isFinite(size.y)||size.y<=.01)throw new Error('Empty character bounds: '+id);
  const wrapper=new T.Group();wrapper.name='CharacterVisual_'+(id||root.name);wrapper.add(root);
  const scale=target/size.y;wrapper.scale.setScalar(scale);wrapper.position.set(-box.getCenter(new T.Vector3()).x*scale,-box.min.y*scale,0);
  wrapper.userData.character={id,height:target,sourceHeight:size.y,scale,foot:0,version:2};
  return wrapper;
 }
 global.GCCharacters={models,heights,prepare,bounds,material,outline};
})(window);
