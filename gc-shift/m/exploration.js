/* GC Shift · deterministic, bounded sectors. Only the current generated sector exists on GPU. */
(function(global){
 'use strict';
 const SEED=42027,ORIGIN=160;
 const names={ground:'Rez-de-chaussée',basement:'Sous-sol · services',floor1:'Étage 1 · chambres 101–108',floor2:'Étage 2 · chambres 201–208',floor3:'Étage 3 · chambres 301–308',outside:'Parc · sentier des crêtes'};
 const palette={cream:'#e6dfcb',wood:'#a17b51',darkWood:'#69563f',green:'#60764c',deep:'#36553e',cloth:'#e9e3ce',metal:'#88998d',coral:'#ba795d',snow:'#e7ece3',stone:'#929d88'};
 function random(seed){return()=>{seed|=0;seed=seed+0x6d2b79f5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
 function plan(id,seed=SEED){
  if(!names[id]||id==='ground')throw Error('Unknown generated sector: '+id);
  const r=random(seed+[...id].reduce((a,c)=>a+c.charCodeAt(0),0)),p={id,name:names[id],seed,bounds:[-25,25,-15,15],spawn:[-22,0],boxes:[],walls:[],doors:[],actions:[],labels:[],mapRooms:[],paths:[]};
  const B=(x,y,z,w,h,d,color,solid=false,shape='box')=>{const b={x,y,z,w,h,d,color:palette[color]||color,solid,shape};p.boxes.push(b);return b;};
  const wall=(x1,z1,x2,z2)=>p.walls.push({x1,z1,x2,z2});
  const sign=(text,x,z,w=2,ry=0,y=1.65)=>p.labels.push({text,x,z,w,ry,y});
  const action=(key,label,x,z,text,effect)=>p.actions.push({key:id+'-'+key,label,x,z,text,kind:'check',effect});
  const plant=(x,z)=>{B(x,0,z,.55,.5,.55,'cream');for(let i=0;i<5;i++){const a=i*Math.PI*.4;const b=B(x+Math.sin(a)*.24,.5,z+Math.cos(a)*.24,.19,.85,.55,i%2?'deep':'green',false,'leaf');b.ry=a;}};
  const bench=(x,z,ry=false)=>{B(x,.35,z,ry?.55:2.4,.15,ry?2.4:.55,'wood',true);B(x,0,z,ry?.4:1.9,.35,ry?1.9:.4,'deep');B(x,.5,z+(ry?0:.24),ry?.12:2.4,.65,ry?2.4:.12,'green')};
  const shelf=(x,z,w=2.5)=>{B(x,0,z,w,.08,.7,'wood',true);B(x,0,z-.32,w,2.1,.06,'wood');B(x-w/2+.05,0,z,.1,2.1,.7,'wood');B(x+w/2-.05,0,z,.1,2.1,.7,'wood');for(let i=0;i<4;i++){B(x,.18+i*.47,z+.05,w-.14,.035,.72,'cream');for(let j=0;j<3;j++)B(x-w*.3+j*w*.3,.24+i*.47,z+.08,w*.23,.26,.48,(i+j)%3?'cloth':'green')}};
  const bed=(x,z,twin=false)=>{const w=twin?1.3:2.35;B(x,0,z,w,.36,3.2,'darkWood',true);B(x,.36,z,w,.24,3.2,'cloth',false,'cushion').finish='linen';B(x,.6,z+.5,w,.1,1.9,'green',false,'cushion').finish='linen';for(let i=0;i<(twin?1:2);i++)B(x+(twin?0:(i-.5)*.95),.63,z-1.08,twin?1:.85,.19,.65,'cream',false,'cushion').finish='linen';B(x,.72,z+1.15,w*.95,.045,.24,'coral');B(x,.18,z-1.65,w+.14,1.05,.14,'wood');for(let i=0;i<6;i++)B(x-w/2+.1+i*(w-.2)/5,.3,z-1.56,.045,.82,.04,'cream');B(x+w/2+.5,0,z-1.2,.65,.6,.65,'wood',true);B(x+w/2+.5,.6,z-1.2,.38,.42,.38,'cream',false,'cylinder')};
  const border=()=>{wall(-25,-15,25,-15);wall(-25,15,25,15);wall(-25,-15,-25,15);wall(25,-15,25,15)};
  if(id.startsWith('floor')){
   const f=+id.slice(-1);border();B(0,-.12,0,50,.12,30,'wood').finish='parquet';B(0,.01,0,48,.025,4.7,'deep').finish='linen';
   p.mapRooms.push(['PALIER',-25,-2.5,50,5,'#33553f']);
   for(let side of [-1,1])for(let i=0;i<4;i++){
    const x=-18+i*12,z=side*8.75,number=f*100+(side<0?i+1:i+5),key=String(number),doorZ=side*2.5;
    if(i>0)wall(x-6,side*2.5,x-6,side*15);
    wall(x-6,doorZ,x-1,doorZ);wall(x+1,doorZ,x+6,doorZ);
    p.doors.push({key:id+'-door-'+key,x,z:doorZ,label:'Chambre '+key,approachZ:side*1.65});
    p.mapRooms.push(['CH. '+key,x-5.8,side<0?-14.8:2.7,11.6,12.1,i%2?'#4c654b':'#5a6c4a']);
    B(x,.025,z,11.7,.03,11.8,i%2?'cream':'cloth').finish='tatami';
    const variant=(i+f+(side>0?1:0)+Math.floor(r()*3))%3;
    if(variant===1){bed(x-2.7,z+.5,true);bed(x+.4,z+.5,true)}else bed(x-1.8,z+.4);
    B(x+3.7,.7,z+2.6,2.5,.08,.8,'wood',true);for(const dx of [-1.05,1.05])for(const dz of [-.3,.3])B(x+3.7+dx,0,z+2.6+dz,.09,.7,.09,'darkWood');B(x+3.7,.8,z+2.6,.75,.035,.5,'darkWood');for(const dx of [-.2,.2])B(x+3.7+dx,.84,z+2.6,.17,.18,.17,'cream',false,'cylinder');
    B(x+3.7,.35,z+1.6,.65,.13,.65,'green',true,'cushion').finish='linen';B(x+3.7,.48,z+1.3,.65,.6,.1,'wood');for(const dx of [-.25,.25])for(const dz of [-.25,.25])B(x+3.7+dx,0,z+1.6+dz,.08,.35,.08,'wood');B(x-4.4,0,z-3.5,1.1,2.05,1.7,'deep',true);B(x-4.4,.15,z-2.63,.025,1.75,.025,'wood');B(x-4.55,1,z-2.61,.045,.27,.05,'cream');
    B(x+3.8,0,z-3.3,2.3,.12,1.7,'stone',true);for(const dx of [-1.04,1.04])B(x+3.8+dx,.12,z-3.3,.22,.46,1.7,'cream',false,'cushion');for(const dz of [-.74,.74])B(x+3.8,.12,z-3.3+dz,1.95,.46,.22,'cream',false,'cushion');B(x+3.8,.2,z-3.3,1.85,.025,1.17,'#9fbdae');B(x+3.8,.5,z-4.1,.08,.28,.08,'metal',false,'cylinder');B(x+3.8,.75,z-3.95,.08,.06,.3,'metal');
    B(x+2.65,.05,z-3.2,.1,1.65,2.4,'cream');B(x+3.9,.02,z-1.8,2.4,.035,.1,'wood');
    B(x-1.5,.06,z+1.6,5,.02,3.2,variant===2?'coral':'green').finish='linen';B(x-1.5,.085,z+.15,4.7,.008,.035,'cream');B(x-1.5,.085,z+3.05,4.7,.008,.035,'cream');
    B(x+1.4,0,z-4.8,1.4,.4,.7,'darkWood',true);B(x+1.4,.4,z-4.8,1.1,.42,.55,'green',false,'cushion');for(const dx of [-.35,.35]){B(x+1.4+dx,.78,z-4.8,.045,.36,.045,'cream');B(x+1.4+dx,.05,z-4.48,.13,.13,.13,'darkWood',false,'leaf');}B(x+1.4,1.1,z-4.8,.74,.05,.06,'darkWood');
    plant(x+4.8,z+4.5);B(x-1.5,1.2,side*14.83,3,1.25,.04,'deep');B(x-1.5,1.25,side*14.78,2.8,1.05,.04,'#ffffff').finish='window';for(let t=-1;t<=1;t++)B(x-1.5+t*.9,1.2,side*14.7,.045,1.25,.04,'cream');B(x-1.5,1.83,side*14.7,3,.04,.05,'wood');B(x-1.5,1.22,side*14.7,3,.04,.05,'wood');for(const dx of [-1.6,1.6])B(x-1.5+dx,1.1,side*14.65,.3,1.45,.15,'cream',false,'cushion').finish='linen';
    sign(key,x,doorZ-side*.15,.8,side>0?Math.PI:0,2.1);
    if(i===1||i===3)action('room-'+key,(variant===2?'Vérifier la fenêtre · ':'Préparer le linge · ')+key,variant===2?x-1.5:x+2.3,variant===2?side*13.4:z+.2,variant===2?'Fenêtre vérifiée, joint fermé. Rien à signaler.':'Le linge propre est en place. Chambre '+key+' prête pour la relève.',{kind:variant===2?'window':'linen',x:variant===2?x-1.5:x-1.8,z:variant===2?side*14.6:z+1.25});
   }
   for(let x of [-21,3,21]){plant(x,-1.7);B(x,.02,0,1.6,.03,2,'green')}
   bench(22,0,true);sign('ÉTAGE '+f+' · 8 CHAMBRES',-23.9,-1.3,2,Math.PI/2);
   sign('ESCALIER / ASCENSEUR',-23.9,1.4,2,Math.PI/2);
  }else if(id==='basement'){
   border();B(0,-.12,0,50,.12,30,'stone');B(0,.01,0,48,.02,4.8,'green');
   const sections=[[-18,'LINGERIE'],[-6,'RÉSERVE SÈCHE'],[6,'ATELIER'],[18,'LOCAL POUBELLES']];
   p.mapRooms.push(['CIRCULATION',-25,-2.5,50,5,'#3b5344']);
   sections.forEach(([x,name],i)=>{if(i)wall(x-6,-15,x-6,-2.5);wall(x-6,-2.5,x-1,-2.5);wall(x+1,-2.5,x+6,-2.5);p.doors.push({key:'basement-door-'+i,x,z:-2.5,approachZ:-1.6,label:name});p.mapRooms.push([name,x-5.8,-14.8,11.6,12.1,'#596b4b']);sign(name,x,-2.35,2.8);
    if(i===0){for(let dx of [-3,0,3]){B(x+dx,0,-12,2.3,1.6,1.6,'cream',true);B(x+dx,.65,-11.15,1,.95,.1,'metal',false,'disc');}shelf(x-3,-6);shelf(x+2,-6);B(x,.82,-9,3,.08,1.4,'wood',true);for(const dx of [-1.35,1.35])for(const dz of [-.55,.55])B(x+dx,0,-9+dz,.1,.82,.1,'wood');action('linen','Contrôler le stock de linge',x,-7.2,'Linge trié : chambres, spa, restauration. Le stock couvre la prochaine tournée.');}
    if(i===1){shelf(x-3,-12);shelf(x+1,-12);shelf(x-3,-6);shelf(x+2,-6);for(let j=0;j<5;j++)B(x+2,0,-10+j*.6,1,.45,.5,j%2?'wood':'green',true);action('stock','Inventorier la réserve',x,-8.4,'Produits datés, cartons rangés. Les livraisons les plus anciennes passent devant.');}
    if(i===2){B(x,0,-12,8,.95,1.5,'wood',true);for(let j=0;j<5;j++){B(x-3+j*1.4,1,-12,.5,.16,.5,'metal');B(x-3+j*1.4,1.2,-14.7,.18,.6,.1,'deep');}shelf(x-3,-6);action('tools','Vérifier le matériel de maintenance',x,-9.6,'Outils revenus au tableau. Le tournevis disparu était dans la caisse des tournevis.');}
    if(i===3){for(let j=0;j<3;j++){B(x-3+j*3,0,-11,2,1.6,2,['green','metal','deep'][j],true);B(x-3+j*3,1.6,-11,2.1,.12,2.1,'cream');}B(x,0,-5,7,.16,2,'stone');action('sort','Contrôler le tri des déchets',x,-7.5,'Verre, emballages, déchets résiduels : les trois filières sont séparées.');}
   });
   bench(-14,7);shelf(-5,12);shelf(0,12);B(12,0,9,7,.8,2.3,'green',true);B(12,.8,9,7,.08,2.3,'wood');for(let i=0;i<4;i++)B(9+i*2,0,12,1,1.9,.7,'deep',true);
   sign('VESTIAIRES · PAUSE PERSONNEL',11,14.7,6,Math.PI);p.mapRooms.push(['PAUSE / VESTIAIRES',-24,3,48,11,'#3e5b46']);plant(-21,12);plant(22,12);
  }else{
   p.bounds=[-34,34,-38,42];p.spawn=[0,32];
   B(0,-.16,-32,200,.16,210,'snow').finish='snow';p.ridge=true;let loop=[[-20,20],[-24,9],[-21,-9],[-14,-21],[0,-24],[19,-22],[24,-7],[20,12],[12,20]];
   for(let pass=0;pass<2;pass++){const next=[];for(let i=0;i<loop.length;i++){const a=loop[i],b=loop[(i+1)%loop.length];next.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75]);}loop=next;}
   p.paths=loop.map((a,i)=>[...a,...loop[(i+1)%loop.length]]);p.paths.push([0,32,0,20],[0,-23,0,-32]);
   p.paths.forEach(([x1,z1,x2,z2])=>{const b=B((x1+x2)/2,.015,(z1+z2)/2,3.15,.04,Math.hypot(x2-x1,z2-z1)+.32,'stone',false,'trail');b.ry=Math.atan2(x2-x1,z2-z1);b.finish='stone';});
   p.mapRooms=[['COUR DE SERVICE',-10,23,20,15,'#59604a'],['TERRASSE',-30,-6,16,15,'#5b6d4c'],['BOUCLE FORESTIÈRE',-26,-27,52,10,'#35543d'],['BELVÉDÈRE',-8,-37,16,10,'#667859']];
   const onPath=(x,z)=>p.paths.some(([x1,z1,x2,z2])=>{const t=Math.max(0,Math.min(1,((x-x1)*(x2-x1)+(z-z1)*(z2-z1))/((x2-x1)**2+(z2-z1)**2)));return Math.hypot(x-x1-t*(x2-x1),z-z1-t*(z2-z1))<3.8});
   for(let i=0;i<80;i++){const x=-31+r()*62,z=-34+r()*70;if(onPath(x,z)||Math.abs(x)<9&&z<-26||x<-14&&Math.abs(z)<10||Math.abs(x)<12&&z>22)continue;const h=2.5+r()*3;B(x,0,z,.3,h*.3,.3,'darkWood',true);B(x,h*.15,z,h*.73,h*.85,h*.73,'deep',false,'pine').ry=r()*6.28;for(const[y,w,hh]of [[.30,.65,.35],[.59,.45,.29],[.80,.29,.27]])B(x,h*y,z,h*w,h*hh,h*w,'snow',false,'cone');}
   for(let i=0;i<32;i++){const x=i%2?-32:32,z=-34+(i/2|0)*4.7;B(x,0,z,2+r()*2,.3+r()*.45,3+r()*2,'snow',false,'mound').finish='snow';}
   for(let z of [-18,0,18,30])for(let x of [-17,17]){B(x,0,z,.12,2.6,.12,'deep');B(x,2.6,z,.4,.3,.4,'cream');}
   for(const [x,z]of [[-23,18],[23,18],[-23,-20],[23,-20]])bench(x,z);for(let i=0;i<18;i++){const x=-30+r()*60,z=-30+r()*58;if(!onPath(x,z)&&!(x<-14&&Math.abs(z)<10))B(x,0,z,1+r(),.35+r()*.4,1+r(),'stone',true,'rock');}
   B(-23,.03,1,12,.14,10,'wood').finish='parquet';bench(-27,0,true);bench(-19,0,true);B(-23,0,1,2,.75,2,'green',true);B(-23,.75,1,2.2,.1,2.2,'wood');plant(-28,5);plant(-18,5);
   B(0,.03,-33,14,.15,7,'wood').finish='parquet';for(let x=-7;x<=7;x+=2)B(x,0,-36.5,.12,1,.12,'deep',true);B(0,.95,-36.5,14,.12,.12,'wood');bench(-4,-33);bench(4,-33);
   for(let x of [-8,8]){B(x,0,29,3,1.4,2,'wood',true);B(x,1.4,29,3.1,.15,2.1,'green');for(let j=0;j<3;j++)B(x,.25+j*.4,30.02,2.8,.06,.03,'darkWood');B(x,0,30.04,.08,1.3,.04,'cream');}
   sign('RETOUR À L’HÔTEL',0,35,3.5);sign('SENTIER DES CRÊTES ↗',3,20,3);sign('BELVÉDÈRE',0,-30,3);B(0,0,-34.5,.28,1.05,.28,'metal',true,'cylinder');B(0,1.1,-34.6,.4,.4,1.3,'deep',false,'disc');B(0,1.1,-35.28,.45,.45,.07,'metal',false,'disc');
   action('panorama','Observer le panorama',0,-33,'Le belvédère domine la vallée. Le sentier de retour est balisé jusqu’à l’hôtel.');
   action('terrace','Vérifier la terrasse',-23,4,'Mobilier stable, passage dégagé. La terrasse est prête pour l’ouverture.');
   action('delivery','Contrôler la cour de livraison',0,28,'La voie de livraison reste libre. Les caisses sont à l’abri de la neige.');
  }
  if(id!=='outside')for(const w of p.walls){const x=(w.x1+w.x2)/2,z=(w.z1+w.z2)/2,ww=Math.abs(w.x2-w.x1)||.18,dd=Math.abs(w.z2-w.z1)||.18;B(x,0,z,ww+.015,.72,dd+.015,'deep').finish='wood';B(x,.72,z,ww+.04,.05,dd+.04,'wood');}
  return p;
 }
 function create({THREE:T,scene,collisions,walls,gradientMap,strokeColor,player,position,choose,toast,changed,reward,teleport}){
  let baseWorld=null;let sector='ground',active=null,group=null,checks=new Set(),opened=new Set(),visited=new Set(['ground']),generation=0;
  const resources=[],batch=new Map(),edges=[],edgeColors=[];let targets=[],sectorColliders=[],sectorWalls=[];
  const style=global.GCEnvironmentStyle?.create(T,gradientMap);
  const geometry={box:new T.BoxGeometry(1,1,1),cone:new T.ConeGeometry(.5,1,7),cylinder:new T.CylinderGeometry(.5,.5,1,10),disc:new T.CylinderGeometry(.5,.5,1,12).rotateX(Math.PI/2),rock:new T.DodecahedronGeometry(.5,0),cushion:style?style.rounded():new T.BoxGeometry(1,1,1),leaf:new T.SphereGeometry(.5,6,4),pine:style?style.pine():new T.ConeGeometry(.5,1,7),mound:style?style.mound():new T.BoxGeometry(1,1,1),trail:new T.BoxGeometry(1,1,1)};
  const edgeUnit=new T.EdgesGeometry(geometry.box).attributes.position;
  const green=new T.Color('#32523c'),matrix=new T.Matrix4(),v=new T.Vector3(),scale=new T.Vector3(),quat=new T.Quaternion();
  const baseTargets=[{key:'hotel-stairs',x:22.8,z:8.8,label:'Escalier / ascenseur · étages',kind:'stairs'},{key:'hotel-park',x:22,z:20.5,label:'Explorer le parc et le sentier',kind:'travel',to:'outside'}];
  function solid(x,z,w,d,key){const c={x1:ORIGIN+x-w/2,x2:ORIGIN+x+w/2,z1:z-d/2,z2:z+d/2,exploration:true,key};collisions.push(c);sectorColliders.push(c);return c;}
  function material(color,finish=''){const m=style?style.material(color,finish):new T.MeshToonMaterial({color,gradientMap});resources.push(m);return m;}
  function addBox(b){const finish=b.finish||([palette.wood,palette.darkWood].includes(b.color)?'wood':'');const k=b.shape+'|'+b.color+'|'+finish;if(!batch.has(k))batch.set(k,[]);batch.get(k).push(b);if(b.solid)solid(b.x,b.z,b.w,b.d);
   if(b.shape==='box'&&b.h>.08){const c=strokeColor({color:new T.Color(b.color)});for(let i=0;i<edgeUnit.count;i++){edges.push(edgeUnit.getX(i)*b.w+b.x,edgeUnit.getY(i)*b.h+b.y+b.h/2,edgeUnit.getZ(i)*b.d+b.z);edgeColors.push(c.r,c.g,c.b)}}
  }
  function label(text,x,z,w,ry=0,y=1.65){const cv=document.createElement('canvas');cv.width=512;cv.height=128;const c=cv.getContext('2d');c.fillStyle='#254b36';c.fillRect(0,0,512,128);c.fillStyle='#edf0d8';c.font='700 '+(text.length>22?24:34)+'px Avenir,system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText(text,256,64,480);const tex=new T.CanvasTexture(cv),mat=new T.MeshBasicMaterial({map:tex,side:T.DoubleSide}),geo=new T.PlaneGeometry(w,w/4),mesh=new T.Mesh(geo,mat);resources.push(tex,mat,geo);mesh.position.set(x,y,z);mesh.rotation.y=ry;mesh.userData.explorationLabel=text;group.add(mesh);return mesh;}
  function clear(){if(group){scene.remove(group);group.traverse(o=>{if(o.isInstancedMesh&&o.dispose)o.dispose()})}for(const c of sectorColliders){const i=collisions.indexOf(c);if(i>=0)collisions.splice(i,1)}for(const w of sectorWalls){const i=walls.indexOf(w);if(i>=0)walls.splice(i,1)}resources.splice(0).forEach(o=>o.dispose?.());batch.clear();edges.length=edgeColors.length=0;sectorColliders=[];sectorWalls=[];targets=[];group=null;active=null;}
  function build(id){clear();active=plan(id);group=new T.Group();group.name='ExplorableSector_'+id;group.position.x=ORIGIN;scene.add(group);generation++;
   for(const d of active.doors){for(const dx of [-.96,.96])addBox({x:d.x+dx,y:0,z:d.z,w:.13,h:2.43,d:.22,color:palette.wood,shape:'box'});addBox({x:d.x,y:2.3,z:d.z,w:2.04,h:.13,d:.22,color:palette.wood,shape:'box'});}
   active.boxes.forEach(addBox);
   for(const w of active.walls){const x=(w.x1+w.x2)/2,z=(w.z1+w.z2)/2,width=Math.abs(w.x2-w.x1)||.16,depth=Math.abs(w.z2-w.z1)||.16,geo=new T.BoxGeometry(width,2.7,depth),mesh=new T.Mesh(geo,material('#dddac5'));resources.push(geo);mesh.position.set(x,1.35,z);group.add(mesh);solid(x,z,width,depth);const desc={m:mesh,x:ORIGIN+x,z,xa:ORIGIN+w.x1,za:w.z1,xb:ORIGIN+w.x2,zb:w.z2,k:1,b:0};walls.push(desc);sectorWalls.push(desc);}
   for(const [key,items] of batch){const[shape,color,finish]=key.split('|'),mesh=new T.InstancedMesh(geometry[shape],material(color,finish),items.length);mesh.name='Modular_'+shape+'_'+color;mesh.frustumCulled=false;items.forEach((b,i)=>{quat.setFromAxisAngle(new T.Vector3(0,1,0),b.ry||0);matrix.compose(v.set(b.x,b.y+b.h/2,b.z),quat,scale.set(b.w,b.h,b.d));mesh.setMatrixAt(i,matrix)});mesh.instanceMatrix.needsUpdate=true;group.add(mesh);}
   if(edges.length){const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(edges,3));geo.setAttribute('color',new T.Float32BufferAttribute(edgeColors,3));const mat=new T.LineBasicMaterial({vertexColors:true});resources.push(geo,mat);const line=new T.LineSegments(geo,mat);line.userData.ink=1;group.add(line);}
   const casters=active.boxes.filter(b=>b.solid&&b.w<6&&b.d<6);if(casters.length){const geo=new T.CircleGeometry(.5,12).rotateX(-Math.PI/2),mat=new T.MeshBasicMaterial({color:'#263f2e',transparent:true,opacity:.13,depthWrite:false}),m=new T.InstancedMesh(geo,mat,casters.length);resources.push(geo,mat);casters.forEach((b,i)=>{matrix.makeScale(b.w*1.12,1,b.d*1.12);matrix.setPosition(b.x,.09,b.z);m.setMatrixAt(i,matrix)});m.frustumCulled=false;group.add(m);}
   if(active.ridge){const positions=[],colors=[],color=new T.Color(),peaks=[[-78,-82,15],[-44,-98,21],[-9,-89,17],[23,-109,24],[57,-91,18],[88,-111,23]],height=(x,z)=>Math.max(0,...peaks.map(([a,b,h])=>h*Math.exp(-((x-a)**2/340+(z-b)**2/260))));
    const vertex=(x,z)=>[x,height(x,z),z];for(let i=0;i<34;i++)for(let j=0;j<12;j++){const x=-108+i*6.4,z=-120+j*5.5,a=vertex(x,z),b=vertex(x+6.4,z),c=vertex(x,z+5.5),d=vertex(x+6.4,z+5.5);for(const tri of [[a,c,b],[b,c,d]]){const h=tri.reduce((n,p)=>n+p[1],0)/3;color.set(h>10?'#edf0e3':h>4.5?'#7b9185':'#8fa28d');for(const p of tri){positions.push(...p);colors.push(color.r,color.g,color.b);}}}
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals();const mat=new T.MeshToonMaterial({color:0xffffff,vertexColors:true,gradientMap});resources.push(geo,mat);group.add(new T.Mesh(geo,mat));}
   active.labels.forEach(s=>label(s.text,s.x,s.z,s.w,s.ry,s.y));
   active.doors.forEach(d=>{const geo=new T.BoxGeometry(1.75,2.3,.13),mesh=new T.Mesh(geo,material('#657a4e'));resources.push(geo);mesh.position.set(d.x,1.15,d.z);group.add(mesh);const inset=new T.Mesh(geometry.box,material('#788957','wood'));inset.scale.set(1.48,1.88,.02);inset.position.z=.075;mesh.add(inset);const handle=new T.Mesh(geometry.disc,material('#dbc392'));handle.scale.set(.09,.09,.08);handle.position.set(.62,-.1,.13);mesh.add(handle);const c=solid(d.x,d.z,1.75,.13,d.key);if(opened.has(d.key)){mesh.visible=false;c.disabled=true;}targets.push({...d,x:ORIGIN+d.x,kind:'door',label:(opened.has(d.key)?'Fermer · ':'Ouvrir · ')+d.label,objects:[mesh],mesh,collider:c});});
   active.actions.forEach(a=>{const geo=new T.CylinderGeometry(.22,.22,.07,12),mat=new T.MeshBasicMaterial({color:checks.has(a.key)?'#6a8c65':'#d9b677'}),mesh=new T.Mesh(geo,mat);resources.push(geo,mat);mesh.position.set(a.x,.1,a.z);group.add(mesh);targets.push({...a,x:ORIGIN+a.x,objects:[mesh],marker:mesh});});
   if(id==='outside')targets.push({key:'park-return',x:ORIGIN,z:33,label:'Retourner à l’hôtel',kind:'travel',to:'ground',returnAt:[22,20.5],objects:group.children.filter(o=>o.userData.explorationLabel==='RETOUR À L’HÔTEL')});
   else{targets.push({key:id+'-stairs',x:ORIGIN-22,z:0,label:'Escalier / ascenseur · changer d’étage',kind:'stairs'});const sign=label('↕ ÉTAGES',-23,0,2.5,Math.PI/2,1.9);targets[targets.length-1].objects=[sign];}
   for(const t of targets){t.objects=t.objects||[];if(t.effect){const e=t.effect,g=new T.Group();g.visible=checks.has(t.key);g.name='Prepared_'+t.key;
    if(e.kind==='linen'){for(let i=0;i<3;i++){const m=new T.Mesh(geometry.cushion,material(i===1?'#60764c':'#f0ebd9','linen'));m.scale.set(.7,.09,.45);m.position.set(e.x,.76+i*.09,e.z);g.add(m);}}
    else{const m=new T.Mesh(geometry.box,material('#789a7d'));m.scale.set(2.7,.045,.025);m.position.set(e.x,1.3,e.z);g.add(m);}group.add(g);t.prepared=g;}}

  }
  function archiveGround(hide){
   if(hide){if(!baseWorld){baseWorld=new T.Group();baseWorld.name='DormantGroundFloor';scene.add(baseWorld);for(const o of [...scene.children])if(o!==baseWorld&&o!==group&&o!==player()&&!o.isLight&&!o.isCamera)baseWorld.add(o);}baseWorld.visible=false;}
   else if(baseWorld){for(const o of [...baseWorld.children])scene.add(o);scene.remove(baseWorld);baseWorld=null;}
  }
  function enter(id,at,restore=false){if(!names[id])id='ground';sector=id;visited.add(id);if(id==='ground'){clear();archiveGround(false);}else{build(id);archiveGround(true);}const p=at|| (id==='ground'?[22.8,10.1]:[ORIGIN+active.spawn[0],active.spawn[1]]);if(id!=='ground'&&!validPosition(p[0],p[1])){p[0]=ORIGIN+active.spawn[0];p[1]=active.spawn[1];}teleport(p[0],p[1]);if(!restore)toast(names[id]+' · carte : M');changed();}
  function stairs(){const ids=['basement','ground','floor1','floor2','floor3'].filter(id=>id!==sector);choose('Escalier / ascenseur','Choisissez un niveau. Le palier reste votre point de retour.',[...ids.map(id=>names[id]),'Rester ici'],i=>{if(i<ids.length)enter(ids[i]);});}
  function use(t){if(!t)return;if(t.kind==='stairs'){stairs();return}if(t.kind==='travel'){enter(t.to,t.returnAt);return}if(t.kind==='door'){const open=!opened.has(t.key);if(open)opened.add(t.key);else opened.delete(t.key);t.mesh.visible=!open;t.collider.disabled=open;t.label=(open?'Fermer · ':'Ouvrir · ')+active.doors.find(d=>d.key===t.key).label;changed();return;}
   if(checks.has(t.key)){toast('Déjà vérifié pour cette relève.');return}checks.add(t.key);t.marker?.material.color.set('#6a8c65');if(t.prepared)t.prepared.visible=true;reward(1);toast(t.text+' · +1 point');changed();}
  baseTargets.push(
   {key:'spa-linen',x:6.4,z:-17.7,label:'Contrôler le linge du spa',kind:'check',text:'Serviettes propres et circuit du linge utilisé séparés.'},
   {key:'west-reading',x:-20.5,z:1.5,label:'Vérifier le salon de lecture',kind:'check',text:'Passage et sortie dégagés. La lampe de lecture fonctionne.'},
   {key:'bar-water',x:.5,z:-5.8,label:'Préparer le point d’eau',kind:'check',text:'Carafes remplies, verres propres. Le nécessaire est prêt pour les départs matinaux.'});
  scene.traverse(o=>{const key=o.userData.explorationTarget;if(key){const t=baseTargets.find(t=>t.key===key);if(t){t.objects=t.objects||[];t.objects.push(o);}}});
  function allTargets(){return sector==='ground'?baseTargets:targets;}
  function near(p,range=2.1){let best=null,dist=range;for(const t of allTargets()){const d=Math.hypot(p.x-t.x,p.z-t.z);if(d<dist){best=t;dist=d}}return best;}
  function snapshot(){return{version:1,seed:SEED,sector,opened:[...opened],checks:[...checks],visited:[...visited]};}
  function restore(data,at){checks=new Set((data?.checks||[]).filter(s=>typeof s==='string').slice(0,256));opened=new Set((data?.opened||[]).filter(s=>typeof s==='string').slice(0,128));visited=new Set((data?.visited||[]).filter(s=>names[s]));const id=names[data?.sector]?data.sector:'ground';if(id!=='ground')enter(id,at,true);else{sector='ground';clear();archiveGround(false);} }
  function validPosition(x,z){if(sector==='ground')return true;const[x1,x2,z1,z2]=active.bounds;return x>ORIGIN+x1+.35&&x<ORIGIN+x2-.35&&z>z1+.35&&z<z2-.35;}
  function map(){if(sector==='ground')return null;const bounds=[ORIGIN+active.bounds[0],ORIGIN+active.bounds[1],active.bounds[2],active.bounds[3]];return{bounds,paths:(active.paths.length?active.paths:[[-24,0,24,0]]).map(([a,b,c,d])=>[ORIGIN+a,b,ORIGIN+c,d]),rooms:active.mapRooms.map(([n,x,z,w,h,c])=>[n,ORIGIN+x,z,w,h,c]),goals:allTargets().filter(t=>t.kind!=='door'&&!checks.has(t.key)).map(t=>({x:t.x,z:t.z,label:t.label,state:t.kind==='check'?'active':'ready',detail:t.kind==='check'?'Contrôle de service · +1 point':'Accès et retour'})),doors:targets.filter(t=>t.kind==='door').map(t=>({x:t.x,z:t.z,open:opened.has(t.key)}))};}
  return{enter,restore,snapshot,near,use,targets:allTargets,validPosition,map,get sector(){return sector},get name(){return names[sector]},get generation(){return generation}};
 }
 function decorateGround({THREE:T,scene,collisions,gradientMap,strokeColor}){
  const style=global.GCEnvironmentStyle?.create(T,gradientMap);const forms={box:new T.BoxGeometry(1,1,1),cushion:style?style.rounded():new T.BoxGeometry(1,1,1)};const root=new T.Group();root.name='GroundServiceDetails';scene.add(root);const buckets=new Map(),edges=[],colors=[],g=new T.BoxGeometry(1,1,1),e=new T.EdgesGeometry(g).attributes.position,mat=new T.Matrix4();
  const B=(x,y,z,w,h,d,color,solid=false)=>{color=palette[color]||color;const shape=h<.25&&w>.4&&d>.4&&[palette.green,palette.cloth,palette.cream].includes(color)?'cushion':'box',finish=[palette.wood,palette.darkWood].includes(color)?'wood':shape==='cushion'?'linen':'',key=shape+'|'+color+'|'+finish;if(!buckets.has(key))buckets.set(key,[]);buckets.get(key).push({x,y,z,w,h,d});if(solid)collisions.push({x1:x-w/2,x2:x+w/2,z1:z-d/2,z2:z+d/2,explorationDecor:true});const c=strokeColor({color:new T.Color(color)});for(let i=0;i<e.count;i++){edges.push(x+e.getX(i)*w,y+h/2+e.getY(i)*h,z+e.getZ(i)*d);colors.push(c.r,c.g,c.b)}};
  const sign=(text,x,z,w=2,ry=0,y=1.6)=>{const c=document.createElement('canvas');c.width=512;c.height=128;const ctx=c.getContext('2d');ctx.fillStyle='#284e39';ctx.fillRect(0,0,512,128);ctx.fillStyle='#e8edd3';ctx.font='700 28px Avenir,system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,256,64,480);const m=new T.Mesh(new T.PlaneGeometry(w,w/4),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),side:T.DoubleSide}));m.position.set(x,y,z);m.rotation.y=ry;if(text.includes('ÉTAGES / SOUS-SOL'))m.userData.explorationTarget='hotel-stairs';if(text.includes('PARC · SENTIER'))m.userData.explorationTarget='hotel-park';root.add(m)};
  // Spa: actual sun loungers, towel return and fresh linen. Pool approaches stay clear.
  for(const x of [-5,-2,1,4]){B(x,.25,-18.5,1.15,.18,2.1,'wood',true);B(x,.43,-18.2,1.05,.08,1.4,'green');B(x,.44,-19.2,1.05,.22,.55,'cloth');}
  B(6.7,0,-18.9,1.1,1.65,2.2,'wood',true);for(let j=0;j<4;j++){B(6.65,.18+j*.36,-18.8,1,.05,2,'cream');for(let k=0;k<2;k++)B(6.6,.24+j*.36,-19.3+k*.8,.75,.19,.5,'cloth');}B(6.7,0,-16.3,.65,.7,.65,'deep',true);
  sign('LINGE PROPRE / RETOUR',6.9,-20.4,2.1);sign('PISCINE',0,-20.7,3);
  for(let x of [-13,-9.6]){B(x,0,-18.6,2.1,.38,.55,'wood',true);B(x,.38,-18.8,2.1,.5,.12,'green');}
  B(-16.5,0,-17.5,1,.9,2.4,'wood',true);for(let z of [-18.2,-17.5,-16.8])B(-16.5,.9,z,.8,.18,.45,'cloth');sign('SOINS AIGA',-23.8,-7,2.4,Math.PI/2);
  // The western passage has a purpose: a quiet reading alcove.
  B(-22,0,1.4,1.1,.42,2.8,'green',true);B(-22.5,.42,1.4,.15,.7,2.8,'deep');B(-20.9,0,2.8,1.1,.58,.7,'wood',true);B(-20.9,.58,2.8,.65,.07,.45,'cream');
  B(-23.3,0,-2.8,.7,1.8,2.6,'wood',true);for(let j=0;j<4;j++)B(-23.25,.25+j*.38,-2.8,.72,.07,2.6,'cloth');sign('LECTURE · CALME',-23.8,2.4,2.2,Math.PI/2);
  // Two chairs per restaurant table, leaving its service side free.
  for(const [x,z]of [[11.5,-10],[16,-10],[11.5,-5],[16,-1],[20.5,1.5],[11.5,2],[-.5,-4.5],[-.5,1]])for(const side of [-1,1]){B(x+side*1.1,.35,z,.55,.13,.65,'green',true);B(x+side*1.3,.48,z,.12,.65,.65,'wood');B(x+side*1.1,0,z,.4,.35,.45,'wood');}
  B(.6,0,-6,1.2,.9,.65,'wood',true);B(.6,.9,-6,1.3,.08,.75,'cream');for(let i=0;i<3;i++)B(.2+i*.35,1,-6,.17,.3,.17,i?'cloth':'green');sign('EAU · DÉPARTS MATINAUX',.6,-6.8,2.1);
  // Workshop wall and labelled storage, without closing the existing quest approaches.
  B(10,0,-20.4,2.7,.8,.6,'wood',true);B(10,.8,-20.4,2.8,.08,.65,'metal');for(let i=0;i<4;i++){B(9+i*.6,1.1,-20.7,.22,.45,.1,'green');B(23.1,0,-19.8+i*1.3,.7,.7,.9,i%2?'wood':'cream',true);}sign('MAINTENANCE',20,-20.7,3.2);
  // The two new entrances are visible in the actual hotel, not hidden behind a menu.
  B(22.8,0,8.2,1.8,.18,.6,'wood');B(22.8,.18,8.5,1.8,.18,.5,'green');sign('↕ ÉTAGES / SOUS-SOL',22.8,7.8,2.3);B(21.75,0,8,.1,2.15,.1,'wood');B(23.85,0,8,.1,2.15,.1,'wood');
  B(22.6,0,21.6,.12,1.8,.12,'wood');sign('PARC · SENTIER →',22.6,21.6,2.5);
  for(const[key,items]of buckets){const[shape,color,finish]=key.split('|');const mesh=new T.InstancedMesh(forms[shape],style?style.material(color,finish):new T.MeshToonMaterial({color,gradientMap}),items.length);mesh.frustumCulled=false;items.forEach((b,i)=>{mat.makeScale(b.w,b.h,b.d);mat.setPosition(b.x,b.y+b.h/2,b.z);mesh.setMatrixAt(i,mat)});root.add(mesh)}
  const eg=new T.BufferGeometry();eg.setAttribute('position',new T.Float32BufferAttribute(edges,3));eg.setAttribute('color',new T.Float32BufferAttribute(colors,3));const lines=new T.LineSegments(eg,new T.LineBasicMaterial({vertexColors:true}));lines.userData.ink=1;root.add(lines);return root;
 }
 global.GCExploration={plan,create,decorateGround,names,seed:SEED,origin:ORIGIN};
})(window);
