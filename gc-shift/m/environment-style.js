/* Native, repeatable surfaces and shared low-poly profiles. No postprocessing. */
(function(global){
 'use strict';
 const cached=new WeakMap();
 function create(T,gradientMap){
  if(gradientMap&&cached.has(gradientMap))return cached.get(gradientMap);
  const textures=new Map();
  function texture(kind){if(textures.has(kind))return textures.get(kind);
   const canvas=document.createElement('canvas');canvas.width=canvas.height=256;const c=canvas.getContext('2d'),S=256;
   c.fillStyle='#f9f8f2';c.fillRect(0,0,S,S);
   if(kind==='wood'||kind==='parquet'){
    const n=kind==='parquet'?4:7;for(let i=0;i<n;i++){const y=i*S/n;c.fillStyle=i%2?'#eeece3':'#faf9f2';c.fillRect(0,y,S,S/n);c.fillStyle='#d9d4c6';c.fillRect(0,y,S,kind==='parquet'?2:1);for(let k=0;k<4;k++){c.strokeStyle='rgba(100,82,59,.08)';c.lineWidth=1;c.beginPath();c.moveTo(0,y+5+k*6);c.bezierCurveTo(64,y+2+k*6,174,y+8+k*6,256,y+5+k*6);c.stroke();}if(kind==='parquet'){c.fillStyle='#d4cebf';c.fillRect((i%2?70:190),y,2,S/n);}}
   }else if(kind==='tatami'){
    c.fillStyle='#f5f0df';c.fillRect(0,0,S,S);for(let y=0;y<S;y+=8){c.fillStyle=y%16?'#ebe4cf':'#f8f3e4';c.fillRect(0,y,S,2);}c.fillStyle='#c2baa4';c.fillRect(0,0,5,S);c.fillRect(0,0,S,3);c.fillStyle='#a1ad89';c.fillRect(5,0,5,S);
   }else if(kind==='linen'){
    c.fillStyle='#f8f5e9';c.fillRect(0,0,S,S);for(let y=0;y<S;y+=16){c.fillStyle='rgba(120,119,97,.06)';c.fillRect(0,y,S,2);c.fillRect(y,0,2,S);}c.fillStyle='rgba(255,255,255,.25)';c.fillRect(0,88,S,6);
   }else if(kind==='stone'){
    for(let i=0;i<6;i++)for(let j=0;j<6;j++){const x=i*S/6,y=j*S/6;c.fillStyle=(i+j)%3?'#eceee3':'#f9f8ef';c.fillRect(x+1,y+1,S/6-2,S/6-2);} 
   }else if(kind==='snow'){
    c.fillStyle='#f6faf3';c.fillRect(0,0,S,S);c.fillStyle='#f0f5ef';for(let i=0;i<14;i++){const x=(i*67)%S,y=(i*93)%S;c.beginPath();c.ellipse(x,y,18+(i%3)*7,8+(i%4)*3,-.25,0,Math.PI*2);c.fill();}
   }else if(kind==='window'){
    c.fillStyle='#c8dfd1';c.fillRect(0,0,S,S);c.fillStyle='#e9efdc';c.beginPath();c.arc(198,53,21,0,Math.PI*2);c.fill();
    const ridge=(points,color)=>{c.fillStyle=color;c.beginPath();c.moveTo(0,S);for(const[x,y]of points)c.lineTo(x,y);c.lineTo(S,S);c.closePath();c.fill()};
    ridge([[0,142],[48,61],[86,107],[144,41],[202,127],[256,72]],'#8ea894');ridge([[0,181],[64,117],[127,171],[199,104],[256,163]],'#5c8066');ridge([[0,225],[70,194],[162,218],[256,180]],'#355a43');
    c.fillStyle='#f3f1df';for(const[x,y]of [[48,61],[144,41],[199,104]]){c.beginPath();c.moveTo(x,y);c.lineTo(x-15,y+25);c.lineTo(x-3,y+19);c.lineTo(x+7,y+28);c.lineTo(x+16,y+25);c.closePath();c.fill();}
   }
   const t=new T.CanvasTexture(canvas);t.wrapS=t.wrapT=kind==='window'?T.ClampToEdgeWrapping:T.RepeatWrapping;t.anisotropy=2;t.minFilter=T.LinearMipmapLinearFilter;textures.set(kind,t);return t;
  }
  function material(color,finish=''){
   const m=new T.MeshToonMaterial({color,gradientMap});if(!finish)return m;m.map=texture(finish);
   if(finish==='window')return m;
   // Project at a physical scale, after the instance transform, rather than stretching one UV tile per piece.
   const rate={wood:1.2,parquet:.5,tatami:.55,linen:1.3,stone:.6,snow:.08}[finish]||1;
   m.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 gcSurface; varying vec3 gcNormal;\n'+shader.vertexShader;
    shader.vertexShader=shader.vertexShader.replace('#include <worldpos_vertex>',`#include <worldpos_vertex>
     vec4 gcPosition=vec4(transformed,1.0);vec3 gcN=objectNormal;
     #ifdef USE_INSTANCING
      gcPosition=instanceMatrix*gcPosition;gcN=mat3(instanceMatrix)*gcN;
     #endif
     gcSurface=(modelMatrix*gcPosition).xyz;gcNormal=normalize(mat3(modelMatrix)*gcN);`);
    shader.fragmentShader='varying vec3 gcSurface; varying vec3 gcNormal;\n'+shader.fragmentShader;
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`#ifdef USE_MAP
     vec3 gcA=abs(gcNormal);vec2 gcUV=gcA.y>max(gcA.x,gcA.z)?gcSurface.xz:(gcA.x>gcA.z?gcSurface.zy:gcSurface.xy);
     vec4 texelColor=texture2D(map,gcUV*${rate.toFixed(3)});texelColor=mapTexelToLinear(texelColor);diffuseColor*=texelColor;
     #endif`);
   };m.customProgramCacheKey=()=> 'gc-surface-'+finish+'-'+rate;return m;
  }
  function rounded(){const g=new T.BoxGeometry(1,1,1,3,3,3),p=g.attributes.position,n=g.attributes.normal,v=new T.Vector3(),q=new T.Vector3(),d=new T.Vector3(),r=.11;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);q.set(Math.max(-.5+r,Math.min(.5-r,v.x)),Math.max(-.5+r,Math.min(.5-r,v.y)),Math.max(-.5+r,Math.min(.5-r,v.z)));d.copy(v).sub(q).normalize();v.copy(q).addScaledVector(d,r);p.setXYZ(i,v.x,v.y,v.z);n.setXYZ(i,d.x,d.y,d.z);}g.computeBoundingBox();return g;}
  function pine(){const profile=[[0,-.5],[.12,-.49],[.46,-.38],[.32,-.28],[.39,-.21],[.25,-.1],[.31,-.02],[.18,.1],[.23,.17],[.12,.29],[.15,.34],[.025,.49],[0,.5]].map(([x,y])=>new T.Vector2(x,y));return new T.LatheGeometry(profile,7);}
  function mound(){return new T.SphereGeometry(.5,10,5,0,Math.PI*2,0,Math.PI/2).translate(0,-.25,0).scale(1,2,1);}
  const library={material,rounded,pine,mound,texture,dispose(){for(const t of textures.values())t.dispose();textures.clear()}};if(gradientMap)cached.set(gradientMap,library);return library;
 }
 global.GCEnvironmentStyle={create};
})(window);
