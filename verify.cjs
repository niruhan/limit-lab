const fs=require('node:fs'), assert=require('node:assert/strict')
const read=f=>fs.readFileSync('dist/'+f,'utf8')
const data=read('content.js'),app=read('app.js')
const api=Function(data+'\n'+read('plots.js')+'\n'+read('labs.js')+
 '\nreturn {lessons,notes,checks,recalls,corrections,units,controls,labs,labControls,rng,Phi,binomialLaw,largestGap}')()
const {lessons,notes,checks,recalls,corrections,units,labs,controls,labControls,rng,Phi,binomialLaw,largestGap}=api
const ids=lessons.map(l=>l.id)
assert.deepEqual(ids.slice(0,6),['characteristic-functions','moments','levy','weak-law','sample-variance','clt'])
assert.equal(lessons.length,21)
assert.equal(new Set(ids).size,lessons.length)
assert.deepEqual(new Set(lessons.map(l=>l.unit)),new Set(units.map((_,i)=>i)))
assert.equal(notes.length,lessons.length)
assert.equal(checks.length,lessons.length)
assert.equal(checks.flat().length,63)
assert.equal(recalls.length,23)
assert.equal(corrections.length,22)
assert.ok(data.startsWith(fs.readFileSync('topics.js','utf8')))
assert.doesNotMatch(data,/\$|<merror|<script|\.heic/i)
const coverage=new Set()
for(const [i,l] of lessons.entries()){
 const n=notes[i]
 if(i>=6)assert.equal(n.key,l.id)
 for(const field of ['intro','concept','rule','lab','prompt','proof','trap'])assert.ok(n[field],l.id+' '+field)
 for(const part of [...n.steps,...n.more])assert.ok(part.length===2&&part.every(Boolean),l.id)
 assert.ok(n.steps.length>=3,l.id)
 assert.ok(controls(i).includes('type="range"'),l.id)
 assert.equal(checks[i].length,3)
 for(const [p,options,why] of checks[i]){
  assert.equal(new Set(options).size,3)
  assert.ok(p&&why&&options.every(Boolean))
 }
 for(const range of l.pages.split(', ')){
  const [from,to=from]=range.split('–').map(Number)
  assert.ok(from>=1&&from<=to&&to<=61,range)
  for(let page=from;page<=to;page++)coverage.add(page)
 }
}
assert.equal(coverage.size,61)
for(const [i,title,q,hint,answer] of recalls)assert.ok(lessons[i]&&title&&q&&hint&&(answer||notes[i].steps.length))
for(const [pages,id,type,title,body] of corrections)assert.ok(pages&&ids.includes(id)&&type&&title&&body)
const icons=Function(read('icons.js')+';return icons')()
for(const [_,name] of app.matchAll(/\bI\('([A-Za-z]+)'/g))assert.ok(icons[name],name)
for(const [_,path] of read('index.html').matchAll(/(?:href|src)="([^"#?]+)/g))assert.ok(fs.existsSync('dist/'+path),path)
for(const name of ['SS9657_Convergence_01.pdf','SS9657_Convergence_02.pdf']){
 assert.ok(app.includes(name)&&read(name).startsWith('%PDF-'))
}
assert.ok(!fs.readdirSync('dist',{recursive:true}).some(s=>/\.heic$|convergence notes/i.test(s)))
const close=(got,want)=>assert.ok(Math.abs(got-want)<1e-11,got+' vs '+want)
for(const [z,p] of [[0,.5],[1,.841344746068543],[2,.977249868051821],[4,.999968328758167]]){
 close(Phi(z),p);close(Phi(-z),1-p)
}
for(const n of [1,3,10,15,60,100])for(const p of [0,.05,.5,.95,1]){
 const law=binomialLaw(n,p)
 close(law.reduce((s,t)=>s+(t.right-t.left)*t.at,0),0)
 close(law.reduce((s,t)=>s+(t.right-t.left)*t.at**2,0),n*p*(1-p))
 close(largestGap(law,law).gap,0)
}
close(largestGap(binomialLaw(3,.5),binomialLaw(3,1/3)).gap,13/54)
assert.deepEqual(Object.keys(labs),ids.slice(labControls.length))
// Exercise the lecture experiments at the initial settings and all corners
// of the parameter space. Reject nonfinite coordinates or missing readouts.
let draws=0
const finite=x=>{assert.ok(Number.isFinite(x),String(x));return x}
const c={}
for(const name of ['lineTo','arc','fillRect'])c[name]=(...args)=>args.forEach(finite)
for(const name of ['beginPath','setLineDash','stroke','fill'])c[name]=()=>{}
function chart([a,b],[l,h],xt,yt){
 assert.ok(a<b&&l<h)
 xt.concat(yt).forEach(finite)
 return {x:finite,y:finite,plot(fn){for(let j=0;j<=100;j++)finite(fn(a+(b-a)*j/100))}}
}
for(const [id,lab] of Object.entries(labs)){
 const sample=lab.generate?.(rng(431))
 assert.equal(lab.legend.length,2)
 const defaults=lab.controls.map(row=>row[4])
 const corners=lab.controls.reduce((acc,row)=>acc.flatMap(v=>[v.concat(row[1]),v.concat(row[2])]),[[]])
 for(const v of [defaults,...corners]){
  if(id==='bootstrap'&&v[1])v[1]=v===defaults?v[1]:v[0]
  let output=''
  lab.draw({v,chart,c,main:'#abcdef',sec:'#cdefab',soft:'#aabbcc',sample,say:s=>output=s})
  assert.ok(output&&!/undefined|NaN|Infinity/.test(output),id+' '+output)
  draws++
 }
}
console.log('Verified 61 photos, 21 lessons, 63 questions, 23 proof prompts, 22 note checks, assets and '+draws+' chart cases.')
