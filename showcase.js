// The parent owns scrolling and input. Project views have no scripts, forms or app connections.
function createShowcase(){
 const projects=$('#projects')
 const montage=document.createElement('div')
 montage.className='montage'
 montage.innerHTML='<div class="wall"><div class="wallHead">Selected work <span><button id="playback">Pause Ⅱ</button></span></div><div class="panels"></div><div class="wallFoot">Select a project → <span></span></div></div>'
 projects.before(montage)
 const panels=montage.querySelector('.panels'), phase=montage.querySelector('.wallFoot span')
 const labels=[['Dashboard','Request activity'],['Scan settings','Price drop alerts'],['Dealer overview','Listing automation'],['Patient dashboard','My requests'],['Landing page','Technology listings']]
 const targets=['.activity','#aDrops','.nav button:nth-child(3)','.text-btn[data-nav="requests"]','[data-filter="Technology"]']
 // A phone renders just the active step in the page itself. Never create a
 // browsing context for a miniature screen or keep hidden scenes in memory.
 const compact=matchMedia('(max-width:900px), (pointer:coarse)').matches || navigator.maxTouchPoints>1
 function mobilePage(i,hit,width,height){
  const [base,first,second]=demoViews[i]
  let css=base
  const html=(hit&&second||first)
   .replace(/<style>([\s\S]*?)<\/style>/gi,(_,rules)=>{css+=rules;return ''})
   .replace(/<\/?(?:html|head|body)\b[^>]*>/gi,'')
   .replace(/&amp;w=\d+&amp;q=85/g,'&amp;w=480&amp;q=70')
   .replaceAll('100vh',height+'px')
  // Resolve the exported templates' breakpoints against the demo width.
  css=css.replace(/@media\s*\(max-width:(\d+)px\)/g,(_,max)=>width<=+max?'@media all':'@media not all')
   .replace(/(^|[\s{}])(:root|html|body)(?=\s*\{)/g,'$1.page')
   .replace(/(\d+(?:\.\d+)?)v([wh])\b/g,(_,v,axis)=>v*(axis==='w'?width:height)/100+'px')
   .replace(/position:\s*fixed/g,'position:absolute')
  const host=document.createElement('div')
  host.inert=true
  host.setAttribute('aria-hidden','true')
  host.style.cssText='position:absolute;inset:0 auto auto 0;transform-origin:0 0;pointer-events:none'
  const root=host.attachShadow({mode:'open'})
  root.innerHTML='<style>.page{position:relative;display:flow-root;min-height:'+height+'px;color:#111;font:16px system-ui;letter-spacing:normal;text-align:left;text-transform:none}'+css+' *{animation:none!important;transition:none!important;backdrop-filter:none!important} .mobile-nav{display:none!important}</style><div class="page">'+html+'</div>'
  if(i===1)root.querySelector('#aDrops').checked=hit
  if(i===4&&hit){
   root.querySelectorAll('.filter').forEach(a=>a.classList.toggle('active',a.dataset.filter==='Technology'))
   root.querySelectorAll('.business-card').forEach(a=>a.hidden=a.dataset.category!=='Technology')
   root.querySelectorAll('[hidden]').forEach(a=>a.style.display='none')
  }
  return host
 }
 function phoneTour(box,i,portrait,pen){
 
  let view,last,width,height,scale,point,max,t=0,active=false
  function clear(){
   view?.remove()
   view=point=null
   pen.style.opacity=0
  }
  function measure(){
   if(!view)return
   const root=view.shadowRoot
   max=Math.max(0,root.querySelector('.page').scrollHeight-height)
   const el=root.querySelector(targets[i])
   let x=width*.65,y=max+height*.56,end=max
   if(el&&el.offsetWidth){
    x=el.offsetWidth/2;y=el.offsetHeight/2
    for(let e=el;e&&e!==view&&e!==box;e=e.offsetParent){x+=e.offsetLeft;y+=e.offsetTop}
    end=Math.min(max,Math.max(0,y-height*.54))
   }
   point={x,y,end}
  }
  function paint(value=t){
   t=value
   if(!active)return
   const hit=t>=.55
   if(!view||hit!==last){
    const w=box.clientWidth,h=box.clientHeight
    if(!w||!h)return
    width=box.classList.contains('filmView')?(i===0?1226:w/h<.95?440:w/h<1.45?900:1240):portrait?414:w<260?950:i===0?1050:760
    scale=w/width;height=Math.round(h/scale)
    last=hit
    view?.remove()
    view=mobilePage(i,hit,width,height)
    view.style.width=width+'px'
    view.style.transform='scale('+scale+')'
    box.insertBefore(view,pen)
    measure()
   }
   const smooth=v=>{v=clamp(v);return v*v*(3-2*v)}
   const {x,y,end}=point
   const after=smooth((t-.61)/.36)
   const top=hit&&demoViews[i][2]?max*after:end*smooth((t-.03)/.41)+Math.min(height*.4,max-end)*after
   view.style.top=-Math.round(top*scale)+'px'
   const move=smooth((t-.26)/.26)
   pen.style.left=(68+(100*x/width-68)*move)+'%'
   pen.style.top=(73+(100*(y-end)/height-73)*move)+'%'
   pen.style.opacity=Math.min(smooth(t/.12),1-smooth((t-.55)/.13))
   pen.style.setProperty('--tap',clamp(1-Math.abs(t-.55)*14))
  }
  paint.activate=on=>{
   if(on===active)return
   active=on
   if(!on)clear()
  }
  new ResizeObserver(()=>{
   if(view&&(Math.abs(box.clientWidth-width*scale)>1||Math.abs(box.clientHeight-height*scale)>1)){
    clear();paint()
   }
  }).observe(box)
  return paint
 }
 function tour(box,i,portrait){
  const [css,first,second]=demoViews[i]
  let frames=[],points=[],width,height,previous=-1
  const pen=document.createElement('i')
  pen.className='demoPointer'
  pen.innerHTML='<svg viewBox="0 0 24 26"><path d="M2 2L21 15L12 16L8 24Z" fill="white" stroke="#161323" stroke-width="1.6"/></svg>'
  box.append(pen)
  if(compact||box.classList.contains("filmView"))return phoneTour(box,i,portrait,pen)
  function size(){
   const w=box.clientWidth,h=box.clientHeight
   if(!w||!h)return
   width=portrait?414:w<260?950:w<510&&i!==0?760:1220
   height=Math.round(h*width/w)
   frames.forEach((f,n)=>{
    previous=-1; f.style.cssText='width:'+width+'px;height:'+height+'px;transform:scale('+w/width+')'
    const d=f.contentDocument
    if(!d?.body)return
    d.documentElement.scrollTop=0
    const el=d.querySelector(targets[i])
    const r=el?.getBoundingClientRect()
    const max=Math.max(0,d.documentElement.scrollHeight-height)
    let x=width*.6,y=height*.55,end=max
    if(!n&&r&&r.width){
     x=r.left+r.width/2
     y=r.top+r.height/2
     end=Math.max(0,Math.min(max,y-height*.54))
    }
    points[n]={x,y,end,max}
   })
   draw(progress)
  }
  let progress=0
  function draw(t){
   progress=t
   const hit=t>=.55,n=hit&&second?1:0
   if(!points[n])return
   const smooth=u=>{u=clamp(u);return u*u*(3-2*u)}
   const p=points[n],f=frames[n],d=f.contentDocument
   if(!d?.body)return
   if(previous!==+hit){
    previous=+hit
    frames.forEach((a,k)=>a.style.opacity=+(k===n))
    if(i===1){const check=d.querySelector('#aDrops');if(check)check.checked=hit}
    if(i===4){
     d.querySelectorAll('.filter').forEach(a=>a.classList.toggle('active',a.dataset.filter===(hit?'Technology':'All')))
     d.querySelectorAll('.business-card').forEach(a=>a.style.display=hit&&a.dataset.category!=='Technology'?'none':'')
    }
   }
   const travel=smooth((t-.03)/.41),after=smooth((t-.61)/.36)
   const top=n?p.max*after:p.end*travel+Math.min(height*.44,p.max-p.end)*after
   d.documentElement.scrollTop=top
   const a=points[0]
   if(!a)return
   const move=smooth((t-.26)/.26)
   pen.style.left=(68+(100*a.x/width-68)*move)+'%'
   pen.style.top=(73+(100*(a.y-a.end)/height-73)*move)+'%'
   pen.style.opacity=Math.min(smooth(t/.12),1-smooth((t-.55)/.13))
   pen.style.setProperty('--tap',clamp(1-Math.abs(t-.55)*14))
  }
  function mount(){
   for(const source of [first,second].filter(Boolean)){
    const f=document.createElement('iframe')
    f.setAttribute('sandbox','allow-same-origin')
    f.setAttribute('aria-hidden','true')
    f.tabIndex=-1
    f.referrerPolicy='no-referrer'
    f.onload=size
    f.srcdoc='<!doctype html>'+source.replace('<body>', '<body inert><style>'+css+' html{scroll-behavior:auto!important;scrollbar-width:none;overflow-x:hidden}::-webkit-scrollbar{display:none}*{animation:none!important;transition:none!important}img{color:inherit}</style>')
    frames.push(f)
    box.insertBefore(f,pen)
   }
   size()
   new ResizeObserver(size).observe(box)
  }
  const io=new IntersectionObserver(entries=>{
   if(entries[0].isIntersecting){io.disconnect();mount()}
  },{rootMargin:'100% 0px'})
  io.observe(box)
  return draw
 }
 const groups=[[1,4,3],[2,3,0,4],[4,2,1]].map((ids,j)=>{
  const row=document.createElement('div')
  if(compact)row.style.transition='none'
  row.className='scene '+(j===1?'desktopViews':'phoneViews')
  panels.append(row)
  const draw=ids.map(i=>{
   const a=document.createElement('a')
   a.href='#'+work[i][5]
   a.innerHTML='<span class="demoWindow"></span><span>'+pad(i+1)+' / '+work[i][0]+' →</span>'
   row.append(a)
   return tour(a.firstChild,i,j!==1)
  })
  return {row,draw}
 })
 function wall(p){
  const r=montage.getBoundingClientRect()
  if(r.bottom<0||r.top>innerHeight){
   if(compact)groups.forEach(group=>group.draw.forEach(run=>run.activate(false)))
   return
  }
  const k=Math.floor(p)
  if(phase.dataset.scene!==String(k))phase.textContent=pad(k+1)+' / 03'
  groups.forEach(({row,draw},j)=>{
   if(phase.dataset.scene!==String(k)){
   row.inert=j!==k
   row.setAttribute("aria-hidden",j!==k)
   row.classList.toggle('active',j===k)
   }
   if(compact)draw.forEach(run=>run.activate(j===k))
   if(j===k)draw.forEach((run,l)=>run(clamp((p-j)*1.14-.035*l)))
  })
  phase.dataset.scene=String(k)
 }
 
 function install(media,i){
  const host=document.createElement('div')
  host.className='walkthrough'
  media.replaceWith(host)
  host.innerHTML='<button class="demoWindow"></button><div class="tourBar"><button></button><button></button><button>Zoom +</button></div>'
  const [box,start,end,zoom]=host.querySelectorAll('button')
  const run=tour(box,i,false)
  let hit
  function paint(t){
   run(t)
   if(hit===(t>=.55))return
   hit=t>=.55
   start.setAttribute('aria-pressed',!hit)
   end.setAttribute('aria-pressed',hit)
   box.setAttribute('aria-label',work[i][0]+' — show '+labels[i][+!hit])
  }
  function go(last){
   paint.seek(last ? .78 : 0)
  }
  start.textContent=labels[i][0];end.textContent=labels[i][1]
  start.onclick=()=>go(false);end.onclick=()=>go(true);box.onclick=()=>go(!hit)
  zoom.onclick=()=>{
   if(compact){
    viewer.innerHTML='<div><strong>'+work[i][0]+'</strong><button class="exit">Close ×</button></div><section style="position:relative;overflow:auto"></section>'
    viewer.querySelector('button').onclick=()=>viewer.close()
    viewer.showModal()
    const reader=viewer.querySelector('section')
    const page=mobilePage(i,hit,reader.clientWidth,Math.round(innerHeight*.75))
    page.style.cssText='position:relative;width:100%;pointer-events:none'
    reader.append(page)
    if(hit&&!demoViews[i][2]){
     const target=page.shadowRoot.querySelector(targets[i])
     if(target)reader.scrollTop=target.getBoundingClientRect().top-reader.getBoundingClientRect().top-90
    }
    viewer.addEventListener('close',()=>page.remove(),{once:true})
    return
   }
   const frame=box.querySelectorAll('iframe')[+hit]||box.querySelector('iframe')
   if(!frame?.contentDocument?.body)return enlarge(i)
   viewer.innerHTML='<div><strong>'+work[i][0]+'</strong><button class="exit">Close ×</button></div><section class="reader"></section>'
   const copy=frame.cloneNode()
   copy.removeAttribute('style')
   copy.removeAttribute('aria-hidden')
   copy.title=labels[i][+hit]
   copy.srcdoc='<!doctype html>'+frame.contentDocument.documentElement.outerHTML
   copy.onload=()=>{const check=copy.contentDocument?.querySelector('#aDrops');if(check)check.checked=hit}
   viewer.querySelector('section').append(copy)
   viewer.querySelector('button').onclick=()=>viewer.close()
   viewer.showModal()
  }
  let shown=false
  paint.activate=on=>{
   if(!compact||shown===on)return
   shown=on
   run.activate(on)
   if(on)run()
  }
  let elapsed=0
  paint.seek=t=>{elapsed=t*9000;paint(t)}
  paint.tick=dt=>{
   elapsed=(elapsed+dt)%9000
   paint(elapsed/9000)
   host.style.setProperty('--time',elapsed/90+'%')
  }
  paint(0)
  return paint
 }
 return {wall,install,tour}
}
