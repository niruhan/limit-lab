const fs=require('node:fs'), assert=require('node:assert/strict')
const read=f=>fs.readFileSync('dist/'+f,'utf8')
const data=read('content.js'),app=read('app.js'),definitions=read('definitions.js'),plan=read('plan.js')
const revision=read('revision.js')
const api=Function(data+'\n'+read('plots.js')+'\n'+read('labs.js')+'\n'+definitions+'\n'+revision+
 '\nreturn {lessons,notes,checks,recalls,corrections,units,controls,labs,labControls,rng,Phi,binomialLaw,largestGap,terms,guides,searchText,searchDefinitions,outcomeTable,cfCoordinates,cfDiagram,cfExplanation,paper,flaggedRows,relatedParts}')()
const {terms,guides,searchText,searchDefinitions,outcomeTable}=api
const {lessons,notes,checks,recalls,corrections,units,labs,controls,labControls,rng,Phi,binomialLaw,largestGap}=api
const ids=lessons.map(l=>l.id)
const {paper,flaggedRows,relatedParts}=api
assert.deepEqual(paper.map(q=>q.code),'1a 1b 1c 1d 1e 1f 2a 2b 2c 3a 3b 3c 4a 4b 4c 5a 5b'.split(' '))
assert.deepEqual(paper.map(q=>q.marks),[4,4,4,4,4,5,7,6,7,6,8,8,7,7,8,6,5])
assert.equal(paper.reduce((n,q)=>n+q.marks,0),100)
for(const q of paper){
 for(const name of ['title','prompt','hint','method','check'])assert.ok(q[name]?.length>=10,q.code+' '+name)
 assert.ok(q.lessons.length>=1&&q.lessons.every(k=>ids.includes(k)&&relatedParts(k).includes('#exam/'+q.code)))
 assert.ok(q.steps.length>=3&&q.steps.every(s=>s.length===2&&s.every(Boolean)))
}
for(const width of [1,2,4,8]){
 const scan=Array.from({length:width},(_,i)=>flaggedRows(width+i))
 assert.ok(scan.every(col=>col.length===8&&col.filter(Boolean).length===8/width))
 for(let row=0;row<8;row++)assert.equal(scan.filter(col=>col[row]).length,1)
}
for(const name of ['hook','example','question','answer','read']){
 const values=notes.map(n=>n.start[name])
 assert.equal(new Set(values).size,lessons.length)
 assert.ok(values.every(v=>v.length>=20))
}
assert.doesNotMatch(data,/exam18\.pdf|\/Users\/|\{\{[a-z-]+\}\}/)
console.log('Verified 21 starting examples, the four-mode grid, and 17 worked exercises covering 100 marks.')
assert.deepEqual(Object.keys(guides),ids)
const references=new Set()
for(const [i,id] of ids.entries()){
 const guide=guides[id]
 assert.ok(guide.symbols.length>=3,id)
 for(const [symbol,body] of guide.symbols)assert.ok(symbol.includes('<math')&&body.length>12,id)
 for(const key of guide.terms){
  assert.ok(terms[key]?.body&&terms[key].title&&terms[key].aliases&&terms[key].category,key)
  references.add(key)
 }
 const linked=[...JSON.stringify(notes[i]).replaceAll('\\','').matchAll(/data-term="([a-z]+)"/g)]
 assert.ok(linked.length,id)
 for(const [,key] of linked)assert.ok(guide.terms.includes(key),id+' '+key)
}
assert.deepEqual(references,new Set(Object.keys(terms)))
assert.doesNotMatch(data,/\[\[[a-z]+\|/)
assert.equal(notes[0].outcomes.length,2)
assert.match(outcomeTable(notes[0]),/weight0.*weight1/)
for(const [a,b] of [['σ','sigma'],['i.i.d.','iid'],['θ','theta'],['S_n','Sn'],['\\Phi','Φ'],['Lʳ','Lr']])
 assert.equal(searchText(a),searchText(b))
for(const [query,first] of [['normal','normal'],['variance','variance'],['standard deviation','variance'],['std deviation','variance'],['Bernoulli','bernoulli'],['i.i.d.','iid'],['θ','estimator'],['chi square','chisq'],['n!','sum'],['Φ','normal'],['φ','cf']]){
 assert.equal(searchDefinitions(query).found[0],first,query)
}
const sumLookup=searchDefinitions('S_n','rates')
assert.ok(sumLookup.symbols[0][1].includes('centered draws'))
assert.ok(sumLookup.other.some(x=>x.lesson.id==='studentization'))
assert.deepEqual(ids.slice(0,6),['characteristic-functions','moments','levy','weak-law','sample-variance','clt'])
assert.equal(lessons.length,21)
assert.equal(new Set(ids).size,lessons.length)
assert.deepEqual(new Set(lessons.map(l=>l.unit)),new Set(units.map((_,i)=>i)))
assert.equal(notes.length,lessons.length)
assert.equal(checks.length,lessons.length)
assert.equal(checks.flat().length,63)
assert.equal(recalls.length,23)
function checkContext(intro,name){
 for(const label of ['goal','why','idea','connections'])assert.ok(intro[label]?.length>30,name+' '+label)
 assert.match(intro.connections,/class="lesson-ref-link"/,name)
}
assert.doesNotMatch(data,/\{\{[a-z-]+\}\}/)
const links=[...JSON.stringify([notes,recalls]).replaceAll('\\','').matchAll(/href="#lesson\/([^"]+)">Lesson (\d+)<\/a>/g)]
assert.ok(links.length>=notes.length)
for(const [,slug,num] of links)assert.equal(ids[Number(num)-1],slug)
assert.equal(notes[1].momentRows.length,4)
assert.match(notes[1].warmup[1],/Bernoulli/)
assert.equal(new Set(notes.map(note=>note.context.goal)).size,notes.length)
assert.match(app,/proofIntro\(note\.context,note\.warmup\).*<ol class="steps"/)
assert.match(app,/Worked solution .*<\/summary>.*proofIntro\(context\|\|notes\[i\].context\)/)
assert.equal(recalls.filter(row=>row[6]).length,3)
assert.equal(corrections.length,22)
assert.ok(data.startsWith(fs.readFileSync('topics.js','utf8')))
assert.doesNotMatch(data,/\$|<merror|<script|\.heic/i)
const coverage=new Set()
for(const [i,l] of lessons.entries()){
 const n=notes[i]
 checkContext(n.context,l.id)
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
for(const [i,title,q,hint,answer,term,context] of recalls){
 assert.ok(lessons[i]&&title&&q&&hint&&(answer||notes[i].steps.length))
 checkContext(answer?context:notes[i].context,title)
 if(term)assert.ok(terms[term],title)
}
for(const [pages,id,type,title,body] of corrections)assert.ok(pages&&ids.includes(id)&&type&&title&&body)
const icons=Function(read('icons.js')+';return icons')()
for(const [_,name] of (app+definitions+plan+revision).matchAll(/\bI\('([A-Za-z]+)'/g))assert.ok(icons[name],name)
const planAPI=Function(data+'\n'+plan+`
 const state={done:[],plan:{}}
 const isDone=i=>state.done.includes(lessons[i].id)
 return {state,studyDays,currentPlan,planQuiz,quizIndices,dayStatus,recordCheck,taskKey,recordPlanScore,readinessKey}
`)()
const {studyDays,currentPlan,planQuiz,quizIndices,dayStatus,recordCheck,taskKey,recordPlanScore,readinessKey,state}=planAPI
assert.deepEqual(studyDays.flatMap(day=>day.indices),lessons.map((_,i)=>i))
assert.deepEqual(studyDays.map(day=>day.indices.length),[4,4,4,3,3,3,0,0])
assert.deepEqual(studyDays.map(day=>day.minutes),[300,300,300,300,300,300,300,30])
for(const [now,date] of [['2026-12-12T12:00Z',14],['2026-12-15T04:59Z',14],['2026-12-15T05:00Z',15],['2026-12-20T10:00Z',20],['2026-12-22T18:00Z',21]])
 assert.equal(currentPlan(new Date(now)).date,date)
assert.equal(planQuiz('day-21'),null)
assert.equal(planQuiz('quick'),null)
for(const d of studyDays){
 assert.equal(dayStatus(d).done,0)
 const questions=d.tasks.find(t=>t.key==='quiz')
 if(questions){
  const day=planQuiz(questions.link.split('/')[1])
  assert.equal(day,d)
  const queue=quizIndices(d).flatMap(i=>checks[i].map(q=>({q,i})))
  assert.equal(queue.length,d.date===20?63:3*d.indices.length)
  recordPlanScore(d,queue,[queue[0]])
  if(d.indices.length)assert.ok(!state.plan[readinessKey(d.indices[0],'quiz')])
  assert.ok(state.plan[readinessKey(queue.at(-1).i,'quiz')])
  assert.equal(dayStatus(d).done,1)
 }
 for(const t of d.tasks){
  if(t.link?.startsWith('#recall/')){
   const [,num,day]=t.link.split('/')
   assert.equal(+day,d.date)
   assert.ok(d.date===20||d.indices.includes(recalls[num-1][0]))
  }
  recordCheck(taskKey(d,t),true)
 }
 state.done.push(...d.indices.map(i=>lessons[i].id))
 assert.ok(dayStatus(d).complete)
 recordCheck(taskKey(d,d.tasks[0]),false)
 assert.ok(!dayStatus(d).complete)
}
console.log('Verified the eight-day plan, Toronto date boundaries, lesson coverage, daily quizzes and checklist counts.')
for(const [_,path] of read('index.html').matchAll(/(?:href|src)="([^"#?]+)/g))assert.ok(fs.existsSync('dist/'+path),path)
for(const name of ['SS9657_Convergence_01.pdf','SS9657_Convergence_02.pdf']){
 assert.ok(app.includes(name)&&read(name).startsWith('%PDF-'))
}
assert.ok(!fs.readdirSync('dist',{recursive:true}).some(s=>/\.heic$|convergence notes/i.test(s)))
const close=(got,want)=>assert.ok(Math.abs(got-want)<1e-11,got+' vs '+want)
const cf=notes[0].cf
assert.equal(cf.facts.length,3)
assert.deepEqual(cf.turns.map(([turn])=>turn),[0,1,-1,2])
assert.match(api.cfExplanation(cf,true),/cf-angles/)
assert.match(api.cfExplanation(cf,false),/#lesson\/characteristic-functions\/three-rules/)
for(const [turn,label,explanation] of cf.turns){
 const {x,y,a,b}=api.cfCoordinates(turn),mirror=api.cfCoordinates(-turn)
 close(x,Math.cos(turn*Math.PI/2));close(y,Math.sin(turn*Math.PI/2))
 close(a,(1+x)/2);close(b,y/2)
 close(mirror.a,a);close(mirror.b,-b)
 close(Math.hypot(a,b),[1,Math.SQRT1_2,0][Math.abs(turn)])
 assert.ok(label&&explanation.includes('<math'))
 assert.doesNotMatch(api.cfDiagram(turn),/undefined|NaN|Infinity/)
}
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
console.log('Verified '+references.size+' definitions and '+Object.values(guides).flatMap(g=>g.symbols).length+' lesson notation entries.')
console.log('Verified all guided and practice proof introductions and '+links.length+' lesson links.')
