(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const data = window.LAB_DATA || [];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobile = window.matchMedia('(max-width: 700px)');
  const root = document.documentElement;
  let animations = !reduced;
  let revealObserver = null;
  try { const saved = localStorage.getItem('yuwi-portfolio-motion'); if (saved === 'on' || saved === 'off') animations = saved === 'on'; } catch (_e) {}
  root.dataset.motion = animations ? 'on' : 'off';
  function setMotion(on) {
    animations = !!on;
    root.dataset.motion = animations ? 'on' : 'off';
    const button = $('#motionBtn');
    button.textContent = animations ? '✳ MOTION: ON' : '✳ MOTION: OFF';
    button.setAttribute('aria-pressed', String(animations));
    try { localStorage.setItem('yuwi-portfolio-motion', animations ? 'on' : 'off'); } catch (_e) {}
    const revealElements = document.querySelectorAll('.reveal,.scroll-reveal');
    if (!animations) revealElements.forEach(el => el.classList.add('is-visible'));
    else if (revealObserver) revealElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top > innerHeight * .94 || rect.bottom < 0) {
        el.classList.remove('is-visible');
        revealObserver.observe(el);
      }
    });
  }
  $('#motionBtn').addEventListener('click', () => setMotion(!animations));
  $('#motionBtn').setAttribute('aria-pressed', String(animations));
  $('#motionBtn').textContent = animations ? '✳ MOTION: ON' : '✳ MOTION: OFF';
  const email = 'yuwanthar@gmail.com';
  const github = 'https://github.com/Yuwi0gg';
  const linkedin = 'https://www.linkedin.com/in/yuwantha-rashmika';
  let toastTimeout;

  function toast(message) {
    const node = $('#toast');
    node.textContent = message;
    node.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => node.classList.remove('show'), 2600);
  }

  function setTheme(value) {
    const chosen = value === 'light' ? 'light' : 'dark';
    root.dataset.theme = chosen;
    $('#themeBtn').setAttribute('aria-label', `Switch to ${chosen === 'dark' ? 'light' : 'dark'} mode`);
    try { localStorage.setItem('yuwi-portfolio-theme', chosen); } catch (_e) {}
  }
  try { setTheme(localStorage.getItem('yuwi-portfolio-theme') || 'dark'); } catch (_e) { setTheme('dark'); }
  $('#themeBtn').addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
  $('#year').textContent = new Date().getFullYear();
  function tick() {
    try { $('#clock').textContent = new Date().toLocaleTimeString('en-GB', {timeZone: 'Asia/Colombo', hour12: false}); }
    catch (_e) { $('#clock').textContent = '--:--'; }
  }
  tick(); setInterval(tick, 1000);

  /* Scroll progress + parallax are throttled into the browser animation frame. */
  const progress = $('#scrollBar');
  let scrollScheduled = false;
  function updateProgress() {
    scrollScheduled = false;
    const y = window.scrollY || document.documentElement.scrollTop;
    const height = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    progress.style.width = `${height > 0 ? Math.min(100, (y / height) * 100) : 0}%`;
    if (animations && y < window.innerHeight * 1.6) {
      $('.hero-visual').style.setProperty('--hero-parallax', `${Math.min(35, y * .07).toFixed(1)}px`);
    }
  }
  function scheduleProgress() { if (!scrollScheduled) { scrollScheduled = true; requestAnimationFrame(updateProgress); } }
  addEventListener('scroll', scheduleProgress, {passive: true});
  addEventListener('resize', scheduleProgress, {passive: true});
  updateProgress();

  /* Reveal on entry: headings, timelines, skills, cards and call-to-actions.
     Uses the same observer on desktop and mobile; degrades gracefully without IO. */
  const animatedSelectors = '.section-top,.section-heading-row,.skills-heading,.lab-note,.quick-facts>div,.timeline-entry,.skill-card,.contact-panel>a,.contact-panel>button,.game-top,.game-metrics,.game-board,.game-footer';
  $$(animatedSelectors).forEach((el, index) => {
    if (el.classList.contains('reveal')) return;
    el.classList.add('scroll-reveal');
    el.style.setProperty('--reveal-delay', `${(index % 4) * 65}ms`);
    if (el.matches('.timeline-entry')) el.classList.add('from-right');
    if (el.matches('.quick-facts>div')) el.classList.add('from-left');
  });
  const revealed = $$('.reveal,.scroll-reveal');
  if ('IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); }
    }), {threshold: 0.07, rootMargin: '0px 0px -5% 0px'});
    if (animations) revealed.forEach(el => revealObserver.observe(el));
    else revealed.forEach(el => el.classList.add('is-visible'));
  } else { revealed.forEach(el => el.classList.add('is-visible')); }

  /* PROJECT ORBIT: desktop 3D wheel / mobile horizontal swipe */
  const viewport = $('#orbitViewport');
  const ring = $('#projectRing');
  const orbitIndex = $('#orbitIndex');
  const step = 360 / Math.max(1,data.length);
  const cards = [];
  let angle = 0, velocity = 0, pointerDown = false, dragStart = 0, lastX = 0;
  let moveDistance = 0, suppressClick = false;
  let lastInteraction = performance.now();
  let currentIndex = -1;

  function createCard(project, i) {
    const el = document.createElement('button');
    el.type = 'button'; el.className = 'project-card';
    el.setAttribute('aria-label', `View ${project.name} project details`);
    el.dataset.project = project.id;
    const art = document.createElement('div');
    art.className = 'project-poster';
    art.style.setProperty('--proj-c',project.color);
    art.style.setProperty('--proj-d',project.dark);
    const no = document.createElement('span'); no.className = 'poster-index'; no.textContent = `EXPERIMENT ${String(i + 1).padStart(2, '0')}`;
    const glyph = document.createElement('span'); glyph.className = 'poster-glyph'; glyph.textContent = project.glyph;
    const corner = document.createElement('span'); corner.className = 'poster-corner'; corner.textContent = '✳';
    art.append(no,glyph,corner);
    const meta = document.createElement('div'); meta.className = 'project-card-info';
    const h3 = document.createElement('h3'); h3.textContent = project.name;
    const sm = document.createElement('small');
    const type = document.createElement('span'); type.textContent = project.type;
    const open = document.createElement('span'); open.setAttribute('aria-hidden','true'); open.textContent = '↗';
    sm.append(type,open); meta.append(h3,sm); el.append(art,meta);
    el.addEventListener('click', () => {
      if (suppressClick || moveDistance > 9) return;
      openProject(project);
    });
    ring.appendChild(el); cards.push(el);
  }
  data.forEach(createCard);
  let lastDialogFocus = null;
  const projectDialog = $('#projectDialog');
  const dialogClose = $('#dialogClose');
  function openProject(project) {
    lastDialogFocus = document.activeElement;
    $('#dialogArt').style.setProperty('--proj-c',project.color);
    $('#dialogArt').style.setProperty('--proj-d',project.dark);
    $('#dialogGlyph').textContent = project.glyph;
    $('#dialogEyebrow').textContent = `${project.type} / ${project.year}`;
    $('#dialogTitle').textContent = project.name;
    $('#dialogSummary').textContent = project.intro;
    $('#dialogStory').textContent = project.story;
    $('#dialogRole').textContent = project.role;
    const tags = $('#dialogTags'); tags.replaceChildren();
    project.tags.forEach(tag => { const span = document.createElement('span'); span.textContent = tag; tags.appendChild(span); });
    const actions = $('#dialogActions'); actions.replaceChildren();
    if (project.links.length) {
      project.links.forEach(link => {
        const a = document.createElement('a');
        a.href = link.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
        a.textContent = `${link.label} ↗`; actions.appendChild(a);
      });
    } else {
      const label = document.createElement('span'); label.className='no-link';
      label.textContent='NO PUBLIC DEMO AVAILABLE FOR THIS PROJECT'; actions.appendChild(label);
    }
    projectDialog.showModal(); dialogClose.focus();
  }
  function closeProject() { if (projectDialog.open) projectDialog.close(); }
  dialogClose.addEventListener('click',closeProject);
  projectDialog.addEventListener('click', e => {
    if (e.target === projectDialog) {
      const r=projectDialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closeProject();
    }
  });
  projectDialog.addEventListener('close', () => { if (lastDialogFocus && lastDialogFocus.isConnected) lastDialogFocus.focus(); });

  const normalize = v => ((v % data.length) + data.length) % data.length;
  function selectedIndex() { return normalize(Math.round(-angle / step)); }
  function setSelected(i) {
    if (currentIndex === i) return;
    currentIndex = i;
    orbitIndex.textContent = `${String(i + 1).padStart(2,'0')} / ${String(data.length).padStart(2,'0')}`;
    cards.forEach((card, j) => card.classList.toggle('is-front', i === j));
  }
  function drawOrbit() {
    if (!data.length) return;
    const isPhone = mobile.matches;
    const radius = Math.min(470, Math.max(325,viewport.clientWidth * .42));
    const width = viewport.clientWidth;
    cards.forEach((card,i) => {
      const a = i * step + angle;
      const rad = a * Math.PI / 180;
      const front = Math.cos(rad);
      if (isPhone) {
        // Mobile browsers (notably iOS Safari) flatten 3D transformed children,
        // causing adjacent posters/text to draw over the central card.
        // A 2.5D orbit gives the same interactive motion without 3D compositing.
        const horizontal = Math.sin(rad) * Math.min(230, width * .68);
        const depth = Math.max(0, front);
        const scale = .73 + .27 * depth;
        const visible = front > -.12;
        card.style.transform = `translate3d(${horizontal.toFixed(2)}px, 0, 0) scale(${scale.toFixed(3)})`;
        card.style.opacity = visible ? String(.36 + depth * .64) : '0';
        card.style.visibility = visible ? 'visible' : 'hidden';
        card.style.zIndex = String(Math.round((front + 1) * 100));
        card.style.pointerEvents = front > .78 ? 'auto' : 'none';
        card.tabIndex = front > .78 ? 0 : -1;
      } else {
        card.style.visibility = 'visible';
        card.style.transform = `rotateY(${a}deg) translateZ(${radius}px)`;
        card.style.opacity = String(Math.max(.18, .47 + Math.max(0,front) * .53));
        card.style.zIndex = String(Math.round((front + 1) * 100));
        card.style.pointerEvents = front > .23 ? 'auto' : 'none';
        card.tabIndex = front > .65 ? 0 : -1;
      }
    });
    setSelected(selectedIndex());
  }
  function syncMode() {
    $('#orbitHelp').textContent = mobile.matches
      ? 'SWIPE TO BROWSE · TAP TO EXPLORE'
      : 'DRAG TO SPIN · CLICK TO EXPLORE';
    drawOrbit();
  }
  mobile.addEventListener('change',syncMode);
  addEventListener('resize',syncMode, {passive:true});

  let dragY = 0, activePointerId = null, horizontalDrag = false;
  viewport.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    pointerDown = true;
    activePointerId = e.pointerId;
    dragStart = e.clientX;
    dragY = e.clientY;
    lastX = e.clientX;
    moveDistance = 0;
    horizontalDrag = false;
    suppressClick = false;
    velocity = 0;
    lastInteraction = performance.now();
  });
  viewport.addEventListener('pointermove', e => {
    if (!pointerDown || e.pointerId !== activePointerId) return;
    const dx = e.clientX - lastX;
    const xDist = Math.abs(e.clientX - dragStart);
    const yDist = Math.abs(e.clientY - dragY);
    if (!horizontalDrag && xDist < 9) return;
    if (!horizontalDrag && yDist > xDist * 1.25) return; // Preserve vertical page scrolling.
    if (!horizontalDrag) {
      horizontalDrag = true;
      try { viewport.setPointerCapture(e.pointerId); } catch (_e) {}
    }
    lastX = e.clientX;
    moveDistance = xDist;
    angle += dx * (mobile.matches ? .38 : .26);
    velocity = dx * (mobile.matches ? .16 : .13);
    drawOrbit();
  });
  function endDrag(e) {
    if (!pointerDown || (e && e.pointerId !== activePointerId)) return;
    pointerDown = false;
    activePointerId = null;
    lastInteraction = performance.now();
    suppressClick = horizontalDrag && moveDistance > 9;
    setTimeout(() => { suppressClick=false;moveDistance=0; }, 200);
  }
  viewport.addEventListener('pointerup', endDrag);
  viewport.addEventListener('pointercancel', endDrag);
  addEventListener('pointerup',endDrag);
  viewport.addEventListener('wheel',e=>{
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) * 1.2) {
      e.preventDefault(); angle -= e.deltaX * .12; velocity = -e.deltaX * .02;
      lastInteraction = performance.now(); drawOrbit();
    }
  },{passive:false});
  function navigateOrbit(dir) {
    lastInteraction = performance.now(); velocity = 0;
    angle -= dir * step;
    drawOrbit();
  }
  $('#orbitPrev').addEventListener('click',()=>navigateOrbit(-1));
  $('#orbitNext').addEventListener('click',()=>navigateOrbit(1));
  viewport.addEventListener('keydown',e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault(); navigateOrbit(e.key === 'ArrowRight' ? 1 : -1);
    } else if (e.key === 'Enter' && e.target === viewport && data.length) {
      openProject(data[selectedIndex()]);
    }
  });
  let orbitVisible = false;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {orbitVisible = entries[0]?.isIntersecting || false;}, {rootMargin:'150px 0px 150px 0px'}).observe(viewport);
  } else orbitVisible = true;
  let lastFrame = 0;
  function orbitFrame(t) {
    const dt = Math.min(50, t - (lastFrame || t));
    // Mobile at 30 FPS for better battery life; desktop targets 60 FPS.
    if (mobile.matches && t - lastFrame < 30) {requestAnimationFrame(orbitFrame); return;}
    lastFrame = t;
    if (animations && orbitVisible && !document.hidden && !pointerDown && !projectDialog.open && !palette.open) {
      if (Math.abs(velocity) > .015) {
        angle += velocity;
        velocity *= .89;
        drawOrbit();
      } else if (t - lastInteraction > 2300) {
        angle -= dt * (mobile.matches ? .008 : .007);
        drawOrbit();
      }
    }
    requestAnimationFrame(orbitFrame);
  }
  syncMode();
  requestAnimationFrame(orbitFrame);

  /* Command palette, inspired by developer tools. */
  const palette = $('#commandDialog'), cmdSearch=$('#commandSearch'), cmdList=$('#commandList');
  let commandIndex=0;
  const commands = [
    {icon:'⌂',name:'Go to home',hint:'#home',run:()=>go('#home')},
    {icon:'✳',name:'Explore projects',hint:'#lab',run:()=>go('#lab')},
    {icon:'☺',name:'Read about me',hint:'#about',run:()=>go('#about')},
    {icon:'↗',name:'View experience',hint:'#experience',run:()=>go('#experience')},
    {icon:'⌘',name:'See my toolkit',hint:'#skills',run:()=>go('#skills')},
    {icon:'★',name:'Play Spark Catcher',hint:'#play',run:()=>go('#play')},
    {icon:'@',name:'Contact me',hint:'#contact',run:()=>go('#contact')},
    {icon:'☀',name:'Switch to light theme',hint:'theme',run:()=>setTheme('light')},
    {icon:'☾',name:'Switch to dark theme',hint:'theme',run:()=>setTheme('dark')},
    {icon:'✳',name:'Turn animations on',hint:'motion',run:()=>setMotion(true)},
    {icon:'◌',name:'Turn animations off',hint:'motion',run:()=>setMotion(false)},
    {icon:'⌁',name:'Visit GitHub',hint:'external',run:()=>openExternal(github)},
    {icon:'↗',name:'Visit LinkedIn',hint:'external',run:()=>openExternal(linkedin)},
    {icon:'✉',name:'Send email',hint:'email',run:()=>{location.href=`mailto:${email}`;}},
    {icon:'↓',name:'Download résumé',hint:'PDF',run:()=>{$('#resumeDownloadAnchor').click();}},
    {icon:'✦',name:'Make some magic',hint:'fun',run:()=>burstAt(innerWidth/2,innerHeight/2,85)}
  ];
  const hiddenResume=document.createElement('a');
  hiddenResume.href='assets/Yuwantha_Rashmika_Automation_RPA_Resume.pdf';hiddenResume.download='Yuwantha_Rashmika_Resume.pdf';hiddenResume.id='resumeDownloadAnchor';hiddenResume.hidden=true;document.body.appendChild(hiddenResume);
  function openExternal(url){window.open(url,'_blank','noopener,noreferrer');}
  function go(hash){document.querySelector(hash)?.scrollIntoView({behavior:animations?'smooth':'auto'});}
  let filteredCommands=commands;
  function paintCommands(query='') {
    filteredCommands=commands.filter(c=>c.name.toLowerCase().includes(query.toLowerCase()));
    if (commandIndex>=filteredCommands.length) commandIndex=0;
    cmdList.replaceChildren();
    filteredCommands.forEach((c,i)=>{
      const btn=document.createElement('button');btn.type='button';btn.className=`command-item${commandIndex===i?' is-selected':''}`;
      const icon=document.createElement('span');icon.textContent=c.icon;
      const name=document.createElement('b');name.textContent=c.name;
      const hint=document.createElement('small');hint.textContent=c.hint;
      btn.append(icon,name,hint);btn.addEventListener('click',()=>{palette.close();c.run();});cmdList.appendChild(btn);
    });
    if (!filteredCommands.length) { const empty=document.createElement('p');empty.style.cssText='padding:12px 18px;color:var(--muted)';empty.textContent='No matching commands.';cmdList.appendChild(empty); }
  }
  function showPalette() {if (palette.open)return;cmdSearch.value='';commandIndex=0;paintCommands('');palette.showModal();cmdSearch.focus();}
  $('#commandBtn').addEventListener('click',showPalette);
  $('#commandClose').addEventListener('click',()=>palette.close());
  palette.addEventListener('click',e=>{if(e.target===palette){const r=palette.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)palette.close();}});
  cmdSearch.addEventListener('input',()=>{commandIndex=0;paintCommands(cmdSearch.value);});
  cmdSearch.addEventListener('keydown',e=>{
    if (e.key==='ArrowDown' || e.key==='ArrowUp') {e.preventDefault();if(!filteredCommands.length)return;commandIndex=(commandIndex+(e.key==='ArrowDown'?1:-1)+filteredCommands.length)%filteredCommands.length;paintCommands(cmdSearch.value);}
    if (e.key==='Enter' && filteredCommands[commandIndex]) {e.preventDefault();palette.close();filteredCommands[commandIndex].run();}
  });
  addEventListener('keydown',e=>{
    if ((e.metaKey||e.ctrlKey) && e.key.toLowerCase()==='k') {e.preventDefault(); if(palette.open)palette.close();else showPalette();}
  });

  /* Mini arcade: 15-second spark catcher. */
  const start=$('#playStart'), reset=$('#gameReset'), board=$('#gameBoard');
  const target=$('#gameTarget'), overlay=$('#gameOverlay'), state=$('#gameState');
  let score=0, best=0, gameRunning=false, deadline=0, tickTimer=null, moveTimer=null;
  try {best=Math.max(0,parseInt(localStorage.getItem('yuwi-spark-best'),10)||0);}catch(_e){}
  $('#gameBest').textContent=String(best).padStart(2,'0');
  function moveTarget() {
    const maxX=Math.max(0,board.clientWidth-target.offsetWidth-22);
    const maxY=Math.max(0,board.clientHeight-target.offsetHeight-22);
    target.style.left=`${11+Math.random()*maxX}px`;
    target.style.top=`${11+Math.random()*maxY}px`;
  }
  function stopTimers() {clearInterval(tickTimer);clearInterval(moveTimer);tickTimer=moveTimer=null;}
  function finishGame() {
    if(!gameRunning)return;
    gameRunning=false;stopTimers();target.hidden=true;
    $('#gameTime').innerHTML='00<span>s</span>';state.textContent='GAME OVER';
    if(score>best){best=score;$('#gameBest').textContent=String(best).padStart(2,'0');try{localStorage.setItem('yuwi-spark-best',String(best));}catch(_e){}}
    overlay.hidden=false;overlay.replaceChildren();
    const face=document.createElement('span');face.className='game-face';face.textContent=score>=14?':D':':)';
    const msg=document.createElement('b');msg.textContent=`${score} SPARK${score===1?'':'S'} CAUGHT!`;
    const sub=document.createElement('small');sub.textContent=score===best&&score>0?'NICE! THAT’S YOUR BEST SCORE.':'READY FOR ANOTHER ROUND?';
    overlay.append(face,msg,sub);start.innerHTML='Play again <span>↗</span>';
  }
  function updateGameTime() {
    const remain=Math.max(0,deadline-performance.now());
    $('#gameTime').innerHTML=`${String(Math.ceil(remain/1000)).padStart(2,'0')}<span>s</span>`;
    if(remain<=0)finishGame();
  }
  function beginGame() {
    stopTimers();gameRunning=true;score=0;
    $('#gameScore').textContent='00';$('#gameTime').innerHTML='15<span>s</span>';
    state.textContent='CATCH THEM!';overlay.hidden=true;target.hidden=false;
    deadline=performance.now()+15000;moveTarget();
    tickTimer=setInterval(updateGameTime,80);
    moveTimer=setInterval(()=>{if(gameRunning)moveTarget();},900);
    start.innerHTML='Restart the challenge <span>↺</span>';
  }
  start.addEventListener('click',beginGame);
  target.addEventListener('click',()=>{
    if(!gameRunning)return;
    score++;$('#gameScore').textContent=String(score).padStart(2,'0');
    const r=target.getBoundingClientRect();burstAt(r.left+r.width/2,r.top+r.height/2,12);
    moveTarget();
  });
  reset.addEventListener('click',()=>{
    stopTimers();gameRunning=false;score=0;$('#gameScore').textContent='00';$('#gameTime').innerHTML='15<span>s</span>';
    state.textContent='READY TO PLAY';target.hidden=true;overlay.hidden=false;overlay.replaceChildren();
    const face=document.createElement('span');face.className='game-face';face.textContent=':)';
    const title=document.createElement('b');title.textContent='READY, PLAYER ONE?';
    const hint=document.createElement('small');hint.textContent='Hit start to play';
    overlay.append(face,title,hint);start.innerHTML='Start the challenge <span>↗</span>';
  });

  /* Copy email */
  $('#copyEmail').addEventListener('click',async()=>{
    try{
      if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(email);}else{
        const t=document.createElement('textarea');t.value=email;t.style.position='fixed';t.style.opacity=0;document.body.appendChild(t);t.select();
        if(!document.execCommand('copy')) throw new Error('Copy unavailable');t.remove();
      }
      toast('Email address copied!');
    }catch(_e){toast('Email: '+email);}
  });

  /* Cursor, sparks, decorative tilt — disabled on touch/reduced motion. */
  let canvas=$('#particles'),ctx=canvas.getContext('2d');let particles=[],W=innerWidth,H=innerHeight,dpr=1;
  function resizeCanvas(){W=innerWidth;H=innerHeight;dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);}
  resizeCanvas();addEventListener('resize',resizeCanvas);
  function burstAt(x,y,count) {
    if(!ctx||!animations)return;
    for(let i=0;i<count && particles.length<190;i++){
      const a=Math.random()*Math.PI*2,speed=1.5+Math.random()*5;
      particles.push({x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed-1,life:1,size:1.8+Math.random()*3,hue:Math.random()>.5?46:187});
    }
  }
  $('#surpriseBtn').addEventListener('click',e=>{
    const r=e.currentTarget.getBoundingClientRect();burstAt(r.left+r.width/2,r.top+r.height/2,95);
    toast('A little more magic ✳');
  });
  const fine=matchMedia('(pointer: fine)').matches;
  let mouseX=innerWidth/2,mouseY=innerHeight/2,ringX=mouseX,ringY=mouseY,trailX=mouseX,trailY=mouseY;
  const dot=$('.cursor-dot'),cur=$('.cursor-ring');
  if(fine&&!reduced){
    document.body.classList.add('custom-cursor');
    addEventListener('pointermove',e=>{
      mouseX=e.clientX;mouseY=e.clientY;
      dot.style.transform=`translate(${mouseX}px,${mouseY}px)`;
      $('.spotlight').style.setProperty('--mouseX',mouseX+'px');
      $('.spotlight').style.setProperty('--mouseY',mouseY+'px');
      const interactive=e.target.closest('a,button,.project-card,.orbit-viewport');
      cur.classList.toggle('is-hot',!!interactive);
      $('#cursorLabel').textContent=e.target.closest('.project-card')?'OPEN':e.target.closest('.orbit-viewport')?'DRAG':'';
      if(Math.hypot(mouseX-trailX,mouseY-trailY)>24){
        trailX=mouseX;trailY=mouseY;
        if(particles.length<150){particles.push({x:mouseX,y:mouseY,vx:(Math.random()-.5)*1.5,vy:(Math.random()-.5)*1.5,life:.65,size:1.3+Math.random()*1.7,hue:Math.random()>.5?46:187});}
      }
    },{passive:true});
    addEventListener('pointerdown',e=>{if(!e.target.closest('#gameBoard'))burstAt(e.clientX,e.clientY,10);});
    const visual=$('.hero-visual'),card=$('#profileCard');
    visual.addEventListener('pointermove',e=>{
      const r=visual.getBoundingClientRect();
      const dx=(e.clientX-r.left)/r.width-.5,dy=(e.clientY-r.top)/r.height-.5;
      card.style.transform=`rotate(${-8+dx*11}deg) rotateX(${dy*-10}deg) rotateY(${dx*11}deg) translate(${dx*8}px,${dy*8}px)`;
    });
    visual.addEventListener('pointerleave',()=>{card.style.transform='rotate(-8deg)';});
  }
  if(ctx){(function animate(){
    if(fine){ringX+=(mouseX-ringX)*.19;ringY+=(mouseY-ringY)*.19;cur.style.transform=`translate(${ringX}px,${ringY}px)`;}
    ctx.clearRect(0,0,W,H);
    if (!animations) particles.length=0;
    for(let i=particles.length-1;i>=0;i--){const p=particles[i];p.x+=p.vx;p.y+=p.vy;p.vy+=.035;p.vx*=.995;p.life-=.019;if(p.life<=0){particles.splice(i,1);continue;}
      ctx.globalAlpha=p.life;ctx.fillStyle=p.hue===46?'#ffc84f':'#71e0ec';ctx.beginPath();ctx.arc(p.x,p.y,p.size*p.life,0,Math.PI*2);ctx.fill();
    }
    ctx.globalAlpha=1;
    requestAnimationFrame(animate);
  })();}
})();
