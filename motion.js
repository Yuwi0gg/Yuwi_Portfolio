;(()=>{
const pointer=$('#pointer'), track={x:-500,y:-500}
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
 const screen=media.querySelector('.display')
 if(i===2)screen.insertAdjacentHTML('beforeend','<img class="second" src="work/flow.jpg" alt="">')
 media.insertAdjacentHTML('beforeend','<i class="measure"></i><i class="scrub"></i>')
 return {node,media,screen,info,i}
})
const services=[
 ['AI integrations','I connect local image models to Discord and use language models to draft vehicle ads from verified specs.','PyTorch · Stable Diffusion · OpenAI',[0,2,1]],
 ['Web development','I build responsive apps with separate views for customers and the teams handling their requests.','JavaScript · React · Supabase',[3,4,2]],
 ['Databases & APIs','I use SQL to track changes over time and connect apps to tools like Telegram.','SQL · SQLite · Supabase',[4,1,3]],
 ['Workflow automation','I turn repetitive tasks into scheduled checks, alerts and follow-up lists.','Python · Telegram · Discord',[2,1,0]],
 ['Web scraping','I collect public listing details from permitted pages and compare asking prices across scans.','Python · Beautiful Soup · SQLite',[1,2,4]]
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
function measure(){
 for(const {media} of cases)media.querySelector('.measure').textContent=media.offsetWidth+' × '+media.offsetHeight
}
const navLinks=all('nav a')
function scrub(){
 const h=innerHeight
 const section=sections.filter(el=>el.getBoundingClientRect().top<h*.48).pop()
 navLinks.forEach(a=>a.classList.toggle('current',a.hash==='#'+section?.id))
 for(const {node,media,screen,info,i} of cases){
  const r=node.getBoundingClientRect()
  if(r.top>h||r.bottom<0)continue
  const t=reduced ? .5 : clamp((h*.23-r.top)/(r.height-h*.54))
  const k=Math.sin(Math.PI*t), side=i%2?-1:1
  const scale=reduced?1:1+.28*k
  const pan=(t-.5)*23
  screen.style.setProperty('--camera','translate3d('+pan*side+'%,'+(i===3?12-t*30:0)+'%,0) rotateY('+(t-.5)*side*33+'deg) rotateX('+(t-.5)*-14+'deg) scale('+scale+')')
  if(i===2){
   const reveal=reduced?0:clamp((t-.4)*5)
   screen.lastChild.style.clipPath='inset(0 '+(100-100*reveal)+'% 0 0)'
   media.onclick=()=>enlarge(i,reveal>.5)
   media.querySelector('.caption').firstChild.textContent=reveal>.5?'Dealer overview · Demo inventory ':captions[i]+' '
  }
  media.style.setProperty('--played',t*100+'%')
  info.style.setProperty('--played',t*100+'%')
 }
}
addEventListener('scroll',scrub,{passive:true})
addEventListener('resize',()=>{measure();scrub()})
measure();scrub()
const canvas=$('.signature canvas'),ctx=canvas.getContext('2d')
let dots=[],paintId=0,visible=false,lastFrame=0,step=7
const density=3
const mobile=matchMedia('(pointer:coarse), (max-width:760px)')
let touchId=null,wave=null,entered=false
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
 const shifts=new Float32Array(w)
 for(let x=0;x<w;x+=step){
  const age=elapsed-430*Math.abs(x/w-wave.origin)
  if(age>0&&age<870)shifts[x]=h*wave.amplitude*Math.sin(age*.022)*Math.exp(-age/225)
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
 pointer.style.visibility='hidden'
 const box=canvas.getBoundingClientRect()
 ripple((e.clientX-box.left)/box.width,.115)
 follow(e)
})
canvas.addEventListener('pointermove',e=>{
 if(e.pointerId===touchId)follow(e)
})
function release(e){
 if(touchId===null||(e&&e.pointerId!==touchId))return
 touchId=null
 track.x=track.y=-500
 if(visible&&!paintId)paintId=requestAnimationFrame(draw)
}
for(const event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,release)
addEventListener('blur',()=>release())
function typeset(){
 const w=canvas.width=Math.round(canvas.clientWidth*density),h=canvas.height=Math.round(canvas.clientHeight*density)
 if(!w||!h)return
 ctx.font='700 '+h+'px Inter'
 ctx.letterSpacing=(-h*.04)+'px'
 const name=canvas.getAttribute('aria-label').toUpperCase()
 const metrics=ctx.measureText(name)
 const ink=metrics.actualBoundingBoxAscent+metrics.actualBoundingBoxDescent
 const scale=Math.min(w*.94/metrics.width,h*.81/ink)
 ctx.save()
 ctx.translate((w-metrics.width*scale)/2,(h-ink*scale)/2+metrics.actualBoundingBoxAscent*scale)
 ctx.scale(scale,scale)
 ctx.fillText(name,0,0)
 ctx.restore()
 const pixels=ctx.getImageData(0,0,w,h).data
 step=w<1350?4:w<1950?5:7
 dots=[]
 for(let y=0;y<h;y+=step)for(let x=0;x<w;x+=step)if(pixels[(y*w+x)*4+3]>100)dots.push({x,y,u:x,v:y})
 draw()
}
function draw(){
 cancelAnimationFrame(paintId);paintId=0
 const r=canvas.getBoundingClientRect(),w=canvas.width,h=canvas.height
 const px=(track.x-r.left)*density,py=(track.y-r.top)*density
 const rad=Math.min(h*.72,255),size=step*.62
 const now=performance.now(),dt=Math.min(48,now-lastFrame)
 lastFrame=now
 const shifts=offsets(now,w,h)
 let moving=!!shifts
 ctx.clearRect(0,0,w,h);ctx.fillStyle='#eeeafc'
 for(const d of dots){
  const dx=d.x-px,dy=d.y-py,q=(dx*dx+dy*dy)/(rad*rad)
  const force=reduced||q>=1?0:(1-q)**3
  const a=d.x+(dx*.85-dy*.6)*force-d.u,b=d.y+(dy*.82+dx*.6)*force-d.v
  const ease=1-Math.exp(-dt/(force?44:156))
  d.u+=a*ease;d.v+=b*ease
  if(Math.abs(a)+Math.abs(b)>.15)moving=true
  ctx.fillRect(d.u,d.v+(shifts?shifts[d.x]:0),size,size)
 }
 if(visible&&moving)paintId=requestAnimationFrame(draw)
}
new IntersectionObserver(([entry])=>{
 visible=entry.isIntersecting
 if(!visible){
  wave=null;entered=false;release()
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
addEventListener('resize',typeset)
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
