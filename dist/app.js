const main=$('#main'),modal=$('#modal')
const I=(name,fill=false)=>'<svg aria-hidden="true" class="ico '+name.toLowerCase()+'" viewBox="0 0 24 24" fill="'+(fill?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>'
const read=()=>{try{return JSON.parse(localStorage.getItem('limitlab-v1'))||{}}catch{return {}}}
const state={saved:[],done:[],last:null,scores:[],plan:{},...read()}
let localFail=false
function storeState(){try{localStorage.setItem('limitlab-v1',JSON.stringify(state))}catch{localFail=true;toast('Storage unavailable. Progress will last for this tab only.')}}
let alertTimer
function toast(text){const t=$('#toast');clearTimeout(alertTimer);t.textContent=text;t.classList.add('visible');alertTimer=setTimeout(()=>t.classList.remove('visible'),2200)}
function setTheme(){
 document.documentElement.classList.toggle('light')
 try{localStorage.setItem('limitlab-tone',tone()?'light':'dark')}catch{}
 $('.theme').innerHTML=I(tone()?'Moon':'Sun');$('.theme').setAttribute('aria-label','Use '+(tone()?'dark':'light')+' mode')
 redraw()
}
function header(current){
 let nav=[['home','Overview','LayoutGrid'],['plan','Study plan','CalendarDays'],['practice','Practice','Layers'],['formulas','Formula sheet','Sigma'],['saved','Saved','Bookmark']]
 $('#top').innerHTML='<div class="frame toprow"><a class="brand" href="#home"><img src="mark.svg" alt="">Limit Lab</a><nav aria-label="Study tools">'+nav.map(([route,name,icon])=>'<a href="#'+route+'" class="navlink '+(current==route?'active" aria-current="page':'')+'">'+I(icon)+name+'</a>').join('')+'</nav><div class="toptools"><span class="exam">'+I('CalendarDays')+'<span>Exam · Dec 21</span></span><button type="button" class="iconbtn theme" aria-label="Use '+(tone()?'dark':'light')+' mode">'+I(tone()?'Moon':'Sun')+'</button></div></div>'
 $('.theme').onclick=setTheme
}
const nLabel=i=>('0'+(i+1)).slice(-2)
const isDone=i=>state.done.includes(lessons[i].id)
function setLessonDone(i,done){
 const id=lessons[i].id
 if(done!==isDone(i))state.done=done?state.done.concat(id):state.done.filter(key=>key!==id)
}
main.addEventListener('change',e=>{if(e.target.matches('input[data-plan-key]'))onPlanChange(e.target)})
const saveBtn=(i)=>'<button type="button" class="iconbtn save" data-save="'+i+'" aria-label="Save '+lessons[i].name+'" aria-pressed="'+state.saved.includes(lessons[i].id)+'">'+I('Bookmark')+'</button>'
const cssTone=l=>'--dark:'+l.c+';--day:'+l.l
function progress(){let count=lessons.filter((l,i)=>isDone(i)).length;return '<div class="progress"><span>'+count+' of '+lessons.length+' complete</span><div class="pips" aria-hidden="true">'+lessons.map((l,i)=>'<i class="'+(isDone(i)?'on':'')+'"></i>').join('')+'</div></div>'}
const linkTo=i=>'#lesson/'+lessons[i].id
function card(l,i){return '<article class="lesson" style="'+cssTone(l)+'"><a href="'+linkTo(i)+'" class="lesson-link"><div class="lesson-label">Lesson '+nLabel(i)+(isDone(i)?I('CircleCheck')+' Done':'')+'</div><canvas data-art="'+i+'" aria-hidden="true" class="art"></canvas><h3>'+l.name+'</h3><div class="meta">'+I('Clock')+l.min+' min <i></i> Photos '+l.pages+'</div></a>'+saveBtn(i)+'</article>'}
let drawPage=()=>{},cleanup=()=>{},aid,heroN=42
// Reflow long display equations at a relation sign on phones. Keep native MathML.
function fitMath(root=document){
 const inline=$$('math[display=inline]',root)
 for(const m of inline)m.style.fontSize=''
 const changes=[]
 for(const m of inline){
   const parent=m.parentElement, available=parent.clientWidth-6
   if(available<60)continue
   const width=m.getBoundingClientRect().width
   if(width>available)changes.push([m,parseFloat(getComputedStyle(m).fontSize)*available/width])
 }
 for(const [m,size] of changes)m.style.fontSize=Math.max(14,size-.4)+'px'

 for(const box of $$('.eq',root)){
   if(!box.clientWidth)continue
   if(box.original)box.replaceChildren(box.original)
   const expr=box.firstElementChild
   const width=box.clientWidth-2*parseFloat(getComputedStyle(box).paddingLeft)-1
   const shrink=m=>{
     m.style.fontSize=''
     const px=parseFloat(getComputedStyle(m).fontSize)
     const ratio=width/m.getBoundingClientRect().width
     if(ratio<1)m.style.fontSize=Math.max(15,px*ratio-.2)+'px'
   }
   shrink(expr)
   if(expr.getBoundingClientRect().width<=width+1)continue
   expr.style.fontSize=''
   const row=expr.querySelector('semantics > mrow')
   if(!row)continue
   const nodes=Array.from(row.children),rect=expr.getBoundingClientRect()
   const score=n=>Math.abs(n.getBoundingClientRect().left-rect.x-rect.width*.5)
   const ops=nodes.filter((n,i)=>i>0&&i<nodes.length-1&&['mo','mover'].includes(n.localName)&&/^[=⇒⇔≤≥+−→]/.test(n.textContent)).sort((a,b)=>score(a)-score(b))
   if(!ops.length){shrink(expr);continue}
   const split=nodes.indexOf(ops[0])
   const halves=[nodes.slice(0,split),nodes.slice(split)].map(items=>{
     const part=expr.cloneNode(true);part.querySelector('semantics > mrow').replaceChildren(...items.map(n=>n.cloneNode(true)));return part
   })
   box.original=expr;box.replaceChildren(...halves)
   halves.forEach(shrink)
 }
}

function redraw(){fitMath();$$('canvas[data-art]').forEach(el=>{if(el.clientWidth)cardArt(el,+el.dataset.art)});drawPage()}
function home(){
 const last=lessons.findIndex(l=>l.id==state.last&&!state.done.includes(l.id)),next=last>=0?last:lessons.findIndex((l,i)=>!isDone(i))
 const resume=!!state.last||state.done.length>0
 main.innerHTML='<section class="hero"><div class="frame hero-in"><div class="hero-copy"><div class="tag">SS 9657 <span class="dot"></span> Notes 1–61</div><h1>Convergence</h1><p>Explore convergence, test the limits of each theorem, and practice the proofs.</p><div class="actions"><a href="'+linkTo(Math.max(0,next))+'" class="btn primary">'+I('Play',true)+(next<0?'Review lessons':resume?'Resume learning':'Start learning')+'</a><a href="#quiz/quick" class="btn">'+I('Shuffle')+'Quick quiz</a></div></div><figure class="demo"><canvas id="terrain" role="img"></canvas><figcaption class="hero-ctrl"><button id="run" class="run" aria-label="Animate sample size">'+I('Play',true)+'</button><label for="sample">Sample size</label><input type="range" id="sample" min="1" max="64" value="'+heroN+'"><output for="sample" id="sampleNum">n = '+heroN+'</output><button class="iconbtn info" title="About this graph" aria-label="About this graph" data-action="model">'+I('Info')+'</button></figcaption></figure></div></section><section class="frame" aria-label="Study path"><div class="between lesson-bar"><h2>Study path</h2>'+progress()+'</div><div class="grid">'+lessons.map(card).join('')+'</div></section>'
 $('.lesson-bar').insertAdjacentHTML('beforebegin',planSummary())
 studyPath()
 const inp=$('#sample'),run=$('#run')
 let time=0,playing=false
 const stop=()=>{playing=false;cancelAnimationFrame(aid);run.innerHTML=I('Play',true);run.setAttribute('aria-label','Animate sample size')}
 const update=()=>{scaleRange(inp);$('#sampleNum').textContent='n = '+heroN;terrain($('#terrain'),heroN)}
 function advance(t){if(!playing)return;if(t-time>=100){time=t;inp.value=++heroN;update();if(heroN>=64)return stop()}aid=requestAnimationFrame(advance)}
 run.onclick=()=>{if(playing)return stop();playing=true;if(heroN>=64)heroN=0;run.innerHTML=I('Pause',true);run.setAttribute('aria-label','Pause animation');aid=requestAnimationFrame(advance)}
 inp.oninput=()=>{stop();heroN=+inp.value;update()}
 scaleRange(inp);drawPage=update;cleanup=stop
}
function dialogBox(title,body){
 modal.innerHTML='<div class="between"><h2 id="dialogTitle">'+title+'</h2><button class="iconbtn" aria-label="Close" data-action="close">'+I('X')+'</button></div>'+body
 modal.setAttribute('aria-labelledby','dialogTitle');modal.showModal()
}
modal.addEventListener('close',()=>{if(!modal.open)modal.replaceChildren()})
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}})
function action(name,btn){
 if(name==='close')modal.close()
 if(name==='model')cleanup()
 if(name==='model')dialogBox('What does the peak show?','<p>The bright front curve is the density of the sample mean for n independent normal observations with mean μ and variance 1. The faint curves behind it show how the shape changes with the spread.</p><p>The standard deviation of the mean is 1/√n. At n = '+heroN+' it is <strong>'+(1/Math.sqrt(heroN)).toFixed(3)+'</strong>. Try changing n from 4 to 16. The spread halves while the area under the density stays one.</p><p>Here the mean is exactly normal for every n. In the CLT lesson you can try a skewed population.</p><a class="btn primary" href="'+linkTo(5)+'">Explore the CLT</a>')
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('button')
 if(!btn)return
 if(btn.dataset.guide!==undefined||btn.dataset.term){
  const context=btn.closest('article,.problem')?.querySelector('[data-guide]')
  return openDefinitions(btn.dataset.guide??context?.dataset.guide,btn.dataset.term)
 }
 if(btn.dataset.save!==undefined){
  const id=lessons[+btn.dataset.save].id,was=state.saved.includes(id)
  state.saved=was?state.saved.filter(k=>k!==id):state.saved.concat(id)
  btn.setAttribute('aria-pressed',!was);toast(was?'Removed from Saved':'Lesson saved');storeState()
  if(location.hash==='#saved')render(false)
 }
 if(btn.dataset.action)action(btn.dataset.action,btn)
})
function render(scroll=true){
 if(modal.open)modal.close()
 cleanup();drawPage=()=>{};cleanup=()=>{}
 const [page,arg,detail]=location.hash.slice(1).split('/')
 header(page==='corrections'?'formulas':['saved','formulas','practice','plan'].includes(page)?page:['quiz','recall','exam'].includes(page)?'practice':'home')
 const i=lessons.findIndex(l=>l.id===arg)
 if(page=='lesson'&&i>=0)lesson(i)
 else if(page=='plan')studyPlan(arg)
 else if(page=='saved')saved()
 else if(page=='formulas')formulas()
 else if(page=='corrections')checkNotes()
 else if(page=='practice')practice()
 else if(page=='exam')examReview(arg)
 else if(page=='quiz')startQuiz(arg)
 else if(page=='recall')recall(arg,planDay(detail))
 else home()
 document.title=($('h1')?.textContent||'Convergence')+' · Limit Lab'
 if(scroll){window.scrollTo(0,0);main.focus({preventScroll:true})}
 redraw()
 if(page==='lesson'&&['three-rules','proof','modes'].includes(detail)){
  const section=$('#'+detail)
  if(section)document.fonts.ready.then(()=>{if(section.isConnected)section.scrollIntoView()})
 }
}
window.addEventListener('hashchange',()=>render())
let redrawTimer
window.addEventListener('resize',()=>{cancelAnimationFrame(redrawTimer);redrawTimer=requestAnimationFrame(redraw)})

function inside(title,txt,tag='Notes 1–61'){
 return '<div class="page-title"><div class="tag">'+tag+'</div><h1>'+title+'</h1><p>'+txt+'</p></div>'
}
function saved(){
 const filter=lessons.map((l,i)=>state.saved.includes(l.id)?card(l,i):'').join('')
 main.innerHTML='<div class="frame">'+inside('Saved lessons','Keep the topics you want to revisit in one place. Bookmarks and progress stay in this browser.','Your notebook')+(filter?'<div class="grid">'+filter+'</div>':'<section class="empty">'+I('Bookmark')+'<h2>No saved lessons yet</h2><p>Use the bookmark on any lesson to save it here.</p><a href="#home" class="btn primary">Browse lessons</a></section>')+'</div>'
}
function momentTable(rows){
 if(!rows)return ''
 return '<table class="moment-table"><thead><tr><th scope="col">At zero</th><th scope="col">What it tells us</th></tr></thead><tbody>'+
  rows.map(([formula,meaning])=>'<tr><th scope="row">'+formula+'</th><td>'+meaning+'</td></tr>').join('')+'</tbody></table>'
}
function proofIntro({goal,why,idea,connections},warmup){
 const parts=[['Goal',goal],['Why it matters',why],['Key idea',idea],['Connections',connections]]
 return '<dl class="proof-context">'+parts.map(([label,body])=>
  '<div><dt>'+label+'</dt><dd class="prose">'+body+'</dd></div>'
 ).join('')+'</dl>'+(warmup?'<section class="proof-warmup"><h3>'+warmup[0]+'</h3><div class="prose">'+warmup[1]+'</div></section>':'')
}
function proofHTML(steps,count=steps.length){
 return steps.slice(0,count).map(([t,v],index)=>'<li class="step"><span class="num">'+(index+1)+'</span><div><h4>'+t+'</h4><div class="prose">'+v+'</div></div></li>').join('')
}
function lesson(i){
 const l=lessons[i],note=notes[i]
 state.last=l.id;storeState()
 const legends=labs[l.id]?.legend||[['Weighted average','Possible values'],['cos u','Quadratic'],['Normal CF','Pointwise limit'],['Running means','True mean'],['Observations','Selected center'],['Simulated density','Normal density']][i]
 main.innerHTML='<div class="frame reader toned" style="'+cssTone(l)+';--secondary:var(--'+(i==2||i==5?'accent':'warning')+')"><aside class="toc"><a class="toc-label" href="#home">'+I('BookOpen')+' Study path</a>'+progress()+'<div class="toc-list">'+lessons.map((item,j)=>'<a class="item '+(j===i?'chosen':'')+'" '+(j===i?'aria-current="page"':'')+' href="'+linkTo(j)+'"><span>'+(isDone(j)?I('CircleCheck'):nLabel(j))+'</span>'+item.name+'</a>').join('')+'</div><a href="#formulas" class="textbtn">'+I('Sigma')+'Formula sheet</a></aside><article class="article"><div class="between"><div class="minilabel">Lesson '+nLabel(i)+' <span class="dot"></span> '+l.min+' min <span class="dot"></span> Photos '+l.pages+'</div>'+saveBtn(i)+'</div><h1>'+l.name+'</h1>'+firstExample(note,l.id)+
 '<section class="lab"><div class="between"><span class="minilabel">'+I('Activity')+'Interactive example</span><button id="replot" class="textbtn">'+I(canResample(i)?'RefreshCw':'RotateCcw')+(canResample(i)?'Resample':'Reset')+'</button></div><h2>'+note.lab+'</h2><div class="prose">'+note.prompt+'</div>'+outcomeTable(note)+'<div class="legend"><span>'+legends[0]+'</span><span>'+legends[1]+'</span></div><canvas role="img" id="labchart"></canvas>'+controls(i)+'<div id="readout" aria-live="polite"></div></section>'+
 (note.cf?cfExplanation(note.cf,true):'')+
 note.more.map(([name,txt])=>'<section class="concept"><h2>'+name+'</h2><div class="prose">'+txt+'</div></section>').join('')+
 '<section class="proof" id="proof"><div class="between ref-row"><div class="minilabel">'+I('PencilLine')+'Guided proof</div>'+definitionButton(l.id)+'</div><h2>'+note.proof+'</h2>'+proofIntro(note.context,note.warmup)+'<ol class="steps" aria-live="polite"></ol><div class="between proof-actions"><button id="showOne" class="btn slim">Next step</button><button id="allSteps" class="textbtn">Show all steps</button></div></section>'+
 '<section class="trap"><h3>'+I('Lightbulb')+'Exam reminder</h3><div class="prose">'+note.trap+'</div>'+relatedParts(l.id)+'</section>'+lessonFlags(l.id)+'<section class="review"><span class="minilabel">Check your understanding</span><div id="lessonTest"></div></section><div class="end between"><button class="btn" id="mark"></button><a class="btn primary" href="'+(i<lessons.length-1?linkTo(i+1):'#practice')+'">'+(i<lessons.length-1?'Next lesson':'Practice all topics')+'</a></div><a href="#home" class="textbtn mobile-home">'+I('LayoutGrid')+'Study path</a></article></div>'
 const day=lessonDay(i)
 if(day) $('.end').insertAdjacentHTML('beforebegin','<div class="lesson-plan">'+readiness(i)+planReturn(day)+'</div>')
 const prediction=$('.prediction')
 prediction.ontoggle=()=>{if(prediction.open)fitMath(prediction)}
 if($('#modes'))mountModes()
 const key=$('.symbol-key')
 key.ontoggle=()=>{if(key.open)fitMath(key)}
 const rail=$('.toc-list'),current=$('.toc .chosen')
 rail.scrollTop=Math.max(0,current.offsetTop-rail.offsetTop-rail.clientHeight/2)
 const check=$('.note-check')
 if(check)check.ontoggle=()=>{if(check.open)fitMath()}
 let shown=1
 const update=()=>{
  const done=shown===note.steps.length
  $('.steps').innerHTML=proofHTML(note.steps,shown);fitMath()
  $('#showOne').textContent=done?'Restart proof':'Next step ('+(shown+1)+' of '+note.steps.length+')'
  $('#allSteps').hidden=done
 }
 $('#showOne').onclick=()=>{shown=shown===note.steps.length?1:shown+1;update();const el=$('.steps li:last-child');if(el.getBoundingClientRect().top>innerHeight*.76||el.getBoundingClientRect().top<0)el.scrollIntoView({block:'center'})}
 $('#allSteps').onclick=()=>{shown=note.steps.length;update()}
 update()
 const mark=()=>{$('#mark').innerHTML=I(isDone(i)?'CircleCheck':'Check')+(isDone(i)?'Completed':'Mark complete');$('#mark').setAttribute('aria-pressed',isDone(i))}
 mark()
 $('#mark').onclick=()=>{
  const was=isDone(i)
  setLessonDone(i,!was)
  $('.toc .progress').outerHTML=progress();$('.toc .chosen span').innerHTML=was?nLabel(i):I('CircleCheck')
  mark();toast(was?'Lesson marked incomplete':state.done.length===lessons.length?'Study path complete':'Lesson complete');storeState()
 }
 mountQuestion($('#lessonTest'),checks[i][0])
 experiment(i)
 if(note.cf)mountCFExample(note.cf)
}
function studyPath(){
 const bar=$('.lesson-bar'),labels=['All lessons',...units]
 const options=labels.map((name,j)=>'<option value="'+j+'">'+name+'</option>').join('')
 const buttons=labels.map((t,j)=>'<button aria-pressed="'+(j===0)+'">'+t+'</button>').join('')
 bar.insertAdjacentHTML('afterend','<div class="path-tools"><select id="studyFilter" aria-label="Filter study path">'+options+'</select><div class="topics" aria-label="Filter study path">'+buttons+'</div><a class="textbtn" href="#corrections">'+I('AlertTriangle')+'Check the notes</a></div>')
 const cards=$$('.grid .lesson'),filters=$$('.path-tools button'),select=$('#studyFilter')
 function applyFilter(j){
   select.selectedIndex=j
   filters.forEach((t,k)=>t.setAttribute('aria-pressed',k===j))
   cards.forEach((c,k)=>c.hidden=j!==0&&lessons[k].unit!==j-1)
   redraw()
 }
 select.onchange=()=>applyFilter(select.selectedIndex)
 filters.forEach((b,j)=>b.onclick=()=>applyFilter(j))
}
const flagText=([pages,id,type,title,body],link=true)=>'<section class="erratum"><div class="minilabel">'+type+' · '+(pages.includes('–')||pages.includes(',')?'Photos ':'Photo ')+pages+'</div><h3>'+title+'</h3><div class="prose">'+body+'</div>'+(link?'<a class="textbtn" href="#lesson/'+id+'">'+I('BookOpen')+lessons.find(l=>l.id===id).name+'</a>':'')+'</section>'
function checkNotes(){
 main.innerHTML='<div class="frame sheet">'+inside('Check the notes','Photo 1 is IMG_1552. Add 1,551 to any photo number to find its filename. Crossed-out steps are listed separately from corrections.','SS 9657 · Photos 1–61')+
 definitionButton('','Search definitions')+'<div class="topics" aria-label="Filter note checks">'+['All checks',...new Set(corrections.map(row=>row[2]))].map((t,i)=>'<button aria-pressed="'+(i===0)+'">'+t+'</button>').join('')+'</div><div class="sheet-content">'+corrections.map(row=>flagText(row)).join('')+'</div><a class="textbtn" href="#formulas">'+I('Sigma')+'Formula sheet</a></div>'
 const buttons=$$('.topics button',main)
 buttons.forEach((b,i)=>b.onclick=()=>{
  buttons.forEach((el,k)=>el.setAttribute('aria-pressed',k===i))
  $$('.erratum').forEach((el,j)=>el.hidden=i>0&&corrections[j][2]!==b.textContent)
  fitMath()
 })
}
function lessonFlags(id){
 const rows=corrections.filter(row=>row[1]===id)
 if(!rows.length)return ''
 return '<details class="note-check"><summary>'+I('AlertTriangle')+'Check the handwritten notes '+I('ChevronDown')+'</summary>'+rows.map(row=>flagText(row,false)).join('')+'<a class="textbtn" href="#corrections">All note checks</a></details>'
}
function formulas(){
 const filters=['All topics',...lessons.map(l=>l.short),'Tower property']
 const selections={'characteristic-functions':[0,1,2,3],moments:[0,1,2],levy:[0],'weak-law':[1,2],'sample-variance':[0,1],clt:[0,2],
 'stochastic-order':[0,1],'moments-tails':[0,1],'almost-sure':[1],'borel-cantelli':[1],mapping:[0],studentization:[0],delta:[1],'strong-law':[1,2],subsequences:[1],likelihood:[2]}
 main.innerHTML='<section class="frame sheet">'+inside('Formula sheet','Use the conditions beside each result to decide which proof applies.','SS 9657 · Photos 1–61')+
 '<div class="actions"><a class="btn primary" href="SS9657_Convergence_02.pdf" download>'+I('Download')+'Notes & practice · 11–61</a><a class="btn" href="SS9657_Convergence_01.pdf" download>'+I('Download')+'Original PDF · 1–10</a><button class="btn" id="print">'+I('Printer')+'Print sheet</button></div><a class="textbtn check-link" href="#corrections">'+I('AlertTriangle')+'Check the handwritten notes</a>'+definitionButton('','Search definitions')+
 '<div class="topics" aria-label="Filter formulas">'+filters.map((t,i)=>'<button aria-pressed="'+(i===0)+'">'+t+'</button>').join('')+'</div><div class="sheet-content">'+lessons.map((l,i)=>{
 const d=notes[i],extras=selections[l.id]||[]
 return '<article class="formula-block toned" style="'+cssTone(l)+'"><div class="between"><h2>'+l.name+'</h2><a href="'+linkTo(i)+'" class="textbtn">'+I('BookOpen')+'Lesson '+nLabel(i)+'</a></div>'+definitionButton(l.id)+'<div class="prose">'+d.rule+'</div>'+momentTable(d.momentRows)+(d.cf?cfExplanation(d.cf,false):'')+extras.map(k=>'<h3>'+d.more[k][0]+'</h3><div class="prose">'+d.more[k][1]+'</div>').join('')+
 (i===3||i===5?'<h3>Characteristic function argument</h3>'+proofIntro(d.context)+'<ol class="steps">'+proofHTML(d.steps)+'</ol>':i>=6?'<h3>Exam reminder</h3><div class="prose">'+d.trap+'</div>':'')+'</article>'
 }).join('')+'<article class="formula-block"><h2>Tower property</h2><div class="prose">'+recalls[7][2]+'</div>'+proofIntro(recalls[7][6])+'<div class="prose">'+recalls[7][4]+'</div></article></div></section>'
 $$('.topics button',main).forEach((b,j)=>b.onclick=()=>{ $$('.topics button',main).forEach((n,k)=>n.setAttribute('aria-pressed',k===j));$$('.formula-block').forEach((section,k)=>section.hidden=j!==0&&j!==k+1);fitMath() })
 $('#print').onclick=()=>window.print()
}
function shuffled(items){
 const a=[...items]
 for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function mountQuestion(el,q,callback){
 const [prompt,choices,explanation]=q, order=shuffled(choices.map((_,i)=>i))
 el.innerHTML='<h3 class="question">'+prompt+'</h3><div class="options">'+order.map((key,j)=>'<button type="button" class="option"><span class="letter">'+'ABC'[j]+'</span><span>'+choices[key]+'</span></button>').join('')+'</div><div role="status" class="feedback"></div>'
 fitMath()
 const buttons=$$('.option',el),feedback=$('.feedback',el)
 buttons.forEach((btn,j)=>btn.onclick=()=>{
  const good=order[j]===0
  buttons.forEach((b,k)=>{b.disabled=true;if(order[k]===0)b.classList.add('good');else if(b===btn)b.classList.add('bad')})
  feedback.innerHTML='<strong class="'+(good?'success':'wrong')+'">'+(good?'Correct':'The answer is '+('ABC'[order.indexOf(0)]))+'</strong><p>'+explanation+'</p>'
  fitMath()
  if(callback)callback(good)
  else{
    const retry=document.createElement('button')
    retry.className='textbtn';retry.textContent='Try again';retry.onclick=()=>mountQuestion(el,q);feedback.append(retry)
  }
 })
}
function practice(){
 let rows=[['Shuffle','Quick quiz','6 questions','Try six different lessons in random order. Get an explanation after every answer.','#quiz/quick','Start quick quiz'],['ListChecks','Full review',checks.flat().length+' questions','Test every concept in random order and retry the questions you missed.','#quiz/full','Start full review'],['PencilLine','Proof practice',recalls.length+' prompts','Write a proof on paper. Reveal a hint if you get stuck, then check the solution.','#recall','Practice proofs']]
 main.innerHTML='<div class="frame">'+inside('Practice','Try a past exam, test individual topics or practice writing proofs.','Convergence')+examEntry()+'<div class="grid modes">'+rows.map(([icon,title,count,desc,path,txt],i)=>'<section class="mode toned" style="'+cssTone(lessons[i])+'"><div class="minilabel">'+I(icon)+count+'</div><h2>'+title+'</h2><p>'+desc+'</p><a class="btn" href="'+path+'">'+txt+'</a></section>').join('')+'</div><section class="history by-unit"><h2>Practice by topic</h2><div class="topics">'+units.map((unit,j)=>'<a class="btn" href="#quiz/unit-'+j+'">'+unit+'</a>').join('')+'</div></section><section class="history"><h2>Recent attempts</h2>'+(state.scores.length?state.scores.map(score=>'<div class="between attempt"><span>'+score.mode+' <small>'+new Date(score.date).toLocaleDateString(undefined,{month:'short',day:'numeric'})+'</small></span><b>'+score.correct+' / '+score.total+'</b></div>').join(''):'<p>Your quiz scores will appear here after your first attempt.</p>')+'<p class="footnote">Your last five quiz scores are saved in this browser.</p></section></div>'
}
function startQuiz(type,items){
 const unit=/^unit-\d+$/.test(type)?Number(type.slice(5)):-1
 const day=planQuiz(type)
 const full=type==='full'||!!units[unit]||!!day
 const caption=items?'Review missed questions':day?'Dec '+day.date+' · '+day.label:units[unit]||(full?'Full review':'Quick quiz')
 const indices=day?quizIndices(day):lessons.map((l,i)=>i).filter(i=>!units[unit]||lessons[i].unit===unit)
 const chosen=full?indices:shuffled(indices).slice(0,6)
 const queue=shuffled(items||chosen.flatMap(i=>(full?checks[i]:[shuffled(checks[i])[0]]).map(q=>({q,i}))))
 let position=0,missed=[],correct=0
 const show=()=>{
  const item=queue[position]
  main.innerHTML='<section class="frame test"><div class="between"><span class="tag">Practice</span><a class="textbtn" href="'+(day?planLink(day):'#practice')+'">Exit quiz</a></div><h1>'+caption+'</h1><div class="between tracker"><span>Question '+(position+1)+' of '+queue.length+'</span><span>'+correct+' correct</span></div><progress value="'+position+'" max="'+queue.length+'"></progress><div class="problem"><div class="between ref-row"><div class="minilabel">'+lessons[item.i].name+'</div>'+definitionButton(lessons[item.i].id)+'</div><div id="question"></div><div id="continuation"></div></div></section>'
  mountQuestion($('#question'),item.q,(yes)=>{
   if(!yes)missed.push(item);else correct++
   $('.tracker span:last-child').textContent=correct+' correct';$('progress').value=position+1
   $('#continuation').innerHTML='<button class="btn primary" id="advance">'+(position+1===queue.length?'View results':'Next question')+'</button>'
   $('#advance').onclick=()=>{position++;if(position===queue.length)return results();show();window.scrollTo(0,0);main.focus({preventScroll:true})}
   if($('#advance').getBoundingClientRect().bottom>innerHeight)$('#advance').scrollIntoView({block:'end'})
   $('#advance').focus({preventScroll:true})
  })
 }
 function results(){
  if(day&&!items)recordPlanScore(day,queue,missed)
  state.scores.unshift({date:Date.now(),mode:caption,correct,total:queue.length});state.scores.length=Math.min(5,state.scores.length);storeState()
  main.innerHTML='<section class="frame test">'+inside(correct+' of '+queue.length+' correct',missed.length?'Review the explanations below, then try the missed questions again.':'You got every question right. Try reconstructing a proof from memory next.',caption+' · Results')+
  '<div class="actions">'+(missed.length?'<button id="retry" class="btn primary">Retry missed ('+missed.length+')</button>':'<a class="btn primary" href="#recall">Practice proofs</a>')+(day?planReturn(day):'<a href="#practice" class="btn">All practice</a>')+'</div>'+missed.map(({i,q})=>'<article class="mistake"><h3>'+q[0]+'</h3><p class="success">'+q[1][0]+'</p><p>'+q[2]+'</p><a class="textbtn" href="'+linkTo(i)+'">'+I('BookOpen')+lessons[i].name+'</a></article>').join('')+'</section>'
  window.scrollTo(0,0)
  fitMath()
  if(missed.length)$('#retry').onclick=()=>startQuiz(type,missed)
 }
 show()
}
function recall(arg,day){
 let pos=recalls[arg-1]?arg-1:0
 function show(){
  let [i,title,prompt,hint,solution,term,context]=recalls[pos]
  main.innerHTML='<section class="frame test"><div class="between"><span class="tag">Practice</span>'+(day?planReturn(day):'<a class="textbtn" href="#practice">All practice</a>')+'</div><h1>Proof practice</h1><label class="proof-select">Choose a proof<select id="proofList">'+recalls.map((r,j)=>'<option value="'+j+'" '+(pos===j?'selected':'')+'>'+nLabel(j)+' · '+r[1]+'</option>').join('')+'</select></label><div class="select-row">'+recalls.map((r,j)=>'<button aria-label="Prompt '+(j+1)+'" aria-pressed="'+(j===pos)+'">'+(j+1)+'</button>').join('')+'</div><article class="problem"><div class="between ref-row"><div class="minilabel">Prompt '+(pos+1)+' of '+recalls.length+'</div>'+definitionButton(lessons[i].id,'Definitions',term)+'</div><h2>'+title+'</h2><div class="prose">'+prompt+'</div><details><summary>Hint '+I('ChevronDown')+'</summary><div class="prose">'+hint+'</div></details><details><summary>Worked solution '+I('ChevronDown')+'</summary>'+proofIntro(context||notes[i].context)+(solution?'<div class="prose">'+solution+'</div>':'<ol class="steps">'+proofHTML(notes[i].steps)+'</ol>')+'</details><div class="between recall-ctrl"><button class="btn" id="prev" '+(!pos?'disabled':'')+'>Previous</button><button class="btn primary" id="next">'+(pos===recalls.length-1?'Finish':'Next prompt')+'</button></div></article></section>'
  $$('details').forEach(el=>el.addEventListener('toggle',()=>{if(el.open)fitMath()}))
  function go(k){pos=k;history.replaceState(null,'','#recall/'+(k+1)+(day?'/'+day.date:''));show();window.scrollTo(0,0);main.focus({preventScroll:true})}
  $('#proofList').onchange=e=>go(+e.target.value)
  $('#prev').onclick=()=>go(pos-1)
  $('#next').onclick=()=>{if(pos===recalls.length-1)location.hash=day?planLink(day):'practice';else go(pos+1)}
  $$('.select-row button').forEach((b,k)=>b.onclick=()=>go(k))
  fitMath()
 }
 show()
}

$('.skip').onclick=e=>{e.preventDefault();main.focus();main.scrollIntoView()}
watchPlanDate()
render()
document.fonts.ready.then(redraw)
