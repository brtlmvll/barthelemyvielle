const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..'),html=fs.readFileSync(path.join(root,'main.html'),'utf8'),nodes=[];
// Execute the actual home builder before the deferred V1 engine can run.
const fragment=html.slice(html.indexOf('  var MASSES='),html.indexOf('  /* navigation */'));
const document={getElementById:()=>({appendChild:e=>nodes.push(e)}),createElement:tag=>({tag,dataset:{},innerHTML:''})};
vm.runInNewContext(fragment,{document,wireFrag(){}});
assert.equal(nodes.length,3);assert.deepEqual(nodes.map(n=>n.dataset.section),['work','studies','about']);
for(const node of nodes){assert.match(node.innerHTML,/<svg viewBox="0 0 100 100" aria-hidden="true"><\/svg>/);assert(!/<image|<filter|class="frag"|assets\/fashion|signes\.webp/.test(node.innerHTML),'Bootstrap cannot expose old art or displaced silhouettes');}
assert(html.includes('#home .m:not(.window-host) .wrap{visibility:hidden}'));
assert(!html.includes('function massSVG('));
const transitions=fs.readFileSync(path.join(root,'assets/terrain-transitions.js'),'utf8');
assert(!transitions.includes("createElement('canvas')"));assert(!transitions.includes('function reveal('));assert(transitions.includes('function bvGo('));assert(transitions.includes("addEventListener('pageshow'"));
console.log('Passed: three empty bootstrap slots, no legacy artwork/filter/fragments, guarded first paint, no canvas or duplicate blur entrance, page curtain/back lifecycle preserved.');
