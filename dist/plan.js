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
const originalDays=[
 studyDay(14,1,4,'Write down the definitions of expectation, variance and independence. Give a Bernoulli example.',
  'Derive the weak law using characteristic functions. Where do you use the finite first moment?','weak-law'),
 studyDay(15,5,8,'Reconstruct the weak law proof. State exactly what the continuity theorem requires.',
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
// A day keeps its lesson list while the student ticks boxes. Replan only at
// Toronto midnight or when a previously finished, overdue lesson is reopened.
let studyDays=originalDays
const reviewIndex=originalDays.findIndex(d=>d.date===20)
const dailyLimit=Math.max(...originalDays.map(d=>d.indices.length))
const initialRows=originalDays.map(d=>d.indices.map(i=>lessons[i].id))
const lessonIndex=new Map(lessons.map((l,i)=>[l.id,i]))
const lessonCount=n=>n+(n===1?' lesson':' lessons')
function lessonLabel(indices){
 if(!indices.length)return 'Review'
 if(indices.length===1)return 'Lesson '+(indices[0]+1)
 return indices.at(-1)-indices[0]===indices.length-1
  ?'Lessons '+(indices[0]+1)+'–'+(indices.at(-1)+1):lessonCount(indices.length)
}
function assignedSlots(rows){
 // Earlier rows remain available for the original day's practice and scores.
 const owner=new Map()
 rows.forEach((ids,slot)=>ids.forEach(id=>owner.set(id,slot)))
 return owner
}
function nextSchedule(today,previous){
 // The last scheduling day is Sunday. Never put new lessons on exam morning.
 const start=originalDays.slice(0,reviewIndex).filter(d=>d.iso<today).length
 const rows=previous?.rows||initialRows,owner=assignedSlots(rows)
 const pending=lessons.filter((_,i)=>!isDone(i))
 const overdue=pending.filter(l=>owner.get(l.id)<start)
 if(!overdue.length&&(!previous||previous.start===start||!rows[reviewIndex].length))return previous
 const slots=reviewIndex-start
 // Keep Sunday for the mock exam wherever possible. Schedule only the
 // overflow there, then even out all remaining days if four a day won't fit.
 const count=pending.length
 const sunday=Math.min(Math.max(0,count-dailyLimit*slots),Math.floor(count/(slots+1)))
 const revised=rows.map((row,j)=>j<start?row.slice():row.filter(id=>isDone(lessonIndex.get(id))))
 const queue=overdue.concat(pending.filter(l=>owner.get(l.id)>=start))
 let left=count-sunday
 for(let j=start;j<=reviewIndex;j++){
  const n=j===reviewIndex?sunday:Math.ceil(left/(reviewIndex-j))
  revised[j].push(...queue.splice(0,n).map(l=>l.id))
  revised[j].sort((a,b)=>lessonIndex.get(a)-lessonIndex.get(b))
  left-=n
 }
 return {start,rows:revised}
}
function scheduledDays(schedule){
 if(!schedule)return originalDays
 const {rows}=schedule,owner=assignedSlots(rows)
 return originalDays.map((base,j)=>{
  if(j>reviewIndex)return base
  const roster=rows[j].map(id=>lessonIndex.get(id))
  const indices=roster.filter(i=>owner.get(lessons[i].id)===j)
  const moved=roster.filter(i=>!indices.includes(i))
  const review=j===reviewIndex
  const label=review?(indices.length?'Catch-up & review':base.label):lessonLabel(roster)
  // A lighter day with no assigned lessons can still revisit its original topics.
  const topics=roster.length?roster:base.indices
  const changed=!review&&topics.join()!==base.indices.join()
  const tasks=base.tasks.map(t=>({...t}))
  if(changed){
   const [recall,proof,quiz]=tasks
   const matching=originalDays.find(d=>d.indices.join()===topics.join())
   recall.detail='State the main result of “'+lessons[topics[0]].name+'” from memory. Which assumptions does it need?'
   const i=topics.find(k=>notes[k].steps.length)
   if(matching){
    recall.detail=matching.tasks[0].detail
    proof.detail=matching.tasks[1].detail
    proof.link=matching.tasks[1].link.replace(/\/\d+$/,'/'+base.date)
   }else if(i!==undefined){
    proof.detail=notes[i].proof+'. Write the steps from memory, then check your argument.'
    proof.link='#recall/'+proofNumber(lessons[i].id)+'/'+base.date
   }else{
    proof.title='Review the statements'
    proof.detail='State each result and its assumptions. Explain when you can apply it.'
    proof.link='#lesson/'+lessons[topics[0]].id+'/proof'
    proof.action='Class statement'
   }
   quiz.action=topics.length*3+' questions'
  }
  // Keep the original practice budget. Allow about 30 min per extra lesson.
  const lessonMinutes=indices.length?(review?0:90)+30*Math.max(0,indices.length-(review?0:base.indices.length)):0
  const minutes=lessonMinutes+tasks.reduce((total,t)=>total+t.minutes,0)
  return {...base,label,indices,moved,topics,tasks,lessonMinutes,minutes,scope:changed?'/'+topics.map(i=>lessons[i].id).join('+'):''}
 })
}
function syncStudyDays(today=torontoDate()){
 const previous=state.plan.schedule
 // Older plans have only checklist keys. If the syllabus changes later,
 // rebuild the dates from the current roster and keep the saved lesson IDs.
 const rows=previous?.rows
 const valid=Array.isArray(rows)&&rows.length===originalDays.length&&!rows.at(-1)?.length&&
  rows.every(row=>Array.isArray(row)&&row.every(id=>lessonIndex.has(id)))&&assignedSlots(rows).size===lessons.length
 const schedule=nextSchedule(today,valid?previous:undefined)
 studyDays=scheduledDays(schedule)
 if(schedule!==previous){
  if(schedule)state.plan.schedule=schedule
  else delete state.plan.schedule
  storeState()
 }
}
const planLink=d=>'#plan/'+d.date
const lessonDay=i=>studyDays.find(d=>d.indices.includes(i))
// Previous quizzes keep their own scores even if the same date changes topics.
const taskKey=(d,t)=>d.iso+'/'+t.key+(['quiz','score','proof','recall'].includes(t.key)&&d.scope?d.scope:'')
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
 return day.date===20?lessons.map((_,i)=>i):day.topics||day.indices
}
function recordPlanScore(day,queue,missed){
 state.plan[taskKey(day,{key:'score'})]=(queue.length-missed.length)+'/'+queue.length
 recordCheck(taskKey(day,{key:'quiz'}),true)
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
 const key=taskKey(day,t),score=t.key==='quiz'?state.plan[taskKey(day,{key:'score'})]:null
 return '<div class="task-line"><label>'+checkBox(key,t.title,state.plan[key])+
 '<span><strong>'+t.title+'</strong><small>'+t.detail+'</small></span></label><span class="duration">'+t.minutes+' min</span>'+
 (t.link?'<div class="task-links"><a class="textbtn" href="'+t.link+'">'+I(t.key==='quiz'?'ListChecks':t.key==='proof'?'PencilLine':'BookOpen')+t.action+'</a>'+
 (score?'<span>Last score '+score+'</span>':'')+'</div>':'')+'</div>'
}
function movedFrom(i){
 return studyDays.findLast(day=>day.moved?.includes(i))
}
function planLesson(i){
 const l=lessons[i],from=movedFrom(i)
 return '<div class="assigned toned" style="'+cssTone(l)+'"><div class="assigned-link">'+
 checkBox('lesson/'+i,'Complete '+l.name,isDone(i))+
 '<a href="'+linkTo(i)+'"><span>'+nLabel(i)+'</span><span class="assigned-title">'+l.name+
 (from?'<small>From Dec '+from.date+'</small>':'')+'</span></a></div>'+readiness(i)+'</div>'
}
function dayPicker(day,selected,today){
 const {done,total,complete}=dayStatus(day)
 const caption=day.moved?.length?(day.indices.length?lessonLabel(day.indices):day.moved.length+' moved'):day.label
 const label=caption.replace('Lessons ','<span class="date-prefix">Lessons </span>').replace('Final ','<span class="date-prefix">Final </span>')
 return '<a class="week-date" href="'+planLink(day)+'"'+(day===selected?' aria-current="page"':'')+
 ' aria-label="'+day.weekday+', December '+day.date+', '+(day.iso===today?'today, ':'')+caption+', '+done+' of '+total+' tasks complete">'+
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
function durationText(minutes){
 if(minutes<60)return minutes+' min'
 return Math.floor(minutes/60)+' h'+(minutes%60?' '+minutes%60+' min':'')
}
function studyPace(today=torontoDate()){
 const remaining=lessons.filter((_,i)=>!isDone(i)).length
 const review=studyDays[reviewIndex],exam=studyDays.at(-1)
 const open=d=>d.indices.filter(i=>!isDone(i)).length
 const warning=(title,detail,severe=false)=>({tone:severe?'danger':'warning',title,detail})
 if(!remaining)return {tone:'ok',title:'All lessons complete',detail:'Use the remaining practice time for proof recall and mixed questions.'}
 if(today>=exam.iso)return warning(lessonCount(remaining)+' unfinished',today===exam.iso?
  'The exam is today. Prioritize the formula sheet and familiar proofs.':'The Dec 21 exam date has passed. Your checklists are still available.',true)
 const sessions=studyDays.slice(0,reviewIndex+1).filter(d=>d.iso>=today)
 const current=sessions[0],goal=open(current),overflow=open(review)
 const carried=lessons.filter((_,i)=>!isDone(i)&&movedFrom(i)).length
 const target=goal?'Finish '+lessonCount(goal)+(today<current.iso?' on Dec '+current.date:' today')+'.':'Today’s lessons are complete.'
 const groups=sessions.filter(d=>open(d)>0)
 const days=groups.length
 const workload=lessonCount(remaining)+' left across '+days+' study '+(days===1?'day':'days')+'. '
 if(today===review.iso){
  const estimate='Allow about '+durationText(30*remaining)+' for lessons before final review. '
  return warning('Last study day · '+lessonCount(remaining)+' left',estimate+
   (remaining>dailyLimit?'Finishing everything may be difficult. Prioritize theorem assumptions and the proofs you find hardest.':
    'Finish these first and leave time for the mixed quiz.'),true)
 }
 if(overflow){
  const peak=Math.max(...groups.map(open))
  const title=peak>dailyLimit?'High workload · up to '+peak+' lessons a day':'At risk · Sunday catch-up needed'
  return warning(title,workload+target+' Sunday has '+lessonCount(overflow)+' alongside final review.'+
   (peak>dailyLimit?' This exceeds the usual 3–4 per day and may be hard to finish before the exam.':''),true)
 }
 if(carried)return warning('Behind schedule · '+lessonCount(carried)+' carried over',
  workload+target+' Sunday stays free for final review if you follow this pace.')
 if(groups.some(d=>open(d)>originalDays[d.date-14].indices.length))
  return warning('Catch-up pace · up to '+Math.max(...groups.map(open))+' lessons a day',
   workload+target+' Keep this pace to finish by Saturday.')
 return {tone:'ok',title:'On track for Saturday',detail:target+' Sunday is reserved for final review.'}
}
function paceBanner(today,day){
 const pace=studyPace(today)
 return '<div class="pace '+pace.tone+'" role="status" aria-atomic="true">'+
 I(pace.tone==='ok'?'CircleCheck':'AlertTriangle')+'<div><strong>'+pace.title+'</strong><p>'+pace.detail+'</p></div>'+
 (day.iso!==today&&studyDays.some(d=>d.iso===today)?'<a class="textbtn" href="#plan">View today</a>':'')+'</div>'
}
function planSummary(){
 const d=currentPlan(),{done,total}=dayStatus(d),today=torontoDate()
 const pace=studyPace(today)
 const when=d.iso===today?'Today':today<d.iso?'Up next':'Study plan'
 const warning=pace.tone!=='ok'
 return '<a class="plan-preview '+pace.tone+'" href="#plan">'+I(warning?'AlertTriangle':'CalendarDays')+
 '<span><b>'+when+' · '+d.weekday.slice(0,3)+', Dec '+d.date+'</b><span>'+d.label+' · '+done+'/'+total+' tasks</span>'+
 (warning?'<em>'+pace.title+'</em>':'')+'</span>'+
 '<strong>Study plan '+I('ChevronDown')+'</strong></a>'
}
function movedLinks(d){
 if(!d.moved?.length)return ''
 const destinations=studyDays.filter(day=>day.indices.some(i=>d.moved.includes(i)))
 return '<div class="moved">'+destinations.map(day=>{
  const list=d.moved.filter(i=>day.indices.includes(i))
  return '<a class="textbtn" href="'+planLink(day)+'">'+lessonLabel(list)+' moved to Dec '+day.date+'</a>'
 }).join('')+'</div>'
}
function studyPlan(arg){
 const today=torontoDate(),d=planDay(arg)||currentPlan()
 const review=d.date===20,exam=d.date===21,next=planDay(d.date+1)
 const time=durationText(d.minutes)
 const block=d.indices.length?'<section class="assigned-block"><div class="between"><h3>'+lessonLabel(d.indices)+'</h3><span class="duration">'+durationText(d.lessonMinutes||90)+'</span></div>'+
  d.indices.map(planLesson).join('')+'</section>':''
 const rows=d.tasks.map(t=>taskRow(d,t))
 rows.splice(review?0:1,0,block)
 const intro=exam?'Exam morning. Keep this review light.':review?'Final review. Set aside your notes for the mock exam.':
  d.moved?.length?'Unfinished lessons moved forward. This day’s quiz still covers its original topics.':
  'At midnight in Toronto, unfinished lessons move forward and the remaining days rebalance. Use the lesson checkbox or Mark complete.'
 main.innerHTML='<div class="frame planner"><div class="plan-heading between"><div><div class="tag">SS 9657 · Dec 14–21, 2026</div><h1>Study plan</h1></div>'+weekProgress()+'</div>'+
 paceBanner(today,d)+
 '<div class="plan-layout"><aside class="week-picker" aria-label="Exam schedule">'+studyDays.map(day=>dayPicker(day,d,today)).join('')+'</aside>'+
 '<section class="day-panel" aria-label="Daily checklist"><div class="day-heading"><div class="between"><h2>'+d.weekday+', Dec '+d.date+'</h2><span>'+I('Clock')+time+'</span></div>'+
 '<p>'+intro+'</p>'+movedLinks(d)+dayMeter(d)+'</div>'+
 rows.join('')+'<div class="day-footer"><span>Progress stays in this browser.</span>'+
 (next?'<a class="btn slim" href="'+planLink(next)+'">Next day · Dec '+next.date+'</a>':'<a class="btn slim" href="#home">Overview</a>')+'</div></section></div></div>'
}
function planReturn(d){
 return '<a class="textbtn plan-return" href="'+planLink(d)+'">'+I('CalendarDays')+'Study plan · Dec '+d.date+'</a>'
}
function refreshLessonLink(){
 const section=$('.lesson-plan')
 if(!section)return
 const i=+$('.readiness',section).dataset.lesson
 $('.plan-return',section).outerHTML=planReturn(lessonDay(i))
}
// Rebuild the schedule without interrupting an active quiz, lesson or proof.
function watchPlanDate(){
 let previous=torontoDate()
 syncStudyDays(previous)
 let changed=false
 function refresh(){
  if(document.hidden)return
  const today=torontoDate()
  if(today===previous&&!changed)return
  previous=today
  syncStudyDays(today)
  const summary=$('.plan-preview'),picker=$('.week-picker')
  if(summary&&changed)render(false)
  else if(summary)summary.outerHTML=planSummary()
  if(picker)studyPlan(location.hash.split('/')[1])
  refreshLessonLink()
  if(changed&&$('.lesson-plan')){
   const i=+$('.lesson-plan .readiness').dataset.lesson
   updateLessonProgress(i)
   const details=$('.lesson-plan .readiness'),open=details.open
   details.outerHTML=readiness(i)
   $('.lesson-plan .readiness').open=open
  }
  changed=false
 }
 setInterval(refresh,60000)
 document.addEventListener('visibilitychange',refresh)
 // A student may keep the checklist open while working through another tab.
 window.addEventListener('storage',event=>{
  if(event.key!=='limitlab-v1'||!event.newValue)return
  const latest=read()
  if(!latest.plan||!Array.isArray(latest.done))return
  if(JSON.stringify([state.done,state.plan])!==JSON.stringify([latest.done,latest.plan]))changed=true
  Object.assign(state,latest)
  refresh()
 })
}
function onPlanChange(input){
 const key=input.dataset.planKey
 const before=state.plan.schedule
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
 if(before!==state.plan.schedule)return studyPlan(day.date)
 $('.day-meter').outerHTML=dayMeter(day)
 $('.week-progress').outerHTML=weekProgress()
 if(key.startsWith('lesson/'))$('.pace').outerHTML=paceBanner(torontoDate(),day)
 active.outerHTML=dayPicker(day,day,torontoDate())
}
