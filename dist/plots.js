const $ = (s,within=document)=>within.querySelector(s)
const $$ = (s,within=document)=>[...within.querySelectorAll(s)]
const tone=()=>document.documentElement.classList.contains("light")
const gauss=x=>Math.exp(-x*x/2)
const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t))
const fade=(v,alpha)=>'rgba('+v.join(',')+','+Math.min(1,Math.max(0,alpha))+')'
const clamp=(v,l=0,h=1)=>Math.max(l,Math.min(h,v))
const scaleRange=r=>r.style.setProperty('--v',((r.value-r.min)/(r.max-r.min))*100+'%')
function ctxFor(el){
 const w=el.clientWidth,h=el.clientHeight,d=Math.min(3,window.devicePixelRatio||1)
 if(el.width!==Math.round(w*d)||el.height!==Math.round(h*d)){el.width=Math.round(w*d);el.height=Math.round(h*d)}
 const c=el.getContext('2d')
 c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);return {c,w,h}
}
function line(c,points,stroke,width=1,dash=[]){
 c.beginPath();for(const [x,y] of points)c.lineTo(x,y);c.strokeStyle=stroke;c.lineWidth=width;c.setLineDash(dash);c.stroke();c.setLineDash([])
}
function dot(c,x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
function label(c,x,y,text,color,size=13,align='center',family='DM, sans-serif'){
 c.fillStyle=color;c.font=size+'px '+family;c.textAlign=align;c.fillText(text,x,y)
}
function many(a,b,n,fn){return Array.from({length:n+1},(_,i)=>fn(a+i*(b-a)/n,i))}
function terrain(el,n){
 const {c,w,h}=ctxFor(el),light=tone(),small=w<530
 if(w<2)return
 const v=light?[118,70,226]:[154,115,255],m=light?[0,139,151]:[71,241,212],blue=light?[49,103,204]:[92,154,255]
 const height=h*(small?.74:.80),base=height*.926,amp=height*.822*Math.sqrt(n/64),dx=w*.195,dy=height*.23
 const cx=w*.586
 const point=(x,z)=>{
   const a=.098+.902*z, sigma=.083*Math.sqrt(42/n)/a
   return [cx-(1-z)*dx+x*w,base-dy*(1-z)-a*amp*gauss(x/sigma)-x*height*.09]
 }
 const col=z=>z<.52?mix(v,blue,z/.52):mix(blue,m,(z-.52)/.48)
 // A fading field of points behind the family of densities.
 for(let i=-1;i<55;i++) for(let j=0;j<25;j++){
   const x=i*w/54,y=height*j/23
   dot(c,x,y,.75,fade(mix(v,m,x/w),.19*Math.sin(Math.PI*clamp(x/w))*Math.sin(Math.PI*clamp(y/height))))
 }
 for(let j=0;j<13;j++){
  const z=j/12,y=base-dy*(1-z),x=cx-(1-z)*dx
  line(c,[[x-.36*w,y+.032*height],[x+.36*w,y-.032*height]],fade(col(z),.10),.6)
 }
 for(let j=-12;j<=12;j++){
  const x=j/33;line(c,[[cx-dx+x*w,base-dy-x*height*.09],[cx+x*w,base-x*height*.09]],fade(blue,.12),.65)
 }
 const L=44,N=198
 for(let j=0;j<=L;j++){
   const z=j/L,k=col(z),ridge=many(-.405,.405,N,x=>point(x,z)),first=ridge[0],last=ridge[N]
   const veil=c.createLinearGradient(first[0],0,last[0],0)
   for(const f of [0,.12,.3,.55,.75,.88,1])veil.addColorStop(f,fade(k,Math.sin(f*Math.PI)**2*(.014+.014*z)))
   c.beginPath();ridge.forEach(([x,y])=>c.lineTo(x,y));c.lineTo(last[0],base-dy*(1-z)-.405*height*.09);c.lineTo(first[0],base-dy*(1-z)+.405*height*.09);c.closePath();c.fillStyle=veil;c.fill()
   const g=c.createLinearGradient(first[0],0,last[0],0)
   for(const f of [0,.08,.22,.43,.6,.78,.92,1]){
     const a=Math.min(1,Math.min(1-f,f)*5)**1.6
     g.addColorStop(f,fade(k,a*(j==L?.98:j%4==0?.81:.59)))
   }
   if(j%4==0||j==L){c.shadowBlur=9;c.shadowColor=fade(k,.62)}
   line(c,ridge,g,j==L?2:j%4==0?1.07:.65);c.shadowBlur=0
   for(let i=0;i<=N;i+=3){
    const [x,y]=ridge[i],a=Math.sin(i/N*Math.PI)
    dot(c,x,y,j%2==0?.92:.64,fade(mix(k,light?[100,110,170]:[230,245,255],.45),.74*a))
   }
 }
 for(let i=-53;i<=53;i++){
   let x=i/144
   const grad=c.createLinearGradient(cx-dx+x*w,0,cx+x*w,0)
   grad.addColorStop(0,fade(v,.2));grad.addColorStop(.52,fade(blue,.45));grad.addColorStop(1,fade(m,.36))
   c.globalAlpha=Math.max(0,1-Math.abs(x)/.37)
   line(c,many(0,1,L,z=>point(x,z)),grad,.72)
 }
 c.globalAlpha=1
 const [xp,yp]=point(0,1)
 line(c,[[xp,yp],[cx,base+2]],fade(m,.76),1,[4,4])
 c.shadowColor=fade(m,.96);c.shadowBlur=12;dot(c,xp,yp,5,fade(m,.9));c.shadowBlur=0;dot(c,xp,yp,2.7,light?'#00585d':'#f2fffe')
 label(c,cx,base+20,'μ',light?'#126367':'#a6f9ea',17,'center','Georgia,serif')
 el.setAttribute('aria-label','Normal sample mean for sample size '+n+'. The front curve has standard deviation '+(1/Math.sqrt(n)).toFixed(3)+'. Earlier curves show wider distributions.')
}
function cardArt(el,id){
 const {c,w,h}=ctxFor(el),color=getComputedStyle(el.closest('.lesson')).getPropertyValue('--tone').trim(),k=color.replace('#','').match(/../g).map(z=>parseInt(z,16))
 if(w<4)return
 c.save();c.scale(w/342,h/116)
 const stroke=(pts,a=1,weight=1.85,dash=[])=>line(c,pts,fade(k,a),weight,dash)
 const glow=(pts)=>{c.shadowBlur=tone()?0:8;c.shadowColor=fade(k,.75);stroke(pts);c.shadowBlur=0}
 const pt=(x,y,r=3)=>{dot(c,x,y,r*2.3,fade(k,.15));dot(c,x,y,r,fade(k,1))}
 const shade=(pts,base)=>{let g=c.createLinearGradient(0,12,0,base);g.addColorStop(0,fade(k,.27));g.addColorStop(1,fade(k,.01));c.fillStyle=g;c.beginPath();pts.forEach(p=>c.lineTo(...p));c.lineTo(pts.at(-1)[0],base);c.lineTo(pts[0][0],base);c.fill()}
 for(let i=0;i<35;i++) for(let j=0;j<12;j++)
 dot(c,1+i*10,4+j*10,.8,fade(k,.20*Math.sin(i/34*Math.PI)*Math.sin(j/11*Math.PI)))
 const axis=(x=60,y=94)=>{stroke([[17,y],[325,y]],.37,.9);stroke([[x,6],[x,109]],.37,.9)}
 if(id===0){
   const x=71,y=60,r=38,u=.94,p=x+r*Math.cos(u),q=y-r*Math.sin(u)
   axis(x,y);stroke(many(0,Math.PI*2,110,t=>[x+r*Math.cos(t),y+r*Math.sin(t)]),.82,1.3)
   stroke([[x,y],[p,q],[p,y]],.95,1.65);stroke([[p,q],[130,q]],.7,1,[3,3])
   stroke(many(0,u,22,t=>[x+13*Math.cos(t),y-13*Math.sin(t)]),.6,1)
   stroke([[130,12],[130,106]],.42,1);pt(p,q,3.2);pt(130,q,2.8)
   const a=many(130,310,170,i=>[i,y-r*Math.sin((i-130)*.049+u)])
   glow(a);stroke(many(130,310,130,i=>[i,y-r*Math.cos((i-130)*.049+u)]),.61,1.2,[4,4])
 }else if(id===1){
   axis(171,63)
   const fn=(f,b)=>many(-b,b,140,x=>[171+x*32,63-37*f(x)])
   stroke(fn(x=>1-x*x/2,2.08),.77,1.5,[4,4]);stroke(fn(x=>1-x*x/2+x**4/24,3.51),.57,1.5,[4,4])
   glow(fn(Math.cos,4.48));pt(171,26,3.3)
   pt(171+16*Math.PI,63,2.3);pt(171-16*Math.PI,63,2.3)
 }else if(id===2){
   axis(171,98)
   for(let z=0;z<6;z++){
     const pts=many(31,311,175,x=>[x,98-81*gauss((x-171)/[82,60,43,29,17,8][z])])
     shade(pts,98);if(z===0)glow(pts);else stroke(pts,.6+z*.07,1.35)
   }pt(171,17,3.5)
 }else if(id===3){
   axis(31,59)
   for(let j=0;j<4;j++){let sum=0;const pts=many(0,1,185,(x,i)=>{sum+=Math.sin((i+21)*(i*1.9+j*2+5))*1.05;return [31+x*280,59+clamp((sum/(i+5))*116,-47,47)]});if(j==0)glow(pts);else stroke(pts,.47,1.4)}
   stroke([[24,59],[318,59]],1,1,[3,4])
 }else if(id===4){
   axis(23,59)
   const values=[18,32,68,13,86,26,48,92,72,37,27,76,99,48,69,22,38,66,83]
   values.forEach((v,i)=>{let x=i*15+36;stroke([[x,59],[x,v]],.68,1.45);pt(x,v,2.7)})
   stroke([[23,59],[320,59]],1,1.4,[4,3])
 }else if(id===5){
   axis(171,102)
   for(let i=-10;i<=10;i++){let y=gauss(i/3.87)*(1+Math.sin(i*32)*.10)*78;c.fillStyle=fade(k,.39);c.fillRect(166+12*i,102-y,10,y)}
   glow(many(-144,144,150,x=>[x+171,102-84*gauss(x/46)]))
 }else lectureArt(lessons[id].id,{stroke,glow,shade,pt,axis})
 c.restore()
}
const labControls=[
 [['Frequency t',0,6.28,.01,2.4],['Probability p',0,1,.01,.65]],
 [['Sample size n',1,100,1,4],['Fixed frequency t',.5,5,.1,3]],
 [['Variance n','Variance 1/n'],['Sample size n',1,200,1,8]],
 [['Sample size n',1,500,1,50],['Tolerance ε',.02,.25,.01,.1]],
 [['Population mean','Sample mean'],['Sample size n',3,60,1,12]],
 [['Standardized errors','Sample means'],['Sample size n',1,80,1,3]]
]
function controls(i){
 const settings=labControls[i]||labs[lessons[i].id].controls
 return '<div class="controls">'+settings.map((a,j)=>{
  if(a.length===2)return '<div class="switch" role="group" aria-label="Display">'+a.map((op,x)=>'<button type="button" aria-pressed="'+(!x)+'">'+op+'</button>').join('')+'</div>'
  return '<label class="slider-label"><span class="between">'+a[0]+' <output for="slider'+j+'"></output></span><input class="variable" type="range" id="slider'+j+'" min="'+a[1]+'" max="'+a[2]+'" step="'+a[3]+'" value="'+a[4]+'"></label>'
 }).join('')+'</div>'
}
function rng(s){
 return ()=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return (s+.5)/4294967296}
}
const canResample=i=>[3,4,5].includes(i)||!!labs[lessons[i].id]?.generate
function experiment(i){
 const lab=labs[lessons[i].id]
 let mode=0,seed=[0,0,0,268,8,160][i]??431,sample=[],currentLab=$('#labchart'),readout=$('#readout')
 function generate(){
   const rand=rng(seed)
   if(lab?.generate)sample=lab.generate(rand)
   if(i==3)sample=Array.from({length:500},()=>{let hits=0;return Array.from({length:500},(_,j)=>{hits+=rand()<.5;return hits/(j+1)})})
   if(i==4)sample=Array.from({length:60},()=>Math.sqrt(-2*Math.log(rand()))*Math.cos(2*Math.PI*rand()))
   if(i==5)sample=Array.from({length:4000},()=>{let sum=0;return Array.from({length:80},(_,j)=>{sum+=-Math.log(rand());return sum/(j+1)})})
 }
 generate()
 const inputs=$$('.variable'),modes=$$('.switch button')
 function display(){
  const {c,w,h}=ctxFor(currentLab)
  if(w<10)return
  if(lessons[i].id==='bootstrap')inputs[1].max=inputs[0].value
  inputs.forEach(input=>{
    const digits=input.step.split('.')[1]?.length||0
    input.parentElement.querySelector('output').textContent=(+input.value).toFixed(digits)
    scaleRange(input)
  })
  const v=inputs.map(input=>+input.value)
  const css=getComputedStyle(document.documentElement),color=k=>css.getPropertyValue('--'+k).trim()
  const main=tone()?lessons[i].l:lessons[i].c,sec=i===2||i===5?color('accent'):color('warning'),soft=color('soft'),muted=color('muted'),bg=color('panel'),hr=color('line2')
  const small=w<460
  const say=(s)=>{readout.innerHTML=s;currentLab.setAttribute('aria-label',notes[i].lab+' '+readout.innerText)}
  function chart(domain,range,xt,yt,xLabel,yLabel){
   const x0=Math.max(39,12+7*Math.max(...yt.map(t=>String(t).length))),x1=w-18,y0=h-41,y1=29,span=x1-x0
   const x=t=>x0+(t-domain[0])*span/(domain[1]-domain[0]), y=t=>y0-(t-range[0])*(y0-y1)/(range[1]-range[0])
   label(c,x0,15,yLabel,muted,13,'left')
   for(const xVal of xt){line(c,[[x(xVal),y0],[x(xVal),y1]],hr,.6,[2,5]);label(c,x(xVal),y0+18,xVal,muted,12)}
   for(const yVal of yt){line(c,[[x0,y(yVal)],[x1,y(yVal)]],hr,.6,[2,5]);label(c,x0-9,y(yVal)+4,yVal,muted,12,'right')}
   line(c,[[x0,y1],[x0,y0],[x1,y0]],hr,1.1)
   label(c,(x0+x1)/2,h-2,xLabel,muted,13)
   c.save();c.beginPath();c.rect(x0-2,y1-3,span+4,y0-y1+6);c.clip()
   const plot=(fn,col=main,lw=2.5,dash=[])=>line(c,many(domain[0],domain[1],600,u=>[x(u),y(fn(u))]),col,lw,dash)
   return {x,y,plot}
  }
  if(lab){
   lab.draw({v,chart,c,w,h,main,sec,soft,muted,bg,hr,say,sample})
  }else if(i==0){
    const [t,p]=v
    // Snap the two closest hundredth-radian ticks to the exact half and full turns.
    const [frequency,co,si]=t===3.14?['π',-1,0]:t===6.28?['2π',1,0]:[t.toFixed(2),Math.cos(t),Math.sin(t)]
    inputs[0].parentElement.querySelector('output').textContent=frequency
    inputs[0].setAttribute('aria-valuetext',frequency+' radians')
    const a=1-p+p*co,b=p*si
    $('#weight0').textContent=' = '+(1-p).toFixed(2)
    $('#weight1').textContent=' = '+p.toFixed(2)
    const explain=p===0?'Only X = 0 has positive probability. Its point is 1.'
      :p===1?'Only X = 1 has positive probability. The average follows the rotating point.'
      :co===1?'Both outcomes land at 1, so their average is 1 whatever the weights.'
      :co===-1?'At π the two points are 1 and −1. The average is '+(1-p).toFixed(2)+' − '+p.toFixed(2)+' = '+a.toFixed(2)+'.'
      :'Start at 1 and move '+Math.round(100*p)+'% of the way to the rotating point along the straight line.'
    const r=Math.min((w-62)/2,(h-60)/2),cx=w/2,cy=h/2
    const at=(x,y)=>[cx+x*r,cy-y*r]
    line(c,[at(-1.18,0),at(1.18,0)],hr);line(c,[at(0,-1.15),at(0,1.15)],hr)
    line(c,many(0,Math.PI*2,150,u=>at(Math.cos(u),Math.sin(u))),main,1.5)
    label(c,cx+12,cy-r-10,'Im',muted,13,'left');label(c,cx+r+10,cy-10,'Re',muted,13,'left')
    label(c,cx-r-13,cy+16,'−1',muted,12);label(c,cx+r+11,cy+18,'1',muted,12)
    line(c,[at(0,0),at(co,si)],sec,1.4,[5,4]);line(c,[at(co,si),at(1,0)],soft,1.6)
    line(c,[at(0,0),at(a,b)],main,3)
    for(const pt of [at(1,0),at(co,si)])dot(c,...pt,4.6,sec)
    dot(c,...at(a,b),7,bg);dot(c,...at(a,b),5,main)
    say('<b>φ(t) = '+a.toFixed(3)+(b<0?' − ':' + ')+Math.abs(b).toFixed(3)+'i</b> · |φ(t)| = '+Math.hypot(a,b).toFixed(3)+'. '+explain)
  }else if(i==1){
    const [n,t]=v,u=t/Math.sqrt(n),f=x=>1-x*x/2
    const {x,y,plot}=chart([-5,5],[-2,1.2],[-5,-2.5,0,2.5,5],[-2,-1,0,1],'u = t / √n','Characteristic function')
    plot(Math.cos);plot(f,sec,2,[6,5])
    line(c,[[x(u),y(-2)],[x(u),y(1.1)]],soft,1,[2,4])
    dot(c,x(u),y(f(u)),4,sec);dot(c,x(u),y(Math.cos(u)),4.5,main)
    say('<b>u = '+u.toFixed(3)+'</b> · cos u = '+Math.cos(u).toFixed(4)+' · Quadratic = '+f(u).toFixed(4)+'. Absolute error = '+Math.abs(Math.cos(u)-f(u)).toPrecision(3)+'.'+(f(u)<-2?' The approximation falls below the chart. Increase n to bring it back into view.':''))
  }else if(i===2){
    const n=v[0],f=t=>gauss(t*Math.sqrt(mode?1/n:n))
    const {x,y,plot}=chart([-3,3],[0,1.08],[-3,-2,-1,0,1,2,3],[0,.25,.5,.75,1],'Frequency t','Characteristic function')
    plot(()=>mode,sec,2,[6,5])
    if(!mode){dot(c,x(0),y(0),5,sec);dot(c,x(0),y(0),3,bg)}
    plot(f);dot(c,x(1),y(f(1)),5,main);dot(c,x(0),y(1),4,sec)
    say('<b>φₙ(0) = 1</b> · φₙ(1) = '+(f(1)<.0001?f(1).toExponential(2):f(1).toFixed(4))+'. '+(mode?'As variance shrinks, the CF approaches 1 everywhere. This is the law concentrated at zero.':'As variance grows, only the point at zero stays at 1 in the limit. The jump rules out a weak limit.'))
  }else if(i===3){
    const [n,eps]=v,extent=Math.max(20,n),ticks=[1,...[1,2,3,4].map(j=>Math.round(j*extent/4))]
    const {x,y}=chart([1,extent],[0,1],ticks,[0,.25,.5,.75,1],'Number of coin tosses','Running proportion of heads')
    c.fillStyle=main+'20';c.fillRect(x(1),y(.5+eps),x(extent)-x(1),y(.5-eps)-y(.5+eps))
    line(c,[[x(1),y(.5)],[x(extent),y(.5)]],sec,1.8,[6,4])
    sample.slice(0,5).forEach((s,j)=>{
     line(c,s.slice(0,n).map((p,k)=>[x(k+1),y(p)]),j?main+'83':main,j?1.25:2.3)
     dot(c,x(n),y(s[n-1]),j?2.3:3.4,main)
    })
    let num=sample.filter(s=>Math.abs(s[n-1]-.5)>eps+1e-10).length
    say('<b>'+num+' / 500 outside ('+(num/5).toFixed(1)+'%)</b> at n = '+n+'. This is an estimate of the error probability. The five paths can cross the band more than once.')
  }else if(i===4){
    const n=v[0],xs=sample.slice(0,n),mean=xs.reduce((a,b)=>a+b,0)/n,m2=xs.reduce((a,b)=>a+b*b,0)/n,center=mode?mean:0,R=Math.max(3,Math.ceil(Math.max(...xs.map(Math.abs))))
    const {x,y}=chart([.5,n+.5],[-R,R],[1,...(n>4?[Math.round(n/2)]:[]),n],[-R,-1,0,1,R],'Observation index','Observed value')
    line(c,[[x(.5),y(center)],[x(n+.5),y(center)]],sec,2,[6,4])
    xs.forEach((t,j)=>{line(c,[[x(j+1),y(t)],[x(j+1),y(center)]],main+'a0',2);dot(c,x(j+1),y(t),n>40?3:4,main)})
    say('<b>Average squared distance ≈ '+(m2-(mode?mean*mean:0)).toFixed(4)+'</b> · Center = '+center.toFixed(4)+'.<br>About μ, '+m2.toFixed(4)+'. About the sample mean, '+(m2-mean*mean).toFixed(4)+'. Difference ≈ '+(mean*mean).toFixed(4)+'.')
  }else{
    const n=v[0],sd=mode?1/Math.sqrt(n):1,mu=mode?1:0,delta=.2*sd,lo=mu-4*sd,hi=mu+4*sd,f=u=>gauss((u-mu)/sd)/(sd*Math.sqrt(2*Math.PI)),counts=Array(40).fill(0)
    sample.forEach(s=>{let z=mode?s[n-1]:(s[n-1]-1)*Math.sqrt(n),ix=Math.floor((z-lo)/delta);if(ix>=0&&ix<40)counts[ix]++})
    const dens=counts.map(a=>a/(sample.length*delta)),top=Math.ceil(Math.max(f(mu),...dens)*11)/10
    const ticks=[-4,-2,0,2,4].map(z=>+(mu+z*sd).toFixed(2))
    const {x,y,plot}=chart([lo,hi],[0,top],ticks,[0,+(top/2).toFixed(2),top],mode?'Sample mean':'Standardized error','Density')
    c.fillStyle=main+'aa'
    dens.forEach((val,j)=>c.fillRect(x(lo+j*delta)+.5,y(val),Math.max(1,x(lo+delta)-x(lo)-1),y(0)-y(val)))
    plot(f,sec,2.6,[8,3])
    say('<b>Standard deviation = '+sd.toFixed(3)+'</b> · '+(mode?'The horizontal scale now follows 1/√n. The reference is N(1, 1/n).':'Scaling keeps the spread at 1. Compare the bars with the standard normal density.')+' Shown within four standard deviations of the center.')
  }
  if(i!==0)c.restore()
 }
 modes.forEach((btn,k)=>btn.onclick=()=>{mode=k;modes.forEach((b,j)=>b.setAttribute('aria-pressed',k===j));display()})
 inputs.forEach(input=>input.oninput=display)
 $('#replot').onclick=()=>{
   if(canResample(i)){seed=(seed+104729)>>>0;generate()}
   else{if(lessons[i].id==='bootstrap')inputs[1].max=inputs[0].defaultValue;inputs.forEach(x=>x.value=x.defaultValue);if(modes.length)modes[0].click()}
   display()
 }
 drawPage=display
}

function cfExplanation(cf,interactive){
 const title=interactive?'<h2>'+cf.title+'</h2>':'<h3>'+cf.title+'</h3>'
 const facts=cf.facts.map(([heading,body],i)=>
  '<li class="step"><span class="num" aria-hidden="true">'+(i+1)+'</span><div><h4>'+heading+'</h4><div class="prose">'+body+'</div></div></li>'
 ).join('')
 const example=interactive?
  '<figure class="cf-example"><figcaption><h3>Watch the midpoint move</h3><div class="prose">'+cf.example+'</div></figcaption>'+
  '<div class="cf-angles" role="group" aria-label="Choose a frequency">'+cf.turns.map(([,label])=>'<button type="button">t = '+label+'</button>').join('')+'</div>'+
  '<div class="cf-result" aria-live="polite" aria-atomic="true"></div></figure>':
  '<a href="#lesson/characteristic-functions/three-rules" class="textbtn">Explore the midpoint on the circle</a>'
 return '<section class="concept cf-rules" id="three-rules">'+title+'<div class="prose">'+cf.intro+'</div><ol>'+facts+'</ol>'+example+'</section>'
}

// Quarter turns give exact axis points, including exact cancellation at pi.
function cfCoordinates(turn){
 const [x,y]=[[1,0],[0,1],[-1,0],[0,-1]][(turn+4)%4]
 return {x,y,a:(1+x)/2,b:y/2}
}
function cfDiagram(turn){
 const {x,y,a,b}=cfCoordinates(turn)
 const X=u=>137+92*u,Y=v=>126-92*v
 const point=(x,y,r,cls)=>'<circle class="'+cls+'" cx="'+X(x)+'" cy="'+Y(y)+'" r="'+r+'"/>'
 const segment=(x1,y1,x2,y2,cls)=>'<line class="'+cls+'" x1="'+X(x1)+'" y1="'+Y(y1)+'" x2="'+X(x2)+'" y2="'+Y(y2)+'"/>'
 const tag=(x,y,text,cls='')=>'<text x="'+x+'" y="'+y+'" class="'+cls+'">'+text+'</text>'
 const mirror=b?segment(a,b,a,-b,'cf-axis cf-mirror')+point(a,-b,5,'cf-ghost')+
    tag(X(a)+60,Y(-b)+5,'φ(−t)','cf-opposite'):''
 return '<svg viewBox="0 0 274 252" aria-hidden="true" class="cf-circle">'+
  point(0,0,92,'cf-rim')+segment(-1.13,0,1.13,0,'cf-axis')+segment(0,-1.12,0,1.12,'cf-axis')+
  tag(137,17,'i')+tag(137,245,'−i')+tag(21,131,'−1')+tag(253,131,'1')+tag(124,145,'0')+
  segment(1,0,x,y,'cf-chord')+mirror+segment(0,0,a,b,'cf-radius')+
  point(1,0,6,'cf-outcome')+(x!==1?point(x,y,6,'cf-outcome'):'')+
  point(a,b,5.5,'cf-mean')+tag(X(a)+(b?59:0),Y(b)+(b?5:-15),'φ(t)','cf-current')+'</svg>'
}
function mountCFExample(cf){
 const result=$('.cf-result'),buttons=$$('.cf-angles button')
 function show(index){
  const [turn,,explanation]=cf.turns[index]
  buttons.forEach((button,i)=>button.setAttribute('aria-pressed',i===index))
  result.innerHTML=cfDiagram(turn)+'<div class="prose">'+explanation+'</div>'
  fitMath(result)
 }
 buttons.forEach((button,index)=>button.onclick=()=>show(index))
 show(cf.turns.findIndex(([turn])=>turn===1))
}
