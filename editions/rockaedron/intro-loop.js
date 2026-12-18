(()=>{'use strict';
  const video=document.querySelector('[data-intro-loop]');
  const toggle=document.querySelector('[data-intro-loop-toggle]');
  if(!video||!toggle||!video.dataset.src||!window.matchMedia||!window.IntersectionObserver)return;
  const app=document.querySelector('[data-rock-app]');
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  let inView=false,userPaused=false,failed=false,attempt=0;
  video.muted=true;video.defaultMuted=true;video.loop=true;video.playsInline=true;
  function button(){
    toggle.hidden=reduced.matches||failed;
    toggle.textContent=video.paused?'Lire':'Pause';
    toggle.setAttribute('aria-label',video.paused?'Lire la boucle visuelle':'Mettre la boucle visuelle en pause');
  }
  function poster(){
    video.pause();
    if(video.hasAttribute('src')){video.removeAttribute('src');video.load();}
  }
  function sync(){
    const token=++attempt;
    if(reduced.matches||failed){poster();button();return;}
    if(!inView||document.hidden||(app&&app.hidden)||userPaused){video.pause();button();return;}
    if(!video.hasAttribute('src'))video.src=video.dataset.src;
    const playing=video.play();
    if(playing&&playing.then)playing.then(()=>{if(token===attempt)button();}).catch(error=>{
      if(token!==attempt||error.name==='AbortError')return;
      // Autoplay may be blocked; the explicit play button remains available.
      video.pause();button();
    });
    button();
  }
  toggle.addEventListener('click',()=>{userPaused=!video.paused;sync();});
  video.addEventListener('play',button);video.addEventListener('pause',button);
  video.addEventListener('error',()=>{failed=true;++attempt;poster();button();});
  document.addEventListener('visibilitychange',sync);
  if(reduced.addEventListener)reduced.addEventListener('change',sync);else reduced.addListener(sync);
  const observer=new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;sync();},{threshold:.05});
  observer.observe(video);button();
})();
