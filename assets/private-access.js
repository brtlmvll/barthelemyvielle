(()=>{'use strict';
 const scopes={
  'en-creux':{url:'/projects/hospitality.html',storage:'en-creux-access'},
  rockaedron:{url:'/editions/rockaedron/',storage:'rockaedron-access'},
  nikoichi:{url:'/projects/nikoichi.html',storage:'nikoichi-access'}
 };
 // Same existing Rockaedron verifier; no plaintext code, no code in URL.
 const digest='996ac61566a0c92c056d5e2daf73f6dc989cb743836ce78ccfd828f14da68994';
 const page=document.documentElement.dataset.privatePage;
 function hasAccess(scope){try{return sessionStorage.getItem(scopes[scope].storage)==='1';}catch{return false;}}
 function reflect(scope){
  document.querySelectorAll('[data-private-form="'+scope+'"]').forEach(f=>{f.hidden=true;});
  document.querySelectorAll('[data-private-open="'+scope+'"]').forEach(a=>{a.hidden=false;});
  document.querySelectorAll('[data-private-label="'+scope+'"]').forEach(e=>{e.textContent='Unlocked';});
  if(page===scope){document.documentElement.dataset.privateState='open';}
 }
 for(const scope of Object.keys(scopes)){if(hasAccess(scope))reflect(scope);}
 document.querySelectorAll('[data-private-form]').forEach(form=>{
  const scope=form.dataset.privateForm;if(!scopes[scope])return;
  const input=form.querySelector('input'),error=form.querySelector('[role=status]'),button=form.querySelector('button');
  input.addEventListener('input',()=>{error.textContent='';input.removeAttribute('aria-invalid');});
  form.addEventListener('submit',async event=>{
   event.preventDefault();button.disabled=true;error.textContent='';
   try{
    const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(input.value));
    const hash=Array.from(new Uint8Array(bytes),v=>v.toString(16).padStart(2,'0')).join('');
    if(hash!==digest){error.textContent='Incorrect code. Try again.';input.setAttribute('aria-invalid','true');input.select();input.focus();return;}
    try{sessionStorage.setItem(scopes[scope].storage,'1');}catch{}
    input.value='';reflect(scope);
    if(page===scope){const target=document.querySelector('#project-title');if(target){target.setAttribute('tabindex','-1');target.focus({preventScroll:true});}}
    else{location.assign(scopes[scope].url);}
   }catch{error.textContent='Access unavailable. Please reload.';}
   finally{button.disabled=false;}
  });
 });
 document.querySelectorAll('[data-private-close]').forEach(button=>button.addEventListener('click',()=>{const details=button.closest('details');details.open=false;details.querySelector('summary').focus();}));
 document.addEventListener('click',event=>document.querySelectorAll('.private-section[open]').forEach(details=>{if(!details.contains(event.target))details.open=false;}));
 document.querySelectorAll('.private-section').forEach(details=>{details.addEventListener('keydown',e=>{if(e.key==='Escape'){details.open=false;details.querySelector('summary').focus();}});});

 // Keep the private destinations in the existing hospitality shell, including future builds.
 document.querySelectorAll('.sitebar nav.portfolio-nav').forEach(nav=>{
  if(nav.querySelector('.private-destinations'))return;
  const old=Array.from(nav.children).find(a=>a.tagName==='A'&&a.getAttribute('href')==='/editions/rockaedron/');
  if(!old)return;
  const group=document.createElement('span');group.className='private-destinations';group.setAttribute('role','group');group.setAttribute('aria-label','Private projects');
  for(const [label,url] of [['Hospitality','/projects/hospitality.html'],['Rockaedron','/editions/rockaedron/'],['Nikoichi','/projects/nikoichi.html']]){const link=document.createElement('a');link.href=url;link.textContent=label+' ↗';group.append(link);}
  old.replaceWith(group);
 });
})();

