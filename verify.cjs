const fs=require('node:fs'), assert=require('node:assert/strict')
const read=f=>fs.readFileSync('dist/'+f,'utf8')
const data=read('content.js'),app=read('app.js'),definitions=read('definitions.js'),plan=read('plan.js')
const revision=read('revision.js')
const api=Function(data+'\n'+read('plots.js')+'\n'+read('labs.js')+'\n'+definitions+'\n'+revision+
 '\nfunction I(){return ""}\nreturn {lessons,notes,checks,recalls,corrections,units,controls,labs,labControls,rng,Phi,terms,guides,searchText,searchDefinitions,outcomeTable,flaggedRows,convergenceKey,modeNames,labPanel,comparisons}')()
const {comparisons,labPanel}=api
const {terms,guides,searchText,searchDefinitions,outcomeTable}=api
const {lessons,notes,checks,recalls,corrections,units,labs,controls,labControls,rng,Phi}=api
const ids=lessons.map(l=>l.id)
for(const width of [1,2,4,8]){
 const {flaggedRows}=api
 const scan=Array.from({length:width},(_,i)=>flaggedRows(width+i))
 assert.ok(scan.every(col=>col.length===8&&col.filter(Boolean).length===8/width))
 for(let row=0;row<8;row++)assert.equal(scan.filter(col=>col[row]).length,1)
}
assert.deepEqual(Object.keys(guides),ids)
assert.deepEqual(Object.keys(comparisons),ids)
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
for(const [a,b] of [['σ','sigma'],['i.i.d.','iid'],['θ','theta'],['S_n','Sn'],['\\Phi','Φ'],['Lᵣ','Lr'],['β','beta']])
 assert.equal(searchText(a),searchText(b))
for(const [query,first] of [['normal','normal'],['variance','variance'],['standard deviation','variance'],['std deviation','variance'],['Bernoulli','bernoulli'],['i.i.d.','iid'],['θ','estimator'],['chi square','chisq'],['n!','sum'],['Φ','normal'],['φ','cf']]){
 assert.equal(searchDefinitions(query).found[0],first,query)
}
const sumLookup=searchDefinitions('Y_n','rates')
assert.ok(sumLookup.symbols[0][1].includes('centered draws'))
assert.ok(sumLookup.other.some(x=>x.lesson.id==='clt'))
assert.ok(searchDefinitions('S_n','studentization').symbols.length)
for(const [q,key] of [['convergence in distribution','weak'],['convergence in law','weak'],['weak convergence','weak'],['C_X','weak'],['L_r','lr'],['bounded in probability','tight'],['d.f.','cdf'],['c.f.','cf']])
 assert.equal(searchDefinitions(q).found[0],key,q)
const displayed=JSON.stringify([lessons,notes,checks,recalls,corrections,api.convergenceKey,
 Object.values(terms).map(({title,body})=>[title,body]),Object.values(guides).map(g=>g.symbols)])
assert.doesNotMatch(displayed+app+plan+revision+read('labs.js')+read('plots.js'),
 /\bin law\b|\bweak (?:convergence|limits?)\b|distributional convergence|\btightness\b|Lʳ/i)
assert.doesNotMatch(displayed,/<mover><mo>→<\/mo><mi>d<\/mi>/)
assert.deepEqual(api.modeNames,['In probability','Almost surely','In Lᵣ','In distribution'])
assert.deepEqual(api.convergenceKey.map(([arrow])=>arrow.replace(/<[^>]*>/g,'')),['Xn→PX','Xn→a.s.X','Xn→LrX','Xn→DX'])
assert.match(notes[ids.indexOf('probability-law')].rule,/<mover><mo>→<\/mo><mi>D<\/mi>/)
assert.match(notes[ids.indexOf('probability-law')].more[0][1],/<mover><mo>=<\/mo><mi>D<\/mi>/)
assert.match(notes[ids.indexOf('moments-tails')].rule,/<mover><mo>→<\/mo><msub><mi>L<\/mi><mi>r<\/mi>/)
assert.deepEqual(ids.slice(0,6),['characteristic-functions','moments','levy','weak-law','sample-variance','clt'])
assert.equal(lessons.length,20)
assert.equal(new Set(ids).size,lessons.length)
assert.deepEqual(new Set(lessons.map(l=>l.unit)),new Set(units.map((_,i)=>i)))
assert.equal(notes.length,lessons.length)
assert.equal(checks.length,lessons.length)
assert.equal(checks.flat().length,60)
assert.equal(recalls.length,16)
function checkContext(intro,name){
 for(const label of ['goal','why','idea','connections'])assert.ok(intro[label]?.length>30,name+' '+label)
 if(!name.includes("Tower"))assert.match(intro.connections,/class="lesson-ref-link"/,name)
}
assert.doesNotMatch(data,/\{\{[a-z-]+\}\}/)
const links=[...JSON.stringify([notes,recalls]).replaceAll('\\','').matchAll(/href="#lesson\/([^"]+)">Lesson (\d+)<\/a>/g)]
assert.ok(links.length>=notes.length)
for(const [,slug,num] of links)assert.equal(ids[Number(num)-1],slug)
assert.equal(notes[1].momentRows.length,4)
assert.equal(corrections.length,20)
assert.doesNotMatch(data+revision+app+plan+read('plots.js')+read('labs.js'),/bootstrap|resampling|exam18|2018 final|past paper|justify the first derivative|stirling|dominated convergence|marcinkiewicz|second.order delta|\/Users\//i)
assert.deepEqual(notes.filter(n=>!n.steps.length).map(n=>n.key),['moments','levy','stochastic-order','berry-esseen','likelihood'])
assert.deepEqual(recalls.filter(r=>!r[4]).map(r=>r[0]),notes.flatMap((n,i)=>n.steps.length?[i]:[]))
assert.equal(recalls.at(-1)[5],'conditional')
assert.match(notes[1].focus,/first-degree Taylor/)
assert.match(notes[ids.indexOf('delta')].proof,/mean value theorem/)
assert.match(notes[ids.indexOf('slutsky')].steps[2][0],/shrinking cutoff/)
assert.match(notes[ids.indexOf('mapping')].steps[0][1],/Skorokhod/)
assert.match(notes[ids.indexOf('moments-tails')].proof,/Markov/)
assert.match(app,/lessons\.every\(\(_,j\)=>isDone\(j\)\)/)
assert.match(app,/limitlab-v1/)
assert.match(revision,/proofIntro\(note.context\)/)
assert.match(revision,/Statement only/)
assert.ok(data.startsWith(fs.readFileSync('topics.js','utf8')))
assert.doesNotMatch(data,/\$|<merror|<script|\.heic/i)
const coverage=new Set()
for(const [i,l] of lessons.entries()){
 const n=notes[i]
 assert.ok(n.proofPages,l.id)
 if(n.steps.length)checkContext(n.context,l.id)
 else assert.ok(n.focus&&!n.context,l.id)
 if(i>=6)assert.equal(n.key,l.id)
 for(const field of ['intro','concept','rule','lab','prompt','proof','trap','tryIt','takeaway'])assert.ok(n[field],l.id+' '+field)
 const panel=labPanel(i)
 assert.ok(panel.includes(n.tryIt)&&panel.includes(n.takeaway),l.id)
 assert.equal(panel.includes('id="limit-chart"'),l.id==='levy')
 const sliders=(labControls[i]||labs[l.id].controls).filter(a=>a.length>2)
 assert.ok(comparisons[l.id].length>=2)
 for(const [label,...values] of comparisons[l.id]){
  assert.ok(panel.includes(label)&&values.length<=sliders.length&&values.some(Number.isFinite),l.id)
  values.forEach((v,j)=>{
   if(v===null)return
   const [,lo,hi,step]=sliders[j],tick=(v-lo)/step
   assert.ok(v>=lo&&v<=hi&&Math.abs(tick-Math.round(tick))<1e-8,l.id+' '+label)
  })
 }
 for(const part of [...n.steps,...n.more])assert.ok(part.length===2&&part.every(Boolean),l.id)
 assert.ok(!n.steps.length||n.steps.length>=3,l.id)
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
assert.deepEqual(Array.from({length:61},(_,i)=>i+1).filter(p=>!coverage.has(p)),[16])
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
 function storeState(){}
 return {state,studyDays,currentPlan,planQuiz,quizIndices,dayStatus,recordCheck,taskKey,recordPlanScore,readinessKey,
  torontoDate,lessonDay,studyPace,planDay,schedule(today){syncStudyDays(today);return studyDays}}
`)()
const {studyDays,currentPlan,planQuiz,quizIndices,dayStatus,recordCheck,taskKey,recordPlanScore,readinessKey,state}=planAPI
assert.deepEqual(studyDays.flatMap(day=>day.indices),lessons.map((_,i)=>i))
assert.deepEqual(studyDays.map(day=>day.indices.length),[4,4,3,3,3,3,0,0])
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
  assert.equal(queue.length,d.date===20?60:3*d.indices.length)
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
const {schedule,studyPace,lessonDay,planDay,torontoDate}=planAPI
const iso=n=>'2026-12-'+n
function startPlan(done=[],plan={}){
 state.done=done.map(i=>ids[i])
 state.plan=plan
}
const sizes=days=>days.map(d=>d.indices.length)
const pending=day=>day.indices.filter(i=>!state.done.includes(ids[i]))
startPlan([0,1,2],{'2026-12-14/quiz':true,'2026-12-14/score':'11/12','2026-12-15/quiz':true,
 '2026-12-15/score':'8/12',[readinessKey(3,'notation')]:true})
assert.deepEqual(schedule(torontoDate(new Date('2026-12-15T04:59Z'))),studyDays)
const tuesday=schedule(torontoDate(new Date('2026-12-15T05:00Z')))
assert.deepEqual(sizes(tuesday),[3,4,4,3,3,3,0,0])
assert.deepEqual(planDay(15).indices,[3,4,5,6])
assert.deepEqual(planDay(14).moved,[3])
assert.equal(lessonDay(3).date,15)
assert.equal(lessonDay(7).date,16)
assert.equal(studyPace(iso(15)).tone,'warning')
assert.match(studyPace(iso(15)).title,/1 lesson carried over/)
assert.deepEqual(quizIndices(planQuiz('day-14')),[0,1,2,3])
assert.equal(dayStatus(planDay(14)).done,4)
assert.deepEqual(quizIndices(planQuiz('day-15')),[3,4,5,6])
assert.equal(dayStatus(planDay(15)).done,0)
const tueQueue=quizIndices(planDay(15)).flatMap(i=>checks[i].map(q=>({q,i})))
recordPlanScore(planDay(15),tueQueue,[])
assert.equal(state.plan[taskKey(planDay(15),{key:'score'})],'12/12')
assert.equal(state.plan['2026-12-15/score'],'8/12')
assert.ok(state.plan[readinessKey(3,'quiz')]&&state.plan[readinessKey(3,'notation')])
state.done.push(ids[3],ids[4])
state.plan=JSON.parse(JSON.stringify(state.plan))
assert.deepEqual(schedule(iso(15)),tuesday)
assert.equal(dayStatus(planDay(15)).done,3)
assert.equal(studyPace(iso(15)).title.includes('carried over'),false)
const wednesday=schedule(iso(16))
assert.deepEqual(planDay(16).indices,[5,6,7,8])
assert.deepEqual(quizIndices(planQuiz('day-15')),[3,4,5,6])
assert.equal(lessonDay(3).date,15)
assert.equal(planDay(16).minutes,330)
assert.deepEqual(schedule(iso(16)),wednesday)
state.done=state.done.filter(id=>id!==ids[1])
schedule(iso(16))
assert.equal(lessonDay(1).date,16)
assert.equal(planDay(16).indices[0],1)
startPlan([0,1,2,3])
assert.deepEqual(schedule(iso(15)),studyDays)
assert.equal(studyPace(iso(15)).tone,'ok')
startPlan([0,1,2])
schedule(iso(16))
assert.deepEqual(pending(planDay(20)),[19])
assert.match(studyPace(iso(16)).title,/Sunday catch-up/)
state.done=ids.slice(0,8)
schedule(iso(17))
assert.deepEqual([17,18,19,20].map(d=>pending(planDay(d)).length),[4,4,4,0])
assert.equal(planDay(20).minutes,300)
assert.equal(lessonDay(7).date,17)
assert.equal(studyPace(iso(17)).tone,'warning')
startPlan([0],{schedule:{rows:[['obsolete-lesson']]}})
assert.equal(schedule(iso(15))[0].indices[0],0)
assert.equal(lessonDay(1).date,15)
startPlan()
assert.deepEqual(sizes(schedule(iso(15))),[0,4,4,4,4,4,0,0])
assert.deepEqual(sizes(schedule(iso(16))),[0,0,4,4,4,4,4,0])
assert.equal(studyPace(iso(16)).tone,'danger')
assert.equal(quizIndices(planDay(20)).length,20)
assert.deepEqual(sizes(schedule(iso(17))),[0,0,0,5,5,5,5,0])
assert.match(studyPace(iso(17)).title,/5 lessons a day/)
assert.equal(schedule(iso(20))[6].indices.length,20)
assert.match(studyPace(iso(20)).title,/Last study day/)
assert.match(studyPace(iso(20)).detail,/difficult/)
assert.deepEqual(schedule(iso(21))[7],studyDays[7])
assert.match(studyPace(iso(21)).detail,/exam is today/)
assert.match(studyPace(iso(22)).detail,/passed/)
state.done=ids.slice()
assert.equal(studyPace(iso(20)).title,'All lessons complete')
// Check nonconsecutive completions, skipped days, an unchanged daily target on
// reload, and lesson-specific practice across the whole range of workloads.
for(let d=14;d<=20;d++)for(let done=0;done<=ids.length;done++){
 const completed=ids.map((_,i)=>i*7%ids.length).slice(0,done)
 startPlan(completed)
 const days=schedule(iso(d))
 const all=days.flatMap(day=>day.indices)
 assert.deepEqual(all.slice().sort((a,b)=>a-b),ids.map((_,i)=>i))
 assert.deepEqual(days.filter(day=>day.date<d||day.date===21).flatMap(pending),[])
 assert.deepEqual(days.flatMap(pending),ids.map((_,i)=>i).filter(i=>!completed.includes(i)))
 assert.deepEqual(schedule(iso(d)),days)
 for(const day of days.slice(0,6)){
  const quiz=day.tasks.find(t=>t.key==='quiz')
  assert.equal(quiz.action,3*quizIndices(day).length+' questions')
  if(!day.indices.length)continue
  const [,num,date]=day.tasks.find(t=>t.key==='proof').link.split('/')
  if(date==='proof')assert.ok(day.indices.includes(ids.indexOf(num))||day.moved?.length)
  else{
   assert.equal(+date,day.date)
   assert.ok(quizIndices(day).includes(recalls[num-1][0]))
  }
 }
}
console.log('Verified rollover, catch-up warnings, Sunday review, quiz histories and 147 date/completion combinations.')
for(const [_,path] of read('index.html').matchAll(/(?:href|src)="([^"#?]+)/g))assert.ok(fs.existsSync('dist/'+path),path)
assert.ok(!fs.readdirSync('dist',{recursive:true}).some(s=>/\.(heic|pdf)$|convergence notes/i.test(s)))
const close=(got,want)=>assert.ok(Math.abs(got-want)<1e-11,got+' vs '+want)
for(const [z,p] of [[0,.5],[1,.841344746068543],[2,.977249868051821],[4,.999968328758167]]){
 close(Phi(z),p);close(Phi(-z),1-p)
}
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
 const presets=comparisons[id].map(([, ...values])=>defaults.map((value,j)=>values[j]??value))
 for(const v of [defaults,...corners,...presets]){
  let output=''
  lab.draw({v,chart,c,main:'#abcdef',sec:'#cdefab',soft:'#aabbcc',bg:'#ffffff',sample,say:s=>output=s})
  assert.ok(output&&!/undefined|NaN|Infinity/.test(output),id+' '+output)
  draws++
 }
}
console.log('Verified 20 lecture lessons, 60 questions, 16 proof prompts, 20 note checks, assets and '+draws+' chart cases.')
console.log('Verified '+references.size+' definitions and '+Object.values(guides).flatMap(g=>g.symbols).length+' lesson notation entries.')
console.log('Verified all guided and practice proof introductions and '+links.length+' lesson links.')
