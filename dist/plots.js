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
function openDot(c,x,y,color,bg){dot(c,x,y,4.5,color);dot(c,x,y,2.8,bg)}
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
   stroke(fn(x=>1-x*x/2,2.08),.77,1.5,[4,4]);glow(fn(gauss,4.48))
   stroke([[219,63-37*gauss(1.5)],[219,63-37*(1-1.5**2/2)]],.9,1,[2,2])
   pt(219,63-37*gauss(1.5));pt(219,63-37*(1-1.5**2/2))
 }else if(id===2){
   axis(171,98)
   for(const n of [1,2,4,10,93]){
     const pts=many(31,311,175,x=>[x,98-77*gauss((x-171)/(47*Math.sqrt(n)))])
     if(n===10)glow(pts);else stroke(pts,.65,1.35)
   }
   stroke([[31,21],[311,21]],1,1.5,[4,4]);pt(218,98-77*gauss(1/Math.sqrt(10)))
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
 [['Sample size n',1,200,1,1],['Fixed frequency t',-3,3,.1,1]],
 [['Sample size n',1,500,1,50],['Tolerance ε',.02,.25,.01,.1]],
 [['Population mean','Sample mean'],['Sample size n',3,60,1,12]],
 [['Standardized errors','Sample means'],['Sample size n',1,80,1,4]]
]
// Each shortcut changes only the indicated sliders. A null keeps the student's
// selected value, so comparisons can be repeated at a different frequency.
const atSizes=(...sizes)=>sizes.map(n=>['n = '+n,n])
const comparisons={
 'characteristic-functions':[['t = 0',0],['π, p = ½',3.14,.5],['π, p = ¾',3.14,.75]],
 moments:atSizes(4,25,100),
 levy:atSizes(1,10,93),
 'weak-law':atSizes(20,100,500),
 'sample-variance':atSizes(5,12,60),
 clt:atSizes(4,16,64),
 rates:[['r = 1',null,1],['r = 1.5',null,1.5],['r = 2',null,2]],
 'stochastic-order':atSizes(4,25,100),
 'berry-esseen':atSizes(25,100,400),
 'probability-law':[['ε = 1',1],['ε = 2',2],['ε = 3',3]],
 'moments-tails':[['r = ½',null,.5],['r = 1',null,1],['r = 2',null,2]],
 'almost-sure':atSizes(5,6,11),
 'borel-cantelli':[['N = 10',10],['N = 100',100],['N = 300',300]],
 mapping:[['z = −1.5',-1.5],['z = 0',0],['z = 1.5',1.5]],
 slutsky:[['ε = 1',1],['ε = 0.1',.1],['ε = 0.01',.01]],
 studentization:atSizes(5,25,80),
 delta:[['m = −1.5',-1.5],['m = 0',0],['m = 1.5',1.5]],
 'strong-law':[['i = 8',8],['i = 12',12],['i = 16',16]],
 subsequences:[['α = 2, n = 5',2,5],['α = 1.1, n = 5',1.1,5]],
 likelihood:[['f₁ = 0.2',.2],['f₁ = 0.5',.5],['f₁ = 0.8',.8]]
}
const usesAccent=i=>i%6===2||i===5
function labPanel(i){
 const id=lessons[i].id,note=notes[i]
 const legends=labs[id]?.legend||[['Weighted average','Outcome points'],['Exact value','Quadratic'],['Sample mean','Constant zero'],['Running means','True mean'],['Observations','Selected center'],['Simulated density','Normal approximation']][i]
 const paired=id==='levy'
 return '<section class="lab experiment" id="experiment" aria-labelledby="lab-title">'+
  '<div class="between"><span class="minilabel">'+I('Activity')+'Explore the formula</span><button id="replot" class="textbtn">'+I(canResample(i)?'RefreshCw':'RotateCcw')+(canResample(i)?'New sample':'Reset')+'</button></div>'+
  '<h2 id="lab-title">'+note.lab+'</h2><div class="prose" id="lab-intro">'+note.prompt+'</div>'+outcomeTable(note)+
  '<div class="lab-try prose"><strong>Try this</strong> '+note.tryIt+'</div>'+
  '<div class="legend"><span>'+legends[0]+'</span><span>'+legends[1]+'</span></div>'+
  '<div class="plot-area'+(paired?' paired':'')+'"><canvas role="img" aria-describedby="lab-intro" id="labchart"></canvas>'+
  (paired?'<canvas role="img" aria-describedby="lab-intro" id="limit-chart"></canvas>':'')+'</div>'+
  controls(i)+'<div class="comparisons" role="group" aria-label="Compare settings">'+
  comparisons[id].map(([label])=>'<button type="button" aria-pressed="false">'+label+'</button>').join('')+'</div>'+
  '<div id="readout" aria-live="polite" aria-atomic="true"></div>'+
  '<div class="lab-lesson"><h3>'+I('Lightbulb')+(paired?'How the continuity theorem applies':'Why this matters')+'</h3><div class="prose">'+note.takeaway+'</div></div></section>'
}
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
   if(i==5)sample=Array.from({length:4000},()=>{let sum=0;return Array.from({length:80},(_,j)=>{sum+=rand()<.5?-1:1;return sum/(j+1)})})
 }
 generate()
 const inputs=$$('.variable'),modes=$$('.switch button')
 const presets=comparisons[lessons[i].id],buttons=$$('.comparisons button')
 function display(){
  const view=ctxFor(currentLab),{c,w,h}=view
  if(w<10)return
  inputs.forEach(input=>{
    const digits=input.step.split('.')[1]?.length||0
    input.parentElement.querySelector('output').textContent=(+input.value).toFixed(digits)
    scaleRange(input)
  })
  const v=inputs.map(input=>+input.value)
  buttons.forEach((button,k)=>button.setAttribute('aria-pressed',presets[k].slice(1).every((value,j)=>value===null||v[j]===value)))
  const css=getComputedStyle(document.documentElement),color=k=>css.getPropertyValue('--'+k).trim()
  const main=tone()?lessons[i].l:lessons[i].c,sec=usesAccent(i)?color('accent'):color('warning'),soft=color('soft'),muted=color('muted'),bg=color('panel'),hr=color('line2')
  const small=w<460
  const say=(s)=>{readout.innerHTML=s;currentLab.setAttribute('aria-label',notes[i].lab+' '+readout.innerText)}
  function chart(domain,range,xt,yt,xLabel,yLabel,{c,w,h}=view){
   const x0=Math.max(39,12+7*Math.max(...yt.map(t=>String(t).length))),x1=w-18,y0=h-41,y1=29,span=x1-x0
   const x=t=>x0+(t-domain[0])*span/(domain[1]-domain[0]), y=t=>y0-(t-range[0])*(y0-y1)/(range[1]-range[0])
   label(c,x0,15,yLabel,muted,13,'left')
   for(const xVal of xt){line(c,[[x(xVal),y0],[x(xVal),y1]],hr,.6,[2,5]);label(c,x(xVal),y0+18,xVal,muted,12)}
   for(const yVal of yt){line(c,[[x0,y(yVal)],[x1,y(yVal)]],hr,.6,[2,5]);label(c,x0-9,y(yVal)+4,yVal,muted,12,'right')}
   line(c,[[x0,y1],[x0,y0],[x1,y0]],hr,1.1)
   label(c,(x0+x1)/2,h-2,xLabel,muted,13)
   c.save();c.beginPath();c.rect(x0-5,y1-5,span+10,y0-y1+10);c.clip()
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
    say('<b>φ<sub>X</sub>(t) = '+a.toFixed(3)+(b<0?' − ':' + ')+Math.abs(b).toFixed(3)+'i</b> · |φ<sub>X</sub>(t)| = '+Math.hypot(a,b).toFixed(3)+'. '+explain)
  }else if(i==1){
    const [n,t]=v,u=t/Math.sqrt(n),f=x=>1-x*x/2
    const {x,y,plot}=chart([-5,5],[-2,1.2],[-5,-2.5,0,2.5,5],[-2,-1,0,1],'u = t / √n','Characteristic function')
    plot(gauss);plot(f,sec,2,[6,5])
    line(c,[[x(u),y(-2)],[x(u),y(1.1)]],soft,1,[2,4])
    dot(c,x(u),y(f(u)),4,sec);dot(c,x(u),y(gauss(u)),4.5,main)
    say('<b>u = '+u.toFixed(3)+'</b> · Exact = '+gauss(u).toFixed(4)+' · Quadratic = '+f(u).toFixed(4)+'. The gap is '+Math.abs(gauss(u)-f(u)).toPrecision(3)+'.'+(f(u)<-2?' The approximation falls below the chart. Increase n to bring it back into view.':''))
  }else if(i===2){
    const [n,t]=v,f=u=>gauss(u/Math.sqrt(n)),height=f(t)
    const ticks=w<310?[-3,0,3]:[-3,-2,-1,0,1,2,3]
    const {x,y,plot}=chart([-3,3],[0,1.1],ticks,[0,.5,1],'Frequency t','1   Characteristic function')
    plot(f);plot(()=>1,sec,2,[6,5])
    line(c,[[x(t),y(0)],[x(t),y(height)]],soft,1,[3,4])
    line(c,[[x(t),y(height)],[x(t),y(1)]],main,2)
    dot(c,x(t),y(height),5,main)
    // The d.f. of a constant jumps at 0. Draw the two one-sided pieces
    // separately so the graph never suggests intermediate probabilities.
    const other=$('#limit-chart'),right=ctxFor(other),rc=right.c
    const {x:X,y:Y,plot:draw}=chart([-2,2],[-.1,1.1],[-2,-1,0,1,2],[0,.5,1],'Cutoff x','2   Distribution function',right)
    draw(z=>Phi(z*Math.sqrt(n)))
    for(const p of [0,1])line(rc,[[X(2*p-2),Y(p)],[X(2*p),Y(p)]],sec,2,[6,5])
    openDot(rc,X(0),Y(0),sec,bg);dot(rc,X(0),Y(1),4.5,sec)
    dot(rc,X(0),Y(.5),4.5,main)
    rc.restore()
    const gap=t===0?'At t = 0 every characteristic function equals 1. Choose a nonzero t to see the gap.':
     'Gap to 1 ≈ '+(1-height).toPrecision(3)+'. This dot measures the characteristic function at the chosen frequency.'
    const value=t===0?' = 1':' ≈ '+height.toFixed(1-height<.00005?5:4)
    say('<div class="paired-readout"><div><b>1 · φ<sub>X̄ₙ</sub>('+t+')'+value+'</b>'+gap+'</div>'+
     '<div><b>2 · Standard deviation ≈ '+(1/Math.sqrt(n)).toFixed(3)+'</b>For x &lt; 0 the probability tends to 0. For x &gt; 0 it tends to 1. At x = 0 it stays at ½ by symmetry. The dashed curve jumps to 1 here, so the definition skips this cutoff.</div></div>')
    other.setAttribute('aria-label','The distribution function of the mean approaches the step for the constant zero. At cutoff zero it stays at one half. For n = '+n+', the standard deviation is '+(1/Math.sqrt(n)).toFixed(3)+'.')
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
    // Use one bin per possible sum of the fair signs. Keep horizontal units
    // fixed as n varies so the narrowing of the sample means stays visible.
    const n=v[0],sd=mode?1/Math.sqrt(n):1,delta=2*sd/Math.sqrt(n),limit=mode?2:4
    const f=u=>gauss(u/sd)/(sd*Math.sqrt(2*Math.PI)),counts=Array(n+1).fill(0)
    sample.forEach(s=>counts[Math.round((s[n-1]+1)*n/2)]++)
    const dens=counts.map(a=>a/(sample.length*delta)),top=Math.ceil(Math.max(f(0),...dens)*11)/10
    const ticks=[-limit,-limit/2,0,limit/2,limit]
    const {x,y,plot}=chart([-limit,limit],[0,top],ticks,[0,+(top/2).toFixed(2),top],mode?'Sample mean':'Standardized error','Density')
    c.fillStyle=main+'aa'
    dens.forEach((val,j)=>c.fillRect(x((j-(n+1)/2)*delta),y(val),x(delta)-x(0),y(0)-y(val)))
    plot(f,sec,2.6,[8,3])
    say('<b>Standard deviation = '+sd.toFixed(3)+'</b> · '+(mode?'The width shrinks like 1/√n. The dashed curve is the N(0, 1/n) approximation.':'Multiplying by √n keeps the spread at 1. Compare the bars with the standard normal density between −4 and 4.'))
  }
  if(i!==0)c.restore()
 }
 modes.forEach((btn,k)=>btn.onclick=()=>{mode=k;modes.forEach((b,j)=>b.setAttribute('aria-pressed',k===j));display()})
 inputs.forEach(input=>input.oninput=display)
 buttons.forEach((button,k)=>button.onclick=()=>{
   presets[k].slice(1).forEach((value,j)=>{if(value!==null)inputs[j].value=value})
   display()
 })
 $('#replot').onclick=()=>{
   if(canResample(i)){seed=(seed+104729)>>>0;generate()}
   else{inputs.forEach(x=>x.value=x.defaultValue);if(modes.length)modes[0].click()}
   display()
 }
 drawPage=display
}
