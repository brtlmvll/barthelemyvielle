(()=>{'use strict';
 const form=document.querySelector('[data-rock-gate]'),app=document.querySelector('[data-rock-app]'),gate=document.querySelector('.rock-gate'),input=form.querySelector('input'),error=document.getElementById('rock-error');
 function unlock(focus){document.documentElement.classList.add('rock-unlocked');gate.hidden=true;app.hidden=false;app.inert=false;if(focus){const target=document.getElementById(location.hash.slice(1))||document.getElementById('collection-title');if(target){target.setAttribute('tabindex','-1');target.focus({preventScroll:true});if(document.querySelector('[data-rock-home]')&&(!location.hash||location.hash==='#top')){window.scrollTo({top:0,left:0,behavior:'instant'});}else{target.scrollIntoView({block:'start'});}}}}
 try{if(sessionStorage.getItem('rockaedron-access')==='1')unlock(false);}catch{}
 input.addEventListener('input',()=>{error.textContent='';input.removeAttribute('aria-invalid');});
 form.addEventListener('submit',async event=>{event.preventDefault();const button=form.querySelector('button');button.disabled=true;error.textContent='';
  try{const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(input.value)),hash=[...new Uint8Array(bytes)].map(v=>v.toString(16).padStart(2,'0')).join('');
   if(hash==='996ac61566a0c92c056d5e2daf73f6dc989cb743836ce78ccfd828f14da68994'){try{sessionStorage.setItem('rockaedron-access','1');}catch{}input.value='';unlock(true);}
   else{error.textContent='Mot de passe incorrect.';input.setAttribute('aria-invalid','true');input.select();input.focus();}
  }catch{error.textContent='Accès indisponible. Rechargez la page.';}finally{button.disabled=false;}
 });
})();

