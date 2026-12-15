"""Build offline class notes, MathML, links and practice from the lecture sources."""
from pathlib import Path
import json,re,subprocess
from lessons import notes, checks
from proof_contexts import contexts, tower_context
from corrections import corrections
from definitions import terms, guides

numbers = {key:i for i,key in enumerate(guides,1)}
assert list(guides) == [n['key'] for n in notes]
assert set(contexts) == {n['key'] for n in notes if n['steps']}
recalls = []
for i, note in enumerate(notes):
    if note['steps']:
        ctx = note['context'] = contexts[note['key']]
        recalls.append((i, note['proof'], ctx['goal'], ctx['idea'], None))
    else:
        assert note['focus']

# The tower property is a separate review proof on photo 3.
recalls.append((
    numbers['sample-variance']-1, "Tower property · Photo 3",
    r"""Let $Y$ be integrable, so $Y\in L_1$. The [[sigmafield|σ-algebras]] $\mathcal G$ and $\mathcal H$ represent available information. [[conditional|Conditioning]] on $\mathcal G$ means averaging using only that information. If $\mathcal G\subseteq\mathcal H$, prove $\mathbb E[\mathbb E(Y\mid\mathcal H)\mid\mathcal G]=\mathbb E(Y\mid\mathcal G)$ almost surely.""",
    r"""Test the defining identity against any event in the smaller σ-algebra.""",
    r"""Let $U=\mathbb E[Y\mid\mathcal H]$ and $V=\mathbb E[Y\mid\mathcal G]$. For every $A\in\mathcal G$, we also have $A\in\mathcal H$. Hence
$$\mathbb E[U\,I(A)]=\mathbb E[Y\,I(A)]=\mathbb E[V\,I(A)].$$
Since $V$ is integrable and $\mathcal G$-measurable, it satisfies the defining conditions for $\mathbb E[U\mid\mathcal G]$. Uniqueness gives equality almost surely.""",
    'conditional', tower_context
))

# The grid and the formula sheet share this order and the class arrows.
convergenceKey = [
    (r"$X_n\xrightarrow{P}X$", r"Convergence in probability. For each $\varepsilon>0$, $\mathbb P(|X_n-X|>\varepsilon)\to0$."),
    (r"$X_n\xrightarrow{\mathrm{a.s.}}X$", r"Almost sure convergence. The values $X_n(\omega)$ approach $X(\omega)$ for almost every outcome $\omega$."),
    (r"$X_n\xrightarrow{L_r}X$", r"Convergence in $L_r$. For $r>0$ and $X_n,X\in L_r$, $\mathbb E|X_n-X|^r\to0$."),
    (r"$X_n\xrightarrow{D}X$", r"Convergence in distribution. Check $F_{X_n}(x)\to F_X(x)$ at every $x\in C_X$, the continuity points of $F_X$."),
]

data=[notes,checks,recalls,corrections,terms,guides,convergenceKey]
math=re.compile(r'\$\$[^$]+?\$\$|\$[^$]+?\$')
all_m=[]
def walk(obj,fn):
 if isinstance(obj,str):return fn(obj)
 if isinstance(obj,(tuple,list)):return [walk(x,fn) for x in obj]
 if isinstance(obj,dict):return {k:walk(v,fn) for k,v in obj.items()}
 return obj
walk(data,lambda txt:all_m.extend(math.findall(txt)))
all_m=list(dict.fromkeys(all_m))
rendered=subprocess.run(['pandoc','-f','markdown','-t','html','--mathml','--wrap=none'],input='\n\n'.join(all_m),text=True,capture_output=True,check=True)
if rendered.stderr: print(rendered.stderr)
blocks=re.findall('<p>(.*?)</p>',rendered.stdout,re.S)
assert len(all_m)==len(blocks),(len(all_m),len(blocks))
mapping={}
for s,html in zip(all_m,blocks):
 if '<math' not in html or '<merror' in html:raise ValueError('Invalid formula: '+s)
 html=re.sub(r'<annotation .*?</annotation>','',html)
 # The bundled math font renders a fixed-width macron even over a whole expression.
 if r'\overline{' in s:
  html=html.replace('<mo accent="true">¯</mo>','<mo class="wide-bar" accent="true">¯</mo>')
 if s.startswith('$$'):html='<span class="eq">'+html+'</span>'
 mapping[s]=html
def term_link(match):
 key,label=match.groups()
 if key not in terms:raise ValueError('Unknown definition: '+key)
 return f'<button type="button" class="term" data-term="{key}" aria-haspopup="dialog">{label}</button>'

def lesson_link(match):
 key=match[1]
 return f'<a class="lesson-ref-link" href="#lesson/{key}">Lesson {numbers[key]}</a>'

def compile_text(txt):
 txt=re.sub(r'\{\{([a-z][a-z-]*)\}\}',lesson_link,txt)
 txt=re.sub(r'\[\[([a-z]+)\|([^\[\]$<>]+)\]\]',term_link,txt)
 return math.sub(lambda m:mapping[m[0]],txt).replace('\n',' ')

compiled=walk(data,compile_text)
Path('dist/content.js').write_text(Path('topics.js').read_text()+'\nconst [notes,checks,recalls,corrections,terms,guides,convergenceKey]='+json.dumps(compiled,ensure_ascii=False,indent=1)+';\n')
print(len(all_m),'expressions')
