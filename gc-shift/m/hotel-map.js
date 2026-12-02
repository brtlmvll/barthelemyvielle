/* On-demand SVG floor plan: no mini-map rendering in the game loop. */
(function(global){
 const rooms=[
  ['SOINS',-24,-21,9,15,'#2c5140'],['BASSIN',-15,-21,7,15,'#294c44'],['PISCINE',-8,-21,16,14,'#2c5e58'],
  ['TECHNIQUE',8,-21,16,8,'#3f5141'],['COULOIR',-24,-6,16,11,'#294333'],['JACUZZI',-8,-7,5,12,'#2d5550'],
  ['CHAMBRES',-24,5,21,13,'#36513c'],['SALON',-3,3,11,15,'#3c543a'],['BAR',-3,-7,11,10,'#46543c'],
  ['RESTAURANT',8,-13,16,19,'#40593c',13,-3.5],['CUISINE',18.5,-13,5.5,8.5,'#667047',21.2,-11.5],
  ['HALL',8,6,16,12,'#34543e',15,9],['ACCUEIL',20.4,10.6,3.6,7,'#56724e',22.2,15],
  ['GALERIE',-3,18,27,5,'#496344'],['JARDIN',-24,23,48,13,'#2d4d36'],['PRÉ DES MARMOTTES',-24,45,48,17,'#374c36']
 ];
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function create({svg,list,caption}){
  let data=null,zoom=1,center={x:0,z:21},selected=null;
  const colors={active:'#f0b887',locked:'#82998a',ready:'#d9e8ab'};
  function view(){const b=data?.bounds||[-28,28,-24,66];const w=(b[1]-b[0]+4)/zoom,h=(b[3]-b[2]+4)/zoom;svg.setAttribute('viewBox',`${center.x-w/2} ${center.z-h/2} ${w} ${h}`)}
  function render(snapshot){data=snapshot;selected=null;zoom=1;center=snapshot.bounds?{x:(snapshot.bounds[0]+snapshot.bounds[1])/2,z:(snapshot.bounds[2]+snapshot.bounds[3])/2}:{x:0,z:21};draw();list.scrollTop=0;}
  function draw(){if(!data)return;
   const bounds=data.bounds||[-28,28,-24,66];let html=`<rect x="${bounds[0]-2}" y="${bounds[2]-2}" width="${bounds[1]-bounds[0]+4}" height="${bounds[3]-bounds[2]+4}" fill="#142e23"/>`;
   html+=(data.rooms||rooms).map(([name,x,z,w,h,color,lx,lz])=>`<g><rect x="${x}" y="${z}" width="${w}" height="${h}" rx=".35" fill="${color}" stroke="#7c9470" stroke-width=".13"/><text x="${lx??x+w/2}" y="${lz??z+h/2}" text-anchor="middle" fill="#e6eed3" font-family="Avenir,system-ui,sans-serif" font-size="${name==='ACCUEIL'?.8:name==='CUISINE'?1:1.15}" font-weight="700">${name}</text></g>`).join('');
   if(!data.rooms)html+='<path d="M 14 36 L 14 45" stroke="#627552" stroke-width="2.5"/><text x="-24" y="-22" fill="#d5e0c3" font-size="1.2">N ↑</text>';
   html+=(data.paths||[]).map(([a,b,c,d])=>`<path d="M${a} ${b}L${c} ${d}" stroke="#9aae7e" stroke-width="2" fill="none"/>`).join('');
   html+=data.walls.filter(w=>Number.isFinite(w.xa)&&w.m.visible).map(w=>`<path d="M${w.xa} ${w.za}L${w.xb} ${w.zb}" stroke="#c2cba8" stroke-width=".32"/>`).join('');
   html+=data.doors.map(d=>`<rect x="${d.x-.45}" y="${d.z-.45}" width=".9" height=".9" fill="${d.open?'#658964':'#e7b28a'}" stroke="#142e23" stroke-width=".15"/>`).join('');
   html+=data.goals.map((g,i)=>`<g data-goal="${i}"><circle cx="${g.x}" cy="${g.z}" r="${selected===i?1.1:.7}" fill="${colors[g.state]||colors.active}" stroke="#10291f" stroke-width=".25"/><text x="${g.x}" y="${g.z+.35}" text-anchor="middle" fill="#10291f" font-size="1" font-weight="800">${i+1}</text></g>`).join('');
   const p=data.player,deg=-p.yaw*180/Math.PI;
   html+=`<g transform="translate(${p.x},${p.z}) rotate(${deg})"><circle r="1.15" fill="#e7f2ce" stroke="#142e23" stroke-width=".28"/><path d="M0 -1.65 L-.62 .3 L0 -.05 L.62 .3Z" fill="#10291f"/></g>`;
   svg.innerHTML=html;view();caption.textContent=selected===null?'Votre position et les objectifs en cours':data.goals[selected].label;
   list.innerHTML=data.goals.length?data.goals.map((g,i)=>`<button data-goal="${i}" class="${selected===i?'selected':''}"><b style="color:${colors[g.state]||colors.active}">${i+1}</b><span>${esc(g.label)}<small>${esc(g.detail||'Accessible')}</small></span></button>`).join(''):'<p>Aucun objectif restant.</p>';
  }
  function focus(index){if(!data?.goals[index])return;selected=index;const g=data.goals[index];center={x:g.x,z:g.z};zoom=2;draw();list.querySelector?.('[data-goal="'+index+'"]')?.focus()}
  for(const el of [svg,list])el.addEventListener('click',e=>{const b=e.target.closest('[data-goal]');if(b)focus(+b.dataset.goal)});
  function scale(delta){zoom=Math.max(1,Math.min(3,zoom+delta));if(zoom===1){center=data.bounds?{x:(data.bounds[0]+data.bounds[1])/2,z:(data.bounds[2]+data.bounds[3])/2}:{x:0,z:21};selected=null}draw()}
  function locate(){if(!data)return;center={x:data.player.x,z:data.player.z};zoom=2;selected=null;draw()}
  return{render,scale,locate};
 }
 global.GCHotelMap={create};
})(window);
