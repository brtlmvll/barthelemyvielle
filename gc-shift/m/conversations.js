/* Garden & City — conversations réengageables et missions de service. */
window.GCStories=function(api){
 const {S,CH,NPCS,THREE,scene,COL,makeChar,esc}=api;
 S.side={};let talkingActor=null;
 const emotions={neutral:0,happy:1,smile:1,surprised:2,worried:3,angry:4,tired:5,relieved:5};
 const rows={nox:[80,220],alba:[310,210],mila:[535,215],rico:[765,205],teo:[985,205],perrine:[1195,205],noam:[1420,220]};
 const quests=[
  {
    "id": "perrine-linge",
    "giver": "perrine",
    "name": "Le calme avant les bains",
    "reward": 3,
    "offer": "Les bains ouvrent, le linge manque. Prends un lot au chariot, puis dépose-le sur le banc du bassin. Le « parcours sérénité » commence chez nous par un aller-retour.",
    "thanks": "Linge en place, ouverture tenue. Trois points pour toi. La direction appellera probablement ça de l’anticipation.",
    "steps": [
      {
        "x": -6,
        "z": 10,
        "label": "Prendre le linge propre",
        "text": "Lot de linge pris au chariot. Rien à compter deux fois, ce qui simplifie déjà le contrôle."
      },
      {
        "x": -2.2,
        "z": -8,
        "label": "Déposer les serviettes au bassin",
        "text": "Serviettes déposées au banc du bassin. Je peux confirmer l’ouverture à Perrine."
      }
    ]
  },
  {
    "id": "gonzalo-service",
    "giver": "gonzalo",
    "name": "Le dernier tour de service",
    "reward": 4,
    "offer": "Contrôle le passe, à l’entrée de la cuisine, puis le palier devant le local technique. Reviens me faire le point. Un passage libre vaut mieux qu’un mail sur la fluidité du service.",
    "thanks": "Passe libre, palier rangé. Quatre points. On vient de terminer un plan d’action sans créer de comité.",
    "steps": [
      {
        "x": 17.6,
        "z": -8.5,
        "label": "Contrôler le passe du restaurant",
        "text": "Passe contrôlé : plateaux rangés, entrée de cuisine dégagée. Le service peut circuler sans négocier avec le mobilier."
      },
      {
        "x": 16,
        "z": -11.6,
        "label": "Contrôler le palier technique",
        "text": "Palier technique contrôlé. Rien dans le passage. Je retourne voir Gonzalo avant qu’un carton y trouve une vocation."
      }
    ]
  },
  {
    "id": "laborde-echarpe",
    "giver": "laborde",
    "name": "Une écharpe au salon",
    "reward": 2,
    "offer": "J’ai laissé mon écharpe près des fauteuils du salon. Vous me la rapportez ? Je préfère vous donner une localisation avant que cela devienne une enquête de satisfaction.",
    "thanks": "C’est bien elle. Merci. Je vais essayer de conserver mes affaires jusqu’au prochain questionnaire.",
    "steps": [
      {
        "x": 13,
        "z": 9.8,
        "label": "Récupérer l’écharpe au salon",
        "text": "Écharpe retrouvée près du fauteuil. État intact ; la réclamation peut encore être évitée."
      }
    ]
  },
  {
    "id": "valise-navette",
    "giver": "client-valise",
    "name": "Le départ de demain",
    "reward": 2,
    "offer": "Pouvez-vous vérifier mon bon de navette au poste d’accueil ? J’ai une confirmation, mais j’aimerais aussi avoir un départ.",
    "thanks": "Départ confirmé. Parfait. Je vais pouvoir passer la nuit à craindre autre chose.",
    "steps": [
      {
        "x": 20,
        "z": 16.5,
        "label": "Vérifier le bon de départ à l’accueil",
        "text": "Bon de navette retrouvé : départ confirmé. Je peux le dire au voyageur sans employer le conditionnel."
      }
    ]
  },
  {
    "id": "rando-sentier",
    "giver": "rando-elle",
    "name": "Le sentier du matin",
    "reward": 2,
    "offer": "Les indications du sentier sont au panneau de la galerie. Vous pouvez les vérifier ? On aimerait commencer la randonnée après avoir trouvé la sortie.",
    "thanks": "Merci. On confirmera la météo à l’accueil. Pour l’orientation, j’ai désormais un témoin indépendant.",
    "steps": [
      {
        "x": 13,
        "z": 18.3,
        "label": "Consulter le panneau de la galerie",
        "text": "Itinéraire repéré sur le panneau. Le rappel météo est bien visible ; je vais le transmettre avant qu’il soit traité comme une option."
      }
    ]
  }
];
 const names={perrine:'Perrine',gonzalo:'Gonzalo',laborde:'Mme Laborde','client-valise':'Voyageur','rando-elle':'Voyageuse'};
 const gonzalo=api.makeActor?api.makeActor({id:'gonzalo',n:'Gonzalo'}):makeChar({uni:'#3e3940',pants:'#34352e',sash:'#71764b',boots:'#3d3229',hair:'#39291f',skin:'#dbaf83',hs:'short',acc:['radio']});
 if(!api.makeActor)gonzalo.scale.setScalar(.98);gonzalo.position.set(18,0,11.8);gonzalo.rotation.y=-.3;
 COL.push({x1:17.65,x2:18.35,z1:11.45,z2:12.15});
 NPCS.push({o:gonzalo,talkId:'gonzalo',n:'Gonzalo',cls:'Chef de service',org:'Cauterets',m:72,voice:170,say:["On tient le service. Ne le déclarons pas trop vite, on nous retirerait quelqu’un.", "Je demande un passage libre. Si on le formalise davantage, il faudra une réunion de lancement.", "Le prochain qui dit « fluidifier » prend deux plateaux et montre."]});
 function actorId(n){
  if(n.talkId)return n.talkId;
  const c=CH.find(c=>c.n===n.n);if(c)return c.id;
  if(n.n==='Mme Laborde')return'laborde';
  if(n.n==='Voyageuse')return'rando-elle';
  if(n.n==='Voyageur')return n.org==='Pampelune'?'rando-lui':'client-valise';
  if(/peignoir/.test(n.n))return'chambre-07';
  if(/renard/.test(n.n))return'renard';if(/isard/.test(n.n))return'isard';
  if(/hermine/.test(n.n))return'hermine';
  return null;
 }
 function canTalk(n){return !n.cat&&!n.dog&&n.n!=='Silhouette du parvis'}
 function portrait(speaker,emotion='neutral'){
  const c=speaker==='{me}'?S.ch:CH.find(c=>c.n===speaker||(speaker==='Collègue'&&c.id==='rico'));
  const id=c?c.id:['Gonzalo','Direction'].includes(speaker)?'gonzalo':null;
  const e=emotions[emotion]??0;
  const crewId=({Jade:'jade',Thomas:'thomas','Océane':'oceane'})[speaker];
  if(crewId){const ce=({neutral:0,happy:1,smile:1,worried:2,angry:3,surprised:4,relieved:5,tired:2})[emotion]??0;return{src:'m/expressions-'+crewId+'.png',width:1536,height:1024,frame:[ce%3*512,Math.floor(ce/3)*512,512,512],label:speaker};}
  if(speaker==='Marouwa'){const me=({neutral:0,happy:1,smile:1,worried:2,angry:3,surprised:4,relieved:5,tired:2})[emotion]??0;return{src:'m/marouwa-expressions.png',width:768,height:512,frame:[me%3*256,Math.floor(me/3)*256,256,256],label:'Marouwa'};}
  if(id==='gonzalo'){const ge=({neutral:0,happy:1,smile:1,worried:2,angry:3,surprised:4,relieved:5,tired:3})[emotion]??0;return{src:'m/gonzalo-expressions.png',width:1536,height:1024,frame:[ge%3*512,Math.floor(ge/3)*512,512,512],label:'Gonzalo'};}
  const PV={nox:[0,0],alba:[1,0],mila:[2,0],rico:[0,1],teo:[1,1],perrine:[2,1],noam:[0,2]};
  if(id&&rows[id]){const[y,h]=rows[id];return{src:'m/expressions-equipe-alpha.png?v=20261202c',width:948,height:1659,frame:[e*158,y,158,h],label:c.n};}
  if(c)return{src:c.bust||c.art,label:c.n};
  const found=talkingActor&&talkingActor.n===speaker?talkingActor:NPCS.find(n=>n.n===speaker);const nid=(found&&actorId(found))||({Randonneur:'rando-lui',Randonneuse:'rando-elle','Client en peignoir':'chambre-07','Chambre 07':'chambre-07',Renard:'renard',Hermine:'hermine','Mme Laborde':'laborde'})[speaker]||(/Lasserre|Dufau|Prat|valise/i.test(speaker)?'client-valise':null);
  const clients=new Set(['client-valise','rando-elle','rando-lui','chambre-07','renard','hermine','laborde']);
  if(clients.has(nid)){const ne=({neutral:0,happy:1,smile:1,worried:2,angry:3,surprised:4,relieved:5,tired:5})[emotion]??0;return{src:'m/expressions-'+nid+'.png?v=20261202d',width:1536,height:1024,frame:[ne%3*512,Math.floor(ne/3)*512,512,512],label:speaker};}
  if(nid)return{src:'m/pt-'+nid+'.png',label:speaker};
  return null;
 }
 function state(q){return S.side[q.id]||{status:'off',step:0}}
 function restore(saved){
  S.side={};for(const q of quests){const s=saved&&saved[q.id];if(!s||!['active','ready','done'].includes(s.status))continue;
   const step=Number.isInteger(s.step)?Math.max(0,Math.min(q.steps.length,s.step)):0;
   S.side[q.id]={status:s.status==='active'&&step===q.steps.length?'ready':s.status,step};}
 }
 function accept(q){if(state(q).status!=='off')return;S.side[q.id]={status:'active',step:0};api.hud();api.toast('Mission acceptée · '+q.name);}
 function collect(q){if(state(q).status!=='ready')return false;S.side[q.id]={status:'done',step:q.steps.length};S.sp+=q.reward;api.energy(12);api.sfx('quete-validee');api.hud();return true;}
 function talk(n){
  talkingActor=n;if(n.el){n.el.remove();n.el=null}n.cd=performance.now()+8000;
  const P=api.player();if(P)n.o.rotation.y=Math.atan2(P.position.x-n.o.position.x,P.position.z-n.o.position.z);
  const id=actorId(n),q=quests.find(q=>q.giver===id),s=q&&state(q);
  const smallTalk=()=>api.dialog([[n.n,n.say[(n.chatIndex=(n.chatIndex||0)+1)%n.say.length],'happy'],['{me}','Je te laisse. Fais signe si ça coince avant la relève.','smile']]);
  if(!q){api.choose(n.n,'Tu as une minute ?',['Faire le point','À plus tard'],i=>{if(i===0)smallTalk()},'neutral');return}
  if(s.status==='off')api.choose(n.n,q.offer,['Je m’en occupe','Faire le point','Plus tard'],i=>{if(i===0){accept(q);api.dialog([[n.n,q.steps[0].label+'. Ensuite, reviens me faire le point.','happy']])}else if(i===1)smallTalk()},'worried');
  else if(s.status==='active')api.choose(n.n,'Comment ça avance ? Il reste à '+q.steps[s.step].label.toLowerCase()+'.',['Rappeler l’objectif','Faire le point','Continuer ma tournée'],i=>{if(i===0)api.dialog([[n.n,q.steps[s.step].label+'. Après ça, reviens me voir.','neutral']]);else if(i===1)smallTalk()},'neutral');
  else if(s.status==='ready')api.choose(n.n,'Tu as terminé ?',['Faire le compte rendu','Plus tard'],i=>{if(i===0&&collect(q))api.dialog([[n.n,q.thanks,'relieved'],['{me}','C’est fait. Je reprends ma tournée.','smile']])},'happy');
  else api.choose(n.n,'Le point est réglé. On profite du répit ou tu as autre chose ?',['Faire le point','À plus tard'],i=>{if(i===0)smallTalk()},'happy');
 }
 function objectives(){return quests.filter(q=>state(q).status==='active').map(q=>{const step=state(q).step;return{...q.steps[step],q,step,marker:targets[q.id]}})}
 function targetNear(pos,limit){let best=null,dist=limit;
  for(const o of objectives()){const d=Math.hypot(pos.x-o.x,pos.z-o.z);if(d<dist){dist=d;best={t:'side',q:o.q,step:o.step}}}
  if(best)return{best,dist};
  for(const n of NPCS){if(!canTalk(n))continue;const d=Math.hypot(pos.x-n.o.position.x,pos.z-n.o.position.z);if(d<dist){dist=d;best={t:'npc',n}}}
  return{best,dist};
 }
 function interact(q,index){const s=state(q);if(s.status!=='active'||s.step!==index)return;
  api.animate('Work');api.dialog([['{me}',q.steps[index].text,'neutral']],()=>{const current=state(q);if(current.status!=='active'||current.step!==index)return;
   current.step++;current.status=current.step===q.steps.length?'ready':'active';S.side[q.id]=current;
   api.toast(current.status==='ready'?'Retourner voir '+names[q.giver]+' · '+q.name:q.steps[current.step].label);api.hud();});
 }
 function hud(){const active=quests.filter(q=>state(q).status!=='off');if(!active.length)return'';
  return'<li class="story-head">Services & rencontres</li>'+active.map(q=>{const s=state(q),done=s.status==='done';const detail=done?'Terminée':s.status==='ready'?'Retourner voir '+names[q.giver]:q.steps[s.step].label;
   return'<li class="story-quest '+(done?'d':'')+'"><span><b>'+esc(q.name)+'</b><small>'+esc(detail)+'</small></span><i>'+(done?'✓':s.status==='ready'?'↩':s.step+'/'+q.steps.length)+'</i></li>'}).join('');
 }
 const textures={};function markerTexture(kind){if(textures[kind])return textures[kind];const cv=document.createElement('canvas');cv.width=cv.height=96;const ctx=cv.getContext('2d');ctx.fillStyle='#fffdf6';ctx.beginPath();ctx.roundRect?ctx.roundRect(10,8,76,68,16):ctx.rect(10,8,76,68);ctx.fill();ctx.fillStyle=kind==='!'?'#d77b4a':'#2f5943';ctx.font='bold 54px Avenir,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(kind,48,44);textures[kind]=new THREE.CanvasTexture(cv);return textures[kind]}
 const targets={};
 function update(t){
  for(const n of NPCS){if(!canTalk(n))continue;const id=actorId(n),q=quests.find(q=>q.giver===id);const s=q&&state(q);const kind=s&&s.status==='ready'?'✓':s&&s.status==='off'?'!':'…';
   if(!n.storyMarker){n.storyMarker=new THREE.Sprite(new THREE.SpriteMaterial({map:markerTexture(kind),transparent:true,depthTest:false,depthWrite:false}));n.storyMarker.scale.set(.55,.55,1);n.o.add(n.storyMarker)}
   n.storyMarker.material.map=markerTexture(kind);n.storyMarker.position.y=3.15+Math.sin(t/750)*.045;n.storyMarker.visible=!!api.player()&&!S.paused&&Math.hypot(api.position().x-n.o.position.x,api.position().z-n.o.position.z)<7;
  }
  for(const q of quests){const s=state(q);let marker=targets[q.id];if(!marker){marker=new THREE.Mesh(new THREE.RingGeometry(.34,.43,24),new THREE.MeshBasicMaterial({color:'#d47c52',side:THREE.DoubleSide}));marker.rotation.x=-Math.PI/2;scene.add(marker);targets[q.id]=marker}
   marker.visible=s.status==='active';if(marker.visible){const step=q.steps[s.step];marker.position.set(step.x,.065,step.z);marker.scale.setScalar(1+Math.sin(t/450)*.06);}}
 }
 return{portrait,restore,talk,targetNear,objectives,interact,hud,update,quests,state,accept,collect,actorId,get talkingActor(){return talkingActor},hold(n){talkingActor=n},close(){talkingActor=null}};
};
