(()=>{'use strict';
 // Keep Studies' existing silhouettes and SVG crops; motion is shared with V1.
 const ns='http://www.w3.org/2000/svg';
 const forms=[[[3,12],[25,3],[66,2],[93,11],[99,36],[97,73],[86,94],[58,99],[22,94],[3,82],[1,49],[2,28]],[[6,7],[35,1],[70,4],[94,15],[99,47],[94,81],[80,97],[48,98],[17,94],[2,74],[1,41],[3,19]],[[3,14],[28,4],[63,1],[91,7],[98,30],[99,67],[91,92],[61,98],[25,97],[4,86],[1,58],[2,32]]];
 function svgEl(name,attrs){const n=document.createElementNS(ns,name);for(const [k,v]of Object.entries(attrs||{}))n.setAttribute(k,v);return n;}
 function draw(w,t){const points=w.base.map((p,i)=>p.map(v=>v+Math.sin(t*.00035+i*.7+w.seed)*.16));const near=(p,q)=>p.map((v,i)=>(v+(q[i]-v)*.22).toFixed(3)).join(' ');let d='M'+near(points[0],points.at(-1));points.forEach((p,i)=>{if(i)d+=' L'+near(p,points[(i+11)%12]);d+=' Q'+p.join(' ')+' '+near(p,points[(i+1)%12]);});w.path.setAttribute('d',d+' Z');}
 // Collection thumbnails use CSS contours: no SVG clip resource inside a moving layer.
 document.querySelectorAll('body:not(.studies-focus) .study-window').forEach((host,i)=>{
  const svg=svgEl('svg',{class:'study-definitions','aria-hidden':'true'}),defs=svgEl('defs'),clip=svgEl('clipPath',{id:'study-edge-'+i,clipPathUnits:'objectBoundingBox'}),path=svgEl('path',{transform:'scale(.01)'});
  clip.append(path);defs.append(clip);svg.append(defs);host.prepend(svg);
  host.style.clipPath='url(#study-edge-'+i+')';draw({base:forms[i%3],seed:i,path},0);
 });
})();
// One scheduler and pause preference for home, Work, Studies and Stonefield.
import(new URL('living-surfaces.js?v=20261218-coverage',document.currentScript.src).href);
import(new URL('image-viewer.js?v=20261122-close',document.currentScript.src).href);

