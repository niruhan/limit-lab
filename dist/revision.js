// Every result has a photo reference. Only worked arguments have proof steps.
function sourceLabel(n){
 return (n.proofPages.match(/[,–]/)?'Photos ':'Photo ')+n.proofPages
}
function firstExample(note,id){
 const proof=note.steps.length>0
 return '<p class="intro">'+note.intro+'</p>'+
  '<a class="textbtn lecture-link" href="#lesson/'+id+'/proof">'+I(proof?'PencilLine':'BookOpen')+
  (proof?'Class proof':'Statement only')+' · '+sourceLabel(note)+'</a>'+
  lessonReference(id)+'<section class="concept"><h2>'+note.concept+'</h2>'+
  '<div class="prose">'+note.rule+'</div>'+momentTable(note.momentRows)+'</section>'+
  (id==='probability-law'?modeExplorer():['moments-tails','almost-sure'].includes(id)?'<a class="textbtn" href="#lesson/probability-law/modes">'+I('Activity')+'Compare the four modes on one grid</a>':'')
}
function lectureSection(note,id){
 const proof=note.steps.length>0
 return '<section class="proof" id="proof"><div class="between ref-row"><div class="minilabel">'+
  I(proof?'PencilLine':'BookOpen')+(proof?'Class proof':'Statement only')+' · '+sourceLabel(note)+'</div>'+definitionButton(id)+'</div><h2>'+note.proof+'</h2>'+
  (proof?proofIntro(note.context)+'<ol class="steps" aria-live="polite"></ol><div class="between proof-actions"><button id="showOne" class="btn slim">Next step</button><button id="allSteps" class="textbtn">Show all steps</button></div>':
   '<div class="prose">'+note.focus+'</div>')+'</section>'
}
function examEntry(){
 return '<section class="exam-entry"><div><div class="minilabel">Photos 42–47</div><h2>Slutsky’s theorem</h2>'+
  '<p>Photo 42 marks this as a possible exam proof. Try all three cases from memory.</p></div><a href="#lesson/slutsky/proof" class="btn">'+I('PencilLine')+'Review the proof</a></section>'
}

// One continuous uniform draw, binned into eighths. The first 15 dyadic
// windows have boundaries at eighths, so the displayed counts are exact.
function flaggedRows(n){
 const width=2**Math.floor(Math.log2(n))
 return Array.from({length:8},(_,row)=>Math.floor(row*width/8)===n-width)
}
const modeNames=['In probability','Almost surely','In Lᵣ','In distribution']
function modeExplorer(){
 return '<section class="lab mode-explorer" id="modes">'+
 '<div class="minilabel">'+I('Activity')+'Four modes of convergence</div><h2>Read down a column or across a row</h2>'+
 '<div class="prose">Can errors become rare at each time but still happen forever? Draw one uniform number in [0, 1) and reuse it. A moving interval gives 1 when it contains your number and 0 otherwise. Each column is one time step. Each row follows one group of inputs.</div>'+
 '<div class="lab-try prose"><strong>Try this</strong> Keep group 4 selected. Compare steps 5 and 11 in the probability view, then choose Almost surely. The highlight switches from a column to a row.</div>'+
 '<div class="scan-chart" aria-hidden="true"></div><div class="scan-caption"><span>Each row covers ⅛ of the inputs</span><span>Time →</span></div>'+
 '<label class="slider-label"><span class="between">Time step <output for="scan-time"></output></span><input type="range" min="1" max="15" value="5" aria-label="Time step" id="scan-time"></label>'+
 '<label class="slider-label"><span class="between">Input group <output for="scan-row"></output></span><input type="range" min="1" max="8" value="4" aria-label="Input group" id="scan-row"></label>'+
 '<div class="topics" role="group" aria-label="Choose a convergence test">'+modeNames.map((name,i)=>'<button type="button" aria-pressed="'+(i===0)+'">'+name+'</button>').join('')+'</div>'+
 '<div class="scan-reading prose" aria-live="polite"></div>'+
 '<div class="lab-lesson"><h3>'+I('Lightbulb')+'Why the answers differ</h3><div class="prose">The first scan covers the whole interval in one step. The next scans visit the two halves, then the four quarters, then the eight eighths. Each new scan halves the fraction of ones in a column. Each fixed input still sees a 1 once per scan. That is why convergence in probability can hold while almost sure convergence fails. <a class="lesson-ref-link" href="#lesson/almost-sure/experiment">Follow one input in Lesson 12</a>.</div></div></section>'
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
   'Raising 0 or 1 to any positive power leaves it unchanged. The average rth power of the absolute error at step '+n+' is '+count+'/8, or '+share+'. It halves with each scan, so the sequence converges to zero in Lᵣ for every r > 0.',
   'At cutoff ½, the distribution function counts the zeros. It is '+(8-count)+'/8 at step '+n+' and tends to 1. Below 0 it stays 0, between 0 and 1 it tends to 1, and from 1 onward it is 1. The limit is the distribution function of the constant zero.'
  ]
  $('#modes .scan-reading').innerHTML='Does '+convergenceKey[mode][0]+' hold for <i>X</i> = 0? <strong>Step '+n+', group '+(r+1)+' gives '+Number(hit)+'.</strong> '+explain[mode]
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===mode))
 }
 buttons.forEach((b,j)=>b.onclick=()=>{mode=j;update()})
 time.oninput=row.oninput=update
 update()
}
