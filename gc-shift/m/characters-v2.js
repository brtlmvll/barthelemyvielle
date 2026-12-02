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
 // A thinner colored contour follows each material, including dark hair and uniforms.
 function strokeColor(source){
  if(Array.isArray(source))source=source[0];
  const c=source&&source.color?source.color.clone():new T.Color('#71826a'),h={};c.getHSL(h);
  return c.setHSL(h.s<.08?.09:h.h,Math.max(.25,h.s),Math.max(.14,Math.min(.46,h.l*.52)));
 }
 function strokeMaterial(source,skinning=false){
  const m=new T.MeshBasicMaterial({color:strokeColor(source),side:T.BackSide,skinning});
  m.name='MaterialColoredContour';m.onBeforeCompile=shader=>{shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed += normal * 0.007;')};return m;
 }
 function outline(root,{thickness=.007}={}){
  if(root.userData.characterOutline)return true;
  root.updateMatrixWorld(true);const parts=[];let unsupported=false;
  root.traverse(o=>{if(!o.isMesh||o.userData.ink)return;for(let p=o;p;p=p.parent){if(!p.visible)return;if(p===root)break}
   if(o.isSkinnedMesh){unsupported=true;return}if(o.geometry.attributes.position&&o.geometry.attributes.normal)parts.push(o);
  });
  if(unsupported||!parts.length||parts.length>48)return false;
  // One rigid bone per original mesh preserves its existing joint animation.
  // Merge only the outline; the face and all shaded source meshes stay untouched.
  const inverse=new T.Matrix4().copy(root.matrixWorld).invert(),matrix=new T.Matrix4(),normalMatrix=new T.Matrix3(),v=new T.Vector3(),n=new T.Vector3();
  const positions=[],normals=[],colors=[],indices=[],skinIndex=[],skinWeight=[];let offset=0;
  parts.forEach((o,bone)=>{matrix.multiplyMatrices(inverse,o.matrixWorld);normalMatrix.getNormalMatrix(matrix);const p=o.geometry.attributes.position,no=o.geometry.attributes.normal,ink=strokeColor(o.material);
   for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(matrix);n.fromBufferAttribute(no,i).applyNormalMatrix(normalMatrix);positions.push(v.x,v.y,v.z);normals.push(n.x,n.y,n.z);colors.push(ink.r,ink.g,ink.b);skinIndex.push(bone,0,0,0);skinWeight.push(1,0,0,0)}
   const index=o.geometry.index;if(index)for(let i=0;i<index.count;i++)indices.push(offset+index.getX(i));else for(let i=0;i<p.count;i++)indices.push(offset+i);offset+=p.count;
  });
  const geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));geometry.setAttribute('normal',new T.Float32BufferAttribute(normals,3));geometry.setAttribute('skinIndex',new T.Uint16BufferAttribute(skinIndex,4));geometry.setAttribute('skinWeight',new T.Float32BufferAttribute(skinWeight,4));geometry.setIndex(indices);
  const material=new T.MeshBasicMaterial({color:0xffffff,vertexColors:true,side:T.BackSide,skinning:true});material.onBeforeCompile=shader=>{shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed += normal * '+Number(thickness).toFixed(6)+';')};
  const edge=new T.SkinnedMesh(geometry,material);edge.name='CharacterInkBatch';edge.userData.ink=1;edge.frustumCulled=false;root.add(edge);edge.bind(new T.Skeleton(parts),root.matrixWorld.clone());root.userData.characterOutline=edge;
  return true;
 }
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
 global.GCCharacters={models,heights,prepare,bounds,material,outline,strokeColor,strokeMaterial};
})(window);
