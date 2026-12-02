const fs=require('fs'),vm=require('vm'),assert=require('assert'),THREE=require('./three128.cjs');
const box={window:{},performance:{now:()=>1000}};vm.createContext(box);vm.runInContext(fs.readFileSync('outputs/interactions-carte/gc-shift/m/conversations.js','utf8'),box);
const S={sp:5,ch:{id:'nox',n:'Nox',bust:'nox.png'}},CH=[S.ch,{id:'perrine',n:'Perrine',bust:'perrine.png'}],NPCS=[{o:new THREE.Group(),n:'Perrine',say:['Ça va.']},{o:new THREE.Group(),n:'Mme Laborde',say:['Merci.']},{o:new THREE.Group(),n:'Voyageur',org:'Toulouse',say:['Bonsoir.']},{o:new THREE.Group(),n:'Voyageuse',org:'Bilbao',say:['Hola.']}];
let choice,dialogue,callback,hudCalls=0;const api={S,CH,NPCS,THREE,scene:new THREE.Scene(),COL:[],makeChar:()=>new THREE.Group(),esc:s=>s,player:()=>new THREE.Group(),position:()=>({x:0,z:0}),hud:()=>hudCalls++,toast:()=>{},energy:()=>{},sfx:()=>{},animate:()=>{},dialog:(lines,cb)=>{dialogue=lines;callback=cb},choose:(...args)=>{choice=args}};
const story=box.window.GCStories(api);assert(NPCS.some(n=>n.n==='Gonzalo'));
for(const q of story.quests){
 const actor=NPCS.find(n=>story.actorId(n)===q.giver);assert(actor,q.giver);
 story.talk(actor);assert.equal(choice[2][0],'Je m’en occupe');choice[3](0);assert.equal(story.state(q).status,'active');
 const initialStep=story.state(q).step;story.talk(actor);assert.equal(story.state(q).step,initialStep);assert(choice[1].includes('reste'));
 for(let i=0;i<q.steps.length;i++){
  story.interact(q,i);assert(callback);const completed=callback;completed();completed();assert.equal(story.state(q).step,i+1,'une interaction ne compte qu’une fois');
 }
 assert.equal(story.state(q).status,'ready');const before=S.sp;story.talk(actor);choice[3](0);assert.equal(story.state(q).status,'done');assert.equal(S.sp,before+q.reward);
 assert.equal(story.collect(q),false);assert.equal(S.sp,before+q.reward,'pas de récompense en double');story.talk(actor);assert.equal(story.state(q).status,'done');assert.equal(choice[2].length,2);
}
const saved=JSON.parse(JSON.stringify(S.side));story.restore(saved);for(const q of story.quests)assert.equal(story.state(q).status,'done');
story.restore({'perrine-linge':{status:'active',step:1}});assert.equal(story.state(story.quests[0]).step,1);const target=story.targetNear({x:story.quests[0].steps[1].x,z:story.quests[0].steps[1].z},.5);assert.equal(target.best.t,'side');
const neutral=story.portrait('Perrine','neutral'),happy=story.portrait('Perrine','happy');assert.notEqual(neutral.frame[0],happy.frame[0]);assert.equal(neutral.src,happy.src);assert(story.portrait('{me}','angry').frame);
assert.equal(story.portrait('Gonzalo','worried').frame[0],1024);assert(story.hud().includes('Le calme avant les bains'));
const report={checks:['cinq quêtes acceptables','conversations réengageables','progression séquentielle','interactions idempotentes','récompense unique','reprise de sauvegarde','détection des objectifs proches','expressions réelles dans les atlas','Gonzalo présent comme PNJ'],questCount:story.quests.length,passed:true};fs.writeFileSync('outputs/interactions-carte/verification-quests.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));
