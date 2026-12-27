(()=>{'use strict';
const header=document.querySelector('header.portfolio-header');if(!header)return;
const measure=()=>document.documentElement.style.setProperty('--portfolio-header-height',Math.ceil(header.getBoundingClientRect().height)+'px');
measure();
if('ResizeObserver'in window)new ResizeObserver(measure).observe(header);
else addEventListener('resize',measure,{passive:true});
})();
