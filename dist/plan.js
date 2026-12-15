// The exam is in Toronto. A dated route stays on that day's checklist even on a later visit.
const planDate = new Intl.DateTimeFormat('en-CA', {
 timeZone:'America/Toronto', year:'numeric', month:'2-digit', day:'2-digit'
})
function torontoDate(now=new Date()){
 const parts=Object.fromEntries(planDate.formatToParts(now).map(p=>[p.type,p.value]))
 return [parts.year,parts.month,parts.day].join('-')
}
function planDay(day){
 return studyDays.find(d=>String(d.date)===String(day))
}
function currentPlan(now=new Date()){
 const date=torontoDate(now)
 return studyDays.find(d=>d.iso>=date)||studyDays.at(-1)
}
const examWeek=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday','Monday']
const selfChecks=[
 ['notation','Define every variable and symbol.'],
 ['intuition','Explain the idea in my own words.'],
 ['theorem','State the result and its assumptions from memory.'],
 ['proof','Reproduce the proof without notes.'],
 ['limits','Explain the exam reminder in this lesson.'],
 ['quiz','Answer all three lesson questions correctly.']
]
function dayInfo(date,label,indices,tasks){
 return {date,iso:'2026-12-'+date,weekday:examWeek[date-14],label,indices,tasks,
  minutes:tasks.reduce((sum,t)=>sum+t.minutes,0)+(indices.length?90:0)}
}
function proofNumber(id){
 return recalls.findIndex(row=>lessons[row[0]].id===id)+1
}
function studyDay(date,first,last,recall,proof,id){
 const prompt=proofNumber(id)
 const indices=Array.from({length:last-first+1},(_,k)=>first-1+k)
 return dayInfo(date,'Lessons '+first+'–'+last,indices,[
  {key:'recall',minutes:30,title:'Recall from memory',detail:recall},
  {key:'proof',minutes:90,title:'Write proofs on paper',detail:proof,link:'#recall/'+prompt+'/'+date,action:'Proof prompt'},
  {key:'quiz',minutes:45,title:'Take the daily quiz',detail:'Try all three questions for each lesson. Rework any mistakes.',link:'#quiz/day-'+date,action:indices.length*3+' questions'},
  {key:'other',minutes:45,title:'Review the lecture notes',detail:'Use the photo references to check your assumptions and revise any mistakes.'}
 ])
}
const studyDays=[
 studyDay(14,1,4,'Write down the definitions of expectation, variance and independence. Give a Bernoulli example.',
  'Derive the weak law using characteristic functions. Where do you use the finite first moment?','weak-law'),
 studyDay(15,5,8,'Reconstruct the weak law proof. State exactly what Lévy’s continuity theorem requires.',
  'Derive the central limit theorem with characteristic functions. Explain the square-root scaling.','clt'),
 studyDay(16,9,11,'State the central limit theorem and explain the difference between little-o and big-O in probability.',
  'Prove that convergence in probability implies convergence in distribution. Test the converse with a counterexample.','probability-law'),
 studyDay(17,12,14,'Draw the implications between convergence in probability, in distribution and in mean square. Give a failed converse.',
  'Prove both Borel–Cantelli lemmas and identify where independence enters.','borel-cantelli'),
 studyDay(18,15,17,'Write the tail-event criterion for almost sure convergence. State both Borel–Cantelli lemmas.',
  'Prove Slutsky’s theorem, then use it to explain why replacing a scale by a consistent estimate works.','slutsky'),
 studyDay(19,18,20,'Derive the delta method with the mean value theorem. Why does the intermediate slope converge?',
  'Rebuild the strong law proof, from truncation through the subsequence argument to the full sequence.','subsequences'),
 dayInfo(20,'Final review',[],[
  {key:'mock',minutes:90,title:'Sit a timed mock exam',detail:'Set a timer. Without notes, prove the weak law and the CLT, give two counterexamples to reversed convergence implications and solve a delta method problem.'},
  {key:'proof',minutes:45,title:'Check your proofs',detail:'Compare each proof with the worked steps. Rewrite any missing assumptions.',link:'#recall/'+proofNumber('weak-law')+'/20',action:'Proof practice'},
  {key:'quiz',minutes:75,title:'Take the mixed review',detail:'Cover all '+lessons.length+' lessons and retry the questions you miss.',link:'#quiz/day-20',action:checks.flat().length+' questions'},
  {key:'weak',minutes:45,title:'Revisit weak spots',detail:'Redo your hardest questions and explain the solutions out loud.',link:'#saved',action:'Saved lessons'},
  {key:'other',minutes:45,title:'Review the lecture notes',detail:'Review the lecture corrections and check the assumptions of each theorem.'}
 ]),
 dayInfo(21,'Exam day',[],[
  {key:'formulas',minutes:15,title:'Skim the formula sheet',detail:'Recall the assumptions for each result before reading them.',link:'#formulas',action:'Formula sheet'},
  {key:'recall',minutes:15,title:'Recall the main implications',detail:'Sketch the convergence diagram and one counterexample. Finish with familiar material.'}
 ])
]
const planLink=d=>'#plan/'+d.date
const lessonDay=i=>studyDays.find(d=>d.indices.includes(i))
const taskKey=(d,t)=>d.iso+'/'+t.key
const readinessKey=(i,key)=>'ready/'+lessons[i].id+'/'+key
function recordCheck(key,checked){
 if(checked)state.plan[key]=true
 else delete state.plan[key]
}
function dayStatus(d){
 const done=d.indices.filter(isDone).length+d.tasks.filter(t=>state.plan[taskKey(d,t)]).length
 const total=d.indices.length+d.tasks.length
 return {done,total,complete:done===total}
}
function planQuiz(type){
 const day=planDay(/^day-(\d+)$/.exec(type)?.[1])
 return day?.tasks.some(t=>t.key==='quiz')?day:null
}
function quizIndices(day){
 return day.indices.length?day.indices:lessons.map((_,i)=>i)
}
function recordPlanScore(day,queue,missed){
 state.plan[day.iso+'/score']=(queue.length-missed.length)+'/'+queue.length
 recordCheck(day.iso+'/quiz',true)
 for(const i of quizIndices(day)){
  if(!missed.some(item=>item.i===i))recordCheck(readinessKey(i,'quiz'),true)
 }
}
function checkBox(key,label,checked){
 return '<input type="checkbox" aria-label="'+label+'" data-plan-key="'+key+'"'+(checked?' checked':'')+'>'
}
function readiness(i){
 const count=selfChecks.filter(([key])=>state.plan[readinessKey(i,key)]).length
 return '<details class="readiness" data-lesson="'+i+'"><summary aria-label="Self-check for '+lessons[i].name+'">Self-check <span>'+count+'/6</span>'+I('ChevronDown')+'</summary><div>'+
 selfChecks.map(([key,text])=>{
  if(key==='proof'&&!notes[i].steps.length)text='Explain how the class uses this result.'
  const id=readinessKey(i,key)
  return '<label>'+checkBox(id,text,state.plan[id])+text+'</label>'
 }).join('')+'<p>Use these checks to decide when to mark the lesson complete.</p></div></details>'
}
function taskRow(day,t){
 const key=taskKey(day,t),score=t.key==='quiz'?state.plan[day.iso+'/score']:null
 return '<div class="task-line"><label>'+checkBox(key,t.title,state.plan[key])+
 '<span><strong>'+t.title+'</strong><small>'+t.detail+'</small></span></label><span class="duration">'+t.minutes+' min</span>'+
 (t.link?'<div class="task-links"><a class="textbtn" href="'+t.link+'">'+I(t.key==='quiz'?'ListChecks':t.key==='proof'?'PencilLine':'BookOpen')+t.action+'</a>'+
 (score?'<span>Last score '+score+'</span>':'')+'</div>':'')+'</div>'
}
function planLesson(i){
 const l=lessons[i]
 return '<div class="assigned toned" style="'+cssTone(l)+'"><div class="assigned-link">'+
 checkBox('lesson/'+i,'Complete '+l.name,isDone(i))+
 '<a href="'+linkTo(i)+'"><span>'+nLabel(i)+'</span>'+l.name+'</a></div>'+readiness(i)+'</div>'
}
function dayPicker(day,selected,today){
 const {done,total,complete}=dayStatus(day)
 const label=day.label.replace('Lessons ','<span class="date-prefix">Lessons </span>').replace('Final ','<span class="date-prefix">Final </span>')
 return '<a class="week-date" href="'+planLink(day)+'"'+(day===selected?' aria-current="page"':'')+
 ' aria-label="'+day.weekday+', December '+day.date+', '+(day.iso===today?'today, ':'')+day.label+', '+done+' of '+total+' tasks complete">'+
 '<span class="calendar-day">'+day.weekday.slice(0,3)+' <b>'+day.date+'</b></span>'+
 '<span class="day-topic">'+label+
 (day.iso===today?'<em>Today</em>':'')+'</span>'+
 '<span class="day-total">'+(complete?I('CircleCheck'):done+'/'+total)+'</span>'+
 '<span class="day-track"><i style="width:'+100*done/total+'%"></i></span></a>'
}
function weekProgress(){
 const complete=studyDays.slice(0,7).filter(d=>dayStatus(d).complete).length
 return '<div class="week-progress"><strong>'+lessons.filter((_,i)=>isDone(i)).length+' of '+lessons.length+' lessons</strong>'+
 '<span>'+complete+' of 7 study days complete</span></div>'
}
function dayMeter(d){
 const {done,total,complete}=dayStatus(d)
 return '<div class="day-meter'+(complete?' finished':'')+'" role="status">'+
 '<span>'+(complete?I('CircleCheck')+' Checklist complete':done+' of '+total+' tasks complete')+'</span>'+
 '<progress aria-label="Daily checklist" max="'+total+'" value="'+done+'"></progress></div>'
}
function planSummary(){
 const d=currentPlan(),{done,total}=dayStatus(d),today=torontoDate()
 const when=d.iso===today?'Today':today<d.iso?'Up next':'Study plan'
 return '<a class="plan-preview" href="#plan">'+I('CalendarDays')+
 '<span><b>'+when+' · '+d.weekday.slice(0,3)+', Dec '+d.date+'</b><span>'+d.label+' · '+done+'/'+total+' tasks</span></span>'+
 '<strong>Study plan '+I('ChevronDown')+'</strong></a>'
}
function studyPlan(arg){
 const today=torontoDate(),d=planDay(arg)||currentPlan()
 const review=d.date===20,exam=d.date===21,next=planDay(d.date+1)
 const time=d.minutes%60===0?d.minutes/60+' hours':d.minutes+' min'
 const list=d.indices.length?taskRow(d,d.tasks[0])+
  '<section class="assigned-block"><div class="between"><h3>'+d.label+'</h3><span class="duration">90 min</span></div>'+
  d.indices.map(planLesson).join('')+'</section>'+d.tasks.slice(1).map(t=>taskRow(d,t)).join(''):d.tasks.map(t=>taskRow(d,t)).join('')
 main.innerHTML='<div class="frame planner"><div class="plan-heading between"><div><div class="tag">SS 9657 · Dec 14–21, 2026</div><h1>Study plan</h1></div>'+weekProgress()+'</div>'+
 '<div class="plan-layout"><aside class="week-picker" aria-label="Exam schedule">'+studyDays.map(day=>dayPicker(day,d,today)).join('')+'</aside>'+
 '<section class="day-panel" aria-label="Daily checklist"><div class="day-heading"><div class="between"><h2>'+d.weekday+', Dec '+d.date+'</h2><span>'+I('Clock')+time+'</span></div>'+
 '<p>'+(exam?'Exam morning. Keep this review light.':review?'Final review. Set aside your notes for the mock exam.':'Open each lesson and try its visualization. Checking off a lesson updates your study path.')+'</p>'+dayMeter(d)+'</div>'+
 list+'<div class="day-footer"><span>Progress stays in this browser.</span>'+
 (next?'<a class="btn slim" href="'+planLink(next)+'">Next day · Dec '+next.date+'</a>':'<a class="btn slim" href="#home">Overview</a>')+'</div></section></div></div>'
}
function planReturn(d){
 return '<a class="textbtn plan-return" href="'+planLink(d)+'">'+I('CalendarDays')+'Study plan · Dec '+d.date+'</a>'
}
// Only advance the default plan. Keep explicitly chosen dates and active exercises in place.
function watchPlanDate(){
 let previous=torontoDate()
 function refresh(){
  if(document.hidden)return
  const today=torontoDate()
  if(today===previous)return
  previous=today
  const summary=$('.plan-preview'),picker=$('.week-picker')
  if(summary)summary.outerHTML=planSummary()
  if(!picker)return
  const selected=planDay(location.hash.split('/')[1])
  if(!selected)return studyPlan()
  picker.innerHTML=studyDays.map(day=>dayPicker(day,selected,today)).join('')
 }
 setInterval(refresh,60000)
 document.addEventListener('visibilitychange',refresh)
}
function onPlanChange(input){
 const key=input.dataset.planKey
 if(key.startsWith('lesson/'))setLessonDone(+key.split('/')[1],input.checked)
 else recordCheck(key,input.checked)
 storeState()
 const details=input.closest('.readiness')
 if(details){
  $('summary span',details).textContent=$$('input:checked',details).length+'/6'
  return
 }
 const active=$('.week-date[aria-current]')
 const day=planDay(active.hash.split('/')[1])
 $('.day-meter').outerHTML=dayMeter(day)
 $('.week-progress').outerHTML=weekProgress()
 active.outerHTML=dayPicker(day,day,torontoDate())
}
