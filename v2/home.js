/* T11 — isolated V2. Existing artworks only. Physics: Matter.js 0.20.0 (MIT). */
(() => {
  'use strict';
  const works = [
    {name:'De Saint Aise',slug:'de-saint-aise',category:'Identity',image:'assets/previews/de-saint-aise-01.svg',ratio:1.04,description:'Identity for De Saint Aise: logotype and brand imagery, raw matter and black.'},
    {name:'TRENDT',slug:'trendt',category:'Print & Surface',image:'assets/motion-thumbs/trendt-still.jpg',ratio:.91,description:'Surface designs for TRENDT — screen printing, drawing and scanning.'},
    {name:'Golem',slug:'golem',category:'Artwork & Print',image:'assets/archive/golem/04.jpg',ratio:1.25,description:'Cover design: title and mountain relief.'},
    {name:'Medivm',slug:'medivm',category:'Artwork & Print',image:'assets/motion-thumbs/medivm-still.jpg',ratio:1.18,description:'Douve · Meurtrière — poster. Scanned moss and compositing: the tension between organic form and fortified architecture, framed in electric blue.'},
    {name:'Kosmö',slug:'kosmo',category:'Identity',image:'assets/archive/kosmo/07.jpg',ratio:1.04,description:'Identity for Kosmö Paris: logotype, icon set and product scenes.'},
    {name:'Manifestes CLVSTR',slug:'manifestes-clvstr',category:'Studies',image:'assets/studies-archives/manifestes-clvstr-67.webp',ratio:1.28,contain:true,description:'Compositions from the CLVSTR archive: assemblages of matter, figures and technical patterns.'},
    {name:'Destrier',slug:'destrier',category:'Artwork & Print',image:'assets/archive/destrier/01.jpg',ratio:.92,contain:true,description:'Three compositions: mineral surfaces, a shared title and a red registration mark.'},
    {name:'Koridor #2',slug:'koridor-2',category:'Artwork & Print',image:'assets/previews/koridor-2-01.svg',ratio:.88,contain:true,description:'Event identity for Korhan Futaci’s concert. Istanbul → Paris: a travel ticket becomes a poster.'},
    {name:'99 Cts Records',slug:'99-cts-records',category:'Identity',image:'assets/archive/99-cts-records/13.jpg',ratio:1.1,description:'Label identity, cover artwork and cassette packaging. Selected releases for 99 Cts Records.'}
  ];
  const $ = id => document.getElementById(id);
  const field = $('playground'), stones = $('stones'), dialog = $('project-dialog');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduced.matches, gravity = false, sound = false;
  let engine, bodies = [], walls = [], drag = null, suppressClickUntil = 0;
  let lastTime = 0, accumulator = 0, raf = 0, previousFocus = null, dialogWasPaused = false;
  let audio = null, master = null, noise = null, lastKnock = 0, soundCount = 0;
  const stats = {collisions:0,drags:0,throws:0,sounds:0};
  // Readable diagnostics contain no visitor identifiers or network telemetry.
  field.dataset.engine = window.Matter ? 'matter-0.20.0' : 'static-fallback';
  const announce = text => { $('status').textContent = text; };

  works.forEach((work, i) => {
    const stone = document.createElement('button');
    stone.type = 'button'; stone.className = 'stone' + (work.contain ? ' contain' : '');
    stone.setAttribute('aria-label',`Explore ${work.name}. Drag to move, Enter to view.`);
    stone.dataset.project = work.slug;
    const surface = document.createElement('span'); surface.className = 'stone-surface';
    const img = document.createElement('img'); img.src = '../' + work.image; img.alt = work.name; img.draggable = false; img.decoding = 'async';
    const label = document.createElement('span'); label.className = 'stone-label';
    const title = document.createElement('span'); title.textContent = work.name;
    const number = document.createElement('small'); number.textContent = String(i+1).padStart(2,'0')+' ↗';
    label.append(title, number); surface.append(img,label); stone.append(surface); stones.append(stone);
    stone.addEventListener('click', () => { if (performance.now() > suppressClickUntil) openProject(i,stone); });
    stone.addEventListener('pointerdown', e => startDrag(e,i));
    stone.addEventListener('pointermove', moveDrag);
    stone.addEventListener('pointerup', endDrag);
    stone.addEventListener('pointercancel', cancelDrag);
    stone.addEventListener('lostpointercapture', cancelDrag);
    work.el = stone;
    const row = document.createElement('a'); row.className = 'project-row';
    row.href = 'https://barthelemyvielle.com/projects/'+work.slug;
    const n = document.createElement('small'); n.textContent = String(i+1).padStart(2,'0');
    const name = document.createElement('strong'); name.textContent = work.name;
    const category = document.createElement('span'); category.textContent = work.category;
    const arrow = document.createElement('b'); arrow.textContent = '↗'; arrow.setAttribute('aria-hidden','true');
    row.append(n,name,category,arrow); $('project-index').append(row);
  });

  function openProject(i, trigger) {
    const work=works[i]; previousFocus=trigger; dialogWasPaused=paused;
    cancelDrag(); setPaused(true,false);
    $('project-image').src='../'+work.image; $('project-image').alt=work.name;
    $('project-title').textContent=work.name; $('project-category').textContent=work.category;
    $('project-description').textContent=work.description;
    $('project-link').href='https://barthelemyvielle.com/projects/'+work.slug;
    dialog.showModal(); document.body.style.overflow='hidden';
    dialog.querySelector('.close-dialog').focus();
  }
  dialog.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click', e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
  dialog.addEventListener('close',()=>{document.body.style.overflow='';setPaused(dialogWasPaused,false);previousFocus?.focus({preventScroll:true});});

  const point = e => {const r=stones.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top};};
  function startDrag(e,i) {
    if(e.button!==0 || !engine || paused || (reduced.matches&&!reducedOverride) || drag) return;
    const p=point(e), body=bodies[i];
    Matter.Sleeping.set(body,false);
    const joint=Matter.Constraint.create({pointA:p,bodyB:body,pointB:{x:p.x-body.position.x,y:p.y-body.position.y},length:0,stiffness:.22,damping:.12});
    Matter.Composite.add(engine.world,joint);
    drag={i,pointer:e.pointerId,start:p,last:p,time:performance.now(),vx:0,vy:0,moved:0,joint};
    works[i].el.setPointerCapture(e.pointerId);works[i].el.classList.add('dragging');
    stats.drags++; field.dataset.drags=stats.drags;
  }
  function moveDrag(e) {
    if(!drag||e.pointerId!==drag.pointer)return;
    const p=point(e), now=performance.now(), dt=Math.max(8,now-drag.time);
    drag.vx=(p.x-drag.last.x)/dt*16.667; drag.vy=(p.y-drag.last.y)/dt*16.667;
    drag.joint.pointA=p;drag.last=p;drag.time=now;
    drag.moved=Math.max(drag.moved,Math.hypot(p.x-drag.start.x,p.y-drag.start.y));
  }
  function endDrag(e) {
    if(!drag||e.pointerId!==drag.pointer)return;
    const d=drag, body=bodies[d.i];
    if(d.moved>7){
      suppressClickUntil=performance.now()+350;
      const recent=performance.now()-d.time<100;
      Matter.Body.setVelocity(body,{x:recent?Math.max(-18,Math.min(18,d.vx)):0,y:recent?Math.max(-18,Math.min(18,d.vy)):0});
      stats.throws++;field.dataset.throws=stats.throws;
    }
    cancelDrag();
  }
  function cancelDrag() {
    if(!drag)return;
    const d=drag;drag=null;
    Matter.Composite.remove(engine.world,d.joint);
    works[d.i].el.classList.remove('dragging');
    if(works[d.i].el.hasPointerCapture(d.pointer))works[d.i].el.releasePointerCapture(d.pointer);
  }

  function initAudio() {
    if(audio)return;
    const Audio=window.AudioContext||window.webkitAudioContext;
    if(!Audio)return;
    audio=new Audio();master=audio.createGain();master.gain.value=.18;master.connect(audio.destination);
    noise=audio.createBuffer(1,Math.floor(audio.sampleRate*.055),audio.sampleRate);
    const channel=noise.getChannelData(0);
    for(let i=0;i<channel.length;i++)channel[i]=(Math.random()*2-1)*Math.exp(-i/(audio.sampleRate*.005));
  }
  function knock(speed,x,mass) {
    if(!sound||!audio||audio.state!=='running'||paused||document.hidden)return;
    const now=audio.currentTime;if(now-lastKnock<.075||speed<1.6)return;lastKnock=now;
    const strength=Math.min(.48,(speed-1)*.025), base=950+Math.random()*520-Math.min(250,mass*8);
    const envelope=audio.createGain();envelope.gain.setValueAtTime(strength,now);envelope.gain.exponentialRampToValueAtTime(.0001,now+.075);
    const pan=audio.createStereoPanner?audio.createStereoPanner():audio.createGain();
    if(pan.pan)pan.pan.value=Math.max(-.7,Math.min(.7,x/stones.clientWidth*1.4-.7));
    envelope.connect(pan);pan.connect(master);
    const click=audio.createBufferSource(), filter=audio.createBiquadFilter();filter.type='bandpass';filter.frequency.value=base*2;filter.Q.value=1.1;
    click.buffer=noise;click.connect(filter);filter.connect(envelope);click.start(now);
    [1,1.43,2.1].forEach((ratio,i)=>{const osc=audio.createOscillator(), gain=audio.createGain();osc.type='sine';osc.frequency.setValueAtTime(base*ratio,now);osc.frequency.exponentialRampToValueAtTime(base*ratio*.83,now+.04);gain.gain.setValueAtTime(.35/(i+1),now);gain.gain.exponentialRampToValueAtTime(.0001,now+.04+i*.008);osc.connect(gain);gain.connect(envelope);osc.start(now);osc.stop(now+.08);});
    setTimeout(()=>{envelope.disconnect();pan.disconnect();filter.disconnect();},160);
    stats.sounds=++soundCount;field.dataset.sounds=stats.sounds;
  }
  $('sound').addEventListener('click',async()=>{
    initAudio();if(!audio){announce('Audio is unavailable in this browser.');return;}
    sound=!sound;
    if(sound){try{await audio.resume();}catch{sound=false;}}
    if(master)master.gain.setTargetAtTime(sound?.18:0,audio.currentTime,.01);
    $('sound').setAttribute('aria-pressed',String(sound));$('sound').querySelector('.state').textContent=sound?'on':'off';
    announce(sound?'Pebble sounds on. Sounds play when moving blocks collide.':'Sound off.');
  });

  function render(){
    bodies.forEach((body,i)=>{
      const w=works[i];w.el.style.transform=`translate3d(${(body.position.x-w.w/2).toFixed(2)}px,${(body.position.y-w.h/2).toFixed(2)}px,0) rotate(${body.angle.toFixed(5)}rad)`;
    });
  }
  const placements=[[.12,.35],[.32,.23],[.50,.52],[.70,.22],[.88,.41],[.24,.77],[.45,.82],[.70,.78],[.89,.83]];
  function layout(){
    if(!engine)return;cancelDrag();
    const W=stones.clientWidth,H=stones.clientHeight,mobile=W<650;
    if(W<1||H<1)return;
    bodies.forEach(b=>Matter.Composite.remove(engine.world,b));walls.forEach(b=>Matter.Composite.remove(engine.world,b));
    walls=[Matter.Bodies.rectangle(W/2,-80,W+320,160,{isStatic:true}),Matter.Bodies.rectangle(W/2,H+80,W+320,160,{isStatic:true}),Matter.Bodies.rectangle(-80,H/2,160,H+320,{isStatic:true}),Matter.Bodies.rectangle(W+80,H/2,160,H+320,{isStatic:true})];
    Matter.Composite.add(engine.world,walls);
    bodies=works.map((work,i)=>{
      const base=mobile?Math.min(112,(W-28)/3):Math.min(210,W*.153);
      work.w=base*(i===0?1.12:i===3?1.07:1);work.h=work.w/work.ratio;
      work.el.style.width=work.w+'px';work.el.style.height=work.h+'px';
      const shape=[[.10,0],[.87,.02],[1,.17],[.97,.83],[.85,1],[.12,.97],[0,.81],[.02,.14]].map(([x,y])=>({x:x*work.w,y:y*work.h}));
      const pos=mobile?[(i%3+.5)/3,(Math.floor(i/3)+.5)/3]:placements[i];
      const body=Matter.Bodies.fromVertices(W*pos[0],H*pos[1],[shape],{restitution:.5,friction:.25,frictionStatic:.45,frictionAir:.018,density:.003,sleepThreshold:90,label:work.slug});
      Matter.Body.setAngle(body,(i%2===0?1:-1)*(.035+(i%3)*.035));
      if(!paused){Matter.Body.setVelocity(body,{x:(i%2===0?1:-1)*.36,y:(i%3-1)*.22});}
      Matter.Composite.add(engine.world,body);return body;
    });
    engine.gravity.y=gravity?.7:0;render();
  }
  function frame(time){
    raf=requestAnimationFrame(frame);
    if(paused||document.hidden||dialog.open){lastTime=time;accumulator=0;return;}
    const delta=Math.min(50,time-(lastTime||time));lastTime=time;accumulator+=delta;
    while(accumulator>=1000/60){
      // Keep high-speed throws finite and inside the field, including after a resize.
      bodies.forEach(b=>{
        if(b.speed>20)Matter.Body.setVelocity(b,{x:b.velocity.x/b.speed*20,y:b.velocity.y/b.speed*20});
        if(Math.abs(b.angularVelocity)>.18)Matter.Body.setAngularVelocity(b,Math.sign(b.angularVelocity)*.18);
        const margin=20;
        if(b.position.x < -margin || b.position.x>stones.clientWidth+margin || b.position.y < -margin || b.position.y>stones.clientHeight+margin){Matter.Body.setPosition(b,{x:Math.max(60,Math.min(stones.clientWidth-60,b.position.x)),y:Math.max(60,Math.min(stones.clientHeight-60,b.position.y))});Matter.Body.setVelocity(b,{x:0,y:0});}
      });
      Matter.Engine.update(engine,1000/60);accumulator-=1000/60;
    }
    render();
  }
  function setPaused(value,notify=true){
    paused=value;cancelDrag();document.body.classList.toggle('paused',paused);
    $('pause').setAttribute('aria-pressed',String(paused));$('pause').innerHTML=paused?'Resume <span aria-hidden="true">▷</span>':'Pause <span aria-hidden="true">Ⅱ</span>';
    field.dataset.paused=String(paused);lastTime=0;accumulator=0;
    if(notify)announce(paused?'Motion paused. Projects can still be opened.':'Motion resumed.');
  }
  $('pause').addEventListener('click',()=>{
    if(reduced.matches&&stones.classList.contains('static')){stones.classList.remove('static');document.body.classList.remove('static');reducedOverride=true;layout();}
    setPaused(!paused);
  });
  $('gravity').addEventListener('click',()=>{
    gravity=!gravity;if(engine){engine.gravity.y=gravity?.7:0;bodies.forEach(b=>Matter.Sleeping.set(b,false));}
    $('gravity').setAttribute('aria-pressed',String(gravity));$('gravity').querySelector('.state').textContent=gravity?'on':'off';
    announce(gravity?'Gravity on. Blocks fall and stack.':'Gravity off. Blocks move freely.');
  });
  $('shuffle').addEventListener('click',()=>{
    if(!engine)return;if(paused)setPaused(false);
    if(document.body.classList.contains('static')){document.body.classList.remove('static');stones.classList.remove('static');reducedOverride=true;}
    layout();bodies.forEach((b,i)=>{Matter.Sleeping.set(b,false);Matter.Body.setVelocity(b,{x:(i%2?1:-1)*(2.5+Math.random()*3),y:(Math.random()-.5)*5});Matter.Body.setAngularVelocity(b,(Math.random()-.5)*.045);});
    announce('Blocks scattered.');
  });
  let reducedOverride=false;
  if(window.Matter){
    engine=Matter.Engine.create({enableSleeping:true,positionIterations:8,velocityIterations:8});
    engine.gravity.y=0;
    Matter.Events.on(engine,'collisionStart',event=>{
      for(const pair of event.pairs){
        const a=pair.bodyA,b=pair.bodyB;
        stats.collisions++;field.dataset.collisions=stats.collisions;
        // The small stone sound belongs to a block-block impact, never to the page boundary.
        if(a.isStatic||b.isStatic)continue;
        const speed=Math.hypot(a.velocity.x-b.velocity.x,a.velocity.y-b.velocity.y);
        knock(speed,(a.position.x+b.position.x)/2,(a.mass+b.mass)/2);
      }
    });
    layout();setPaused(paused,false);raf=requestAnimationFrame(frame);
    let resizeTimer;
    new ResizeObserver(()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(layout,100);}).observe(stones);
  }else{document.body.classList.add('static');$('gravity').disabled=true;$('pause').disabled=true;$('shuffle').disabled=true;}
  function applyReduced(){
    if(reduced.matches&&!reducedOverride){setPaused(true,false);document.body.classList.add('static');stones.classList.add('static');}
    else{document.body.classList.remove('static');stones.classList.remove('static');layout();}
  }
  reduced.addEventListener('change',()=>{reducedOverride=false;applyReduced();});applyReduced();
  document.addEventListener('visibilitychange',()=>{lastTime=0;accumulator=0;if(document.hidden)cancelDrag();});
  window.addEventListener('blur',cancelDrag);
})();
