const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],pad=n=>String(n).padStart(2,'0'),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const work=[
['FrameBot','Local AI / Discord','FrameBot uses my GPU to generate images locally. I send a prompt through Discord and get a PNG back.','I wanted to make images from Discord without paying for each generation. I connected a Python bot to Stable Diffusion 1.5 through PyTorch. The /imagine command accepts a prompt, style, image shape and optional seed. Reusing the settings makes it easier to compare variations. The PC needs to be awake and running the bot.','','framebot','framebot.jpg','Python · PyTorch · Stable Diffusion · Discord'],
['MotorScout LK','Web scraping / Telegram','I built a tracker for Sri Lankan vehicle listings so I could spot price drops without reopening the same ads every day.','Python and Beautiful Soup extract listing details from permitted pages. SQLite keeps the asking-price history, notes and shortlist on my PC. Scheduled scans can send matching deals to Telegram. If a scan fails, the schedule pauses for review. I can compare similar listings, but those prices only reflect what sellers ask.','','scout','scout.jpg','Python · Beautiful Soup · SQLite · Telegram'],
['MotorFlow','Dealership software / Python','One vehicle record powers a showroom listing, an ad package and a follow-up list for the dealer.','I built a public showroom and a separate dealer workspace. Dealers upload photos and verified specs once, then draft an ad with a template or optional AI assistance. They export the photos and copy, publish manually on the marketplace, and record the listing status, leads and next follow-up date.','','flow','automation.jpg','Python · JavaScript · JSON · OpenAI API'],
['MediFind LK','Web app / Supabase','A web app that routes one availability request to multiple pharmacies and collects their replies in one place.','I built a prototype where a patient sends one enquiry and pharmacies can respond with availability. Patients can review replies and call to confirm stock. The demo supports separate patient, pharmacy and admin views. It does not provide live inventory.','MedFindlk','med','med.png','JavaScript · Supabase · Role-based access'],
['VentureLink','Marketplace / Supabase','A place for Sri Lankan founders and investors to find each other.','I built separate paths for founders and investors. A founder can publish a business listing, an investor can send a proposal, and both can continue the conversation through direct messages. The MVP focuses on introductions.','','venture','venture.jpg','Supabase · Authentication · Messaging']]
const captions=['Generation settings and completed request','Listing scan and alert preferences','Dealer automation · Demo inventory','Patient dashboard · Demo mode','Landing page · Website prototype']
function screenshot(i){
 const [name,,,,,key,file]=work[i]
 return '<img src="work/'+file+'" alt="'+name+' — '+captions[i]+'">'
}
work.forEach(([name,type,desc,story,repo,key,art],i)=>{
 $('#links').insertAdjacentHTML('beforeend','<a href="#'+key+'">'+pad(i+1)+' '+name+'</a>')
 $('#projects').insertAdjacentHTML('beforeend','<article id="'+key+'"><div><div class="meta">'+pad(i+1)+' / 05 &nbsp; — &nbsp; '+type+'</div><h2 class="title">'+name+'<span>.</span></h2><p>'+desc+'</p><button class="btn">View project ↗</button></div><button class="art capture '+key+'" aria-label="Enlarge '+name+' screenshot"><span class="display">'+screenshot(i)+'</span><span class="caption">'+captions[i]+' <b>Zoom +</b></span></button></article>')
 $('#'+key+' .btn').onclick=()=>project(i)
 $('#'+key+' .art').onclick=()=>enlarge(i)
})
const viewer=document.createElement('dialog')
viewer.id='viewer'
document.body.append(viewer)
function enlarge(i,overview=false){
 const file=overview?'flow.jpg':work[i][6]
 viewer.innerHTML='<div><strong>'+work[i][0]+'</strong><button id="magnify">Zoom in +</button><button class="exit">Close ×</button></div><section><img src="work/'+file+'" alt="'+(overview?'Dealer overview with demo inventory':captions[i])+'"></section>'
 viewer.querySelector('.exit').onclick=()=>viewer.close()
 viewer.querySelector('#magnify').onclick=e=>{e.target.textContent=viewer.querySelector('section').classList.toggle('zoomed')?'Zoom out −':'Zoom in +'}
 viewer.showModal()
}
function project(i){
 const [name,type,desc,story,repo,key,art,stack]=work[i]
 show('<label>'+pad(i+1)+' / 05 &nbsp; '+type+'</label><h2>'+name+'</h2><div class=tech>'+stack+'</div><button class="inspect">'+screenshot(i)+'<span>'+captions[i]+' ↗</span></button>'+(i===2?'<button id="overview">View dealer overview ↗</button>':'')+'<p>'+story+'</p>'+(repo?'<a href="https://github.com/Yuwi0gg/'+repo+'">View on GitHub ↗</a>':'<a href="mailto:yuwanthar@gmail.com?subject='+encodeURIComponent(name+' demo')+'">Request a walkthrough ↗</a>')+'<button class=next>Next project &nbsp; / &nbsp; '+work[(i+1)%work.length][0]+' →</button>')
 window.casePreview($('.inspect'),i)
 if(i===2)$('#overview').onclick=()=>enlarge(i,true)
 $('.next').onclick=()=>project((i+1)%work.length)
}
function show(html){$('#content').innerHTML=html;if(!$('#panel').open)$('#panel').showModal();$('#panel').scrollTop=0;$('#panel .close').focus()}
$('#resume').onclick=()=>show('<h2>Résumés</h2>'+[['General','General'],['Software & IT','Software_IT_Resume'],['Business & Data','Business_Data_Resume'],['Automation & RPA','Automation_RPA_Resume']].map(([name,file])=>'<a download href="Yuwantha_Rashmika_'+file+'.pdf">'+name+'<span>PDF ↓</span></a>').join(''))
all('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close())
$('#panel').onclick=e=>{if(e.target===$('#panel'))$('#panel').close()}
$('#copy').onclick=async function(){try{await navigator.clipboard.writeText('yuwanthar@gmail.com');this.textContent='Copied ✓'}catch{const range=document.createRange();range.setStart($('.email').firstChild,0);range.setEnd($('.email').firstChild,'yuwanthar@gmail.com'.length);getSelection().removeAllRanges();getSelection().addRange(range);this.textContent='Select email to copy'}setTimeout(()=>this.textContent='Copy email',2200)}
function menu(open){$('header').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').textContent=open?'Close ×':'Menu +'}
$('#menu').onclick=()=>menu(!$('header').classList.contains('open'))
all('header a').forEach(a=>a.onclick=()=>menu(false))
onkeydown=e=>{if(e.key==='Escape')menu(false);if(e.key==='Tab')$('header').classList.remove('hide')}
const soundButton=$('.sound')
let ctx,master,sound=true
const tapAudio=new Audio('tap.wav')
tapAudio.preload='auto'
let finger=null,lastTap=-Infinity,tapId=0
try{sound=localStorage.getItem('yr-audio')!=='off'}catch{}
function showSound(){
 soundButton.setAttribute('aria-pressed',String(sound))
 soundButton.innerHTML='<i>▂▅▃▆</i> Sound '+(sound?'on':'off')
 if(master)master.gain.value=sound?1:0
 if(!sound){tapId++;tapAudio.pause()}
}
showSound()
function unlockAudio(){
 if(!sound)return
 try{
  if(!ctx||ctx.state==='closed'){
   ctx=new (window.AudioContext||window.webkitAudioContext)()
   master=ctx.createGain()
   master.connect(ctx.destination)
  }
  if(ctx.state!=='running')ctx.resume().catch(()=>{})
 }catch{master=null}
}
function note(hz,end,level,length,delay=0,type='sine'){
 if(!sound||!master)return
 const t=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain()
 o.type=type
 o.frequency.setValueAtTime(hz,t)
 o.frequency.exponentialRampToValueAtTime(end,t+length*.65)
 g.gain.setValueAtTime(0,t)
 g.gain.linearRampToValueAtTime(level,t+.002)
 g.gain.exponentialRampToValueAtTime(.0001,t+length)
 o.connect(g).connect(master)
 o.start(t);o.stop(t+length+.01)
}
function synthClick(){
 note(1360,420,.14,.055,0,'triangle')
 note(2350,1450,.048,.031,.012)
 note(320,150,.09,.085)
}
// Start the media element during the gesture, before awaiting any promises.
function clickSound(touch=false){
 if(!sound)return
 const id=++tapId
 unlockAudio()
 if(!touch&&ctx?.state==='running'&&master)return synthClick()
 function fallback(){
  if(id===tapId&&sound){unlockAudio();synthClick()}
 }
 try{
  tapAudio.currentTime=0
  tapAudio.play()?.catch(fallback)
 }catch{fallback()}
}
function tone(n){
 if(ctx?.state!=='running')return
 const hz=110*2**([0,7,12,15,19,24][n%6]/12)
 note(hz,hz,.055,.72)
}
soundButton.onclick=()=>{
 sound=!sound
 showSound()
 try{localStorage.setItem('yr-audio',sound?'on':'off')}catch{}
 if(sound)clickSound(performance.now()-lastTap<700)
}
const passiveCapture={passive:true,capture:true}
document.addEventListener('touchstart',e=>{
 const t=e.touches[0]
 finger=e.touches.length===1?{x:t.clientX,y:t.clientY,id:t.identifier}:null
},passiveCapture)
function moved(t){
 return !t||!finger||t.identifier!==finger.id||Math.hypot(t.clientX-finger.x,t.clientY-finger.y)>10
}
document.addEventListener('touchmove',e=>{
 if(moved(e.touches[0]))finger=null
},passiveCapture)
document.addEventListener('touchcancel',()=>{finger=null},passiveCapture)
document.addEventListener('touchend',e=>{
 const tap=!e.touches.length&&!moved(e.changedTouches[0])
 finger=null
 if(!e.isTrusted)return
 lastTap=performance.now()
 if(!tap||soundButton.contains(e.target)){unlockAudio();return}
 clickSound(true)
},passiveCapture)
document.addEventListener('click',e=>{
 if(!e.isTrusted||soundButton.contains(e.target))return
 // Ignore the compatibility click after touchend, while keeping keyboard activation.
 if(e.detail!==0&&performance.now()-lastTap<700)return
 clickSound(e.pointerType==='touch')
},true)
document.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')unlockAudio()},true)
document.addEventListener('keydown',unlockAudio,true)
let film=$('#film'),timer
const movie=$('.cinema'),monitor=$('.filmMonitor'),seek=$('.filmControls input'),filmPlay=$('#filmPlay'),filmSound=$('#filmSound')
const score=$('#film audio')
score.preload='metadata'
score.volume=.63
function syncScore(){
 if(!playing||!sound||!film.open||document.hidden){score.pause();return}
 if(Math.abs(score.currentTime-position)>.16)score.currentTime=position
 if(score.paused)score.play().catch(()=>{})
}
const shots=[],duration=36
const lines=[
 ['Turn a Discord prompt into an image.','Review the result and its settings.'],
 ['Choose which listings to track.','Get price drops on Telegram.'],
 ['Manage a dealership’s inventory.','Prepare listings for publication.'],
 ['Send one request to nearby pharmacies.','Track replies in one place.'],
 ['Explore Sri Lankan businesses.','Filter opportunities by industry.']
]
let position=0,cut=-2,previousTime=0,playing=false,animation=0
function runFilm(on){
 playing=on
 syncScore()
 previousTime=0
 filmPlay.textContent=on?'Ⅱ Pause':position>=duration?'↻ Replay':'▶ Play'
 cancelAnimationFrame(animation)
 if(on)animation=requestAnimationFrame(frameFilm)
}
function frameFilm(now){
 if(!playing||!film.open)return
 if(previousTime&&!document.hidden)position=Math.min(duration,position+(now-previousTime)/1000)
 previousTime=now
 if(sound&&!score.paused&&score.readyState>=3&&Math.abs(score.currentTime-position)>.3)score.currentTime=position
 compose()
 if(position>=duration)runFilm(false)
 else animation=requestAnimationFrame(frameFilm)
}
document.addEventListener('visibilitychange',()=>{previousTime=0;syncScore()})
function hideShot(){
 if(shots[cut]){shots[cut].draw.activate(false);shots[cut].box.hidden=true}
 cut=-2
}
function compose(){
 const n=position<3?-1:Math.min(5,Math.floor((position-3)/6))
 const u=n<0?position/3:n===5?(position-33)/3:(position-3-6*n)/6
 const smooth=x=>{x=clamp(x);return x*x*(3-2*x)}
 const project=!!work[n]
 if(cut!==n){
  hideShot()
  cut=n
  movie.classList.toggle('inProject',project)
  movie.classList.toggle('outro',n===5)
  if(project){
   if(!shots[n]){
    const box=document.createElement('div')
    box.className='filmView demoWindow'
    monitor.append(box)
    shots[n]={box,draw:window.reelTour(box,n,false)}
   }
   shots[n].box.hidden=false
   shots[n].draw.activate(true)
   $('.filmCopy small').textContent=pad(n+1)+' / 05'
   $('.filmCopy strong').textContent=work[n][0]
   $('.filmChrome span').textContent=work[n][1]
   monitor.classList.toggle('wideShot',n===0)
  }else{
   $('.filmTitle').innerHTML=n<0?'Yuwantha<br><b>Rashmika</b>':'Let’s talk<b>.</b>'
   $('.filmSub').textContent=n<0?'Software development  /  Automation':'yuwanthar@gmail.com'
  }

 }
 const a=reduced?1:smooth(u*6)
 const leave=n===5||reduced?0:smooth((u-.89)/.11)
 if(project){
  const t=clamp((u-.06)/.84)
  shots[n].draw(t)
  const line=lines[n][+(t>=.55)]
  const caption=$('.filmCopy p')
  if(caption.textContent!==line)caption.textContent=line
  caption.style.opacity=reduced?1:smooth(Math.abs(t-.55)*16)
  $('.filmCopy').style.transform='translateY('+(1-a)*30+'px)'
  monitor.style.transform=reduced?'none':'perspective(1500px) translateY('+((1-a)*11-leave*4)+'%) rotateY('+((n%2?1:-1)*(1-a)*9)+'deg) scale('+(.92+.065*a+.035*u)+')'
  monitor.style.opacity=.6+.4*a
 }else{
  $('.filmCover').style.transform=reduced?'none':'scale('+(1.06-.06*smooth(u))+')'
  $('.filmTitle').style.clipPath='inset(0 0 '+(1-a)*100+'% 0)'
  $('.filmSub').style.opacity=reduced?1:smooth((u-.14)*5)
 }
 $('.filmWipe').style.transform='translateY('+(leave>0?100*(1-leave):n<0||reduced?-101:-101*smooth(u*(n===5?9:17)))+'%)'
 seek.value=position
 $('#film output').textContent='0:'+pad(Math.floor(position))+' / 0:36'
}
function jumpFilm(v){
 position=Math.max(0,Math.min(duration,v))
 score.currentTime=position
 previousTime=0
 compose()
 if(position===duration||!playing)runFilm(false)
}
filmPlay.onclick=()=>{if(position===duration)jumpFilm(0);runFilm(!playing)}
seek.oninput=()=>jumpFilm(+seek.value)
filmSound.onclick=()=>{soundButton.click();syncScore();filmSound.textContent=sound?'Sound on':'Muted'}
film.addEventListener('keydown',e=>{
 if(!film.classList.contains('movieMode')||e.target===seek)return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();jumpFilm(position+(e.key==='ArrowRight'?5:-5))}
})
function reel(short=false){
 film.classList.toggle('movieMode',!short)
 if(!short){
  film.querySelector('.close').textContent='Close ×'
  filmSound.textContent=sound?'Sound on':'Muted'
  position=0;cut=-2
  film.showModal()
  runFilm(true);compose();filmPlay.focus()
  return
 }
 const scenes=['Hello<span>.</span>','YR<span>.</span>']
 film.style.setProperty('--length','940ms')
 film.showModal()
 function intro(i){
  if(i===scenes.length)return film.close()
  tone(i)
  $('#scene').innerHTML='<div style="color:'+(i?'#c7afff':'white')+'">'+scenes[i]+'</div>'
  timer=setTimeout(()=>intro(i+1),470)
 }
 intro(0)
}
film.onclose=()=>{runFilm(false);hideShot();$('#visual').innerHTML='';clearTimeout(timer);if(scrollY<10&&!reduced)$('h1').animate([{clipPath:'inset(100% 0 0)'},{clipPath:'inset(0)'}],{duration:720,easing:'ease-out'})}
all('.play').forEach(b=>b.onclick=()=>reel())
if(!reduced&&!location.hash&&scrollY===0)reel(true)


const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');observer.unobserve(e.target)}}))
all('.split,#about img,li,#contact h2').forEach(el=>{el.classList.add('reveal');observer.observe(el)})
const sections=all('[data-title]'),art=all('.art'),clamp=n=>Math.min(1,Math.max(0,n))
let prev=0,index=-1
function update(){
 const y=scrollY,h=innerHeight,frac=clamp(y/(document.documentElement.scrollHeight-h)),t=Math.round(frac*1800)
 $("header").classList.toggle("scrolled",y>90)
 let current=sections.reduce((a,e,i)=>e.getBoundingClientRect().top<h*.48?i:a,0)
 if(current!==index){index=current;tone(index);$('#chapter').textContent=pad(index+1)+' / 06 — '+sections[index].dataset.title}
 $('#time').textContent='00:00:'+pad(Math.floor(t/60))+':'+pad(t%60)
 $('#progress').style.width=(8+92*frac)+'%'
 document.body.classList.toggle('inside',y>h*.6)
 if(reduced)return
 $('#home').style.opacity=1-.7*clamp(y/h)
 $('.photo').style.transform='scale('+(1+.2*clamp(y/h))+')'
}
onscroll=onresize=update;update()
onpointermove=e=>{if(reduced||e.pointerType!=='mouse')return;$('#pointer').style.left=e.clientX+'px';$('#pointer').style.top=e.clientY+'px';$('.photo').style.translate=(e.clientX/innerWidth-.5)*32+'px '+(e.clientY/innerHeight-.5)*16+'px'}
if(!reduced&&matchMedia('(pointer:fine)').matches){
 let goal=0,frame=0
 function glide(){
  goal=Math.min(goal,document.documentElement.scrollHeight-innerHeight)
  const distance=goal-scrollY
  if(Math.abs(distance)<1.5){frame=0;scrollTo({top:goal,behavior:'instant'});return}
  scrollTo({top:scrollY+Math.sign(distance)*Math.max(1,Math.abs(distance)*.15),behavior:'instant'})
  frame=requestAnimationFrame(glide)
 }
 function stop(){cancelAnimationFrame(frame);frame=0}
 for(const event of ['pointerdown','keydown','touchstart'])addEventListener(event,stop)
 addEventListener('wheel',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||!e.cancelable||$('dialog[open]')||Math.abs(e.deltaX)>Math.abs(e.deltaY))return
  if(Math.abs(e.deltaY)<40&&!frame&&!e.deltaMode)return
  e.preventDefault()
  goal=Math.max(0,Math.min(document.documentElement.scrollHeight-innerHeight,(frame?goal:scrollY)+e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1)))
  if(!frame)frame=requestAnimationFrame(glide)
 },{passive:false})
}
const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Colombo',hour:'2-digit',minute:'2-digit',second:'2-digit'})
function localTime(){$('time').textContent=$('#cmb').textContent=clock.format(new Date())}
localTime();setInterval(localTime,1000)