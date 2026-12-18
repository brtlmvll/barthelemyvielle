/* Test real registration/source functions against SVG and existing masked containers. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const source=fs.readFileSync(path.resolve(__dirname,'../../assets/living-surfaces.js'),'utf8');
function node(){const classes=new Set(),styles=new Map(),events={};return {classes,styles,events,style:{setProperty:(k,v)=>styles.set(k,v)},classList:{add:k=>classes.add(k)},append(){},setAttribute(){},addEventListener:(k,fn)=>events[k]=fn};}
const svg=node(),button=node(),card=node();let prepends=0,painted=0,wakes=0,observed=0;
const host={...node(),dataset:{},querySelector:selector=>selector==='img'?null:svg,closest:()=>card,prepend:()=>prepends++};
const c={document:{querySelectorAll:()=>[]},el:node,windows:[],seen:new WeakMap(),forms:[[],[],[]],observer:{observe:()=>observed++},sizeObserver:{observe(){}},applyColour(){},paint:w=>{if(!w.preserve)painted++;},performance:{now:()=>0},paused:false,reduced:{matches:false},finePointer:{matches:true},geometryDirty:false,wake:()=>wakes++,releaseMotion(){}};
vm.createContext(c);vm.runInContext(source.slice(source.indexOf('function register('),source.indexOf('function pathData(')),c);
const w=c.register(host,false,true);
assert(w,'SVG-only Studies window must register');assert.equal(w.image,null);assert.equal(prepends,0,'Preserve original mask and SVG crop');assert.equal(painted,0);assert.equal(observed,1);assert(host.classes.has('v1-responsive-window'));
card.events.focusin({type:'focusin'});assert(w.motion.active,'Keyboard focus on the project link activates its window');assert.equal(w.motion.pointer,null);
card.events.focusout();assert(!w.motion.active);assert.equal(c.register(host,false,true),w);assert.equal(observed,1,'No duplicate registration');
// Completed image requests cannot change the image while contact or pause is active.
let loads=[],current='old.jpg';
Object.assign(c,{readySources:new Set(),Image:class {constructor(){loads.push(this);}},scrollImpulse:0});
vm.runInContext(source.slice(source.indexOf('function setSource('),source.indexOf('function register(')),c);
const slide={visible:true,host,home:false,current,image:{set src(v){current=v;}},motion:{active:false,target:{classList:{contains:()=>false}}}};c.windows=[slide];
c.setSource(slide,'new.jpg');slide.motion.active=true;loads[0].onload();assert.equal(current,'old.jpg');
slide.motion.active=false;c.setSource(slide,'new.jpg');assert.equal(current,'new.jpg','A cached source can apply after contact ends');
c.setSource(slide,'next.jpg');c.paused=true;loads[1].onload();assert.equal(current,'new.jpg','Pause also blocks an in-flight image');
console.log('Passed: SVG-only registration, mask/crop preservation, parent-link focus, no duplicates, deferred sources during contact and pause.');
