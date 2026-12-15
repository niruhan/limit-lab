// The same reference works in a lesson, a quiz or a proof without changing routes.
function definitionButton(id='',label='Definitions',term=''){
 const target=term?'data-term="'+term+'"':'data-guide="'+id+'"'
 return '<button type="button" class="textbtn lookup" '+target+' aria-haspopup="dialog">'+I('BookMarked')+label+'</button>'
}
function notationList(rows){
 return '<dl class="symbol-list">'+rows.map(([symbol,body])=>'<div><dt>'+symbol+'</dt><dd class="prose">'+body+'</dd></div>').join('')+'</dl>'
}
function lessonReference(id){
 return '<div class="lesson-ref"><details class="symbol-key"><summary>'+I('ChevronDown')+'Symbols in this lesson</summary>'+
 notationList(guides[id].symbols)+'</details>'+definitionButton(id)+'</div>'
}
function outcomeTable(note){
 if(!note.outcomes)return ''
 return '<table class="outcomes" aria-label="Bernoulli outcomes and their points on the circle"><thead><tr><th>Outcome</th><th>Probability</th><th>Point</th></tr></thead><tbody>'+
 note.outcomes.map(([value,prob,point],j)=>'<tr><th scope="row">'+value+'</th><td>'+prob+'<span id="weight'+j+'"></span></td><td>'+point+'</td></tr>').join('')+
 '</tbody></table><div class="prose">'+note.combine+'</div>'
}

// Fold common keyboard spellings and MathML text into matching search strings.
function searchText(text){
 return text.replace(/<[^>]*>/g,'').normalize('NFKD').replace(/\p{M}/gu,'')
  .replace(/[φϕ]/g,' phi ').replace(/σ/g,' sigma ').replace(/μ/g,' mu ').replace(/[εϵ]/g,' epsilon ')
  .replace(/θ/g,' theta ').replace(/χ/g,' chi ').replace(/ρ/g,' rho ').replace(/α/g,' alpha ').replace(/β/g,' beta ')
  .replace(/τ/g,' tau ').replace(/η/g,' eta ').replace(/π/g,' pi ').replace(/Φ/g,' Phi ')
  .replace(/(?:\\?bar\s*x|xbar)/gi,'x').replace(/[._^{}\\’']/g,'').replace(/[-–]/g,' ')
  .replace(/\s*,\s*/g,',').replace(/\s+/g,' ').trim()
}
const wordList=s=>s.split(/[\s,()=+→]+/)
function searchDefinitions(raw,id){
 const q=searchText(raw),query=q.toLowerCase()
 if(!query)return {found:[],symbols:[],other:[]}
 const rank=key=>{
  const term=terms[key],title=searchText(term.title).toLowerCase(),aliases=searchText(term.aliases)
  const words=wordList(aliases)
  if(title===query)return 0
  if(title.startsWith(query+' ')||wordList(title).includes(query))return 1
  if(words.includes(q))return 2
  if(words.some(w=>w.toLowerCase()===query))return 3
  if(query.length===1)return Infinity
  if(title.includes(query)||aliases.toLowerCase().includes(query))return 4
  return searchText(term.body).toLowerCase().includes(query)?5:Infinity
 }
 const found=Object.keys(terms).map(key=>({key,rank:rank(key)})).filter(t=>Number.isFinite(t.rank))
  .sort((a,b)=>a.rank-b.rank).map(t=>t.key)
 // Give every matching symbol its lesson label. Y_n, for instance, uses different scales.
 const symbols=[],other=[]
 for(const l of lessons){
  for(const row of guides[l.id].symbols){
   const symbol=searchText(row[0])
   if(l.id===id){
    if(wordList(symbol).includes(q)||(query.length>1&&symbol.toLowerCase().includes(query)))symbols.push(row)
   }else if(symbol.split(',').some(s=>s.trim()===q)){
    other.push({lesson:l,row})
   }
  }
 }
 return {found,symbols,other}
}
function termCard(id){
 const {title,category,body}=terms[id]
 return '<section class="definition"><div class="minilabel">'+category+'</div><h3>'+title+'</h3><div class="prose">'+body+'</div></section>'
}
function openDefinitions(id,selected){
 const guide=guides[id],lesson=lessons.find(l=>l.id===id)
 const scopes=guide?['This lesson','Distributions','All terms']:['All terms','Distributions']
 const keys=Object.keys(terms).sort((a,b)=>terms[a].title.localeCompare(terms[b].title))
 let scope=scopes[0]
 const search='<label class="find-term">'+I('Search')+'<input type="search" placeholder="Search a term or symbol" aria-label="Search a term or symbol" autocomplete="off" spellcheck="false"></label>'
 const menu='<div class="topics ref-tabs" aria-label="Browse definitions">'+scopes.map(s=>'<button type="button">'+s+'</button>').join('')+'</div>'
 dialogBox('Definitions',search+menu+'<div class="ref-count" role="status"></div><div class="definitions" tabindex="0" aria-label="Definition results"></div>')
 const field=$('.find-term input',modal),list=$('.definitions',modal),count=$('.ref-count',modal)
 const tabs=$$('.ref-tabs button',modal)
 function show(){
  const q=searchText(field.value),query=q.toLowerCase()
  const browsing=!query&&!selected
  tabs.forEach(t=>t.setAttribute('aria-pressed',browsing&&t.textContent===scope))
  let found=[],symbols=[],other=[]
  if(selected){
   found=[selected]
  }else if(query){
   const matches=searchDefinitions(field.value,id)
   found=matches.found
   symbols=matches.symbols
   other=matches.other
  }else if(scope==='This lesson'){
   symbols=guide.symbols
   found=guide.terms
  }else found=keys.filter(k=>scope==='All terms'||terms[k].category===scope)
  const total=symbols.length+found.length+other.length
  count.textContent=selected?'Selected definition':query?total+' result'+(total===1?'':'s')+' across all terms':scope==='This lesson'?lesson.name:total+' entries'
  const local=symbols.length?(query?'<h3>'+lesson.name+'</h3>':'')+notationList(symbols):''
  const contexts=other.map(({lesson,row})=>'<h3>'+lesson.name+'</h3>'+notationList([row])).join('')
  list.innerHTML=local+found.map(termCard).join('')+contexts||
    '<p>Try another spelling or a symbol such as σ, μ or Φ.</p>'
  list.scrollTop=0
  fitMath(list)
 }
 field.oninput=()=>{selected=null;show()}
 tabs.forEach(b=>b.onclick=()=>{scope=b.textContent;field.value='';selected=null;show()})
 show()
}
