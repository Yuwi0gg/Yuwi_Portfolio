// One time-based sequence for phone, desktop and the standalone export.
// Each cut can be drawn independently, so a seek or rotation needs no replay.
function portfolioFilm(canvas, images, reduced = false) {
  const ctx = canvas.getContext('2d', {alpha:false})
  const ink = '#0d0916', paper = '#efedf9', accent = '#b69bff'
  const clamp = n => Math.max(0, Math.min(n, 1))
  const ease = n => 1 - (1 - clamp(n)) ** 4
  const smooth = n => { const k = clamp(n); return k*k*(3 - 2*k) }
  const pad = n => String(n).padStart(2, '0')
  const fonts = new Map()
  const cuts = [
    [0,    'Hello',     hello],
    [1.5,  'Identity',  identity],
    [3.5,  'Portrait',  portrait],
    [5.5,  'Routine',   repeat],
    [7,    'Automation',automate],
    [8,    'RoamAtlas',  website],
    [13,   'QuoteKit Studio', website],
    [18,   'Work',      work],
    [24,   'Time',      time],
    [26,   'Signature', signature]
  ]
  const projects = [
    ['FRAMEBOT',  'Discord  /  Local AI',    'frame', .15, .97],
    ['MOTORFLOW', 'Dealer workspace',         'flow',  .02, .08],
    ['MEDIFIND LK','Pharmacy requests',      'med',   .05, .68],
    ['VENTURELINK','Founder marketplace',    'link',  .85, .08]
  ]
  let w,h,s,tall,mid,small,now
  function rect(x,y,width,height,color) {
    ctx.fillStyle=color
    ctx.fillRect(x,y,width,height)
  }
  function line(x,y,X,Y,color,width=1) {
    ctx.beginPath()
    ctx.moveTo(x,y); ctx.lineTo(X,Y)
    ctx.lineWidth=width; ctx.strokeStyle=color; ctx.stroke()
  }
  function box(x,y,width,height,color,lw=1) {
    ctx.strokeStyle=color; ctx.lineWidth=lw; ctx.strokeRect(x,y,width,height)
  }
  function clip(x,y,width,height) {
    ctx.beginPath(); ctx.rect(x,y,width,height); ctx.clip()
  }
  function dot(x,y,d,color) {
    ctx.beginPath(); ctx.arc(x,y,d/2,0,Math.PI*2)
    ctx.fillStyle=color; ctx.fill()
  }
  function label(text,x,y,size=small,color=paper,align='center') {
    ctx.font=size+'px DM, monospace'
    ctx.textAlign=align; ctx.textBaseline='middle'; ctx.fillStyle=color
    ctx.fillText(text,x,y)
  }
  // Set tight display type with consistent tracking even on older iOS.
  function measure(text) {
    if (fonts.has(text)) return fonts.get(text)
    ctx.font='700 100px Inter, sans-serif'
    let width=0
    const letters=Array.from(text, char=>{
      const x=width
      width+=ctx.measureText(char).width-5.3
      return {char,x}
    })
    const info={letters,width:width+5.3}
    fonts.set(text,info)
    return info
  }
  function fit(text,width,max=h*.32) {
    return Math.min(max,100*width/measure(text).width)
  }
  function type(text,x,y,em,color,opts={}) {
    const {letters,width}=measure(text)
    const left=x-(opts.align==='left'?0:width*em/200)
    ctx.save()
    ctx.translate(left,y); ctx.scale(em/100,em/100)
    ctx.textAlign='left'; ctx.textBaseline='alphabetic'; ctx.font='700 100px Inter, sans-serif'
    ctx.strokeStyle=color; ctx.lineWidth=.65
    if (opts.rise!=null) clip(-6,-46,width+12,92)
    for (let i=0;i<letters.length;i++) {
      const {char,x}=letters[i]
      const y=36+(opts.rise==null?0:96*(1-ease(opts.rise-i*.048)))
      if (i>=opts.count) continue
      if (opts.stroke) ctx.strokeText(char,x,y)
      else {
        ctx.fillStyle=char==='.'&&opts.stop?opts.stop:color
        ctx.fillText(char,x,y)
      }
    }
    ctx.restore()
    return width*em/100
  }
  function grid(light=false) {
    const c=light?ink:paper
    if (light) rect(0,0,w,h,paper)
    else {
      const g=ctx.createRadialGradient(w*.45,h*.43,0,w*.5,h*.47,Math.max(w,h)*.69)
      g.addColorStop(0,'#25193d');g.addColorStop(1,'#080610')
      rect(0,0,w,h,g)
    }
    const d=s/6, p=Math.max(1,s/1140)
    for(let x=mid-Math.floor(mid/d)*d;x<w;x+=d)line(x,0,x,h,c+'09',p)
    for(let y=h/2-Math.floor(h/2/d)*d;y<h;y+=d)line(0,y,w,y,c+'09',p)
    box(w*.033,h*.038,w*.934,h*.924,c+'29',p)
    for(const x of [w*.033,w*.967])for(const y of [h*.038,h*.5,h*.962]) {
      line(x-s*.006,y,x+s*.006,y,c+'88',p)
      line(x,y-s*.006,x,y+s*.006,c+'88',p)
    }
  }
  function selected(x,y,width,height,color=accent) {
    box(x,y,width,height,color,s*.0017)
    const k=s*.012
    for(const a of [x,x+width])for(const b of [y,y+height])rect(a-k/2,b-k/2,k,k,color)
  }
  function pointer(x,y,caption) {
    ctx.save(); ctx.translate(x,y); ctx.scale(s/620,s/620)
    ctx.fillStyle=accent;ctx.beginPath()
    ctx.moveTo(0,0);ctx.lineTo(27,15);ctx.lineTo(14,17);ctx.lineTo(9,29);ctx.fill()
    if (caption) {
      ctx.font='15px DM, monospace'
      rect(23,23,ctx.measureText(caption).width+19,30,accent)
      label(caption,32,39,15,ink,'left')
    }
    ctx.restore()
  }
  function photo(img,x,y,width,height,zoom=1,focus=.45) {
    if (!img?.width) return
    const scale=Math.max(width/img.width,height/img.height)*zoom
    const W=img.width*scale,H=img.height*scale
    ctx.save();clip(x,y,width,height)
    ctx.drawImage(img,x+(width-W)/2,y+Math.max(height-H,Math.min(0,height/2-H*focus)),W,H)
    ctx.restore()
  }
  function hello(t) {
    const light=t>=.25, c=light?ink:paper
    grid(light)
    const text='HELLO.', em=fit(text,.84*w,h*.44)
    const width=measure(text).width*em/100
    const x=mid-width/2,y=h*.5
    const p=ease((t-.035)/.37)
    ctx.setLineDash([.006*s,.005*s])
    for(const u of [-1,1]){
      line(mid+u*width*p/2,0,mid+u*width*p/2,h,c+'4f')
      line(0,y+u*em*.37*p,w,y+u*em*.37*p,c+'4f')
    }
    if (light) type(text,mid,y,em,c+'61',{stroke:true})
    ctx.setLineDash([])
    const count=Math.floor(clamp((t-.19)/.66)*6)
    type(text,mid,y,em,c,{count,stop:'#9776fd'})
    const head=count?x+measure(text.slice(0,count)).width*em/100:mid-width*p/2
    if(t<1.03)rect(head,y-em*.43,s*.005,em*.86,'#9d7dff')
    label('YR   /   PORTFOLIO     +     2026',x,y-em*.52,small,c,'left')
    if(light) {
      rect(mid-s*.119,y+em*.47,s*.238,small*1.9,c)
      label('INTER  /  BOLD',mid,y+em*.47+small,small,paper)
    }
  }
  function negative(zoom) {
    const img=images.inverse
    if(!img?.width) return
    const width=Math.max(.9*s,Math.min(h*1.13,w*1.58))*zoom
    const height=width*img.height/img.width
    ctx.save()
    ctx.globalCompositeOperation='screen'
    ctx.drawImage(img,mid-width*.505,h*.478-height*.439,width,height)
    ctx.restore()
  }
  function identity(t) {
    grid()
    negative(1.08-.15*ease(t/1.1)+.055*smooth((t-1)/1.1))
    ctx.save()
    ctx.globalCompositeOperation='difference'
    if (t<.5) {
      type('I’M',mid,h*.5,.23*s,paper,{rise:t*5})
    } else {
      const em=fit('YUWANTHA',w*.895,.255*h)
      const k=t-.5
      const y=h*.5
      type('I’M',mid,y-em*1.18,.245*em,paper,{rise:k*5})
      type('YUWANTHA',mid,y-em*.433,em,paper,{rise:k*4.7})
      type('RASHMIKA.',mid,y+em*.433,em,paper,{rise:(k-.11)*4.7,stop:accent})
    }
    ctx.restore()
    if(t>.65) {
      const em=fit('YUWANTHA',w*.895,.255*h)
      pointer(w*(.54+.17*ease((t-.65)/.93)),h*.5+em*(.1+.76*ease((t-.65)/.63)),'Yuwantha')
    }
  }
  function portrait(t) {
    grid()
    const a=ease(t/.43)
    const width=tall?w*.71:h*.48
    const height=tall?Math.min(width*1.1,h*.41):h*.64
    const x=(tall?mid:w*.72)-width/2
    const y=(tall?h*.625:h*.5)-height/2
    const z=smooth((t-1.43)/.56)
    const X=x*(1-z),Y=y*(1-z),W=width+(w-width)*z,H=height+(h-height)*z
    ctx.save()
    clip(X,Y+H*(1-a)/2,W,H*a)
    photo(images.about,X,Y,W,H,1.13+.18*t+.27*z,.457)
    ctx.restore()
    selected(X,Y+H*(1-a)/2,W,H*a,accent)
    if (z<1) {
      ctx.save();ctx.globalAlpha=1-ease(z*2)
      const available=tall?Math.min(w*.84,h*.81):Math.min(w*.475,x-w*.1)
      const em=fit('DEVELOPER.',available,h*.163)
      const tx=tall?mid:w*.069
      const ty=tall?y-em*1.23:h*.49
      const align=tall?'center':'left'
      type('SOFTWARE',tx,ty-.43*em,em,paper,{align,rise:t*4})
      type('DEVELOPER.',tx,ty+.43*em,em,paper,{align,rise:(t-.1)*4,stop:accent})
      if(t>.28) {
        rect(X,Y,small*14.5,small*2.12,accent)
        label('COLOMBO, LK',X+small,Y+small*1.09,small,ink,'left')
      }
      ctx.restore()
    }
  }
  function repeat(t) {
    rect(0,0,w,h,'#08070e')
    const em=fit('REPEAT.',w*.78,h*.223)
    const words=['COPY.','PASTE.','REPEAT.']
    const cy=h*.5, X=mid-.5*measure('REPEAT.').width*em/100
    words.forEach((word,i)=>{
      const k=t-i*.345
      if (k<0)return
      const y=cy+em*.94*(i-1)
      type(word,X,y,em,k<.35||i===2?paper:'#615772',{align:'left',rise:k*6.5,stop:accent})
      if (k<.35||i===2) selected(X-.03*em,y-.43*em,measure(word).width*em/100+.06*em,.85*em)
    })
    const p=ease((t-1)/.26)
    if (p>0) {
      ctx.save();ctx.translate(mid,cy);ctx.rotate(-.116)
      rect(-w*.44,-em*.18,w*.88*p,.36*em,accent)
      if (p>.9)label('MANUAL PROCESS',0,0,Math.min(em*.22,w*.043),ink)
      ctx.restore()
    }
    pointer(w*(.38+.27*ease(t/.9)),cy+em*(-.87+2.15*smooth(t/.99)))
  }
  function automate(t) {
    grid(true)
    const em=fit('AUTOMATE.',w*.87,h*.295)
    type('AUTOMATE.',mid,h*.5,em,ink,{rise:t*5.7,stop:'#9365f7'})
    const y=h*.5+em*.79
    const x=w*.13, end=w*.87
    line(x,y,end,y,ink+'42',s*.002)
    const p=smooth((t-.09)/.68)
    line(x,y,x+(end-x)*p,y,'#8358fc',s*.005)
    const names=['Input','Python','Result']
    names.forEach((name,i)=>{
      const X=x+(end-x)*i/2
      dot(X,y,.038*s,p>=i/2?'#875dfd':ink)
      label(name.toUpperCase(),X,y+.059*s,small*1.12,ink)
    })
  }
  function website(t) {
    grid()
    const first=now<13,key=first?'roamatlas':'quotekit'
    const title=first?'ROAMATLAS':'QUOTEKIT STUDIO'
    const clip=images[key]
    const source=clip?.readyState>=2?clip:images[key+'Still']
    const width=Math.min(w*.92,h*1.02),height=width/1.6
    const x=mid-width/2,y=h*.52-height/2
    const em=fit(title+'.',width,s*.079)
    type(title+'.',mid,y-em*.88,em,paper,{rise:reduced?1:t*6,stop:accent})
    if(source?.videoWidth||source?.naturalWidth)ctx.drawImage(source,x,y,width,height)
    box(x,y,width,height,'#e4d8ff6e',.0015*s)
    rect(x,y+height,width*clamp(t/5),.004*s,accent)
    label(first?'EXPLORE DESTINATIONS':'CLEANING ESTIMATE',mid,y+height+.047*s,small,accent)
  }
  function work(t) {
    const n=Math.min(3,Math.floor(t/1.5))
    const [title,desc,key,start,end]=projects[n]
    const k=reduced ? .72:t-n*1.5
    grid()
    const a=ease(k/.32)
    const progress=smooth((k-.18)/1.21)
    const width=tall?w*.882:Math.min(w*.768,h*1.32)
    const height=tall?Math.min(h*.42,w*(n===0 ? .59:.81)):h*.508
    const bar=s*.044
    const em=fit(title+'.',tall?w*.88:width,h*.099)
    const y=h*.49-(height+bar+1.3*em)/2
    type(title+'.',mid,y+.46*em,em,paper,{rise:k*7.3,stop:accent})
    const cy=y+1.37*em+bar+height/2
    ctx.save()
    ctx.translate(mid+(n%2===0?1:-1)*(1-a)*.15*w,cy)
    ctx.rotate((n%2===0?1:-1)*(.046*(1-a)-.009*progress))
    const zoom=.93+.065*a+.035*progress
    ctx.scale(zoom,zoom)
    const X=-width/2,Y=-height/2
    rect(X,Y-bar,width,bar+height,'#181424')
    for(let i=0;i<3;i++)dot(X+bar*(.55+.35*i),Y-.5*bar,bar*.165,[accent,'#736091','#4a4264'][i])
    label('0'+(n+1)+'   /   '+desc.toUpperCase(),0,Y-.48*bar,Math.min(small*.88,width/29),paper)
    const img=key==='flow'&&k>.79?images.ads:images[key]
    if(img?.width) {
      // Keep the dashboard full bleed. Travel across wide panels and
      // scroll taller views from top to bottom inside the browser frame.
      const sc=Math.max(width/img.width,height/img.height)
      const factor=key==='frame'?1+.18*progress:key==='link'?1.045-.045*progress:1.04+.095*progress
      const W=img.width*sc*factor,H=img.height*sc*factor
      const pan=key==='link'&&tall ? .44-.44*progress:start+(end-start)*progress
      const v=key==='frame' ? .33: key==='flow'&&k>.79?smooth((k-.82)/.65):progress
      ctx.save();clip(X,Y,width,height)
      ctx.drawImage(img,X-(W-width)*pan,Y-(H-height)*v,W,H)
      ctx.restore()
      const hit=key==='flow'
      const px=hit ? .087:key==='frame' ? .71:.66
      const py=hit ? .25:key==='frame' ? .6:.4
      const m=ease(k/.8)
      const cx=X+width*(.84+(px-.84)*m),cy=Y+height*(.87+(py-.87)*m)
      ctx.save();ctx.globalAlpha=1-smooth((k-.83)*4)
      if(k>.67)dot(cx,cy,.072*s*ease((k-.67)/.28),'#865fff80')
      pointer(cx,cy)
      ctx.restore()
    }
    box(X,Y-bar,width,bar+height,'#e4d8ff6e',.0015*s)
    ctx.restore()
    for(let i=0;i<4;i++) {
      const x=mid+(i-2)*s*.072
      const y=cy+height/2+.045*s
      rect(x,y,s*.06,s*.004,'#4a405b')
      rect(x,y,s*.06*clamp(t/1.5-i),s*.004,accent)
    }
  }
  function time(t) {
    grid()
    negative(1.3-.39*ease(t/1.35))
    const words=['PY','JS','SQL','AI','API','PY','JS','SQL','AI','API','PY','JS','SQL','AI','API']
    const d=s*.145, shift=reduced?0:(t*.58+.085*Math.sin(t*3))*s
    for(let i=0;i<words.length;i++) {
      const x=mid+((i*d*1.13+shift)%(15*d*1.13)-7.5*d*1.13)
      const y=h*.37+Math.sin((x-mid)/s*4-t*3)*d*.25
      ctx.save();ctx.translate(x,y);ctx.rotate(.08*Math.cos(i+t*4))
      rect(-d/2,-d/2,d,d,ink);box(-d/2,-d/2,d,d,'#c8b3ff80',s*.0015)
      type(words[i],0,0,.37*d,i%3===1?accent:paper)
      ctx.restore()
    }
    ctx.save();ctx.globalCompositeOperation='difference'
    const em=fit('MORE TIME',.873*w,h*.18)
    type('MORE TIME',mid,h*.575,em,paper,{rise:t*4})
    type('TO BUILD.',mid,h*.575+.89*em,em,paper,{rise:(t-.34)*4,stop:accent})
    ctx.restore()
  }
  function signature(t) {
    grid()
    const em=fit('YUWANTHA RASHMIKA.',w*.884,h*.25)
    const y=h*.49
    const a=ease(t/.46)
    const x=w*.06
    line(x,y-em*.62,x+.88*w*a,y-em*.62,paper+'80',s*.0014)
    line(w-x,y+em*.62,w-x-.88*w*a,y+em*.62,paper+'80',s*.0014)
    type('YUWANTHA RASHMIKA.',mid,y,em,paper,{rise:t*4.5,stop:accent})
    ctx.save();ctx.globalAlpha=ease((t-.21)*2.55)
    label('SOFTWARE DEVELOPER    /    COLOMBO, LK',mid,y-em*.62-s*.057,small,accent)
    label('yuwanthar@gmail.com',mid,y+em*.62+s*.064,small*1.5,paper)
    ctx.restore()
  }
  function draw(seconds,exportFrame=false) {
    w=canvas.width;h=canvas.height;mid=w/2;s=Math.min(w,h);tall=w/h<1.08
    small=Math.max(w*.009,s*.022)
    now=Math.min(28,Math.max(0,seconds))
    let i=cuts.length-1
    while(now<cuts[i][0]&&i>0)i--
    const [start,title,scene]=cuts[i]
    const t=now-start
    const next=cuts[i+1]?.[0]??28
    ctx.save()
    scene(reduced&&scene!==work?(next-start)*.73:t)
    if(!reduced && i>0 && t<.13) {
      // Two short registration marks travel across the splice.
      const p=t/.13
      for(let j=0;j<2;j++)rect((p*1.42-.32-j*.08)*w,h*(.28+j*.46),w*.21,s*.004,accent)
    }
    if(exportFrame) {
      const color=(i===0&&t>=.25)||scene===automate?ink:paper
      label('YR   /   2026',w*.055,h*.07,small,color,'left')
      label(pad(i+1)+' / 10   '+title.toUpperCase(),w*.945,h*.07,small,color,'right')
      const footer=tall&&(scene===identity||scene===time)?ink:color
      label('00:'+pad(Math.floor(now))+':'+pad(Math.floor(now*30)%30),w*.055,h*.908,small,footer,'left')
      label('COLOMBO, LK',w*.945,h*.908,small,footer,'right')
      rect(w*.055,h*.935,w*.89,Math.max(1,.002*s),color+'44')
      rect(w*.055,h*.935,w*.89*now/28,Math.max(2,.003*s),'#a17bff')
      if(now>27.7) {ctx.globalAlpha=smooth((now-27.7)/.3);rect(0,0,w,h,ink)}
    }
    ctx.restore()
    return pad(i+1)+' / 10  —  '+title
  }
  draw.clearMetrics=()=>fonts.clear()
  return draw
}

// Prepare the negative once instead of applying a large filter on every frame.
function filmNegative(target,image) {
  const w=target.width=720
  const h=target.height=Math.round(image.height*w/image.width)
  const ctx=target.getContext('2d')
  ctx.drawImage(image,0,0,w,h)
  // High-contrast ink on transparent stock, feathered to the page at each side.
  const pixels=ctx.getImageData(0,0,w,h), data=pixels.data
  // Smooth the printed grain before isolating the outline.
  const stride=w+1, area=new Uint32Array(stride*(h+1))
  for(let y=0;y<h;y++) {
    let row=0
    for(let x=0;x<w;x++) {
      row+=data[(y*w+x)*4+1]
      area[(y+1)*stride+x+1]=row+area[y*stride+x+1]
    }
  }
  for (let i=0;i<data.length;i+=4) {
    const x=(i/4)%w
    const y=Math.floor(i/(4*w))
    const l=Math.max(0,x-6),r=Math.min(w,x+7)
    const top=Math.max(0,y-6),b=Math.min(h,y+7)
    const avg=(area[b*stride+r]-area[b*stride+l]-area[top*stride+r]+area[top*stride+l])/((r-l)*(b-top))
    const shade=Math.max(0,Math.min(1,(141-Math.max(x/w-.76,0)*123-avg)/15))
    const edge=Math.min(1,x/(.115*w),(w-x)/(.115*w))
    data[i]=234;data[i+1]=229;data[i+2]=248
    data[i+3]=Math.round(shade*edge*255)
  }
  ctx.putImageData(pixels,0,0)
  return target
}
