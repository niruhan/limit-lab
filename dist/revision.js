// Short starting examples, followed by the original formal material.
function firstExample(note,id){
 const s=note.start
 return '<p class="intro">'+s.hook+'</p>'+
  '<div class="first-example"><div class="prose">'+s.example+'</div>'+
  '<details class="prediction"><summary><span>'+s.question+'</span>'+I('ChevronDown')+'</summary>'+
  '<div class="prose">'+s.answer+'</div></details></div>'+
  lessonReference(id)+'<section class="concept"><h2>'+note.concept+'</h2>'+
  '<div class="prose lesson-bridge">'+note.intro+'</div><div class="prose">'+note.rule+'</div>'+momentTable(note.momentRows)+
  '<div class="prose read-rule"><strong>In words</strong> '+s.read+'</div></section>'+
  (id==='probability-law'?modeExplorer():['moments-tails','almost-sure'].includes(id)?'<a class="textbtn" href="#lesson/probability-law/modes">'+I('Activity')+'Compare the four modes on one grid</a>':'')
}

// One continuous uniform draw, binned into eighths. The first 15 dyadic
// windows have boundaries at eighths, so the displayed counts are exact.
function flaggedRows(n){
 const width=2**Math.floor(Math.log2(n))
 return Array.from({length:8},(_,row)=>Math.floor(row*width/8)===n-width)
}
const modeNames=['In probability','Almost surely','In Lʳ','In distribution']
function modeExplorer(){
 return '<section class="lab mode-explorer" id="modes">'+
 '<div class="minilabel">'+I('Activity')+'Four modes of convergence</div><h2>Read down a column or across a row</h2>'+
 '<div class="prose">A program draws one uniform number between 0 and 1 and reuses it at every step. The target output is 0. A moving window flags an error (1) if the number is inside. Start at the left edge and scan the whole interval, then its two halves, then four quarters, then eight eighths.</div>'+
 '<div class="scan-chart" aria-hidden="true"></div><div class="scan-caption"><span>Each row covers ⅛ of the inputs</span><span>Time →</span></div>'+
 '<label class="slider-label"><span class="between">Time step <output for="scan-time"></output></span><input type="range" min="1" max="15" value="5" aria-label="Time step" id="scan-time"></label>'+
 '<label class="slider-label"><span class="between">Input group <output for="scan-row"></output></span><input type="range" min="1" max="8" value="4" aria-label="Input group" id="scan-row"></label>'+
 '<div class="topics" role="group" aria-label="Choose a convergence test">'+modeNames.map((name,i)=>'<button type="button" aria-pressed="'+(i===0)+'">'+name+'</button>').join('')+'</div>'+
 '<div class="scan-reading prose" aria-live="polite"></div>'+
 '<p class="footnote">Rows run from low to high inputs. The grid shows the first 15 steps exactly. Each row represents an interval of possible inputs. Later scans split those intervals further. Every fixed input still gets flagged once per scan.</p></section>'
}
function mountModes(){
 const time=$('#scan-time'), row=$('#scan-row'), buttons=$$('#modes .topics button')
 let mode=0
 const columns=Array.from({length:15},(_,i)=>flaggedRows(i+1))
 function update(){
  const n=Number(time.value),r=Number(row.value)-1
  const count=columns[n-1].filter(Boolean).length
  const share=count*12.5+'%', hit=columns[n-1][r], paths=[]
  scaleRange(time);scaleRange(row)
  $('#modes [for="scan-time"]').textContent='n = '+n
  $('#modes [for="scan-row"]').textContent=(r+1)+' of 8'
  const cells=[]
  for(let a=0;a<8;a++)columns.forEach((col,b)=>{
   if(a===r&&col[a])paths.push(b+1)
   const focus=mode===1?a===r:b===n-1
   cells.push('<span class="'+(col[a]?'flag ':'')+(focus?'lit ':'')+(a===r&&b===n-1?'current':'')+'">'+(col[a]?'1':'0')+'</span>')
  })
  $('#modes .scan-chart').innerHTML=cells.join('')
  const explain=[
   'At time '+n+', the error exceeds ½ in '+count+' of 8 groups. The probability is '+share+'. Each new scan halves that fraction, so it tends to zero. Any tolerance between 0 and 1 gives the same event. For a tolerance of at least 1, the probability of exceeding it is zero.',
   'Group '+(r+1)+' is flagged at steps '+paths.join(', ')+'. Follow one input forever. Each scan includes it once, so there is no last error. Almost sure convergence to zero fails.',
   'Raising 0 or 1 to any positive power leaves it unchanged. The average rth power of the absolute error at step '+n+' is '+count+'/8, or '+share+'. It halves with each scan, so the sequence converges to zero in Lʳ for every r > 0.',
   'At cutoff ½, the CDF counts the zeros. It is '+(8-count)+'/8 at step '+n+' and tends to 1. Below 0 it stays 0, between 0 and 1 it tends to 1, and from 1 onward it is 1. The limit is the law of the constant zero.'
  ]
  $('#modes .scan-reading').innerHTML='<strong>Step '+n+', group '+(r+1)+' gives '+Number(hit)+'.</strong> '+explain[mode]
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===mode))
 }
 buttons.forEach((b,j)=>b.onclick=()=>{mode=j;update()})
 time.oninput=row.oninput=update
 update()
}

const examTopics=['Definitions and applications','Combining limits','Bounds and dependence','Almost sure convergence','A heavy-tailed distribution']
const partName=q=>'Q'+q.code[0]+'('+q.code[1]+')'
const examLink=q=>'#exam/'+q.code
const solvedPart=q=>state.exam2018?.[q.code]===true
function relatedParts(id){
 const matches=paper.filter(q=>q.lessons.includes(id))
 return matches.length?'<div class="paper-links"><span>2018 practice</span>'+matches.map(q=>
  '<a class="lesson-ref-link" href="'+examLink(q)+'" title="'+q.title+'">'+partName(q)+'</a>').join('')+'</div>':''
}
function examEntry(){
 const done=paper.filter(solvedPart).length
 return '<section class="exam-entry"><div><div class="minilabel">SS 9657 · 2018 final</div><h2>Past paper practice</h2>'+
  '<p>17 parts with hints and worked answers · '+done+' marked solved</p></div><a href="#exam" class="btn">'+I('BookOpen')+'Open practice set</a></section>'
}
function examReview(code){
 const pos=paper.findIndex(q=>q.code===code)
 if(pos<0){
  const done=paper.filter(solvedPart).length,next=paper.find(q=>!solvedPart(q))
  main.innerHTML='<div class="frame exam-index"><a class="textbtn" href="#practice">← All practice</a>'+
   inside('2018 final practice','These 17 exercises follow the topics and marks of the 2018 SS 9657 paper. The prompts are adapted. These worked answers are unofficial study notes. One past paper cannot predict the next exam.','5 questions · 100 marks · 3 hours')+
   '<div class="between exam-count"><div><strong>'+done+' of '+paper.length+' parts marked solved</strong><p>Try each part on paper before opening the hint.</p></div><a class="btn primary" href="'+examLink(next||paper[0])+'">'+(next?(done?'Continue':'Start practice'):'Review again')+'</a></div>'+
   examTopics.map((topic,j)=>{
    const parts=paper.filter(q=>Number(q.code[0])===j+1)
    return '<section class="paper-group"><div class="between"><h2>'+topic+'</h2><span>'+parts.reduce((n,q)=>n+q.marks,0)+' marks</span></div>'+
     parts.map(q=>'<a class="paper-row" href="'+examLink(q)+'"><strong>'+partName(q)+'</strong><span>'+q.title+'</span><span>'+(solvedPart(q)?'<span class="solved" aria-label="Solved">'+I('CircleCheck')+' Solved</span>':'')+q.marks+' marks</span></a>').join('')+'</section>'
   }).join('')+'<p class="footnote">Your self-assessment stays in this browser, separate from quiz scores and the daily checklist.</p></div>'
  return
 }
 const q=paper[pos], prev=paper[pos-1],next=paper[pos+1]
 const links=q.lessons.map(id=>{
  const i=lessons.findIndex(l=>l.id===id)
  return '<a class="lesson-ref-link" href="'+linkTo(i)+'">'+nLabel(i)+' · '+lessons[i].short+'</a>'
 }).join('')
 main.innerHTML='<section class="frame test exam-question"><div class="between"><a class="textbtn" href="#exam">← 2018 final practice</a><span class="tracker">Part '+(pos+1)+' of '+paper.length+'</span></div>'+
  '<h1>'+q.title+'</h1><article class="problem"><div class="between ref-row"><div class="minilabel">'+partName(q)+' · '+q.marks+' marks</div>'+definitionButton('')+'</div>'+
  '<div class="prose paper-prompt">'+q.prompt+'</div>'+
  '<details><summary>Hint '+I('ChevronDown')+'</summary><div class="prose">'+q.hint+'</div></details>'+
  '<details><summary>Worked answer '+I('ChevronDown')+'</summary><div class="prose read-rule"><strong>Key idea</strong> '+q.method+'</div>'+
  '<ol class="steps">'+proofHTML(q.steps)+'</ol><div class="prose answer-check"><strong>Check your work</strong> '+q.check+'</div></details>'+
  '<div class="paper-links"><span>Review</span>'+links+
  (['1c','1d'].includes(code)?'<a class="lesson-ref-link" href="#lesson/probability-law/modes">Explore the grid</a>':'')+'</div>'+
  '<button type="button" class="btn slim" id="exam-done"></button></article>'+
  '<div class="between exam-controls"><a class="btn" href="'+(prev?examLink(prev):'#exam')+'">'+(prev?'← '+partName(prev):'All parts')+'</a>'+
  '<a class="btn primary" href="'+(next?examLink(next):'#exam')+'">'+(next?'Next · '+partName(next):'View progress')+'</a></div></section>'
 const mark=$('#exam-done')
 function update(){
  mark.setAttribute('aria-pressed',solvedPart(q))
  mark.innerHTML=solvedPart(q)?I('CircleCheck')+'Solved':I('Check')+'Mark as solved'
 }
 mark.onclick=()=>{
  state.exam2018??={}
  if(solvedPart(q))delete state.exam2018[q.code]
  else state.exam2018[q.code]=true
  storeState();update()
 }
 update()
 $$('.exam-question details').forEach(d=>d.ontoggle=()=>{if(d.open)fitMath(d)})
}
