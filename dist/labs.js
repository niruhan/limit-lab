// Lecture experiments keyed by permanent lesson IDs. No remote libraries.
const fmt=(x,d=3)=>Math.abs(x)<.5*10**-d&&x!==0?x.toExponential(1):x.toFixed(d)
function Phi(z){
 if(Math.abs(z)>8)return z>0?1:0
 // Integrate the normal density by expanding the solution of h' = 1 + z h.
 let sum=z, term=z
 for(let j=1;j<=110;j++){term*=z*z/(2*j+1);sum+=term}
 return clamp(.5+sum*gauss(z)/Math.sqrt(2*Math.PI))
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
const sizes=(max,start,min=1)=>['Sample size n',min,max,1,start]
const probTicks=[0,.25,.5,.75,1]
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
   const {x,y,plot}=chart([0,3],[0,1.05],[0,1,2,3],probTicks,'log₁₀ n','Standard deviation')
   plot(k=>f(10**k));plot(()=>1,sec,2,[5,4])
   dot(c,x(Math.log10(n)),y(f(n)),5,main)
   say('<b>Spread = '+fmt(f(n))+'</b> · n = '+n+'. With unit variance the spread is n raised to '+fmt(.5-1/r)+'. '+(r===2?'Both normalizations now agree.':'The negative exponent forces it to zero.'))
  }
 },
 'stochastic-order':{
  controls:[sizes(100,16)],
  legend:['Root-n scale','Constant scale'],
  draw({v:[n],chart,c,main,sec,say}){
   const {x,y,plot}=chart([1,100],[0,1.05],[1,25,50,75,100],probTicks,'Sample size n','Scale')
   plot(t=>1/Math.sqrt(t));plot(()=>1,sec,2,[5,4])
   dot(c,x(n),y(1/Math.sqrt(n)),5,main)
   say('<b>1/√n = '+fmt(1/Math.sqrt(n))+'</b>. Under the CLT the mean error vanishes at scale 1. Dividing by 1/√n gives an error that is bounded in probability.')
  }
 },
 'berry-esseen':{
  controls:[sizes(400,25)],
  legend:['Bound factor','At n = 25'],
  draw({v:[n],chart,c,main,sec,say}){
   const {x,y,plot}=chart([1,400],[0,1.05],[1,100,200,300,400],probTicks,'Sample size n','Factor in the bound')
   plot(t=>1/Math.sqrt(t));plot(()=>.2,sec,2,[5,4])
   dot(c,x(n),y(1/Math.sqrt(n)),5,main)
   say('<b>Bound factor = '+fmt(1/Math.sqrt(n))+'</b>. At n = '+n+' the factor is '+fmt(5/Math.sqrt(n),2)+' times its value at 25. The population determines the constant C.')
  }
 },
 'probability-law':{
  controls:[['Tolerance ε',.1,3,.1,1]],
  legend:['d.f. of X','d.f. of Xₙ = −X'],
  draw({v:[e],chart,c,main,sec,bg,say}){
   const {x,y}=chart([-2,2],[-.08,1.08],[-2,-1,0,1,2],probTicks,'Cutoff x','Probability at or below x')
   for(const [lo,hi,p] of [[-2,-1,0],[-1,1,.5],[1,2,1]]){
    const segment=[[x(lo),y(p)],[x(hi),y(p)]]
    line(c,segment,main,3.5);line(c,segment,sec,2,[6,6])
    if(hi<2)openDot(c,x(hi),y(p),main,bg)
    if(lo>-2)dot(c,x(lo),y(p),4.5,main)
   }
   say('<b>P(|Xₙ − X| &gt; '+e+') = '+Number(e<2)+'</b>. The distance is always 2. '+(e<2?'Both outcomes exceed your tolerance.':e===2?'Equality does not count as exceeding the tolerance.':'Neither outcome exceeds your tolerance.')+
    '<div class="distance" aria-hidden="true"><i style="width:'+100*e/3+'%"></i></div><div class="distance-key"><span>Tolerance '+e+'</span><span>Distance 2</span></div>')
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
  controls:[['Time n',1,127,1,5],['Fixed outcome u',0,.999,.001,.41]],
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
  controls:[['Number of terms N',1,300,1,25]],
  legend:['Sum of 1/n','Sum of 1/n²'],
  draw({v:[n],chart,c,main,sec,say}){
   const {x,y}=chart([1,300],[0,7],[1,100,200,300],[0,2,4,6],'Number of terms','Partial sum')
   const sum=p=>{
    let total=0
    const values=Array.from({length:300},(_,i)=>total+=(i+1)**(-p)),color=p===1?main:sec
    line(c,values.map((v,i)=>[x(i+1),y(v)]),color,2.4,p===2?[5,4]:[])
    dot(c,x(n),y(values[n-1]),4,color)
    return fmt(values[n-1])
   }
   say('<b>First '+n+' terms · '+sum(1)+' and '+sum(2)+'</b>. The sum of 1/n keeps growing. The sum of 1/n² levels off. Compare the totals as N increases.')
  }
 },
 mapping:{
  controls:[['Statistic z',-3,3,.05,-1.5]],
  legend:['Square of z','Chosen z'],
  draw({v:[z],chart,c,main,sec,say}){
   const {x,y,plot}=chart([-3,3],[0,9.5],[-3,-2,-1,0,1,2,3],[0,3,6,9],'Standardized statistic z','Transformed value')
   plot(t=>t*t);line(c,[[x(z),y(0)],[x(z),y(z*z)]],sec,2,[4,3]);dot(c,x(z),y(z*z),5,main)
   say('<b>z² = '+fmt(z*z)+'</b>. Squaring is continuous everywhere. A squared standard normal has a chi-square distribution with one degree of freedom.')
  }
 },
 slutsky:{
  controls:[['Tolerance ε',.01,1,.01,.4],['Cutoff x',-2,2,.05,0]],
  legend:['Shifted normal d.f.','Upper & lower bounds'],
  draw({v:[e,t],chart,c,main,sec,say}){
   const lo=z=>Phi(z-e),hi=z=>Phi(z+e),shifted=z=>Phi(z-e/2)
   const {x,y,plot}=chart([-3,3],[0,1.03],[-3,-2,-1,0,1,2,3],probTicks,'Cutoff x','Cumulative probability')
   plot(lo,sec,2,[4,4]);plot(hi,sec,2,[4,4]);plot(shifted)
   line(c,[[x(t),y(lo(t))],[x(t),y(hi(t))]],sec,2)
   dot(c,x(t),y(shifted(t)),4,main)
   say('<b>'+fmt(lo(t),4)+' ≤ '+fmt(shifted(t),4)+' ≤ '+fmt(hi(t),4)+'</b>. At x = '+t+', the bounds are '+fmt(hi(t)-lo(t),4)+' apart. As the shift shrinks, the middle value approaches Φ(x) ≈ '+fmt(Phi(t),4)+'.')
  }
 },
 studentization:{
  controls:[sizes(80,5,2)],generate:pairedNormals,
  legend:['Estimated scale','Known scale'],
  draw({v:[n],chart,c,main,sec,say,sample}){
   const {x,y}=chart([-4,4],[0,1.03],[-4,-2,0,2,4],probTicks,'Standardized mean','Empirical d.f.')
   const rates=[1,0].map(j=>{
     const vals=sample.map(row=>row[n-1][j]).sort((a,b)=>a-b)
     cdfPath(c,x,y,vals.map((at,k)=>({at,left:k/vals.length,right:(k+1)/vals.length})),-4,4,j?main:sec,j?[]:[5,4])
     return (100*vals.filter(a=>Math.abs(a)>2).length/vals.length).toFixed(1)
   })
   say('<b>Outside ±2 · Estimated scale '+rates[0]+'% · Known scale '+rates[1]+'%</b>. Small samples can underestimate the scale, making the ratio more extreme.')
  }
 },
 delta:{
  controls:[['Slope m',-2,2,.05,1.5]],
  legend:['Multiplier on Z','Variance multiplier'],
  draw({v:[m],chart,c,main,sec,say}){
   const {x,y,plot}=chart([-2,2],[-2,4.2],[-2,-1,0,1,2],[-2,0,2,4],'Slope at the parameter','Multiplier')
   plot(t=>t);plot(t=>t*t,sec,2,[5,4])
   dot(c,x(m),y(m),4,main);dot(c,x(m),y(m*m),4,sec)
   say('<b>Scaled limit = '+m+' × Z · Variance = '+fmt(m*m)+'</b>. '+(m?'The slope can be negative. The variance remains nonnegative.':'The first-order limit is zero.'))
  }
 },
 'strong-law':{
  controls:[['Observation index i',1,20,1,8],['Observed value x',0,20,1,12]],
  legend:['Truncated value','Cutoff'],
  draw({v:[i,u],chart,c,main,sec,bg,say}){
   const {x,y}=chart([0,20],[0,21],[0,5,10,15,20],[0,5,10,15,20],'Observed value','Value after truncation')
   line(c,[[x(0),y(0)],[x(i),y(i)]],main,2)
   line(c,[[x(i),y(0)],[x(20),y(0)]],main,2)
   line(c,[[x(i),y(0)],[x(i),y(21)]],sec,2,[4,4])
   if(i<20)openDot(c,x(i),y(0),main,bg)
   dot(c,x(i),y(i),3.5,main);dot(c,x(u),y(u<=i?u:0),5,main)
   say('<b>Yᵢ = '+(u<=i?u:0)+'</b>. The observation '+u+(u<=i?' is kept at index ':' exceeds the cutoff at index ')+i+'.')
  }
 },
 subsequences:{
  controls:[['Ratio α',1.05,2,.05,2],['Index n',5,110,1,5]],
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
  controls:[['First value f₁',.05,1,.05,.2],['Second value f₂',.05,1,.05,.5]],
  legend:['Likelihood','Log likelihood'],
  draw({v:[a,b],chart,c,main,sec,say}){
   const {x,y,plot}=chart([.05,1],[-6,1.2],[.05,.25,.5,.75,1],[-6,-4,-2,0,1],'First value f₁','Product and log product')
   plot(t=>t*b);plot(t=>Math.log(t*b),sec,2,[5,4])
   dot(c,x(a),y(a*b),4,main);dot(c,x(a),y(Math.log(a*b)),4,sec)
   say('<b>Product = '+fmt(a*b,4)+' · Sum of logs = '+fmt(Math.log(a)+Math.log(b))+'</b>. Logarithms preserve order, so maximizing either objective gives the same choices.')
  }
 }
}

// Thumbnails share the six original cards' coordinate system and palette.
function lectureArt(id,{stroke,glow,shade,pt,axis}){
 const curve=f=>many(0,1,180,t=>[28+286*t,99-86*f(t)])
 const dash=f=>stroke(curve(f),.75,1.6,[5,4])
 const solid=f=>glow(curve(f))
 const step=(n,f)=>Array.from({length:n},(_,i)=>[[28+286*i/n,99-86*f(i/n)],[28+286*(i+1)/n,99-86*f(i/n)]]).flat()
 const sigmoid=t=>Phi(7*(t-.5))
 switch(id){
 case 'rates':
   axis(28,99);for(const r of [.15,.3,.6,1])stroke(curve(t=>Math.exp(-5*r*t)),.55+r*.4,1.7)
   solid(t=>1);pt(28,13);break
 case 'stochastic-order':
   axis(28,99);dash(()=>1);solid(t=>1/Math.sqrt(1+99*t));pt(28+286*15/99,99-86/4);break
 case 'berry-esseen':
   axis(28,99);dash(()=>.2);solid(t=>1/Math.sqrt(1+399*t));pt(28+286*24/399,99-86*.2);break
 case 'probability-law':
   axis(171,99);glow([[28,99],[99,99],[99,56],[243,56],[243,13],[314,13]]);pt(99,56);pt(243,13);break
 case 'moments-tails':
   axis(28,99);for(let i=1;i<=4;i++){let path=[[28,99-20*i],[28+252/i,99-20*i],[28+252/i,99]];shade(path,99);stroke(path,.47+i*.13,1.6)}break
 case 'almost-sure':
   for(let m=0;m<5;m++)for(let j=0;j<2**m;j++){
    const dx=276/2**m,u=32+dx*j,v=16+m*20
    stroke([[u,v],[u+dx-3,v]],Math.floor(.64*2**m)===j?1:.32,10)
   }
   stroke([[209,4],[209,109]],1,1.5,[3,3]);break
 case 'borel-cantelli':
   axis(28,99)
   for(const p of [1,2]){
    let sum=0
    stroke(many(1,200,199,i=>[28+286*(i-1)/199,99-14*(sum+=1/i**p)]),.95,1.8,p===1?[]:[4,4])
   };break
 case 'mapping':
   axis(171,99);solid(t=>(2*t-1)**2)
   for(const x of [85,257]){stroke([[x,99],[x,68]],.8,1.2,[4,4]);pt(x,68)};break
 case 'studentization':
   axis(171,99);glow(step(36,t=>Phi(4.8*(t-.5))));dash(sigmoid);break
 case 'delta':
   axis(171,70);stroke([[28,98],[314,42]],1,2);stroke(many(-2,2,80,z=>[171+71.5*z,70-14*z*z]),.9,2,[4,4]);pt(99.5,84);pt(99.5,56);break
 case 'strong-law':
   axis(28,99);glow([[28,99],[213,43]]);stroke([[213,13],[213,99]],.8,1.4,[4,4]);glow([[213,99],[314,99]]);pt(213,43);break
 case 'subsequences':
   axis(28,99);dash(t=>.5+.45/(1+3*t));dash(t=>.5-.45/(1+3*t));solid(t=>.5+.4*Math.sin(t*41)/(1+5*t))
   for(const t of [.05,.14,.27,.5,.92])pt(28+t*286,56-34.4*Math.sin(t*41)/(1+5*t));break
 case 'likelihood':
   axis(28,37);solid(t=>(62+9*(.05+.95*t))/86);dash(t=>(62+18*Math.log(.75*(.05+.95*t)))/86);break
 }
}
