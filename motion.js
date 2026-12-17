;(()=>{
const pointer=$('#pointer'), track={x:-500,y:-500}
const showcase=createShowcase()
window.reelTour=showcase.tour
const cases=all('article').map((node,i)=>{
 const [name,type,desc,story,repo,key,file,stack]=work[i]
 const stage=document.createElement('div')
 stage.className='stage'
 stage.append(...node.children)
 node.append(stage)
 const info=stage.firstChild, media=stage.lastChild
 info.querySelector('.meta').textContent=pad(i+1)+' / '+pad(work.length)
 info.querySelector('.title').insertAdjacentHTML('afterend','<dl><dt>Type</dt><dd>'+type+'</dd><dt>Stack</dt><dd>'+stack+'</dd></dl>')
 info.querySelector('.btn').textContent='View case →'
 info.querySelector('.btn').classList.add('solid')
 const paint=showcase.install(media,i)
 return {node,stage,info,paint}
})
const services=[
 ['AI integrations','I connect local image models to Discord and use language models to draft vehicle ads from verified specs.','PyTorch · Stable Diffusion · OpenAI',[2,4,3]],
 ['Web development','I build responsive apps with separate views for customers and the teams handling their requests.','JavaScript · React · Supabase',[5,6,4]],
 ['Databases & APIs','I use SQL to track changes over time and connect apps to tools like Telegram.','SQL · SQLite · Supabase',[6,3,5]],
 ['Workflow automation','I turn repetitive tasks into scheduled checks, alerts and follow-up lists.','Python · Telegram · Discord',[4,3,2]],
 ['Web scraping','I collect public listing details from permitted pages and compare asking prices across scans.','Python · Beautiful Soup · SQLite',[3,4,6]]
]
services.forEach(([title,body,tags,ids],i)=>{
 const row=document.createElement('button')
 row.className='service'
 row.innerHTML='<span>'+pad(i+1)+'</span><strong>'+title+'</strong><div>'+body+'<small>'+tags+'</small></div><b>↗</b><span class="fan" aria-hidden="true">'+ids.map(j=>screenshot(j)).join('')+'</span>'
 row.setAttribute('aria-label',title+'. '+body+' Open '+work[ids[0]][0])
 row.onclick=()=>project(ids[0])
 row.onpointermove=e=>row.style.setProperty('--dx',Math.min(e.clientX*.25,innerWidth*.24)+'px')
 $('#services').append(row)
})
const navLinks=all('nav a')
const cache=new Map()
let current=null
window.casePreview=(placeholder,i)=>{
 current?.paint.activate(false)
 if(cache.has(i)){
  current=cache.get(i)
  placeholder.replaceWith(current.host)
 }else{
  const parent=placeholder.parentNode
  const paint=showcase.install(placeholder,i)
  current={paint,host:parent.querySelector('.walkthrough')}
  cache.set(i,current)
 }
 current.paint.activate(true)
 current.paint.seek(0)
}
const panel=$('#panel')
panel.addEventListener('close',()=>{current?.paint.activate(false);current=null})
const cards=[
 'Where does<br>time go<b>?</b>',
 'Find the<br>repetition<b>.</b>',
 'Build a<br>shortcut<b>.</b>'
]
const idea=$('#idea'),card=$('.typeCard')
let last=-1
function lettering(k){
 if(k===last)return
 last=k
 idea.classList.toggle('bright',k===cards.length-1)
 card.firstChild.textContent=pad(k+1)+' / '+pad(cards.length)
 card.querySelector('h2').innerHTML=cards[k].split('<br>').map(line=>'<span><strong>'+line+'</strong></span>').join('')
 card.dataset.frame=k
}
let paused=reduced,clock=0,previous=0
const toggle=$('#playback')
function status(){
 toggle.textContent=paused?'Play ▶':'Pause Ⅱ'
 document.body.classList.toggle('paused',paused)
}
toggle.onclick=()=>{paused=!paused;status()}
status()
function scrub(){
 const box=idea.getBoundingClientRect()
 const distance=Math.max(1,box.height-idea.firstElementChild.offsetHeight)
 lettering(Math.round(clamp(-box.top/distance)*(cards.length-1)))
 const section=sections.filter(el=>el.getBoundingClientRect().top<innerHeight*.48).pop()
 navLinks.forEach(a=>a.classList.toggle('current',a.hash==='#'+section?.id))
}
function visibleNow(el){
 const r=el.getBoundingClientRect()
 return r.top<innerHeight&&r.bottom>0
}
const montage=$('.montage')
function tick(now){
 requestAnimationFrame(tick)
 if(now-previous<32)return
 const dt=paused?0:Math.min(80,now-previous)
 previous=now
 if(viewer.open||$('#film')?.open)return
 if(panel.open){
  if(current&&visibleNow(current.host))current.paint.tick(dt)
  return
 }
 if(visibleNow(montage)&&!montage.contains(document.activeElement?.closest('a')))clock=(clock+dt)%24000
 showcase.wall(clock/8000)
 for(const {stage,info,paint} of cases){
  const on=visibleNow(stage)
  paint.activate(on)
  if(on){
   paint.tick(dt)
   info.style.setProperty('--played',stage.querySelector('.walkthrough').style.getPropertyValue('--time'))
  }
 }

}
requestAnimationFrame(tick)
addEventListener('scroll',scrub,{passive:true})
addEventListener('resize',scrub)
scrub()
const canvas=$('.signature canvas'),ctx=canvas.getContext('2d')
let dots=[],paintId=0,visible=false,lastFrame=0,step=7
const density=3
const mobile=matchMedia('(pointer:coarse), (max-width:760px)')
let touchId=null,wave=null,entered=false,ball=null
const field=canvas.parentElement
function moveBall(e){
 const r=canvas.getBoundingClientRect()
 ball={x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height,start:ball?.start??performance.now(),release:Infinity}
 follow(e)
}
canvas.style.touchAction='pan-y pinch-zoom'
function ripple(origin,amplitude){
 wave={origin,start:performance.now(),amplitude}
 if(visible&&!paintId)paintId=requestAnimationFrame(draw)
}
// Each column follows a delayed, damped wave. A quick tap keeps moving after release.
function offsets(now,w,h){
 if(!wave)return null
 const elapsed=now-wave.start
 if(elapsed>=1300){wave=null;return null}
 const shifts=new Float32Array(w+1)
 for(let x=0;x<w;x+=step){
  const age=elapsed-430*Math.abs(x/w-wave.origin)
  if(age>0&&age<870)shifts[Math.round(x)]=h*wave.amplitude*Math.sin(age*.022)*Math.exp(-age/225)
 }
 return shifts
}
function follow(e){
 track.x=e.clientX;track.y=e.clientY
 if(visible&&!paintId)paintId=requestAnimationFrame(draw)
}
canvas.addEventListener('pointerdown',e=>{
 if(reduced||e.pointerType==='mouse'||!e.isPrimary)return
 touchId=e.pointerId
 canvas.setPointerCapture?.(touchId)
 ball=null
 pointer.style.visibility='hidden'
 const box=canvas.getBoundingClientRect()
 ripple((e.clientX-box.left)/box.width,.065)
 moveBall(e)
})
canvas.addEventListener('pointermove',e=>{
 if(e.pointerId===touchId)moveBall(e)
})
function release(e){
 if(touchId===null||(e&&e.pointerId!==touchId))return
 if(ball)ball.release=Math.max(performance.now(),ball.start+190)
 touchId=null
 track.x=track.y=-500
 if(visible&&!paintId)paintId=requestAnimationFrame(draw)
}
for(const event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,release)
addEventListener('blur',()=>release())
function typeset(){
 const w=canvas.width=Math.round(canvas.clientWidth*density),h=canvas.height=Math.round(canvas.clientHeight*density)
 if(!w||!h)return
 const mask=document.createElement('canvas')
 mask.width=w;mask.height=h
 const inkCtx=mask.getContext('2d',{willReadFrequently:true})
 inkCtx.font='700 '+h+'px Inter'
 inkCtx.letterSpacing=(-h*.04)+'px'
 const name=canvas.getAttribute('aria-label').toUpperCase()
 const metrics=inkCtx.measureText(name)
 const ink=metrics.actualBoundingBoxAscent+metrics.actualBoundingBoxDescent
 const scale=Math.min(w*.94/metrics.width,h*.81/ink)
 inkCtx.save()
 inkCtx.translate((w-metrics.width*scale)/2,(h-ink*scale)/2+metrics.actualBoundingBoxAscent*scale)
 inkCtx.scale(scale,scale)
 inkCtx.fillStyle='#eeeaff'
 inkCtx.fillText(name,0,0)
 inkCtx.restore()
 let pixels
 try{pixels=inkCtx.getImageData(0,0,w,h).data}catch{}
 step=w<1350?4:w<1950?5:7
 dots=[]
 if(pixels)for(let y=0;y<h;y+=step)for(let x=0;x<w;x+=step)if(pixels[(y*w+x)*4+3]>100)dots.push({x,y,u:x,v:y})
 if(dots.length<100||dots.length>w*h/(step*step)*.62){
  dots=[]
  step=w/190
  field.querySelectorAll('path').forEach(path=>{
   for(const m of path.getAttribute('d').matchAll(/M(\d+) (\d+)/g)){
    const x=Number(m[1])*step,y=(Number(m[2])-3)*step
    dots.push({x,y,u:x,v:y})
   }
  })
 }
 draw()
 field.classList.toggle('ready',dots.length>0)
}
function draw(){
 cancelAnimationFrame(paintId);paintId=0
 const r=canvas.getBoundingClientRect(),w=canvas.width,h=canvas.height
 let px=(track.x-r.left)*density,py=(track.y-r.top)*density
 const rad=Math.min(h*.72,255),size=step*(mobile.matches ? .71 : .62)
 const now=performance.now(),dt=Math.min(48,now-lastFrame)
 lastFrame=now
 const shifts=offsets(now,w,h)
 let strength=0
 if(ball){
  const age=now-ball.start
  const fade=clamp((now-ball.release)/360)
  strength=(1-Math.exp(-age/42))*(1-fade)**2
  if(fade>=1)ball=null
  else{px=w*ball.x;py=h*ball.y}
 }
 let moving=!!shifts||!!ball
 ctx.clearRect(0,0,w,h);ctx.fillStyle='#eeeafc'
 for(const d of dots){
  const dx=d.x-px,dy=d.y-py,q=(dx*dx+dy*dy)/(rad*rad)
  const force=reduced||q>=1?0:(1-q)**3*(ball?strength*1.65:1)
  const a=d.x+(dx*.85-dy*.6)*force-d.u,b=d.y+(dy*.82+dx*.6)*force-d.v
  const ease=1-Math.exp(-dt/(force?44:156))
  d.u+=a*ease;d.v+=b*ease
  if(Math.abs(a)+Math.abs(b)>.15)moving=true
  ctx.fillRect(d.u,d.v+(shifts?shifts[Math.round(d.x)]:0),size,size)
 }
 if(ball&&strength>.001){
  const radius=Math.min(h*.39,68)*Math.sqrt(strength)
  const glow=ctx.createRadialGradient(px-radius*.32,py-radius*.36,0,px,py,radius)
  glow.addColorStop(0,'#ffffffed')
  glow.addColorStop(.26,'#d9caffbd')
  glow.addColorStop(.76,'#9465ff73')
  glow.addColorStop(1,'#cbb7ffcf')
  ctx.save()
  ctx.globalAlpha=strength
  ctx.fillStyle=glow
  ctx.beginPath();ctx.arc(px,py,radius,0,Math.PI*2);ctx.fill()
  ctx.restore()
 }
 if(visible&&moving)paintId=requestAnimationFrame(draw)
}
new IntersectionObserver(([entry])=>{
 visible=entry.isIntersecting
 if(!visible){
  wave=null;entered=false;release();ball=null
  cancelAnimationFrame(paintId);paintId=0
  return
 }
 if(!entered&&entry.intersectionRatio>=.55&&mobile.matches&&!reduced){
  entered=true
  if(!wave)ripple(0,.085)
 }
 draw()
},{threshold:[0,.55]}).observe(canvas)
document.fonts.ready.then(typeset)
// Safari's address bar resizes the viewport during a swipe.
new ResizeObserver(()=>{
 if(canvas.width!==Math.round(canvas.clientWidth*density)||canvas.height!==Math.round(canvas.clientHeight*density)) typeset()
}).observe(canvas)
addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse')return
 track.x=e.clientX;track.y=e.clientY
 if(e.pointerType==='mouse'&&!reduced){
  pointer.style.visibility='visible'
  pointer.dataset.xy='X '+String(Math.round(track.x)).padStart(4,'0')+'  Y '+String(Math.round(track.y)).padStart(4,'0')
  pointer.classList.toggle('flip',track.x>innerWidth-144)
  pointer.classList.toggle('up',track.y>innerHeight-42)
 }
 if(visible&&!reduced&&!paintId)paintId=requestAnimationFrame(draw)
})
document.documentElement.addEventListener('pointerleave',e=>{if(e.pointerType!=='mouse')return;pointer.style.visibility='hidden';track.x=-500;if(visible)draw()})
})()
