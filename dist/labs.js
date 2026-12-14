// Lecture experiments keyed by permanent lesson IDs. No remote libraries.
const fmt=(x,d=3)=>Math.abs(x)<.5*10**-d&&x!==0?x.toExponential(1):x.toFixed(d)
function Phi(z){
 if(Math.abs(z)>8)return z>0?1:0
 // Integrate the normal density by expanding the solution of h' = 1 + z h.
 let sum=z, term=z
 for(let j=1;j<=110;j++){term*=z*z/(2*j+1);sum+=term}
 return clamp(.5+sum*gauss(z)/Math.sqrt(2*Math.PI))
}
function binomialLaw(n,p,scale=1,center=n*p){
 // The lab uses at most 100 trials. Normalize the recurrence so that
 // floating-point drift cannot produce an extra jump at the endpoint.
 const masses=[(1-p)**n]
 for(let k=1;k<=n;k++)masses.push(p===1?+(k===n):masses[k-1]*(n-k+1)*p/(k*(1-p)))
 const norm=masses.reduce((sum,m)=>sum+m,0)
 let total=0
 return masses.map((mass,k)=>{
   const left=total/norm
   total+=mass
   return {at:(k-center)/scale,left,right:total/norm}
 })
}
function cdfPath(c,x,y,law,lo,hi,col,dash=[]){
 const pts=[[x(lo),y(0)]]
 let before=0
 for(const {at,left,right} of law){
   if(at<lo){before=right;continue}
   if(at>hi)break
   pts.push([x(at),y(left)],[x(at),y(right)])
   before=right
 }
 pts[0][1]=y(law.filter(a=>a.at<lo).at(-1)?.right||0)
 pts.push([x(hi),y(before)])
 line(c,pts,col,2.2,dash)
}
function largestGap(law,other){
 let best={gap:-1}
 function compare(at,u,v){
   if(Math.abs(u-v)>best.gap)best={gap:Math.abs(u-v),at,u,v}
 }
 if(typeof other==='function'){
   for(const {at,left,right} of law){const g=other(at);compare(at,left,g);compare(at,right,g)}
 }else{
   let i=0,j=0,a=0,b=0
   while(i<law.length||j<other.length){
    const at=Math.min(law[i]?.at??Infinity,other[j]?.at??Infinity)
    if(law[i]?.at===at)a=law[i++].right
    if(other[j]?.at===at)b=other[j++].right
    compare(at,a,b)
   }
 }
 return best
}
const sizes=(max,start,min=1)=>['Sample size n',min,max,1,start]
const probTicks=[0,.25,.5,.75,1]
function drawGap(c,x,y,g,col){
 line(c,[[x(g.at),y(g.u)],[x(g.at),y(g.v)]],col,3)
 for(const v of [g.u,g.v])dot(c,x(g.at),y(v),3,col)
}
function pairedNormals(rand){
 const rows=[]
 for(let j=0;j<2000;j++){
   let sum=0,sq=0
   rows.push(Array.from({length:80},(_,k)=>{
     const z=Math.sqrt(-2*Math.log(rand()))*Math.cos(2*Math.PI*rand()),n=k+1
     sum+=z;sq+=z*z
     const root=sum/Math.sqrt(n),s=Math.sqrt(Math.max(0,sq/n-(sum/n)**2))
     return [root,s?root/s:0]
   }))
 }
 return rows
}
const labs={
 rates:{
  controls:[sizes(1000,100),['Moment order r',1,2,.05,1.5]],
  legend:['Fractional scale','CLT scale'],
  draw({v:[n,r],chart,c,main,sec,say}){
   const f=k=>k**(.5-1/r)
   const {x,y,plot}=chart([0,3],[0,1.05],[0,1,2,3],probTicks,'log₁₀ sample size','Standard deviation')
   plot(()=>1,sec,2,[5,4]);plot(k=>f(10**k))
   dot(c,x(Math.log10(n)),y(f(n)),5,main)
   say('<b>Spread = '+fmt(f(n))+'</b> · n = '+n+'. For fair signs the spread is n raised to '+fmt(.5-1/r)+'. '+(r===2?'Both normalizations now agree.':'The negative exponent forces it to zero.'))
  }
 },
 'stochastic-order':{
  controls:[sizes(400,16),['Cutoff M',0,1,.01,.20]],
  legend:['Fixed width','Shrinking width'],
  draw({v:[n,M],chart,c,main,sec,say}){
   const a=t=>1-t,b=t=>Math.max(0,1-t*Math.sqrt(n))
   const {x,y,plot}=chart([0,1],[0,1.04],probTicks,probTicks,'Cutoff M','Tail probability')
   plot(a);plot(b,sec,2,[5,4])
   line(c,[[x(M),y(0)],[x(M),y(1)]],main+'88')
   dot(c,x(M),y(a(M)),4,main);dot(c,x(M),y(b(M)),4,sec)
   say('<b>Fixed '+fmt(a(M))+' · Shrinking '+fmt(b(M))+'</b>. Both families are tight. '+(M===0?'The definition uses a strictly positive tolerance.':'Only the shrinking family vanishes in probability.'))
  }
 },
 'berry-esseen':{
  controls:[sizes(100,12),['Probability p',.05,.95,.01,.50]],
  legend:['Binomial CDF','Standard normal'],
  draw({v:[n,p],chart,c,main,sec,soft,say}){
   const law=binomialLaw(n,p,Math.sqrt(n*p*(1-p))),g=largestGap(law,Phi)
   const {x,y,plot}=chart([-4,4],[0,1.03],[-4,-2,0,2,4],probTicks,'Standardized count','Cumulative probability')
   cdfPath(c,x,y,law,-4,4,main);plot(Phi,sec,2,[5,4]);drawGap(c,x,y,g,soft)
   say('<b>Largest gap ≈ '+fmt(g.gap,4)+'</b> at or just before '+fmt(g.at)+'. Multiplying the gap by √n gives '+fmt(g.gap*Math.sqrt(n))+'. The calculation checks every jump, including those outside the plot.')
  }
 },
 bootstrap:{
  controls:[sizes(60,15,3),['Observed heads k',0,15,1,8]],
  legend:['True root','Bootstrap root'],
  draw({v:[n,k],chart,c,main,sec,soft,say}){
   const trueLaw=binomialLaw(n,.5,Math.sqrt(n)),boot=binomialLaw(n,k/n,Math.sqrt(n),k)
   const {x,y}=chart([-2,2],[0,1.03],[-2,-1,0,1,2],probTicks,'Centered root','Cumulative probability')
   cdfPath(c,x,y,trueLaw,-2,2,main);cdfPath(c,x,y,boot,-2,2,sec,[5,3])
   const g=largestGap(trueLaw,boot);drawGap(c,x,y,g,soft)
   say('<b>Empirical p = '+fmt(k/n)+' · Gap = '+fmt(g.gap,4)+'</b>. '+(k===0||k===n?'All resamples have the same mean. The bootstrap root is zero.':n%2?'Odd n puts the two sets of jumps half a count apart.':'Even n aligns the two count grids. Try exactly half heads.'))
  }
 },
 'probability-law':{
  controls:[sizes(40,4),['Tolerance ε',.01,.6,.01,.20]],
  legend:['Shifted CDF','Shift bounds'],
  draw({v:[n,e],chart,sec,say}){
   const {plot}=chart([-.6,2],[0,1.03],[-.5,0,.5,1,1.5,2],probTicks,'Cutoff x','Cumulative probability')
   for(const d of [-e,e])plot(x=>clamp(x+d),sec,1.9,[5,4])
   plot(x=>clamp(x-1/n))
   const bad=1/n>e+1e-12
   say('<b>Shift = '+fmt(1/n)+' · P(error > ε) = '+(+bad)+'</b>. '+(bad?'The dashed curves alone do not enclose the CDF. Include the bad-event term.':'The solid curve lies between the shifted bounds. Equality with ε is allowed.'))
  }
 },
 'moments-tails':{
  controls:[sizes(60,8),['Moment order r',.25,2,.05,1]],
  legend:['Spike height','Support edge'],
  draw({v:[n,r],chart,c,main,sec,say}){
   const peak=n**r
   const {x,y}=chart([0,1],[0,1.1*peak],probTicks,[0,+(peak/2).toPrecision(2),+peak.toPrecision(3)],'Uniform outcome u','Powered spike |Xₙ|ʳ')
   c.fillStyle=main+'50';c.fillRect(x(0),y(peak),x(1/n)-x(0),y(0)-y(peak))
   line(c,[[x(0),y(peak)],[x(1/n),y(peak)]],main,3)
   line(c,[[x(1/n),y(peak)],[x(1/n),y(0)]],sec,2,[4,3])
   say('<b>Area = '+fmt(peak/n)+' · Hit probability = '+fmt(1/n)+'</b>. Height '+fmt(peak)+' × width 1/'+n+'. The vertical scale adjusts. '+(r<1?'The area vanishes.':r===1?'The area stays one.':'The area diverges.'))
  }
 },
 'almost-sure':{
  controls:[['Time n',1,127,1,11],['Fixed outcome u',0,.999,.001,.41]],
  legend:['Active interval','Fixed outcome'],
  draw({v:[n,u],chart,c,main,sec,say}){
   const m=Math.floor(Math.log2(n)),b=2**m,j=n-b,hit=Math.floor(u*b)===j
   const {x,y}=chart([0,1],[-.55,6.55],probTicks,[0,1,2,3,4,5,6],'Outcome u','Dyadic row m')
   for(let row=0;row<=6;row++){
    const count=2**row,dy=y(row-.34)-y(row+.34)
    for(let col=0;col<count;col++){
     const target=col===Math.floor(u*count),active=row===m&&col===j
     c.fillStyle=active?main:target?sec+'60':main+'25'
     c.fillRect(x(col/count),y(row+.34),Math.max(1,x(1/count)-x(0)-1),dy)
    }
   }
   line(c,[[x(u),y(-.5)],[x(u),y(6.5)]],sec,2,[4,3]);dot(c,x(u),y(m),4,sec)
   say('<b>Xₙ(u) = '+(+hit)+' · P(hit) = 1/'+b+'</b>. Row '+m+' scans ['+j+'/'+b+', '+(j+1)+'/'+b+'). This path is hit at n = '+(b+Math.floor(u*b))+' in this row. Each new row visits it again.')
  }
 },
 'borel-cantelli':{
  controls:[['Start k',1,100,1,10],['Trials in window',1,300,1,80]],
  legend:['Independent','Nested'],
  draw({v:[k,len],chart,c,main,sec,say}){
   const a=t=>t/(k+t),b=1/(k+1)
   const {x,y,plot}=chart([1,300],[0,1.03],[1,100,200,300],probTicks,'Trials after start (inclusive)','Chance of at least one hit')
   plot(a);plot(()=>b,sec,2,[5,4])
   dot(c,x(len),y(a(len)),4,main);dot(c,x(len),y(b),4,sec)
   say('<b>Independent '+fmt(a(len))+' · Nested '+fmt(b)+'</b>. Indices '+k+' through '+(k+len-1)+'. For fixed k an infinite window gives 1 versus 1/'+(k+1)+'. Now send k to infinity.')
  }
 },
 mapping:{
  controls:[['Match probability p',0,1,.01,.8]],
  legend:['Chosen pairing','Independent pairing'],
  draw({v:[p],chart,c,main,sec,say}){
   const {x,y}=chart([-3,3],[0,1.04],[-2,0,2],probTicks,'Sum X + Y','Probability mass')
   for(const k of [-2,0,2]){
    const mass=k===0?1-p:p/2,ref=k===0?.5:.25
    c.fillStyle=main+'99';c.fillRect(x(k)-11,y(mass),22,y(0)-y(mass))
    line(c,[[x(k)-17,y(ref)],[x(k)+17,y(ref)]],sec,2.4,[4,3])
   }
   say('<b>P(sum = 0) = '+fmt(1-p)+' · Variance = '+fmt(4*p)+'</b>. Each sign is still fair. '+(p===.5?'The signs are independent here.':p===0?'They cancel on every outcome.':p===1?'They agree on every outcome.':'Only the joint distribution changed.'))
  }
 },
 slutsky:{
  controls:[sizes(400,9),['Cutoff x',-2,2,.05,0]],
  legend:['Perturbed CDF','Upper & lower bounds'],
  draw({v:[n,t],chart,c,main,sec,say}){
   const e=1/Math.sqrt(n),lo=z=>Phi(z-e),hi=z=>Phi(z+e),f=z=>(lo(z)+hi(z))/2
   const {x,y,plot}=chart([-3,3],[0,1.03],[-3,-2,-1,0,1,2,3],probTicks,'Cutoff x','Cumulative probability')
   plot(lo,sec,2,[4,4]);plot(hi,sec,2,[4,4]);plot(f)
   line(c,[[x(t),y(lo(t))],[x(t),y(hi(t))]],sec,2)
   dot(c,x(t),y(f(t)),4,main)
   say('<b>'+fmt(lo(t))+' ≤ '+fmt(f(t))+' ≤ '+fmt(hi(t))+'</b>. At x = '+t+' the bounds are '+fmt(hi(t)-lo(t))+' apart. The limit Φ(x) ≈ '+fmt(Phi(t))+'.')
  }
 },
 studentization:{
  controls:[sizes(80,5,2)],generate:pairedNormals,
  legend:['Estimated scale','Known scale'],
  draw({v:[n],chart,c,main,sec,say,sample}){
   const {x,y}=chart([-4,4],[0,1.03],[-4,-2,0,2,4],probTicks,'Standardized mean','Empirical CDF')
   const rates=[0,1].map(j=>{
     const vals=sample.map(row=>row[n-1][j]).sort((a,b)=>a-b)
     cdfPath(c,x,y,vals.map((at,k)=>({at,left:k/vals.length,right:(k+1)/vals.length})),-4,4,j?main:sec,j?[]:[5,4])
     return (100*vals.filter(a=>Math.abs(a)>2).length/vals.length).toFixed(1)
   })
   say('<b>Outside ±2 · Estimated '+rates[1]+'% · Known '+rates[0]+'%</b>. The denominator n makes Sₙ small for short samples. Both curves approach the same limit.')
  }
 },
 delta:{
  controls:[sizes(400,16),['Parameter θ',-2,2,.05,.5]],
  legend:['Exact change','Tangent'],
  draw({v:[n,t],chart,c,main,sec,say}){
   const a=z=>2*t*z,f=z=>a(z)+z*z/Math.sqrt(n),R=Math.ceil(6*Math.abs(t)+9/Math.sqrt(n))
   const {x,y,plot}=chart([-3,3],[-R,R],[-3,-2,-1,0,1,2,3],[-R,0,R],'Perturbation z','Scaled change')
   plot(f);plot(a,sec,2.3,[6,4]);dot(c,x(1),y(f(1)),4,main);dot(c,x(1),y(a(1)),3,sec)
   say('<b>At z = 1, gap = '+fmt(1/Math.sqrt(n))+'</b>. Slope '+fmt(2*t)+' · variance multiplier '+fmt(4*t*t)+'. '+(t===0?'The tangent is flat. Use n to recover a squared limit.':'The curvature term shrinks at each fixed z.'))
  }
 },
 'strong-law':{
  controls:[['Horizon n',10,1000,10,200],['Tail exponent a',.5,2,.05,1.2]],
  legend:['Expected discards','Borderline a = 1'],
  draw({v:[n,a],chart,c,main,sec,say}){
   const counts=p=>{let s=0;return Array.from({length:1001},(_,i)=>i?(s+=i**(-p)):0)}
   const vals=counts(a),ref=counts(1),top=Math.ceil(Math.max(vals[1000],ref[1000]))
   const {x,y}=chart([0,1000],[0,top],[0,250,500,750,1000],[0,top/2,top],'Horizon n','Expected discards')
   const path=arr=>arr.map((v,i)=>[x(i),y(v)])
   line(c,path(vals),main,2.5);line(c,path(ref),sec,2,[5,4]);dot(c,x(n),y(vals[n]),4,main)
   say('<b>Expected count = '+fmt(vals[n])+'</b>. '+(a>1?'The tail series converges. Only finitely many discards occur almost surely.':'The series diverges. Independence gives infinitely many discards almost surely.'))
  }
 },
 subsequences:{
  controls:[['Ratio α',1.05,2,.05,1.5],['Index n',5,110,1,30]],
  legend:['Sample mean','Checkpoint bounds'],
  draw({v:[a,n],chart,c,main,sec,say}){
   const indices=[1]
   for(let k=1;indices.at(-1)<=120;k++){
     const b=Math.floor(a**k+1e-10)
     if(b>indices.at(-1))indices.push(b)
   }
   const values=[0]
   for(let i=1;i<=indices.at(-1);i++)values.push(values.at(-1)+(i%2?2:0))
   const mean=i=>values[i]/i
   const {x,y}=chart([5,120],[0,2.6],[5,30,60,90,120],[0,1,2],'Index n','Average & bounds')
   for(let j=1;j<indices.length;j++){
    const l=indices[j-1],r=indices[j],lo=values[l]/r,hi=values[r]/l
    if(r<=5)continue
    const active=l<=n&&n<r
    c.fillStyle=sec+(active?'42':'16');c.fillRect(x(l),y(hi),x(r)-x(l),y(lo)-y(hi))
    for(const v of [lo,hi])line(c,[[x(l),y(v)],[x(r),y(v)]],sec,active?2.5:1.3,[4,2])
    if(l>=5)dot(c,x(l),y(mean(l)),2.8,main)
    if(active)say('<b>'+fmt(lo)+' ≤ '+fmt(mean(n))+' ≤ '+fmt(hi)+'</b>. Checkpoints '+l+' and '+r+' have ratio '+fmt(r/l)+'. The example alternates 2 and 0. Only partial sums are monotone.')
   }
   line(c,many(5,120,115,i=>[x(i),y(mean(i))]),main,1.6);dot(c,x(n),y(mean(n)),4.5,main)
  }
 },
 likelihood:{
  controls:[['Successes k',0,20,1,13],['Candidate p',.01,.99,.01,.4]],
  legend:['Relative log likelihood','Maximizer'],
  draw({v:[k,p],chart,c,main,sec,say}){
   const best=k/20,ll=t=>(k?k*Math.log(t):0)+(k<20?(20-k)*Math.log1p(-t):0),f=t=>ll(t)-ll(best)
   const {x,y,plot}=chart([0,1],[-20,1],probTicks,[-20,-10,0],'Candidate probability','Log likelihood − maximum')
   plot(t=>Math.max(-22,f(t)))
   line(c,[[x(best),y(-20)],[x(best),y(0)]],sec,2,[5,4]);dot(c,x(best),y(0),4.5,sec)
   dot(c,x(p),y(Math.max(-20,f(p))),4.5,main)
   const score=(k-20*p)/(p*(1-p))
   say('<b>MLE = '+best.toFixed(2)+' · Score = '+score.toFixed(2)+'</b>. Relative log likelihood '+fmt(f(p))+'. '+(f(p)<-20?'Candidate clipped at −20. ':'')+(k===0||k===20?'Boundary maximum. No interior root.':score===0?'The candidate maximizes the likelihood.':score>0?'Move right to increase the likelihood.':'Move left to increase the likelihood.'))
  }
 }
}

// Thumbnails share the six original cards' coordinate system and palette.
function lectureArt(id,{stroke,glow,shade,pt,axis}){
 const curve=f=>many(0,1,180,t=>[28+286*t,99-86*f(t)])
 const dash=f=>stroke(curve(f),.75,1.6,[5,4])
 const solid=f=>glow(curve(f))
 const area=f=>{const path=curve(f);shade(path,99);glow(path)}
 const step=(n,f)=>Array.from({length:n},(_,i)=>[[28+286*i/n,99-86*f(i/n)],[28+286*(i+1)/n,99-86*f(i/n)]]).flat()
 const sigmoid=t=>Phi(7*(t-.5))
 switch(id){
 case 'rates':
   axis(28,99);for(const r of [.15,.3,.6,1])stroke(curve(t=>Math.exp(-5*r*t)),.55+r*.4,1.7)
   solid(t=>1);pt(28,13);break
 case 'stochastic-order':
   axis(28,99);dash(t=>1-t)
   for(let i=2;i<=6;i++)stroke(curve(t=>Math.max(0,1-i*t)),.45+i*.08,1.5)
   pt(171,56);break
 case 'berry-esseen':
   axis(28,99);dash(sigmoid);glow(step(11,t=>sigmoid(t+1/22)));pt(158,56);break
 case 'bootstrap':
   axis(28,99);glow(step(14,t=>sigmoid(t+.06)));stroke(step(9,t=>Phi((t-.48)*10)),.65,1.9,[5,2]);break
 case 'probability-law':
   axis(28,99);for(let i=0;i<4;i++)stroke(curve(t=>clamp(2*t-.24-.18*i)),.4+i*.17,1.9);pt(171,64.16);break
 case 'moments-tails':
   axis(28,99);for(let i=1;i<=4;i++){let path=[[28,99-20*i],[28+252/i,99-20*i],[28+252/i,99]];shade(path,99);stroke(path,.47+i*.13,1.6)}break
 case 'almost-sure':
   for(let m=0;m<5;m++)for(let j=0;j<2**m;j++){
    const dx=276/2**m,u=32+dx*j,v=16+m*20
    stroke([[u,v],[u+dx-3,v]],Math.floor(.64*2**m)===j?1:.32,10)
   }
   stroke([[209,4],[209,109]],1,1.5,[3,3]);break
 case 'borel-cantelli':
   axis(28,99);dash(t=>.18);area(t=>1-1/(1+12*t));break
 case 'mapping':
   axis(171,99);for(const [x,h] of [[76,49],[171,80],[266,49]]){stroke([[x,99],[x,99-h]],.9,3);pt(x,99-h,4);stroke([[x-22,99-h*.7],[x+22,99-h*.7]],.6,1.7,[3,3])}break
 case 'slutsky':
   axis(28,99);dash(t=>sigmoid(t-.12));dash(t=>sigmoid(t+.12));solid(sigmoid);pt(171,56);break
 case 'studentization':
   axis(171,99);area(t=>gauss(8*(t-.5)));dash(t=>.66*gauss(5.5*(t-.5)));break
 case 'delta':
   axis(171,94);solid(t=>(t*1.8-.85)**2);dash(t=>.3+2*(t-.775));pt(250,73);break
 case 'strong-law':
   axis(28,99);dash(t=>.83*Math.log(1+16*t)/Math.log(17));solid(t=>.66*(1-1/(1+20*t)));break
 case 'subsequences':
   axis(28,99);dash(t=>.5+.45/(1+3*t));dash(t=>.5-.45/(1+3*t));solid(t=>.5+.4*Math.sin(t*41)/(1+5*t))
   for(const t of [.05,.14,.27,.5,.92])pt(28+t*286,56-34.4*Math.sin(t*41)/(1+5*t));break
 case 'likelihood':
   axis(28,99);area(t=>Math.max(0,1-3*(t-.59)**2/(.6+t)));stroke([[197,99],[197,13]],.85,1.5,[4,4]);pt(197,13);break
 }
}
