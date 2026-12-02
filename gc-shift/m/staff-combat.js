/* Shared, deterministic combat definitions. No rendering, timers or audio here. */
(function(global){
 'use strict';
 const staff={
  perrine:{id:'perrine',name:'Perrine',role:'Gérance · soins et protection',max:48,power:5,armor:2,color:'#cce4b5',
   service:{name:'Brume des thermes',kind:'heal',power:12,cost:20,detail:'Rend 12 PV et apaise les effets de faiblesse.'},
   signature:{name:'Bourrasque du Nord',kind:'damage',power:11,area:true,weak:2,cost:30,detail:'Une bourrasque du Nord–Pas-de-Calais touche tous les adversaires et réduit leurs deux prochaines attaques.'}},
  gonzalo:{id:'gonzalo',name:'Gonzalo',role:'Chef de service · garde et précision',max:54,power:6,armor:3,color:'#f0cf9a',
   service:{name:'Service carré',kind:'guard',power:2,cost:20,detail:'Organise le service : les deux prochaines attaques reçues infligent moitié moins de dégâts.'},
   signature:{name:'Estocade du Río de la Plata',kind:'damage',power:17,pierce:true,cost:35,detail:'Fantaisie d’escrime argentine et de conquistadors espagnols : une estocade précise ignore la garde adverse.'}},
  jade:{id:'jade',name:'Jade',role:'Service · soutien et fluidité',max:42,power:5,armor:1,color:'#dce4bf',
   service:{name:'Mise en place',kind:'guard',power:2,cost:15,detail:'Un service bien préparé : réduit de moitié les deux prochaines attaques reçues.'},
   signature:{name:'Service continu',kind:'damage',power:7,hits:2,cost:25,detail:'Deux passages précis et rapides, pour maintenir le rythme du service.'}},
  thomas:{id:'thomas',name:'Thomas',role:'Cuisine · puissance et récupération',max:50,power:7,armor:1,color:'#f0d7a4',
   service:{name:'Coup de feu',kind:'recover',power:6,energy:12,cost:15,detail:'Un ravitaillement au passe rend 6 PV et récupère 12 points d’énergie.'},
   signature:{name:'Flambée minute',kind:'damage',power:13,area:true,cost:30,detail:'Une flambée maîtrisée touche tous les adversaires.'}},
  oceane:{id:'oceane',name:'Océane',role:'Bar · contrôle et protection',max:44,power:5,armor:2,color:'#c6d9cd',
   service:{name:'Pause fraîcheur',kind:'heal',power:12,cost:20,detail:'Une pause au bar rend 12 PV et dissipe la faiblesse.'},
   signature:{name:'Shaker fumé',kind:'damage',power:11,weak:2,cost:25,detail:'Une brume de glace touche la cible et affaiblit ses deux prochaines attaques.'}},
  marouwa:{id:'marouwa',name:'Marouwa',role:'Réception · tempo et enchaînements',max:44,power:5,armor:1,color:'#b9ded5',
   service:{name:'Check-in éclair',kind:'recover',power:5,energy:12,cost:10,detail:'Un accueil parfaitement calé : rend 5 PV et récupère 12 points d’énergie.'},
   signature:{name:'Tourbillon de Séoul',kind:'damage',power:8,hits:2,weak:1,cost:30,detail:'Un enchaînement inspiré de la Corée : deux impacts rapides, puis une attaque adverse affaiblie.'}}
 };
 const nodes=[];
 // Preserve released node keys; new colleagues extend the three columns downward.
 for(const [i,id]of ['perrine','gonzalo','marouwa','jade','thomas','oceane'].entries())for(const [row,key]of ['service','signature'].entries()){
  const c=staff[id],move=c[key],x=(i%3)*3,y=5+Math.floor(i/3)*2+row;nodes.push({k:x+','+y,x,y,z:id==='marouwa'?'rec':['gonzalo','jade','thomas','oceane'].includes(id)?'res':'eta',id:'staff-'+id+'-'+key,n:move.name,d:c.name+' · '+move.detail,cost:row?3:2,staff:id,move:key,stat:row?'vit':'cha'});
 }
 function byName(name){return Object.values(staff).find(s=>s.name===name)||null}
 function unlocked(keys){return nodes.filter(n=>keys.has(n.k)).map(n=>({...staff[n.staff][n.move],id:n.id,owner:n.staff,ownerName:staff[n.staff].name}))}
 function effect(move,self,target){
  if(move.kind==='heal'){const old=self.hp;self.hp=Math.min(self.max,self.hp+move.power);self.weak=0;return{heal:self.hp-old,damage:0}}
  if(move.kind==='guard'){self.shield=move.power;return{guard:move.power,damage:0}}
  if(move.kind==='recover'){const old=self.hp;self.hp=Math.min(self.max,self.hp+move.power);self.energy=Math.min(100,(self.energy||0)+move.energy);return{heal:self.hp-old,energy:move.energy,damage:0}}
  let damage=0;for(let i=0;i<(move.hits||1);i++){let d=Math.max(1,move.power-(move.pierce?0:(target.armor||0)));if(self.weak>0)d=Math.max(1,Math.floor(d*.7));if(target.shield>0&&!move.pierce)d=Math.max(1,Math.ceil(d/2));damage+=d}
  target.hp=Math.max(0,target.hp-damage);if(target.shield>0)target.shield--;if(self.weak>0)self.weak--;if(move.weak)target.weak=Math.max(target.weak||0,move.weak);return{damage};
 }
 function ai(profile,turn,self){if(turn%3===0)return profile.signature;if(turn%3===1&&(profile.service.kind!=='heal'||self.hp<self.max-8))return profile.service;return{name:'Geste de métier',kind:'damage',power:profile.power,cost:0}}
 const future=[
  {id:'jade',name:'Jade',service:'Service',appearance:'Cheveux bruns raides, yeux noirs',atlas:'m/equipe-renforts.png',frame:[0,0,512,1024],portrait:[80,0,350,380],planned:false,technique:'Service continu'},
  {id:'thomas',name:'Thomas',service:'Cuisine',appearance:'Blond vénitien, yeux marron',atlas:'m/equipe-renforts.png',frame:[512,0,512,1024],portrait:[580,0,370,380],planned:false,technique:'Flambée minute'},
  {id:'oceane',name:'Océane',service:'Bar',appearance:'Cheveux longs et volumineux, smokey eye',atlas:'m/equipe-renforts.png',frame:[1024,0,512,1024],portrait:[1080,0,390,400],planned:false,technique:'Shaker fumé'}
 ];
 global.GCStaffCombat={staff,nodes,byName,unlocked,effect,ai,future};
})(window);
