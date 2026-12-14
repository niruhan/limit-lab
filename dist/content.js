const units=['Foundations','Rates & resampling','Modes of convergence','Limit theorems & inference','Strong laws & likelihood']
const lessons=[
 ['characteristic-functions','Characteristic functions','2, 4–9',9,'CFs',0],
 ['moments','Moments & Taylor expansions','5–8, 12',8,'Taylor',0],
 ['levy','Lévy’s continuity theorem','9–11',7,'Lévy',0],
 ['weak-law','Weak law of large numbers','1, 10–11, 23–24',10,'WLLN',0],
 ['sample-variance','Sample variance','2–4, 38',8,'Variance',0],
 ['clt','Central limit theorem','1, 11–15, 22–24',10,'CLT',0],
 ['rates','Rates under fractional moments','11–14, 18',9,'Rates',1],
 ['stochastic-order','Orders in probability','14–17, 46',8,'Stochastic orders',1],
 ['berry-esseen','Berry–Esseen inequality','13, 15, 18',9,'Berry–Esseen',1],
 ['bootstrap','The empirical bootstrap','15–18',12,'Bootstrap',1],
 ['probability-law','Probability versus distribution','19–24',10,'Probability & law',2],
 ['moments-tails','Lʳ convergence & tail bounds','25–28, 32–33',10,'Moments & tails',2],
 ['almost-sure','Almost sure convergence','27–33, 36',10,'Almost surely',2],
 ['borel-cantelli','Borel–Cantelli lemmas','29–33, 41, 48–50, 52',12,'Borel–Cantelli',2],
 ['mapping','Continuous mapping & joint limits','34–37',12,'Mapping',3],
 ['slutsky','Slutsky’s theorem','37, 41–47',15,'Slutsky',3],
 ['studentization','Consistency & studentization','37–39, 41',9,'Studentization',3],
 ['delta','The delta method','39–41',9,'Delta method',3],
 ['strong-law','Strong law & truncation','33, 48–54, 56',12,'Truncation',4],
 ['subsequences','Closing the strong law proof','55–58',14,'Geometric indices',4],
 ['likelihood','Maximum likelihood estimation','48, 59–61',13,'MLE',4]
].map(([id,name,pages,min,short,unit],i)=>{
 const [c,l]=[['#b29aff','#7253cb'],['#62e1c7','#008373'],['#ffb678','#b05f17'],['#76b9ff','#2f71ab'],['#f19ccd','#b44483'],['#c2d98a','#598031']][i%6]
 return {id,name,pages,min,short,unit,c,l}
})

const [notes,checks,recalls,corrections]=[
 [
  {
   "intro": "A characteristic function records a probability law by averaging points on a circle. Independence then turns the distribution of a sum into a product you can calculate.",
   "concept": "A distribution on a circle",
   "rule": "For any real random variable <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> and real frequency <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>, define <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>.</mi></mrow></semantics></math></span> Euler’s identity gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup><mo>=</mo><mo>cos</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mi>i</mi><mo>sin</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Every point has length one, so the expectation exists even if the mean of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> does not. Two random variables have the same distribution exactly when their CFs agree for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>.",
   "lab": "Average two rotating points",
   "prompt": "Take <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>∼</mo><mrow><mi mathvariant=\"normal\">B</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">l</mi><mi mathvariant=\"normal\">l</mi><mi mathvariant=\"normal\">i</mi></mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>p</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. The possible points are <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>1</mn></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi></mrow></msup></semantics></math>. Move the sliders to see where their weighted average lands. Can you make it reach zero?",
   "more": [
    [
     "The rules for sums",
     "A shift adds a phase and scaling changes the frequency. If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Y</mi></semantics></math> are independent, their CFs multiply. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mrow><mi>a</mi><mo>+</mo><mi>b</mi><mi>X</mi></mrow></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>a</mi><mi>t</mi></mrow></msup><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>b</mi><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math></span> <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mrow><mi>X</mi><mo>+</mo><mi>Y</mi></mrow></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><msub><mi>φ</mi><mi>Y</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math></span> For independent variables the expectation of the product factors. If the variables also have the same law, every factor is identical. This is why <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> observations lead to an <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>th power."
    ],
    [
     "Recognize the limit",
     "The Fourier transform of the probability law is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msub><mo>∫</mo><mi>ℝ</mi></msub><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>x</mi></mrow></msup><mspace width=\"0.167em\"></mspace><mi>d</mi><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Keep these two examples ready. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mi>c</mi><mrow><mspace width=\"0.333em\"></mspace><mtext mathvariant=\"normal\"> a.s.</mtext></mrow><mspace width=\"1.0em\"></mspace><mo>⇒</mo><mspace width=\"1.0em\"></mspace><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>c</mi><mi>t</mi></mrow></msup></mrow></semantics></math></span> <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>∼</mo><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>μ</mi><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mspace width=\"1.0em\"></mspace><mo>⇒</mo><mspace width=\"1.0em\"></mspace><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>μ</mi><mi>t</mi><mo>−</mo><msup><mi>σ</mi><mn>2</mn></msup><msup><mi>t</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></msup></mrow></semantics></math></span> Every CF satisfies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mn>1</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mo>−</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mover><mrow><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow><mo accent=\"true\">¯</mo></mover></mrow></semantics></math>."
    ],
    [
     "Three conditions from Bochner’s theorem",
     "A function on the real line is a CF exactly when it equals 1 at zero, is continuous at zero and is positive definite. In fact, every CF is uniformly continuous. Positive definiteness means that for every finite choice of real <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>t</mi><mi>j</mi></msub></semantics></math> and complex <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>z</mi><mi>j</mi></msub></semantics></math>, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><munder><mo>∑</mo><mrow><mi>j</mi><mo>,</mo><mi>k</mi></mrow></munder><msub><mi>z</mi><mi>j</mi></msub><mover><msub><mi>z</mi><mi>k</mi></msub><mo accent=\"true\">¯</mo></mover><mi>φ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>t</mi><mi>j</mi></msub><mo>−</mo><msub><mi>t</mi><mi>k</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≥</mo><mn>0</mn><mi>.</mi></mrow></semantics></math></span> To see why, insert the expectation and collect the conjugates. The sum becomes <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mo>∑</mo><mi>j</mi></msub><msub><mi>z</mi><mi>j</mi></msub><msup><mi>e</mi><mrow><mi>i</mi><msub><mi>t</mi><mi>j</mi></msub><mi>X</mi></mrow></msup><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mn>2</mn></msup></mrow></semantics></math>, which is nonnegative."
    ],
    [
     "When an MGF is enough",
     "The moment generating function is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>M</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>e</mi><mrow><mi>t</mi><mi>X</mi></mrow></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>. If finite in an open interval around zero, it determines the law and gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>M</mi><mi>X</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>k</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></msubsup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>X</mi><mi>k</mi></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>. Independence also gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>M</mi><mrow><mi>X</mi><mo>+</mo><mi>Y</mi></mrow></msub><mo>=</mo><msub><mi>M</mi><mi>X</mi></msub><msub><mi>M</mi><mi>Y</mi></msub></mrow></semantics></math> where finite. A Student t variable has a CF but its MGF diverges for every nonzero real argument."
    ]
   ],
   "proof": "Prove uniform continuity",
   "steps": [
    [
     "Factor the difference",
     "Use linearity of expectation and factor out the complex exponential. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo>+</mo><mi>h</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>h</mi><mi>X</mi></mrow></msup><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Remove the dependence on t",
     "Use <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>𝔼</mi><mi>Z</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>Z</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>=</mo><mn>1</mn></mrow></semantics></math>. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><munder><mo>sup</mo><mi>t</mi></munder><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo>+</mo><mi>h</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>h</mi><mi>X</mi></mrow></msup><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Apply dominated convergence",
     "The integrand tends to zero for each value of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> as <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>h</mi><mo>→</mo><mn>0</mn></mrow></semantics></math>, and its magnitude is at most 2. Dominated convergence sends the bound to zero for all <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> at once. No moment assumption is needed."
    ]
   ],
   "trap": "For real <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>u</mi></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>u</mi></mrow></msup><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></mrow></semantics></math>. The version <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msup><mi>e</mi><mi>z</mi></msup><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>z</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></mrow></semantics></math> fails for general complex <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>z</mi></semantics></math>. Try <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>z</mi><mo>=</mo><mn>1</mn></mrow></semantics></math>."
  },
  {
   "intro": "For a normalized sum, the characteristic function is evaluated closer and closer to zero. The first two derivatives tell you which terms survive.",
   "concept": "Read off the moments",
   "rule": "For an integer <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>k</mi><mo>≥</mo><mn>1</mn></mrow></semantics></math>, if <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>k</mi></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>, differentiating under the expectation gives <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>φ</mi><mi>X</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>k</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></msubsup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>i</mi><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>k</mi></msup><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>.</mi></mrow></semantics></math></span> At zero the exponential becomes 1, so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>φ</mi><mi>X</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>k</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></msubsup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>i</mi><mi>k</mi></msup><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>X</mi><mi>k</mi></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>. In particular, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>i</mi><mi>μ</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mi>″</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mo>−</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>X</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>.",
   "lab": "Zoom in near the origin",
   "prompt": "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> take values <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mn>1</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>1</mn></semantics></math> with equal probability. Its CF is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>cos</mo><mi>u</mi></mrow></semantics></math>. Compare the exact value at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>u</mi><mo>=</mo><mi>t</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math> with the quadratic approximation <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>−</mo><msup><mi>u</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></semantics></math>. Hold <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> fixed and increase <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>.",
   "more": [
    [
     "Two Taylor expansions",
     "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>k</mi></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>, the expansion about zero is <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><munderover><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>0</mn></mrow><mi>k</mi></munderover><mfrac><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>i</mi><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>j</mi></msup><mrow><mi>j</mi><mi>!</mi></mrow></mfrac><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>X</mi><mi>j</mi></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>u</mi><mi>k</mi></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> For the weak law use the linear term. For the CLT, center and standardize first, so the linear term vanishes. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn><mo>+</mo><mi>i</mi><mi>μ</mi><mi>u</mi><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math></span> <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn><mo>+</mo><mi>i</mi><mi>μ</mi><mi>u</mi><mo>−</mo><mfrac displaystyle=\"false\"><mn>1</mn><mn>2</mn></mfrac><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>X</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><msup><mi>u</mi><mn>2</mn></msup><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>u</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math></span> For mean zero and variance one, the second expression simplifies to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>−</mo><msup><mi>u</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>u</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>."
    ],
    [
     "How much does a derivative guarantee?",
     "The converse depends on parity. A finite derivative of order <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> at zero guarantees a finite absolute moment of order <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> when <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> is even. For odd <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> you can safely conclude finiteness through order <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>k</mi><mo>−</mo><mn>1</mn></mrow></semantics></math>. A first derivative alone need not give integrability."
    ],
    [
     "Why the remainder matters",
     "For eventually nonzero <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>a</mi><mi>n</mi></msub></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>b</mi><mi>n</mi></msub><mo>=</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>a</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>b</mi><mi>n</mi></msub><mi>/</mi><msub><mi>a</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>→</mo><mn>0</mn></mrow></semantics></math>. With <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>b</mi><mi>n</mi></msub><mo>=</mo><mi>O</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>a</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> the ratio need only stay bounded. For example, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msup><mi>n</mi><mn>2</mn></msup><mo>=</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, while <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mi>/</mi><mi>n</mi><mo>=</mo><mi>O</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and has ratio 2. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>1</mn><mo>+</mo><mi>z</mi><mi>/</mi><mi>n</mi><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>n</mi></msup><mo>→</mo><msup><mi>e</mi><mi>z</mi></msup><mi>.</mi></mrow></semantics></math></span> A term <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mi>/</mi><mi>n</mi></mrow></semantics></math> inside the brackets would change the answer to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>z</mi><mo>+</mo><mn>2</mn></mrow></msup></semantics></math>."
    ]
   ],
   "proof": "Justify the first derivative",
   "steps": [
    [
     "Write a difference quotient",
     "Fix <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> and assume <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>. The quotient is <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mspace width=\"-0.167em\"></mspace><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup><mfrac><mrow><msup><mi>e</mi><mrow><mi>i</mi><mi>h</mi><mi>X</mi></mrow></msup><mo>−</mo><mn>1</mn></mrow><mi>h</mi></mfrac><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Find an integrable bound",
     "As <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>h</mi><mo>→</mo><mn>0</mn></mrow></semantics></math>, the integrand tends to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>i</mi><mi>X</mi><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup></mrow></semantics></math>. Its magnitude is at most <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></semantics></math>, because <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>u</mi></mrow></msup><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></mrow></semantics></math> for real <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>u</mi></semantics></math>."
    ],
    [
     "Pass through the expectation",
     "Dominated convergence gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>i</mi><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>X</mi><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>. At zero this is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>i</mi><mi>μ</mi></mrow></semantics></math>. The definition of differentiability now gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn><mo>+</mo><mi>i</mi><mi>μ</mi><mi>u</mi><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>."
    ]
   ],
   "trap": "The second derivative contains the raw second moment <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>X</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>=</mo><msup><mi>σ</mi><mn>2</mn></msup><mo>+</mo><msup><mi>μ</mi><mn>2</mn></msup></mrow></semantics></math>. You may replace it by the variance only after centering."
  },
  {
   "intro": "A sequence of characteristic functions can converge at every frequency and still fail to describe a probability law. The decisive check is continuity of the limit at zero.",
   "concept": "Two ways to show convergence in law",
   "rule": "By definition <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>X</mi></mrow></semantics></math> when <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> at every continuity point of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>F</mi><mi>X</mi></msub></semantics></math>. Lévy’s continuity theorem gives an equivalent test for a specified target. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>X</mi><mo>⇔</mo><msub><mi>φ</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mspace width=\"1.0em\"></mspace><mo>∀</mo><mi>t</mi><mo>∈</mo><mi>ℝ</mi><mi>.</mi></mrow></semantics></math></span> If all you know is a pointwise limit <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>φ</mi></semantics></math>, verify that it is continuous at zero. Then it is a CF, and the laws converge to the law it identifies.",
   "lab": "One sequence converges, the other escapes",
   "prompt": "Both curves show characteristic functions. Compare normal variables whose variance shrinks with those whose variance grows. Watch the height at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>=</mo><mn>0</mn></mrow></semantics></math>, then at a fixed nonzero frequency.",
   "more": [
    [
     "A CDF can fail at a jump",
     "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mn>0</mn></mrow></semantics></math> be constants. For every fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>&lt;</mo><mn>0</mn></mrow></semantics></math> both CDFs equal zero. For fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> both eventually equal one. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>=</mo><mn>0</mn></mrow></semantics></math> the CDFs disagree for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>, since <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>0</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn></mrow></semantics></math>. This is allowed because the limit jumps at zero."
    ],
    [
     "Why the forward direction works",
     "Convergence in distribution gives convergence of expectations against bounded continuous test functions. For fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>, apply this to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>cos</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>sin</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and combine their limits. There is no requirement that the <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>n</mi></msub></semantics></math> be independent."
    ]
   ],
   "proof": "Find a pointwise limit that fails",
   "steps": [
    [
     "Write down the CF",
     "Take <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>∼</mo><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> with variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. The normal formula gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>e</mi><mrow><mo>−</mo><mi>n</mi><msup><mi>t</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></msup></mrow></semantics></math>."
    ],
    [
     "Split zero from nonzero frequencies",
     "At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>=</mo><mn>0</mn></mrow></semantics></math>, the value is always 1. For every fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>≠</mo><mn>0</mn></mrow></semantics></math>, the exponent tends to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mi>∞</mi></mrow></semantics></math>. The pointwise limit is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><mi>t</mi><mo>=</mo><mn>0</mn><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub></semantics></math>."
    ],
    [
     "Rule out a limiting law",
     "The limit jumps at zero. Every characteristic function is continuous there. If a weak limit existed, Lévy’s theorem would identify this discontinuous function as its CF, a contradiction."
    ]
   ],
   "trap": "For CDFs, inspect continuity points of the limiting CDF. For CFs, check convergence at every real <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>. The continuity condition at zero concerns the limiting CF."
  },
  {
   "intro": "The average of independent observations with a common integrable law concentrates around the population mean. The characteristic function proof still works with infinite variance.",
   "concept": "What the weak law promises",
   "rule": "The variables <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mn>1</mn></msub><mo>,</mo><msub><mi>X</mi><mn>2</mn></msub><mo>,</mo><mi>…</mi></mrow></semantics></math> are i.i.d. when they have the same distribution and their generated σ-algebras are mutually independent. Assume <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math> and write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>. Then <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>=</mo><mfrac><mn>1</mn><mi>n</mi></mfrac><munderover><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msub><mi>X</mi><mi>j</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>μ</mi><mi>.</mi></mrow></semantics></math></span> This means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mn>0</mn></mrow></semantics></math> for every fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>.",
   "lab": "How often does the mean miss?",
   "prompt": "Toss a fair coin <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> times in each of 500 experiments. The lines show five running means. The shaded band is the interval within <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ε</mi></semantics></math> of 0.5. Increase <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> and check how many of all 500 final means fall outside.",
   "more": [
    [
     "Why inspect the CF near zero?",
     "Lévy requires every fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>, but the argument of each factor is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mi>/</mi><mi>n</mi></mrow></semantics></math>. As <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> grows, that argument approaches zero for any fixed frequency. The linear Taylor expansion is enough because there are <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> factors."
    ],
    [
     "Constant limits are special",
     "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>W</mi><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>c</mi></mrow></semantics></math> for a constant <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math>, evaluate the CDFs at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>c</mi><mo>−</mo><mi>ε</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>c</mi><mo>+</mo><mi>ε</mi></mrow></semantics></math>. Both are continuity points of the limiting CDF. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>W</mi><mi>n</mi></msub><mo>−</mo><mi>c</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><msub><mi>F</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>c</mi><mo>−</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mn>1</mn><mo>−</mo><msub><mi>F</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>c</mi><mo>+</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mn>0</mn><mi>.</mi></mrow></semantics></math></span> This is the step that upgrades convergence in distribution to convergence in probability."
    ],
    [
     "A shorter proof when variance is finite",
     "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>Var</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>σ</mi><mn>2</mn></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>, independence gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>Var</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>σ</mi><mn>2</mn></msup><mi>/</mi><mi>n</mi></mrow></semantics></math>. Chebyshev’s inequality bounds the probability of missing by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>σ</mi><mn>2</mn></msup><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>n</mi><msup><mi>ε</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Infinite variance makes this particular bound useless."
    ]
   ],
   "proof": "Prove the WLLN by characteristic functions",
   "steps": [
    [
     "Separate the factors",
     "Fix a real <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>. Linearity of the exponent and independence give <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><munderover><mo>∏</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msub><mi>φ</mi><msub><mi>X</mi><mi>j</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> Identical laws make this <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msub><mi>φ</mi><msub><mi>X</mi><mn>1</mn></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>n</mi></msup></semantics></math>."
    ],
    [
     "Expand at zero",
     "The finite first absolute moment yields <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><msub><mi>X</mi><mn>1</mn></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn><mo>+</mo><mi>i</mi><mi>μ</mi><mi>u</mi><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Substitute <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>u</mi><mo>=</mo><mi>t</mi><mi>/</mi><mi>n</mi></mrow></semantics></math>. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>1</mn><mo>+</mo><mfrac><mrow><mi>i</mi><mi>μ</mi><mi>t</mi></mrow><mi>n</mi></mfrac><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>n</mi></msup><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Account for all n remainders",
     "Write the remainder as <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>r</mi><mi>n</mi></msub></semantics></math> with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><msub><mi>r</mi><mi>n</mi></msub><mo>→</mo><mn>0</mn></mrow></semantics></math>. The power is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>1</mn><mo>+</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>i</mi><mi>μ</mi><mi>t</mi><mo>+</mo><mi>n</mi><msub><mi>r</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>n</mi></msup></semantics></math>, which tends to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>i</mi><mi>μ</mi><mi>t</mi></mrow></msup></semantics></math>."
    ],
    [
     "Recognize the law",
     "The limiting function <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>i</mi><mi>μ</mi><mi>t</mi></mrow></msup></semantics></math> is the CF of a constant equal to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math>. By Lévy’s theorem <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>μ</mi></mrow></semantics></math>."
    ],
    [
     "Upgrade to convergence in probability",
     "The limit is constant, so the two CDF bounds above give <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>μ</mi></mrow></semantics></math> for any integrable i.i.d. population."
    ]
   ],
   "trap": "A single running mean can move farther away on the next toss. The WLLN concerns the probability of a fixed-size error at sample size <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. It does not require monotone improvement."
  },
  {
   "intro": "The observations are independent, but every squared residual contains the same sample mean. Rewriting the estimator around the population mean restores an i.i.d. average.",
   "concept": "Separate the average from the error",
   "rule": "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>j</mi></msub></semantics></math> be i.i.d. with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msubsup><mi>X</mi><mn>1</mn><mn>2</mn></msubsup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>. Using the denominator <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> from the lecture, expand to get the exact identity <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mover><mi>σ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi><mn>2</mn></msubsup><mo>=</mo><mfrac><mn>1</mn><mi>n</mi></mfrac><munderover><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>j</mi></msub><mo>−</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup></mrow></semantics></math></span> <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>=</mo><mfrac><mn>1</mn><mi>n</mi></mfrac><munderover><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>j</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup><mo>−</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup><mi>.</mi></mrow></semantics></math></span> The first term is an average of i.i.d. variables. The second is the cost of estimating the center.",
   "lab": "Change the center of the residuals",
   "prompt": "Use the same sample from a standard normal population. Switch between distances from the true mean and distances from the sample mean. The difference in average squared distance is exactly the squared error of the sample mean.",
   "more": [
    [
     "A useful estimator pattern",
     "Suppose <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo>=</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><msubsup><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></msubsup><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>j</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><msub><mi>R</mi><mi>n</mi></msub></mrow></semantics></math> for a fixed measurable <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>g</mi></semantics></math>. If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>θ</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>R</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mn>0</mn></mrow></semantics></math>, then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>θ</mi></mrow></semantics></math>. The remainder can depend on the data."
    ],
    [
     "Connect to the influence function notation",
     "For variance, the centered form uses <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">F</mi></mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup><mo>−</mo><msup><mi>σ</mi><mn>2</mn></msup></mrow></semantics></math>. Then <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mover><mi>σ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi><mn>2</mn></msubsup><mo>−</mo><msup><mi>σ</mi><mn>2</mn></msup><mo>=</mo><mfrac><mn>1</mn><mi>n</mi></mfrac><munder><mo>∑</mo><mi>j</mi></munder><mrow><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">F</mi></mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>j</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup><mi>.</mi></mrow></semantics></math></span> Here <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mrow><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">F</mi></mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>=</mo><mn>0</mn></mrow></semantics></math>. The parameter belongs on the left when the summand is centered. A useful small remainder must be established for the estimator in question."
    ]
   ],
   "proof": "Prove consistency of the sample variance",
   "steps": [
    [
     "Expand the square exactly",
     "Put <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>d</mi><mo>=</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi></mrow></semantics></math>. The residual is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>j</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><mi>d</mi></mrow></semantics></math>. Average its square over <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>j</mi></semantics></math>. The cross term is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mn>2</mn><mi>d</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mo>−</mo><mn>2</mn><msup><mi>d</mi><mn>2</mn></msup></mrow></semantics></math>, and adding <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>d</mi><mn>2</mn></msup></semantics></math> leaves <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><msup><mi>d</mi><mn>2</mn></msup></mrow></semantics></math>."
    ],
    [
     "Apply the weak law",
     "Define <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>j</mi></msub><mo>=</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>j</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup></mrow></semantics></math>. These are i.i.d. because the same measurable function acts on each observation separately. Their common mean is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>σ</mi><mn>2</mn></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>, so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>Y</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><msup><mi>σ</mi><mn>2</mn></msup></mrow></semantics></math>."
    ],
    [
     "Control the remainder",
     "The WLLN gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>μ</mi></mrow></semantics></math>. Continuity of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>↦</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup></mrow></semantics></math> implies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup><mover><mo>→</mo><mi>P</mi></mover><mn>0</mn></mrow></semantics></math>."
    ],
    [
     "Combine the terms",
     "By Slutsky’s theorem <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mover><mi>σ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi><mn>2</mn></msubsup><mover><mo>→</mo><mi>P</mi></mover><msup><mi>σ</mi><mn>2</mn></msup><mo>−</mo><mn>0</mn><mo>=</mo><msup><mi>σ</mi><mn>2</mn></msup></mrow></semantics></math>. The same conclusion holds with denominator <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></semantics></math> since <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>n</mi><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mn>1</mn></mrow></semantics></math>."
    ]
   ],
   "trap": "The WLLN needs only <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>Y</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>. Requiring <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Y</mi><mn>1</mn></msub></semantics></math> to have finite variance would introduce an unnecessary fourth moment condition on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mn>1</mn></msub></semantics></math>."
  },
  {
   "intro": "How can the sample mean approach a constant and still look normal? Magnifying the error by the square root of the sample size reveals the fluctuations that survive.",
   "concept": "Center and scale the error",
   "rule": "Assume i.i.d. observations with mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>&lt;</mo><msup><mi>σ</mi><mn>2</mn></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>. The classical central limit theorem states <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Z</mi><mi>n</mi></msub><mo>=</mo><mfrac><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow><mi>σ</mi></mfrac><mover><mo>→</mo><mi>d</mi></mover><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> The unscaled mean approaches <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math>. Its standard deviation is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>σ</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math>, so dividing the error by that quantity keeps its variance at one.",
   "lab": "Make a normal curve from skewed data",
   "prompt": "Draw 4,000 independent samples from an exponential law with mean 1 and variance 1. Each sample has size <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. Compare the histogram of the means with the histogram of their standardized errors.",
   "more": [
    [
     "Why a square root?",
     "With <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>j</mi></msub><mo>=</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>j</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mi>σ</mi></mrow></semantics></math>, the mean of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Y</mi><mi>j</mi></msub></semantics></math> is zero and its variance is one. The variance of the sum is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. Dividing by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mi>n</mi></msqrt></semantics></math> gives variance one. The same scale makes the quadratic Taylor term of size <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math>, just large enough to survive the <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>th power."
    ],
    [
     "What can be approximated?",
     "For large <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>, the CLT suggests <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></semantics></math> is approximately <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>μ</mi><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. For normal observations this formula is exact for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. With a skewed population, the finite-sample distribution can still have a visible tail."
    ],
    [
     "The version with units",
     "Multiplying the standardized limit by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>σ</mi></semantics></math> gives the form in photos 12–13. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mover><mo>→</mo><mi>d</mi></mover><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> Its CF limit is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mo>−</mo><msup><mi>σ</mi><mn>2</mn></msup><msup><mi>t</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></msup></semantics></math>. At zero variance every observation equals the mean almost surely. The centered sum is then zero and standardization is undefined. A third moment enters a bound on accuracy, not this limit."
    ]
   ],
   "proof": "Derive the normal limit",
   "steps": [
    [
     "Work with standardized observations",
     "Set <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>j</mi></msub><mo>=</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>j</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mi>σ</mi></mrow></semantics></math>. Then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Z</mi><mi>n</mi></msub><mo>=</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup><msub><mo>∑</mo><mi>j</mi></msub><msub><mi>Y</mi><mi>j</mi></msub></mrow></semantics></math>. Independence and identical laws give <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><msub><mi>Z</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mo minsize=\"1.2\" maxsize=\"1.2\" stretchy=\"false\" form=\"prefix\">[</mo><msub><mi>φ</mi><mi>Y</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>/</mi><msqrt><mi>n</mi></msqrt><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><msup><mo minsize=\"1.2\" maxsize=\"1.2\" stretchy=\"false\" form=\"postfix\">]</mo><mi>n</mi></msup><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Use the quadratic term",
     "The linear term vanishes because <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msub><mi>Y</mi><mi>j</mi></msub><mo>=</mo><mn>0</mn></mrow></semantics></math>. Since <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msubsup><mi>Y</mi><mi>j</mi><mn>2</mn></msubsup><mo>=</mo><mn>1</mn></mrow></semantics></math>, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>Y</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn><mo>−</mo><msup><mi>u</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>u</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Take the nth power",
     "For fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> substitute <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>u</mi><mo>=</mo><mi>t</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math> and use <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mspace width=\"0.167em\"></mspace><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mn>0</mn></mrow></semantics></math>. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><msub><mi>Z</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>1</mn><mo>−</mo><mfrac><msup><mi>t</mi><mn>2</mn></msup><mrow><mn>2</mn><mi>n</mi></mrow></mfrac><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>n</mi></msup><mo>→</mo><msup><mi>e</mi><mrow><mo>−</mo><msup><mi>t</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></msup><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Apply Lévy’s theorem",
     "The limit is the standard normal CF for every real <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>. Therefore <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Z</mi><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>."
    ]
   ],
   "trap": "The limit of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></semantics></math> is a point mass. A fixed nondegenerate normal law appears after centering and scaling. Existence of the MGF near zero is unnecessary."
  },
  {
   "key": "rates",
   "intro": "A law of large numbers says the error vanishes. How much can you magnify that error before it becomes visible again? The answer depends on the moment you can afford.",
   "concept": "Between the weak law and the CLT",
   "rule": "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>j</mi></msub></semantics></math> be i.i.d., <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>=</mo><mi>𝔼</mi><msub><mi>X</mi><mn>1</mn></msub></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math> for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>≤</mo><mi>r</mi><mo>&lt;</mo><mn>2</mn></mrow></semantics></math>. Set <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>S</mi><mi>n</mi></msub><mo>=</mo><msubsup><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></msubsup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>j</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Then <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mfrac><msub><mi>S</mi><mi>n</mi></msub><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mi>r</mi></mrow></msup></mfrac><mo>=</mo><msup><mi>n</mi><mrow><mn>1</mn><mo>−</mo><mn>1</mn><mi>/</mi><mi>r</mi></mrow></msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mover><mo>→</mo><mi>P</mi></mover><mn>0</mn><mi>.</mi></mrow></semantics></math></span> Equivalently, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo>=</mo><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mi>r</mi><mo>−</mo><mn>1</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. The endpoint <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>1</mn></mrow></semantics></math> gives the WLLN. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>2</mn></mrow></semantics></math> with finite positive variance, the CLT gives a nondegenerate limit instead.",
   "lab": "Find the critical scale",
   "prompt": "Teaching example. For independent fair signs, compare the exact standard deviation of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>S</mi><mi>n</mi></msub><mi>/</mi><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mi>r</mi></mrow></msup></mrow></semantics></math> with that of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>S</mi><mi>n</mi></msub><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math>. Move <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>r</mi></semantics></math> towards 2. Can either spread shrink at the endpoint?",
   "more": [
    [
     "A fractional remainder",
     "With <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>U</mi><mo>=</mo><msub><mi>X</mi><mn>1</mn></msub><mo>−</mo><mi>μ</mi></mrow></semantics></math>, the inequality <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>U</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>≤</mo><msup><mn>2</mn><mrow><mi>r</mi><mo>−</mo><mn>1</mn></mrow></msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>+</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> gives integrability of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>U</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup></semantics></math>. A fractional moment controls the remainder even though there is no fractional derivative in this argument."
    ],
    [
     "What the rate leaves open",
     "This proves convergence in probability. The stronger Marcinkiewicz–Zygmund law gives the almost sure conclusion under these i.i.d. assumptions. The CF calculation alone establishes only the weaker result."
    ],
    [
     "Other normalizations on photo 18",
     "A finite fractional moment alone does not identify a stable limit. A non-Gaussian stable limit requires suitable tail and normalization hypotheses. The unit-root example concerns dependence. In a driftless random walk started at zero with standard normal innovations, the no-intercept least-squares slope has <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mover><mi>ρ</mi><mo accent=\"true\">̂</mo></mover><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> converging in law to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>W</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>2</mn><msubsup><mo>∫</mo><mn>0</mn><mn>1</mn></msubsup><mi>W</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup><mspace width=\"0.167em\"></mspace><mi>d</mi><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> for standard Brownian motion <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>W</mi></semantics></math>. This is a separate model."
    ]
   ],
   "proof": "Derive the fractional rate by CFs",
   "steps": [
    [
     "Bound the exponential remainder",
     "Put <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>R</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>v</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>v</mi></mrow></msup><mo>−</mo><mn>1</mn><mo>−</mo><mi>i</mi><mi>v</mi></mrow></semantics></math>. Integrating <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>i</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>s</mi></mrow></msup><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>R</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>v</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><msup><mi>v</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></semantics></math>. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>v</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mn>1</mn></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>R</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>v</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mn>2</mn><mo>+</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>v</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mn>3</mn><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>v</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup></mrow></semantics></math>. Thus <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>R</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>v</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mn>3</mn><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>v</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup></mrow></semantics></math> everywhere."
    ],
    [
     "Use the strict inequality",
     "For fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>U</mi></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>R</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>U</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>→</mo><mn>0</mn></mrow></semantics></math> as <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>→</mo><mn>0</mn></mrow></semantics></math> since <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mo>−</mo><mi>r</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>. The integrable bound <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>3</mn><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>U</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup></mrow></semantics></math> gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mi>R</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>U</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> by dominated convergence."
    ],
    [
     "Center before taking powers",
     "Since <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mi>U</mi><mo>=</mo><mn>0</mn></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>U</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. At every fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>, independence gives <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mrow><msub><mi>S</mi><mi>n</mi></msub><mi>/</mi><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mi>r</mi></mrow></msup></mrow></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msub><mi>φ</mi><mi>U</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>/</mi><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mi>r</mi></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>n</mi></msup><mo>=</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>1</mn><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>n</mi></msup><mo>→</mo><mn>1</mn><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Identify the limit",
     "The constant CF 1 is the law concentrated at zero. Lévy gives convergence in law, and a constant limit upgrades it to convergence in probability."
    ]
   ],
   "trap": "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>2</mn></mrow></semantics></math> the quadratic remainder generally survives. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&lt;</mo><mn>2</mn></mrow></semantics></math> the rate can be slow when <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>r</mi></semantics></math> is close to one."
  },
  {
   "key": "stochastic-order",
   "intro": "A normal random variable is unbounded, yet one large interval captures almost all its mass. Boundedness in probability asks for an interval that works for the entire late part of a sequence.",
   "concept": "Two different quantifiers",
   "rule": "For deterministic <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>a</mi><mi>n</mi></msub><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Z</mi><mi>n</mi></msub><mo>=</mo><msub><mi>X</mi><mi>n</mi></msub><mi>/</mi><msub><mi>a</mi><mi>n</mi></msub></mrow></semantics></math>. Then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>a</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>Z</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mn>0</mn></mrow></semantics></math> for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>. In contrast, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>a</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> means that for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>η</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> there exist <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>N</mi></semantics></math> such that <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>Z</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>&lt;</mo><mi>η</mi><mspace width=\"1.0em\"></mspace><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>n</mi><mo>≥</mo><mi>N</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> With deterministic sequences these reduce to little-o and big-O. A fixed threshold tests vanishing. An adjustable threshold tests tightness.",
   "lab": "How wide must the band be?",
   "prompt": "Teaching example. Compare <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Z</mi><mi>n</mi></msub></semantics></math> uniform on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mo>−</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math> with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Z</mi><mi>n</mi></msub></semantics></math> uniform on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mo>−</mo><mn>1</mn><mi>/</mi><msqrt><mi>n</mi></msqrt><mo>,</mo><mn>1</mn><mi>/</mi><msqrt><mi>n</mi></msqrt><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math>. The plot shows <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>Z</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> as you vary the cutoff. Hold <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>M</mi></semantics></math> below 1 and increase <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>.",
   "more": [
    [
     "Read a rate from the CLT",
     "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> converges to a nondegenerate normal law, then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo>=</mo><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. It cannot be <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> since that would force a degenerate limit. A bounded sequence in probability times a vanishing deterministic sequence is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>."
    ],
    [
     "The product rule",
     "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>U</mi><mi>n</mi></msub><mo>=</mo><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>V</mi><mi>n</mi></msub><mo>=</mo><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, fix <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>,</mo><mi>η</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>. Choose <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>V</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>&lt;</mo><mi>η</mi><mi>/</mi><mn>2</mn></mrow></semantics></math> eventually. Then <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>U</mi><mi>n</mi></msub><msub><mi>V</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>V</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>U</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mi>/</mi><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> The second term is eventually below <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>η</mi><mi>/</mi><mn>2</mn></mrow></semantics></math>. No independence was used."
    ]
   ],
   "proof": "Prove weak convergence implies tightness",
   "steps": [
    [
     "Choose the tail budget",
     "Suppose <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Z</mi><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>Z</mi></mrow></semantics></math> with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Z</mi></semantics></math> real. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>η</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, choose <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> large enough that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>Z</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mo>−</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mn>1</mn><mo>−</mo><msub><mi>F</mi><mi>Z</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>&lt;</mo><mi>η</mi><mi>/</mi><mn>2</mn></mrow></semantics></math>."
    ],
    [
     "Avoid atoms",
     "Choose both <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mi>M</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>M</mi></semantics></math> to be continuity points of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>F</mi><mi>Z</mi></msub></semantics></math>. This is possible because the set of jumps is countable and enlarging <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>M</mi></semantics></math> only improves the bound."
    ],
    [
     "Pass to a fixed threshold",
     "Use the two CDF tails. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>Z</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><msub><mi>F</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mo>−</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mn>1</mn><mo>−</mo><msub><mi>F</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> The right side converges to a number below <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>η</mi><mi>/</mi><mn>2</mn></mrow></semantics></math>. It is eventually below <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>η</mi></semantics></math>. This proves <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>."
    ]
   ],
   "trap": "A single deterministic bound holding almost surely is stronger than <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. The cutoff may depend on the tail budget, but must work for all sufficiently large indices."
  },
  {
   "key": "berry-esseen",
   "intro": "The CLT gives the limiting shape. Berry–Esseen controls the largest vertical discrepancy between the finite-sample CDF and the normal CDF, including near a jump.",
   "concept": "A uniform error bound",
   "rule": "For i.i.d. observations with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>&lt;</mo><msup><mi>σ</mi><mn>2</mn></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ρ</mi><mo>=</mo><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mn>3</mn></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>, set <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Z</mi><mi>n</mi></msub><mo>=</mo><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mi>σ</mi></mrow></semantics></math>. For an absolute constant <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>C</mi></semantics></math>, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>D</mi><mi>n</mi></msub><mo>=</mo><munder><mo>sup</mo><mi>x</mi></munder><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>F</mi><msub><mi>Z</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><mi>Φ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mfrac><mrow><mi>C</mi><mi>ρ</mi></mrow><mrow><msup><mi>σ</mi><mn>3</mn></msup><msqrt><mi>n</mi></msqrt></mrow></mfrac><mi>.</mi></mrow></semantics></math></span> Here <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Φ</mi></semantics></math> is the standard normal CDF. Rescaling the horizontal cutoff for both distributions by the same positive standard deviation gives the version for the unstandardized error in the notes.",
   "lab": "Look on both sides of a jump",
   "prompt": "For Bernoulli observations the standardized count has an exact staircase CDF. Change <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> and the success probability. The highlighted segment marks the largest gap, including a possible left limit.",
   "more": [
    [
     "Check the units",
     "For Bernoulli probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>p</mi></semantics></math>, put <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>q</mi><mo>=</mo><mn>1</mn><mo>−</mo><mi>p</mi></mrow></semantics></math>. The variance is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>p</mi><mi>q</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ρ</mi><mo>=</mo><mi>p</mi><mi>q</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>p</mi><mn>2</mn></msup><mo>+</mo><msup><mi>q</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. The moment ratio <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>p</mi><mn>2</mn></msup><mo>+</mo><msup><mi>q</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><msqrt><mrow><mi>p</mi><mi>q</mi></mrow></msqrt></mrow></semantics></math> grows near the endpoints. A very rare outcome can make a normal approximation poor."
    ],
    [
     "What the theorem supplies",
     "Use the inequality as the lecture theorem. The following proof shows why its order cannot generally be improved. An interval probability computed as a difference of two CDFs incurs at most <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><msub><mi>D</mi><mi>n</mi></msub></mrow></semantics></math> error."
    ]
   ],
   "proof": "Show that the order can be sharp",
   "steps": [
    [
     "Use a fair coin",
     "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>K</mi><mo>∼</mo><mrow><mi mathvariant=\"normal\">B</mi><mi mathvariant=\"normal\">i</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">m</mi><mi mathvariant=\"normal\">i</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">l</mi></mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>2</mn><mi>m</mi><mo>,</mo><mn>1</mn><mi>/</mi><mn>2</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Its standardized version has an atom at zero with mass <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>p</mi><mi>m</mi></msub><mo>=</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mfrac linethickness=\"0\"><mrow><mn>2</mn><mi>m</mi></mrow><mi>m</mi></mfrac><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><msup><mn>4</mn><mrow><mo>−</mo><mi>m</mi></mrow></msup></mrow></semantics></math>."
    ],
    [
     "Compare both limits",
     "At zero the CDF jumps by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>p</mi><mi>m</mi></msub></semantics></math>. Any continuous approximating CDF has the same value on both sides in the limit. The triangle inequality forces a supremum error of at least <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>p</mi><mi>m</mi></msub><mi>/</mi><mn>2</mn></mrow></semantics></math>."
    ],
    [
     "Evaluate the mass",
     "Stirling’s formula gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>p</mi><mi>m</mi></msub><mo>∼</mo><mn>1</mn><mi>/</mi><msqrt><mrow><mi>π</mi><mi>m</mi></mrow></msqrt></mrow></semantics></math>. Thus <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mrow><mn>2</mn><mi>m</mi></mrow></msqrt><mspace width=\"0.167em\"></mspace><msub><mi>D</mi><mrow><mn>2</mn><mi>m</mi></mrow></msub></mrow></semantics></math> stays bounded away from zero even though every moment exists."
    ]
   ],
   "trap": "A third absolute moment permits an <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>O</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> upper bound. It does not imply little-o. For a normal population the discrepancy is exactly zero for every sample size."
  },
  {
   "key": "bootstrap",
   "intro": "In the original experiment the population is unknown. In the bootstrap experiment the observed data are fixed and become the population. Their respective means are <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></semantics></math>.",
   "concept": "Condition on the observations",
   "rule": "Given i.i.d. data, sample <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> indices independently and uniformly with replacement. The resampled values have conditional CDF <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mfrac><mn>1</mn><mi>n</mi></mfrac><munderover><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><msub><mi>X</mi><mi>j</mi></msub><mo>≤</mo><mi>x</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub><mi>.</mi></mrow></semantics></math></span> Write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>ℙ</mi><mo>*</mo></msup><mo>,</mo><msup><mi>𝔼</mi><mo>*</mo></msup></mrow></semantics></math> for this conditional law. Then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>𝔼</mi><mo>*</mo></msup><msubsup><mi>X</mi><mn>1</mn><mo>*</mo></msubsup><mo>=</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mo>Var</mo><mo>*</mo></msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msubsup><mi>X</mi><mn>1</mn><mo>*</mo></msubsup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msubsup><mi>S</mi><mi>n</mi><mn>2</mn></msubsup></mrow></semantics></math> with denominator <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. Use <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msubsup><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi><mo>*</mo></msubsup><mo>−</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> to approximate the law of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>.",
   "lab": "Replace the coin by the data",
   "prompt": "The real coin is fair. Choose how many heads were observed in a sample of size <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. The bootstrap coin has probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>k</mi><mi>/</mi><mi>n</mi></mrow></semantics></math> of heads. Compare both centered CDFs exactly, without Monte Carlo noise. Try an odd <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>, then try all heads.",
   "more": [
    [
     "Replacement matters",
     "There are <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mi>n</mi></msup></semantics></math> ordered index samples with replacement, versus <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mi>!</mi></mrow></semantics></math> permutations. Each permutation leaves the mean unchanged. Repeated values can yield fewer distinct data sequences. To estimate a variance estimator’s sampling variance, recompute that estimator on each resample and take the sample variance of the replicates."
    ],
    [
     "Check the claimed refinement",
     "For odd <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> with fair coins, the true centered count lies on half-integers while the bootstrap centered count lies on integers, before division by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mi>n</mi></msqrt></semantics></math>. At a central true jump the bootstrap CDF is continuous. The jump mass is of order <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup></semantics></math> by Stirling, so the uniform gap cannot be <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Studentization and further regularity matter for higher-order results."
    ]
   ],
   "proof": "Prove conditional consistency with a third moment",
   "steps": [
    [
     "Specify the target",
     "Assume <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mn>3</mn></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>σ</mi><mn>2</mn></msup><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>. Write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>G</mi><mi>n</mi><mo>*</mo></msubsup></semantics></math> for the conditional CDF of the centered bootstrap root and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>G</mi><mi>n</mi></msub></semantics></math> for the original root’s CDF."
    ],
    [
     "Control the empirical moments",
     "The strong law gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>→</mo><mi>μ</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>S</mi><mi>n</mi><mn>2</mn></msubsup><mo>→</mo><msup><mi>σ</mi><mn>2</mn></msup></mrow></semantics></math> almost surely. Also <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>ρ</mi><mi>n</mi><mo>*</mo></msubsup><mo>=</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><msub><mo>∑</mo><mi>j</mi></msub><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>j</mi></msub><mo>−</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mn>3</mn></msup></mrow></semantics></math> is eventually bounded almost surely, since <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>a</mi><mo>−</mo><mi>b</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mn>3</mn></msup><mo>≤</mo><mn>4</mn><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>a</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mn>3</mn></msup><mo>+</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>b</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mn>3</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>."
    ],
    [
     "Apply Berry–Esseen conditionally",
     "On each such path <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>S</mi><mi>n</mi></msub><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> eventually. The conditional draws are i.i.d., so <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><munder><mo>sup</mo><mi>x</mi></munder><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msubsup><mi>G</mi><mi>n</mi><mo>*</mo></msubsup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><mi>Φ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mi>/</mi><msub><mi>S</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mfrac><mrow><mi>C</mi><msubsup><mi>ρ</mi><mi>n</mi><mo>*</mo></msubsup></mrow><mrow><msubsup><mi>S</mi><mi>n</mi><mn>3</mn></msubsup><msqrt><mi>n</mi></msqrt></mrow></mfrac><mo>→</mo><mn>0</mn><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Compare with the real experiment",
     "The normal CDFs with scales <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>S</mi><mi>n</mi></msub></semantics></math> converge uniformly to the one with scale <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>σ</mi></semantics></math>. Indeed the scale derivative has magnitude at most <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>sup</mo><mi>z</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>z</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>Φ</mi><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>z</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mi>s</mi></mrow></semantics></math> at scale <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>s</mi></semantics></math>, bounded near <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>σ</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>. Apply Berry–Esseen to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>G</mi><mi>n</mi></msub></semantics></math> and the triangle inequality. The uniform gap between <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>G</mi><mi>n</mi><mo>*</mo></msubsup></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>G</mi><mi>n</mi></msub></semantics></math> tends to zero almost surely."
    ]
   ],
   "trap": "The empirical scale is random. Convergence to the same limit does not specify how fast the two distributions approach each other."
  },
  {
   "key": "probability-law",
   "intro": "Two variables can have identical histograms and be far apart on every outcome. Probability convergence compares paired values on one space. Distributional convergence sees only the marginal laws.",
   "concept": "Compare the events",
   "rule": "On a common probability space, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>X</mi></mrow></semantics></math> means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mn>0</mn></mrow></semantics></math> for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>. This implies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>X</mi></mrow></semantics></math>. If the target is a constant <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math>, both directions hold. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>c</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><msub><mi>F</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>c</mi><mo>−</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mn>1</mn><mo>−</mo><msub><mi>F</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>c</mi><mo>+</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> Under weak convergence to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math>, these cutoffs are continuity points with limiting CDF values 0 and 1.",
   "lab": "Move a CDF inside the bounds",
   "prompt": "Teaching example. Take <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> uniform on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><mi>X</mi><mo>+</mo><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math>. Choose a tolerance. Compare the shifted CDF with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo>−</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo>+</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. When <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi><mo>&gt;</mo><mi>ε</mi></mrow></semantics></math>, the proof also needs an error probability.",
   "more": [
    [
     "Reverse the signs",
     "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> be equally likely to be <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mn>1</mn></mrow></semantics></math> or <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>1</mn></semantics></math> and take <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>n</mi></msub><mo>=</mo><mo>−</mo><mi>X</mi></mrow></semantics></math> for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. Then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Y</mi><mi>n</mi></msub></semantics></math> has exactly the law of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math>, but <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>Y</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>=</mo><mn>2</mn></mrow></semantics></math> almost surely. Matching laws cannot force closeness on this space."
    ],
    [
     "Why you cannot subtract a CLT limit",
     "For a single i.i.d. sequence with finite positive variance write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>T</mi><mi>n</mi></msub><mo>=</mo><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mi>σ</mi></mrow></semantics></math>. For the next independent block define <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>T</mi><msub><mi>′</mi><mi>n</mi></msub></mrow></semantics></math> in the same way. Then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>T</mi><mrow><mn>2</mn><mi>n</mi></mrow></msub><mo>−</mo><msub><mi>T</mi><mi>n</mi></msub><mo>=</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><msqrt><mn>2</mn></msqrt><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><msub><mi>T</mi><mi>n</mi></msub><mo>+</mo><mi>T</mi><msub><mi>′</mi><mi>n</mi></msub><mi>/</mi><msqrt><mn>2</mn></msqrt></mrow></semantics></math>. Independence factors the CF, so the CLT gives a normal limit of variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mo>−</mo><msqrt><mn>2</mn></msqrt><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>. Convergence in probability to any variable would force that difference to vanish."
    ]
   ],
   "proof": "Prove the CDF sandwich",
   "steps": [
    [
     "Isolate the bad event",
     "Fix a continuity point <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math> of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>F</mi><mi>X</mi></msub></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>. Write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>B</mi><mi>n</mi></msub><mo>=</mo><mo stretchy=\"false\" form=\"prefix\">{</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></semantics></math>. Its probability tends to zero."
    ],
    [
     "Upper bound",
     "On <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>B</mi><mi>n</mi><mi>c</mi></msubsup></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>≤</mo><mi>x</mi></mrow></semantics></math> implies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>≤</mo><mi>x</mi><mo>+</mo><mi>ε</mi></mrow></semantics></math>. Thus <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo>+</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>B</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>."
    ],
    [
     "Lower bound",
     "On <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>B</mi><mi>n</mi><mi>c</mi></msubsup></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>≤</mo><mi>x</mi><mo>−</mo><mi>ε</mi></mrow></semantics></math> implies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>≤</mo><mi>x</mi></mrow></semantics></math>. Thus <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≥</mo><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo>−</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>B</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>."
    ],
    [
     "Take the limits in order",
     "First take liminf and limsup in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. Both lie in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo>−</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>,</mo><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo>+</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math>. Now let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>↓</mo><mn>0</mn></mrow></semantics></math> and use continuity at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>."
    ]
   ],
   "trap": "The bad event is an absolute difference. For the reverse implication with a point mass, never test the CDF at the jump itself."
  },
  {
   "key": "moments-tails",
   "intro": "A rare event can disappear in probability and still carry most of the expected loss. To decide which mode of convergence holds, track both the size of a mistake and how often it occurs.",
   "concept": "Markov turns size into probability",
   "rule": "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> and variables in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>L</mi><mi>r</mi></msup></semantics></math>, convergence in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>r</mi></semantics></math>th mean means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>→</mo><mn>0</mn></mrow></semantics></math>. Since <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>ε</mi><mi>r</mi></msup><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>Z</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub><mo>≤</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>Z</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup></mrow></semantics></math>, taking expectations yields <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mfrac><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup></mrow><msup><mi>ε</mi><mi>r</mi></msup></mfrac><mi>.</mi></mrow></semantics></math></span> Thus <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>L</mi><mi>r</mi></msup></semantics></math> implies probability convergence. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>2</mn></mrow></semantics></math> this is mean square convergence. An i.i.d. mean with finite variance has MSE <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>σ</mi><mn>2</mn></msup><mi>/</mi><mi>n</mi></mrow></semantics></math> about <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math>.",
   "lab": "Follow a shrinking spike",
   "prompt": "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>U</mi></semantics></math> be uniform on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math> and use the same draw for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. Set <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><mi>n</mi><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><mi>U</mi><mo>≤</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub></mrow></semantics></math>. The shaded area represents <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup></mrow></semantics></math>. Move <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>r</mi></semantics></math> across 1 as the support shrinks.",
   "more": [
    [
     "One counterexample, three regimes",
     "Every fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>U</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> eventually lies outside the spike, so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>→</mo><mn>0</mn></mrow></semantics></math> almost surely. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>&lt;</mo><mi>ε</mi><mo>&lt;</mo><mn>1</mn></mrow></semantics></math>, the error probability is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math>. But <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>=</mo><msup><mi>n</mi><mrow><mi>r</mi><mo>−</mo><mn>1</mn></mrow></msup></mrow></semantics></math>. It vanishes for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&lt;</mo><mn>1</mn></mrow></semantics></math>, stays one at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>1</mn></mrow></semantics></math>, and diverges for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&gt;</mo><mn>1</mn></mrow></semantics></math>."
    ],
    [
     "Test a moment by tails",
     "For any <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, the criterion is <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>&lt;</mo><mi>∞</mi><mo>⇔</mo><munderover><mo>∑</mo><mrow><mi>n</mi><mo>=</mo><mn>1</mn></mrow><mo accent=\"false\">∞</mo></munderover><msup><mi>n</mi><mrow><mi>r</mi><mo>−</mo><mn>1</mn></mrow></msup><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>&lt;</mo><mi>∞</mi><mi>.</mi></mrow></semantics></math></span> For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>1</mn></mrow></semantics></math> this is exactly the series needed to truncate observations in the strong law."
    ],
    [
     "Normal tails",
     "For a standard normal <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Z</mi></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>Z</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>a</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>∼</mo><msqrt><mrow><mn>2</mn><mi>/</mi><mi>π</mi></mrow></msqrt><mspace width=\"0.167em\"></mspace><msup><mi>e</mi><mrow><mo>−</mo><msup><mi>a</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></msup><mi>/</mi><mi>a</mi></mrow></semantics></math> as <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>→</mo><mi>∞</mi></mrow></semantics></math>. This follows by l’Hôpital’s rule applied to the tail integral and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>e</mi><mrow><mo>−</mo><msup><mi>a</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></msup><mi>/</mi><mi>a</mi></mrow></semantics></math>. The missing factor matters for equivalence."
    ]
   ],
   "proof": "Prove the tail-sum criterion",
   "steps": [
    [
     "Write the area",
     "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Y</mi><mo>=</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></mrow></semantics></math>. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>Y</mi><mi>r</mi></msup><mo>=</mo><msubsup><mo>∫</mo><mn>0</mn><mi>∞</mi></msubsup><mi>r</mi><msup><mi>t</mi><mrow><mi>r</mi><mo>−</mo><mn>1</mn></mrow></msup><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><mi>Y</mi><mo>&gt;</mo><mi>t</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub><mspace width=\"0.167em\"></mspace><mi>d</mi><mi>t</mi></mrow></semantics></math>. Tonelli allows expectation inside because the integrand is nonnegative."
    ],
    [
     "Separate the origin",
     "The integral of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><msup><mi>t</mi><mrow><mi>r</mi><mo>−</mo><mn>1</mn></mrow></msup><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>Y</mi><mo>&gt;</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math> is at most one. For each <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>≥</mo><mn>1</mn></mrow></semantics></math> the integral on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>n</mi><mo>,</mo><mi>n</mi><mo>+</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math> lies between the two endpoint tails times <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>n</mi><mo>+</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>r</mi></msup><mo>−</mo><msup><mi>n</mi><mi>r</mi></msup></mrow></semantics></math>."
    ],
    [
     "Compare positive series",
     "By the mean value theorem <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>n</mi><mo>+</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>r</mi></msup><mo>−</mo><msup><mi>n</mi><mi>r</mi></msup></mrow></semantics></math> lies between positive constant multiples of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mrow><mi>r</mi><mo>−</mo><mn>1</mn></mrow></msup></semantics></math>. Shifting the index of the lower bound by one preserves convergence because consecutive weights have bounded ratios. This proves both directions."
    ]
   ],
   "trap": "A finite <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>r</mi></semantics></math>th moment implies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>t</mi><mi>r</mi></msup><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mn>0</mn></mrow></semantics></math> by bounding it by the truncated tail expectation. The converse can fail, for example with a tail proportional to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>t</mi><mi>r</mi></msup><mo>log</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> for large <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>."
  },
  {
   "key": "almost-sure",
   "intro": "A different small set can be exceptional at each time. Almost sure convergence asks whether one outcome keeps returning to those sets, however late you start watching.",
   "concept": "One path, all sufficiently late times",
   "rule": "Write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mo stretchy=\"false\" form=\"prefix\">{</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></semantics></math>. Almost sure convergence means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mo stretchy=\"false\" form=\"prefix\">{</mo><mi>ω</mi><mo>:</mo><msub><mi>X</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ω</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mi>X</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ω</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"false\" form=\"postfix\">}</mo><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn></mrow></semantics></math>. Equivalently, for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><munder><mo>lim</mo><mrow><mi>k</mi><mo>→</mo><mi>∞</mi></mrow></munder><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><munder><mo>⋃</mo><mrow><mi>n</mi><mo>≥</mo><mi>k</mi></mrow></munder><msub><mi>A</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>0</mn><mi>.</mi></mrow></semantics></math></span> The event includes any later failure. Its probability bounds <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>A</mi><mi>k</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, proving almost sure convergence implies convergence in probability.",
   "lab": "Run the typewriter sequence",
   "prompt": "Scan the dyadic intervals of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"false\" form=\"prefix\">[</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\" form=\"postfix\">)</mo></mrow></semantics></math> from left to right, halving the width after each pass. At time <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>=</mo><msup><mn>2</mn><mi>m</mi></msup><mo>+</mo><mi>j</mi></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>n</mi></msub></semantics></math> is the indicator of the <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>j</mi></semantics></math>th interval, starting at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>j</mi><mo>=</mo><mn>0</mn></mrow></semantics></math>. Follow one fixed outcome through several rows.",
   "more": [
    [
     "Why the converse fails",
     "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>≤</mo><mi>j</mi><mo>&lt;</mo><msup><mn>2</mn><mi>m</mi></msup></mrow></semantics></math>, use <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"false\" form=\"prefix\">[</mo><mi>j</mi><mi>/</mi><msup><mn>2</mn><mi>m</mi></msup><mo>,</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>j</mi><mo>+</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><msup><mn>2</mn><mi>m</mi></msup><mo stretchy=\"false\" form=\"postfix\">)</mo></mrow></semantics></math>. Exactly one interval per row contains any given outcome. Under uniform measure, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>=</mo><msup><mn>2</mn><mrow><mo>−</mo><mi>m</mi></mrow></msup><mo>→</mo><mn>0</mn></mrow></semantics></math> for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>. Yet each path hits 1 once in every row and 0 infinitely often."
    ],
    [
     "Keep the arrows straight",
     "Almost sure convergence and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>L</mi><mi>r</mi></msup></semantics></math> convergence both imply probability convergence, which implies convergence in law. Neither of the first two implies the other in general. Compare the typewriter with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><mi>U</mi><mo>≤</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub></mrow></semantics></math> at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>1</mn></mrow></semantics></math>. For general <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> replace the height by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mi>r</mi></mrow></msup></semantics></math>."
    ]
   ],
   "proof": "Prove the tail-union characterization",
   "steps": [
    [
     "Negate the pathwise definition",
     "A path fails to converge to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> exactly when it exceeds some positive tolerance infinitely often. Shrinking a tolerance handles the difference between strict and weak inequalities."
    ],
    [
     "Use countably many thresholds",
     "Write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>B</mi><mi>ε</mi></msub><mo>=</mo><msub><mo>⋂</mo><mrow><mi>k</mi><mo>≥</mo><mn>1</mn></mrow></msub><msub><mo>⋃</mo><mrow><mi>n</mi><mo>≥</mo><mi>k</mi></mrow></msub><msub><mi>A</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. The failure event equals <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>⋃</mo><mrow><mi>m</mi><mo>≥</mo><mn>1</mn></mrow></msub><msub><mi>B</mi><mrow><mn>1</mn><mi>/</mi><mi>m</mi></mrow></msub></mrow></semantics></math>. Its probability is zero exactly when every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>B</mi><mrow><mn>1</mn><mi>/</mi><mi>m</mi></mrow></msub></semantics></math> has probability zero. By inclusion this then holds for every positive tolerance."
    ],
    [
     "Use continuity from above",
     "For fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ε</mi></semantics></math>, the tail unions decrease to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>B</mi><mi>ε</mi></msub></semantics></math>. Their probabilities therefore tend to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>B</mi><mi>ε</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, proving the equivalence."
    ]
   ],
   "trap": "The index after which a path stays close may depend on the outcome and the tolerance. A pointwise argument on one probability-one set must cover all tolerances."
  },
  {
   "key": "borel-cantelli",
   "intro": "If the event probabilities have a finite sum, almost every outcome sees only finitely many hits. If the budget is infinite, dependence determines whether that reasoning can be reversed.",
   "concept": "Two lemmas for repeated events",
   "rule": "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>A</mi><mo>=</mo><msub><mo>limsup</mo><mi>n</mi></msub><msub><mi>A</mi><mi>n</mi></msub></mrow></semantics></math> be the event that infinitely many <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>A</mi><mi>n</mi></msub></semantics></math> occur. For arbitrary events, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><munder><mo>∑</mo><mi>n</mi></munder><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>A</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>&lt;</mo><mi>∞</mi><mspace width=\"0.222em\"></mspace><mo>⇒</mo><mspace width=\"0.222em\"></mspace><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>A</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>0</mn><mi>.</mi></mrow></semantics></math></span> For mutually independent events, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><munder><mo>∑</mo><mi>n</mi></munder><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>A</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>∞</mi><mspace width=\"0.222em\"></mspace><mo>⇒</mo><mspace width=\"0.222em\"></mspace><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>A</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn><mi>.</mi></mrow></semantics></math></span> For the first result, bound the probability of each tail union by its tail sum and let the starting index tend to infinity.",
   "lab": "Same probabilities, different outcomes",
   "prompt": "Take <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>A</mi><mi>j</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>j</mi><mo>+</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Compare independent events with nested events <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><mi>U</mi><mo>≤</mo><mn>1</mn><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>j</mi><mo>+</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></semantics></math> using one uniform <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>U</mi></semantics></math>. Move the starting time <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> and number of trials. The curves give exact probabilities of at least one hit.",
   "more": [
    [
     "Why divergence is inconclusive alone",
     "For nested events, the tail union is the first event in the tail and has probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>k</mi><mo>+</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mn>0</mn></mrow></semantics></math> despite the divergent series. For independent events the probability of at least one hit from <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> through <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>m</mi></semantics></math> is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>−</mo><mi>k</mi><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>m</mi><mo>+</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. First fix <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> and send <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>m</mi></semantics></math> to infinity."
    ],
    [
     "Prove a strong law with four moments",
     "For i.i.d. centered <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Z</mi><mi>i</mi></msub></semantics></math> with fourth moment <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>m</mi><mn>4</mn></msub></semantics></math> and variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>σ</mi><mn>2</mn></msup></semantics></math>, independence kills all terms with a singleton index. Four equal indices and two pairs remain. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msub><mi>Z</mi><mi>i</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>4</mn></msup><mo>=</mo><mi>n</mi><msub><mi>m</mi><mn>4</mn></msub><mo>+</mo><mn>3</mn><mi>n</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>n</mi><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><msup><mi>σ</mi><mn>4</mn></msup><mi>.</mi></mrow></semantics></math></span> Divide by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mn>4</mn></msup></semantics></math>. Markov gives a summable <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>O</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>2</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> bound for each fixed tolerance. The first lemma and countably many thresholds give the strong law. A second-moment bound of order <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math> alone cannot finish this proof."
    ],
    [
     "A weak law without a strong law",
     "Extra example for the question on photo 41. Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>B</mi><mi>j</mi></msub></semantics></math> be independent Bernoulli variables of mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>j</mi></mrow></semantics></math>, put <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>T</mi><mi>j</mi></msub><mo>=</mo><mi>j</mi><msub><mi>B</mi><mi>j</mi></msub></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>T</mi><mn>0</mn></msub><mo>=</mo><mn>0</mn></mrow></semantics></math>, and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>j</mi></msub><mo>=</mo><msub><mi>T</mi><mi>j</mi></msub><mo>−</mo><msub><mi>T</mi><mrow><mi>j</mi><mo>−</mo><mn>1</mn></mrow></msub></mrow></semantics></math>. The averages equal <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>B</mi><mi>n</mi></msub></semantics></math>, hence converge in probability to zero. The second lemma forces infinitely many ones. These <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>j</mi></msub></semantics></math> are not i.i.d."
    ]
   ],
   "proof": "Prove the second Borel–Cantelli lemma",
   "steps": [
    [
     "Complement the event",
     "The complement of infinitely many hits is the union over <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>D</mi><mi>k</mi></msub><mo>=</mo><msub><mo>⋂</mo><mrow><mi>j</mi><mo>≥</mo><mi>k</mi></mrow></msub><msubsup><mi>A</mi><mi>j</mi><mi>c</mi></msubsup></mrow></semantics></math>, meaning no hits after the cutoff."
    ],
    [
     "Use finite independence first",
     "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>m</mi><mo>≥</mo><mi>k</mi></mrow></semantics></math> independence of the complements gives <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><munderover><mo>⋂</mo><mrow><mi>j</mi><mo>=</mo><mi>k</mi></mrow><mi>m</mi></munderover><msubsup><mi>A</mi><mi>j</mi><mi>c</mi></msubsup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><munderover><mo>∏</mo><mrow><mi>j</mi><mo>=</mo><mi>k</mi></mrow><mi>m</mi></munderover><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo>−</mo><msub><mi>p</mi><mi>j</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><msup><mi>e</mi><mrow><mo>−</mo><munderover><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mi>k</mi></mrow><mi>m</mi></munderover><msub><mi>p</mi><mi>j</mi></msub></mrow></msup><mo>,</mo></mrow></semantics></math></span> where <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>p</mi><mi>j</mi></msub><mo>=</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>A</mi><mi>j</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>−</mo><mi>x</mi><mo>≤</mo><msup><mi>e</mi><mrow><mo>−</mo><mi>x</mi></mrow></msup></mrow></semantics></math>."
    ],
    [
     "Take the two limits",
     "Every tail sum diverges, so for each fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> the bound vanishes as <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>m</mi><mo>→</mo><mi>∞</mi></mrow></semantics></math>. Continuity from above gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>D</mi><mi>k</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>0</mn></mrow></semantics></math>. A countable union of null events is null."
    ]
   ],
   "trap": "Use the contrapositive of the second lemma only after verifying independence. The first lemma does not have a converse for general events."
  },
  {
   "key": "mapping",
   "intro": "Knowing two marginal laws leaves their pairing unspecified. That pairing determines the law of their sum. Continuous mapping works once the entire input to the function converges.",
   "concept": "Continuous mapping",
   "rule": "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>g</mi></semantics></math> be measurable and continuous at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> almost surely. Then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>→</mo><mi>X</mi></mrow></semantics></math> almost surely, in probability or in distribution implies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> in the same mode. This includes vector inputs. For example, if <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Z</mi><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>Z</mi><mi>n</mi><mn>2</mn></msubsup><mover><mo>→</mo><mi>d</mi></mover><msubsup><mi>χ</mi><mn>1</mn><mn>2</mn></msubsup><mi>.</mi></mrow></semantics></math></span> For a ratio, the limiting denominator must be nonzero almost surely for this argument. Define the statistic arbitrarily where a finite-sample denominator vanishes.",
   "lab": "Change only the pairing",
   "prompt": "Take a fair sign <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math>. Set <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Y</mi><mo>=</mo><mi>X</mi></mrow></semantics></math> with probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>p</mi></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Y</mi><mo>=</mo><mo>−</mo><mi>X</mi></mrow></semantics></math> otherwise, using an independent coin. Both marginal laws stay fixed. Compare the sum with its law under independence as you vary <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>p</mi></semantics></math>.",
   "more": [
    [
     "Arithmetic by mode",
     "For almost sure limits, intersect the two probability-one sets. For probability limits, the probability either coordinate misses by more than <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ε</mi></semantics></math> is at most the sum of the two error probabilities. Both give joint convergence, hence sums and products. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>L</mi><mi>r</mi></msup></semantics></math> sums use <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>u</mi><mo>+</mo><mi>v</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>≤</mo><mo>max</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo>,</mo><msup><mn>2</mn><mrow><mi>r</mi><mo>−</mo><mn>1</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>+</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>v</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> Products need extra control. If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><msub><mi>Y</mi><mi>n</mi></msub><mo>=</mo><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>2</mn><mi>r</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></msup><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><mi>U</mi><mo>≤</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub></mrow></semantics></math> for uniform <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>U</mi></semantics></math>, each <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>r</mi></semantics></math>th moment tends to zero while the product’s stays one."
    ],
    [
     "Marginals alone",
     "Take <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><msub><mi>Y</mi><mi>n</mi></msub><mo>=</mo><mi>X</mi></mrow></semantics></math> a fair sign and target marginals <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>,</mo><mo>−</mo><mi>X</mi></mrow></semantics></math>. The sums are always <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mi>X</mi></mrow></semantics></math>, while the target sum is zero. If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>,</mo><msub><mi>Y</mi><mi>n</mi></msub></mrow></semantics></math> are independent within each pair and the target pair is independent, the product of the two marginal CFs converges to the CF of the target sum, proving the desired sum limit."
    ],
    [
     "Skorokhod’s representation",
     "For real-valued weak convergence one can construct copies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>V</mi><mi>n</mi></msub><mo>,</mo><mi>V</mi></mrow></semantics></math> on a new common space with the prescribed laws and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>V</mi><mi>n</mi></msub><mo>→</mo><mi>V</mi></mrow></semantics></math> almost surely. Apply continuity pathwise, then transfer the resulting distributional convergence using equality of laws. This proves continuous mapping in law. The new coupling need not preserve the original dependence."
    ]
   ],
   "proof": "Prove continuous mapping in probability by subsequences",
   "steps": [
    [
     "Extract a fast subsequence",
     "Assume <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>X</mi></mrow></semantics></math>. From any subsequence choose successively later indices <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>m</mi><mi>j</mi></msub></semantics></math> with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><msub><mi>m</mi><mi>j</mi></msub></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mn>1</mn><mi>/</mi><mi>j</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>&lt;</mo><msup><mn>2</mn><mrow><mo>−</mo><mi>j</mi></mrow></msup></mrow></semantics></math>. The first Borel–Cantelli lemma gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><msub><mi>m</mi><mi>j</mi></msub></msub><mo>→</mo><mi>X</mi></mrow></semantics></math> almost surely."
    ],
    [
     "Map each converging path",
     "On the probability-one intersection with the event that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>g</mi></semantics></math> is continuous at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><msub><mi>m</mi><mi>j</mi></msub></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Hence this subsubsequence also converges in probability."
    ],
    [
     "Prove the converse criterion",
     "If the full mapped sequence failed to converge in probability, some fixed tolerance and positive lower bound on the error probability would persist along a subsequence. No further subsequence could then converge in probability. This contradicts the extraction above."
    ]
   ],
   "trap": "An almost surely convergent subsequence is insufficient. Every subsequence must admit a further subsequence converging almost surely to the stated target."
  },
  {
   "key": "slutsky",
   "intro": "The proof marked for the exam on photo 42 has three parts. First absorb a small shift. Then control a small multiplier by tightness. Finally subtract the constant coefficients and apply both results.",
   "concept": "Random coefficients with constant limits",
   "rule": "Suppose <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>X</mi></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>a</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>B</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>b</mi></mrow></semantics></math>, where <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>,</mo><mi>b</mi></mrow></semantics></math> are constants. Then <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><msub><mi>B</mi><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>a</mi><mi>X</mi><mo>+</mo><mi>b</mi><mi>.</mi></mrow></semantics></math></span> The sequences can be dependent. Division works if the limiting denominator is nonzero, by applying continuous mapping to the reciprocal first.",
   "lab": "Watch the squeeze tighten",
   "prompt": "Teaching example. Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>n</mi></msub></semantics></math> be standard normal and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>B</mi><mi>n</mi></msub></semantics></math> an independent fair sign divided by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mi>n</mi></msqrt></semantics></math>. The solid curve is the exact CDF of their sum. Set <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>=</mo><mn>1</mn><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math> so the bad event is empty. Compare the two bounding CDFs at a fixed cutoff.",
   "more": [
    [
     "The threshold construction on photos 44–46",
     "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>U</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mn>0</mn></mrow></semantics></math> pick strictly increasing <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>N</mi><mi>j</mi></msub></semantics></math> with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>U</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mn>1</mn><mi>/</mi><mi>j</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mn>1</mn><mi>/</mi><mi>j</mi></mrow></semantics></math> for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>≥</mo><msub><mi>N</mi><mi>j</mi></msub></mrow></semantics></math>. Set <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>k</mi><mi>n</mi></msub><mo>=</mo><mn>1</mn><mi>/</mi><mi>j</mi></mrow></semantics></math> on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>N</mi><mi>j</mi></msub><mo>≤</mo><mi>n</mi><mo>&lt;</mo><msub><mi>N</mi><mrow><mi>j</mi><mo>+</mo><mn>1</mn></mrow></msub></mrow></semantics></math> and 1 initially. Then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>k</mi><mi>n</mi></msub><mo>↓</mo><mn>0</mn></mrow></semantics></math> and <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>U</mi><mi>n</mi></msub><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>η</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>U</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><msub><mi>k</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>η</mi><mi>/</mi><msub><mi>k</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> Tightness makes the second term vanish. Compare the moving cutoff to a large fixed one before taking the limit."
    ],
    [
     "The constant-coefficient step",
     "For every real <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mrow><mi>a</mi><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><mi>b</mi></mrow></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>b</mi></mrow></msup><msub><mi>φ</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>a</mi><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>b</mi></mrow></msup><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>a</mi><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Lévy gives the affine limit even if <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>=</mo><mn>0</mn></mrow></semantics></math>. Continuous mapping gives the same result."
    ]
   ],
   "proof": "Prove all three cases of Slutsky’s theorem",
   "steps": [
    [
     "Case 1 · Bound a small shift",
     "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>R</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mn>0</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>p</mi><mi>n</mi></msub><mo>=</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>R</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. On the good event, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>≤</mo><mi>x</mi><mo>−</mo><mi>ε</mi></mrow></semantics></math> implies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><msub><mi>R</mi><mi>n</mi></msub><mo>≤</mo><mi>x</mi></mrow></semantics></math>, which in turn implies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>≤</mo><mi>x</mi><mo>+</mo><mi>ε</mi></mrow></semantics></math>. Hence <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo>−</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><msub><mi>p</mi><mi>n</mi></msub><mo>≤</mo><msub><mi>F</mi><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><msub><mi>R</mi><mi>n</mi></msub></mrow></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><msub><mi>F</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo>+</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><msub><mi>p</mi><mi>n</mi></msub><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Choose continuity points",
     "Fix a continuity point <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math> of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>F</mi><mi>X</mi></msub></semantics></math>. Choose <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ε</mi><mi>j</mi></msub><mo>↓</mo><mn>0</mn></mrow></semantics></math> so both <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>±</mo><msub><mi>ε</mi><mi>j</mi></msub></mrow></semantics></math> are continuity points, avoiding countably many jumps. First take liminf and limsup in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> for each <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>j</mi></semantics></math>. Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>j</mi><mo>→</mo><mi>∞</mi></mrow></semantics></math>. Both bounds approach <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>."
    ],
    [
     "Case 2 · Bound a small product",
     "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>U</mi><mi>n</mi></msub><mo>=</mo><msub><mi>A</mi><mi>n</mi></msub><mo>−</mo><mi>a</mi></mrow></semantics></math>. Weak convergence gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>η</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>U</mi><mi>n</mi></msub><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>η</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>U</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>η</mi><mi>/</mi><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> First choose <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>M</mi></semantics></math> so the first probability is eventually arbitrarily small, then send <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> to infinity. The product tends to zero in probability."
    ],
    [
     "Case 3 · Separate the constants",
     "Write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><msub><mi>B</mi><mi>n</mi></msub><mo>=</mo><mi>a</mi><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><mi>b</mi><mo>+</mo><msub><mi>R</mi><mi>n</mi></msub></mrow></semantics></math> with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>R</mi><mi>n</mi></msub><mo>=</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>A</mi><mi>n</mi></msub><mo>−</mo><mi>a</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>B</mi><mi>n</mi></msub><mo>−</mo><mi>b</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Case 2 and addition in probability give <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>R</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mn>0</mn></mrow></semantics></math>."
    ],
    [
     "Finish by case 1",
     "The affine part converges in law to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mi>X</mi><mo>+</mo><mi>b</mi></mrow></semantics></math>. Adding the vanishing remainder preserves that law by case 1."
    ]
   ],
   "trap": "You cannot replace the constant limits by arbitrary random limits using only marginal convergence. In the squeeze proof, the finite-sample error probabilities must stay until the limit in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> is taken."
  },
  {
   "key": "studentization",
   "intro": "The CLT contains a population standard deviation that we usually do not know. Replacing it by a consistent estimate gives a statistic that can be calculated from the sample.",
   "concept": "Turn an unknown scale into a statistic",
   "rule": "Weak consistency means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>θ</mi></mrow></semantics></math>. Strong consistency means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mover><mo>→</mo><mrow><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">.</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">.</mi></mrow></mover><mi>θ</mi></mrow></semantics></math>. For i.i.d. observations with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>&lt;</mo><msup><mi>σ</mi><mn>2</mn></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math> let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>S</mi><mi>n</mi><mn>2</mn></msubsup><mo>=</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><msub><mo>∑</mo><mi>i</mi></msub><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>i</mi></msub><mo>−</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup></mrow></semantics></math>. Then <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mfrac><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow><msub><mi>S</mi><mi>n</mi></msub></mfrac><mover><mo>→</mo><mi>d</mi></mover><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> Define the ratio to be zero when <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>S</mi><mi>n</mi></msub><mo>=</mo><mn>0</mn></mrow></semantics></math>. This exception has vanishing probability.",
   "lab": "Estimate the denominator",
   "prompt": "Teaching example. Use the same 2,000 normal samples for both curves. Compare division by the true standard deviation 1 with division by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>S</mi><mi>n</mi></msub></semantics></math>. The plotted CDFs include observations outside the visible range. Look at the tails for small samples.",
   "more": [
    [
     "Strong consistency",
     "For i.i.d. observations with finite second moment, the strong law applies both to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>i</mi></msub></semantics></math> and to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>X</mi><mi>i</mi><mn>2</mn></msubsup></semantics></math>. Consequently <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>S</mi><mi>n</mi><mn>2</mn></msubsup><mo>=</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><mo>∑</mo><msubsup><mi>X</mi><mi>i</mi><mn>2</mn></msubsup><mo>−</mo><msubsup><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi><mn>2</mn></msubsup><mo>→</mo><msup><mi>σ</mi><mn>2</mn></msup></mrow></semantics></math> almost surely. The fourth moment is unnecessary."
    ],
    [
     "A finite-sample distinction",
     "With normal observations and the denominator <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></semantics></math> in the variance, the usual studentized statistic has an exact Student <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>t</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub></semantics></math> law. The lecture uses denominator <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>, multiplying that statistic by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mrow><mi>n</mi><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>n</mi><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></msqrt></semantics></math>. Both factors give the same asymptotic answer."
    ]
   ],
   "proof": "Prove the studentized CLT",
   "steps": [
    [
     "Identify the numerator",
     "The classical CLT gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>T</mi><mi>n</mi></msub><mo>=</mo><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mover><mo>→</mo><mi>d</mi></mover><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> under the stated assumptions."
    ],
    [
     "Prove variance consistency",
     "Expand about the population mean. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>S</mi><mi>n</mi><mn>2</mn></msubsup><mo>=</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><munder><mo>∑</mo><mi>i</mi></munder><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>i</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup><mo>−</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup><mi>.</mi></mrow></semantics></math></span> By the WLLN the first term converges in probability to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>σ</mi><mn>2</mn></msup></semantics></math>, and the second to zero by continuity."
    ],
    [
     "Take the reciprocal",
     "The map <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>s</mi><mo>↦</mo><mn>1</mn><mi>/</mi><msqrt><mi>s</mi></msqrt></mrow></semantics></math> is continuous at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>σ</mi><mn>2</mn></msup><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> when extended arbitrarily at zero. Thus the reciprocal scale converges in probability to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>σ</mi></mrow></semantics></math>. The zero-denominator event has probability <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>S</mi><mi>n</mi></msub><mo>=</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>S</mi><mi>n</mi></msub><mo>−</mo><mi>σ</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>σ</mi><mi>/</mi><mn>2</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mn>0</mn><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Multiply by Slutsky",
     "The scaled statistic converges in law to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Z</mi><mi>/</mi><mi>σ</mi></mrow></semantics></math> with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Z</mi><mo>∼</mo><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. This is standard normal, even though both factors use the same data."
    ]
   ],
   "trap": "Do not assume a general sample mean and sample variance are independent. The fact that the estimated scale converges to a positive constant does the work."
  },
  {
   "key": "delta",
   "intro": "A transformation changes a small error by approximately its local slope. At a flat point the first-order term disappears and a different normalization may reveal the limit.",
   "concept": "Transform a root-n limit",
   "rule": "Suppose <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo>−</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mover><mo>→</mo><mi>d</mi></mover><mi>Z</mi></mrow></semantics></math> where <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Z</mi><mo>∼</mo><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><msup><mi>τ</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>g</mi></semantics></math> is differentiable at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math>. Then <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mo stretchy=\"false\" form=\"prefix\">{</mo><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"false\" form=\"postfix\">}</mo><mover><mo>→</mo><mi>d</mi></mover><mi>g</mi><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>Z</mi><mi>.</mi></mrow></semantics></math></span> The limiting variance is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>g</mi><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mn>2</mn></msup><msup><mi>τ</mi><mn>2</mn></msup></mrow></semantics></math>. If the derivative is zero, the first-order limit is the constant zero.",
   "lab": "Flatten the tangent",
   "prompt": "Teaching example. Use <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>x</mi><mn>2</mn></msup></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo>=</mo><mi>θ</mi><mo>+</mo><mi>z</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math>. Compare the scaled exact change <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mi>θ</mi><mi>z</mi><mo>+</mo><msup><mi>z</mi><mn>2</mn></msup><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math> with the linear prediction <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mi>θ</mi><mi>z</mi></mrow></semantics></math>. Try <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>θ</mi><mo>=</mo><mn>0</mn></mrow></semantics></math>.",
   "more": [
    [
     "The lecture route",
     "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>g</mi></semantics></math> is differentiable in a neighborhood and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mi>′</mi></mrow></semantics></math> is continuous at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math>, the mean value theorem evaluates the slope at an intermediate point. Its distance from <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math> is bounded by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo>−</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></semantics></math>. The difference quotient proof below needs only differentiability at the target."
    ],
    [
     "When the derivative is zero",
     "At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>θ</mi><mo>=</mo><mn>0</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>x</mi><mn>2</mn></msup></mrow></semantics></math>, the identity <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><msubsup><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi><mn>2</mn></msubsup><mo>=</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msqrt><mi>n</mi></msqrt><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup></mrow></semantics></math> gives limit <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>τ</mi><mn>2</mn></msup><msubsup><mi>χ</mi><mn>1</mn><mn>2</mn></msubsup></mrow></semantics></math>. More generally, if <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>g</mi></semantics></math> is twice continuously differentiable nearby and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>0</mn></mrow></semantics></math>, Taylor’s formula yields the limit <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mfrac displaystyle=\"false\"><mn>1</mn><mn>2</mn></mfrac><mi>g</mi><mi>″</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><msup><mi>Z</mi><mn>2</mn></msup></mrow></semantics></math> at scale <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>."
    ]
   ],
   "proof": "Prove the first-order delta method",
   "steps": [
    [
     "Recover consistency",
     "Put <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>T</mi><mi>n</mi></msub><mo>=</mo><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo>−</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Its weak limit implies tightness. Thus <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo>−</mo><mi>θ</mi><mo>=</mo><msub><mi>T</mi><mi>n</mi></msub><mi>/</mi><msqrt><mi>n</mi></msqrt><mover><mo>→</mo><mi>P</mi></mover><mn>0</mn></mrow></semantics></math>, and continuity gives consistency of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>."
    ],
    [
     "Extend the slope",
     "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>≠</mo><mi>θ</mi></mrow></semantics></math> set <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>h</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mfrac><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow><mrow><mi>x</mi><mo>−</mo><mi>θ</mi></mrow></mfrac><mi>.</mi></mrow></semantics></math></span> At the remaining point set <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>h</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>g</mi><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Differentiability makes <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>h</mi></semantics></math> continuous at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math>, so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>h</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mover><mo>→</mo><mi>P</mi></mover><mi>g</mi><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>."
    ],
    [
     "Factor exactly",
     "The scaled change equals <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>h</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><msub><mi>T</mi><mi>n</mi></msub></mrow></semantics></math>, including when the estimate equals the target. Slutsky gives the stated limit."
    ]
   ],
   "trap": "Square the derivative when writing a variance. A root-n distributional limit gives weak consistency. It alone does not establish strong consistency."
  },
  {
   "key": "strong-law",
   "intro": "Can a single observation keep changing the average by a fixed amount? This question gives the necessary condition for the strong law and suggests how to prove sufficiency.",
   "concept": "Kolmogorov’s i.i.d. strong law",
   "rule": "For i.i.d. real observations, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></semantics></math> converges almost surely to some finite constant if and only if <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>. The constant is then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>=</mo><mi>𝔼</mi><msub><mi>X</mi><mn>1</mn></msub></mrow></semantics></math>. A weak law requires convergence in probability, while a strong law requires almost sure convergence. The definitions themselves do not require independence.",
   "lab": "Count the discarded observations",
   "prompt": "Teaching example. For independent Pareto observations with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>i</mi></msub><mo>&gt;</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>x</mi><mrow><mo>−</mo><mi>a</mi></mrow></msup></mrow></semantics></math> for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>≥</mo><mn>1</mn></mrow></semantics></math>, throw away <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>i</mi></msub></semantics></math> if it exceeds <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>i</mi></semantics></math>. The expected count through time <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></msubsup><msup><mi>i</mi><mrow><mo>−</mo><mi>a</mi></mrow></msup></mrow></semantics></math>. Compare doubling the horizon above, below and at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>=</mo><mn>1</mn></mrow></semantics></math>.",
   "more": [
    [
     "Reduce to nonnegative variables",
     "Assume integrability. Set <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>X</mi><mi>i</mi><mo>+</mo></msubsup><mo>=</mo><mo>max</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>i</mi></msub><mo>,</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>X</mi><mi>i</mi><mo>−</mo></msubsup><mo>=</mo><mo>max</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mo>−</mo><msub><mi>X</mi><mi>i</mi></msub><mo>,</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Each sequence is i.i.d. and both means are finite because <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>i</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>=</mo><msubsup><mi>X</mi><mi>i</mi><mo>+</mo></msubsup><mo>+</mo><msubsup><mi>X</mi><mi>i</mi><mo>−</mo></msubsup></mrow></semantics></math>. Prove the law separately for both parts, intersect their probability-one events and subtract. The two parts need not be independent."
    ],
    [
     "Discard only finitely many terms",
     "Now let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>i</mi></msub><mo>≥</mo><mn>0</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>i</mi></msub><mo>=</mo><msub><mi>X</mi><mi>i</mi></msub><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><msub><mi>X</mi><mi>i</mi></msub><mo>≤</mo><mi>i</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub></mrow></semantics></math>. Then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>∑</mo><mi>i</mi></msub><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>i</mi></msub><mo>≠</mo><msub><mi>Y</mi><mi>i</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msub><mo>∑</mo><mi>i</mi></msub><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo>&gt;</mo><mi>i</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>. By the first lemma only finitely many changes occur almost surely. The pathwise sum of their differences eventually stops growing, so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><msub><mover><mi>Y</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>→</mo><mn>0</mn></mrow></semantics></math> almost surely."
    ],
    [
     "Recover the mean",
     "The <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Y</mi><mi>i</mi></msub></semantics></math> remain independent but usually have different laws. By identical distribution of the original data, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msub><mi>Y</mi><mi>i</mi></msub><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msub><mi>X</mi><mn>1</mn></msub><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><msub><mi>X</mi><mn>1</mn></msub><mo>≤</mo><mi>i</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>↑</mo><mi>μ</mi></mrow></semantics></math> by monotone convergence. Cesàro averaging gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msub><mover><mi>Y</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>→</mo><mi>μ</mi></mrow></semantics></math>. The next lesson handles the random fluctuations."
    ]
   ],
   "proof": "Prove the necessity of integrability",
   "steps": [
    [
     "Recover a single observation",
     "Suppose <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>→</mo><mi>c</mi></mrow></semantics></math> almost surely with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math> finite. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>≥</mo><mn>2</mn></mrow></semantics></math>, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mfrac><msub><mi>X</mi><mi>n</mi></msub><mi>n</mi></mfrac><mo>=</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mfrac><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow><mi>n</mi></mfrac><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub><mo>→</mo><mn>0</mn><mspace width=\"1.0em\"></mspace><mtext mathvariant=\"normal\">a.s.</mtext></mrow></semantics></math></span>"
    ],
    [
     "Use independent large jumps",
     "The events <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><mo>=</mo><mo stretchy=\"false\" form=\"prefix\">{</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>n</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></semantics></math> are independent. They occur only finitely often almost surely by the preceding limit. The contrapositive of the second Borel–Cantelli lemma gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>∑</mo><mi>n</mi></msub><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>A</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>."
    ],
    [
     "Use identical distributions",
     "The series equals <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>∑</mo><mi>n</mi></msub><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. The tail-sum test yields <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>. Now the WLLN and uniqueness of limits in probability imply <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>c</mi><mo>=</mo><mi>𝔼</mi><msub><mi>X</mi><mn>1</mn></msub></mrow></semantics></math>."
    ]
   ],
   "trap": "The first lemma is used to justify truncation. Necessity runs in the opposite direction and uses independence through the second lemma."
  },
  {
   "key": "subsequences",
   "intro": "The variance of a truncated observation can grow with its index. Check the averages at geometric indices first. Nonnegative partial sums then control every omitted time.",
   "concept": "The remaining half of the strong law",
   "rule": "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>i</mi></msub><mo>≥</mo><mn>0</mn></mrow></semantics></math> be i.i.d. with finite mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>i</mi></msub><mo>=</mo><msub><mi>X</mi><mi>i</mi></msub><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><msub><mi>X</mi><mi>i</mi></msub><mo>≤</mo><mi>i</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub></mrow></semantics></math>. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>α</mi><mo>&gt;</mo><mn>1</mn></mrow></semantics></math> put <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>b</mi><mi>k</mi></msub><mo>=</mo><mo stretchy=\"false\" form=\"prefix\">⌊</mo><msup><mi>α</mi><mi>k</mi></msup><mo stretchy=\"false\" form=\"postfix\">⌋</mo></mrow></semantics></math>. Our aim is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>→</mo><mi>μ</mi></mrow></semantics></math> almost surely. First show <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><munder><mo>∑</mo><mrow><mi>k</mi><mo>≥</mo><mn>1</mn></mrow></munder><mfrac><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msubsup><mi>X</mi><mn>1</mn><mn>2</mn></msubsup><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><msub><mi>X</mi><mn>1</mn></msub><mo>≤</mo><msub><mi>b</mi><mi>k</mi></msub><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow><msub><mi>b</mi><mi>k</mi></msub></mfrac><mo>&lt;</mo><mi>∞</mi><mi>.</mi></mrow></semantics></math></span> The series trades one power of the observation for the reciprocal of its first eligible index.",
   "lab": "Fill the gaps between checkpoints",
   "prompt": "Teaching example. Each dot marks a checkpoint average for a nonnegative sequence with values 0 and 2. Compare all intervening averages with the two bounds obtained from neighboring partial sums. Move <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>α</mi></semantics></math> towards one to tighten the envelope.",
   "more": [
    [
     "Why a subsequence alone is insufficient",
     "With finite variance, Chebyshev gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>O</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>k</mi><mrow><mo>−</mo><mn>2</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> along <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>=</mo><msup><mi>k</mi><mn>2</mn></msup></mrow></semantics></math>. The first lemma then yields convergence on those indices. A sequence can behave differently between them, so a separate interpolation step is essential. The geometric argument works with just a first moment."
    ],
    [
     "Handle the floor explicitly",
     "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>u</mi><mo>≥</mo><mn>1</mn></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>u</mi><mi>/</mi><mn>2</mn><mo>≤</mo><mo stretchy=\"false\" form=\"prefix\">⌊</mo><mi>u</mi><mo stretchy=\"false\" form=\"postfix\">⌋</mo><mo>≤</mo><mi>u</mi></mrow></semantics></math>. Thus <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msub><mi>b</mi><mi>k</mi></msub><mo>≤</mo><mn>2</mn><msup><mi>α</mi><mrow><mo>−</mo><mi>k</mi></mrow></msup></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>b</mi><mrow><mi>k</mi><mo>+</mo><mn>1</mn></mrow></msub><mi>/</mi><msub><mi>b</mi><mi>k</mi></msub><mo>→</mo><mi>α</mi></mrow></semantics></math>. Some initial checkpoints can repeat. They eventually increase strictly and repetitions do not affect convergence."
    ]
   ],
   "proof": "Prove sufficiency by geometric subsequences",
   "steps": [
    [
     "Bound the centered probability",
     "Independence and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>i</mi><mo>≤</mo><mi>b</mi></mrow></semantics></math> give <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>Var</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>Y</mi><mi>i</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msubsup><mi>X</mi><mn>1</mn><mn>2</mn></msubsup><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><msub><mi>X</mi><mn>1</mn></msub><mo>≤</mo><mi>b</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>. Therefore Chebyshev gives <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mover><mi>Y</mi><mo accent=\"true\">‾</mo></mover><mi>b</mi></msub><mo>−</mo><mi>𝔼</mi><msub><mover><mi>Y</mi><mo accent=\"true\">‾</mo></mover><mi>b</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mfrac><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msubsup><mi>X</mi><mn>1</mn><mn>2</mn></msubsup><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><msub><mi>X</mi><mn>1</mn></msub><mo>≤</mo><mi>b</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow><mrow><msup><mi>ε</mi><mn>2</mn></msup><mi>b</mi></mrow></mfrac><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Sum at a fixed observation",
     "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>K</mi><mo>=</mo><mo>min</mo><mo stretchy=\"false\" form=\"prefix\">{</mo><mi>k</mi><mo>≥</mo><mn>1</mn><mo>:</mo><msub><mi>b</mi><mi>k</mi></msub><mo>≥</mo><mi>x</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></semantics></math>. Since <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>α</mi><mi>K</mi></msup><mo>≥</mo><msub><mi>b</mi><mi>K</mi></msub><mo>≥</mo><mi>x</mi></mrow></semantics></math>, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>x</mi><mn>2</mn></msup><munder><mo>∑</mo><mrow><mi>k</mi><mo>≥</mo><mi>K</mi></mrow></munder><mfrac><mn>1</mn><msub><mi>b</mi><mi>k</mi></msub></mfrac><mo>≤</mo><mfrac><mrow><mn>2</mn><msup><mi>x</mi><mn>2</mn></msup><msup><mi>α</mi><mrow><mo>−</mo><mi>K</mi></mrow></msup></mrow><mrow><mn>1</mn><mo>−</mo><msup><mi>α</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup></mrow></mfrac><mo>≤</mo><mfrac><mrow><mn>2</mn><mi>x</mi></mrow><mrow><mn>1</mn><mo>−</mo><msup><mi>α</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup></mrow></mfrac><mi>.</mi></mrow></semantics></math></span> For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>=</mo><mn>0</mn></mrow></semantics></math> the weighted sum is zero."
    ],
    [
     "Apply Tonelli and Borel–Cantelli",
     "Substitute <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>=</mo><msub><mi>X</mi><mn>1</mn></msub></mrow></semantics></math> and take expectations. Tonelli interchanges the nonnegative sum and expectation. The bound is integrable. The first lemma at tolerances <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>m</mi></mrow></semantics></math> gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>Y</mi><mo accent=\"true\">‾</mo></mover><msub><mi>b</mi><mi>k</mi></msub></msub><mo>−</mo><mi>𝔼</mi><msub><mover><mi>Y</mi><mo accent=\"true\">‾</mo></mover><msub><mi>b</mi><mi>k</mi></msub></msub><mo>→</mo><mn>0</mn></mrow></semantics></math> almost surely. By the previous lesson the expectations tend to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><msub><mi>b</mi><mi>k</mi></msub></msub><mo>−</mo><msub><mover><mi>Y</mi><mo accent=\"true\">‾</mo></mover><msub><mi>b</mi><mi>k</mi></msub></msub><mo>→</mo><mn>0</mn></mrow></semantics></math> almost surely."
    ],
    [
     "Interpolate by positivity",
     "When <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>b</mi><mi>k</mi></msub><mo>≤</mo><mi>n</mi><mo>&lt;</mo><msub><mi>b</mi><mrow><mi>k</mi><mo>+</mo><mn>1</mn></mrow></msub></mrow></semantics></math> the partial sums are nondecreasing. Dividing and bounding the denominators gives <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mfrac><msub><mi>b</mi><mi>k</mi></msub><msub><mi>b</mi><mrow><mi>k</mi><mo>+</mo><mn>1</mn></mrow></msub></mfrac><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><msub><mi>b</mi><mi>k</mi></msub></msub><mo>≤</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>≤</mo><mfrac><msub><mi>b</mi><mrow><mi>k</mi><mo>+</mo><mn>1</mn></mrow></msub><msub><mi>b</mi><mi>k</mi></msub></mfrac><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><msub><mi>b</mi><mrow><mi>k</mi><mo>+</mo><mn>1</mn></mrow></msub></msub><mi>.</mi></mrow></semantics></math></span> Hence the liminf is at least <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mi>/</mi><mi>α</mi></mrow></semantics></math> and the limsup at most <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>α</mi><mi>μ</mi></mrow></semantics></math>."
    ],
    [
     "Take a countable intersection",
     "Work simultaneously with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>α</mi><mi>j</mi></msub><mo>=</mo><mn>1</mn><mo>+</mo><mn>1</mn><mi>/</mi><mi>j</mi></mrow></semantics></math> for positive integers <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>j</mi></semantics></math>. The intersection of their probability-one events still has probability one. Send <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>j</mi><mo>→</mo><mi>∞</mi></mrow></semantics></math> to squeeze the full sequence to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math>. Apply to positive and negative parts and subtract to conclude the signed case."
    ]
   ],
   "trap": "Never replace a floor by the number inside it in an exact equality. Keep the geometric bound inside the expectation until the factor <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>x</mi><mn>2</mn></msup></semantics></math> has been reduced to a constant times <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>."
  },
  {
   "key": "likelihood",
   "intro": "Fix the observations and vary the parameter. The strong law explains the limiting objective, while the score CLT and the curvature of that objective determine how far its maximizer moves.",
   "concept": "Likelihood, score and information",
   "rule": "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>i</mi></msub></semantics></math> be i.i.d. from a mass function or density <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>f</mi><msub><mi>θ</mi><mn>0</mn></msub></msub></semantics></math>. For observed data <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>, the likelihood is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>L</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msub><mo>∏</mo><mi>i</mi></msub><msub><mi>f</mi><mi>θ</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>x</mi><mi>i</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Its log is <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>ℓ</mo><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><munder><mo>∑</mo><mi>i</mi></munder><mo>log</mo><msub><mi>f</mi><mi>θ</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>x</mi><mi>i</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> An MLE maximizes this function over <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Θ</mi></semantics></math>. A differentiable interior maximizer solves <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>U</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>0</mn></mrow></semantics></math> for the score <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>U</mi><mi>n</mi></msub><mo>=</mo><msub><mo>ℓ</mo><mi>n</mi></msub><mi>′</mi></mrow></semantics></math>. Check the boundary and global optimality separately.",
   "lab": "Where does the score vanish?",
   "prompt": "Teaching example. In 20 Bernoulli trials choose the number of successes <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> and a candidate probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>p</mi></semantics></math>. The curve is log likelihood relative to its maximum. Try <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>k</mi><mo>=</mo><mn>0</mn></mrow></semantics></math> or <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>20</mn></semantics></math> to see why an interior score equation is insufficient.",
   "more": [
    [
     "From a pointwise limit to an argmax",
     "For fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math> with integrable log density, the strong law gives <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mfrac><mrow><msub><mo>ℓ</mo><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow><mi>n</mi></mfrac><mover><mo>→</mo><mrow><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">.</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">.</mi></mrow></mover><mi>Q</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msub><mi>𝔼</mi><msub><mi>θ</mi><mn>0</mn></msub></msub><mo>log</mo><msub><mi>f</mi><mi>θ</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> Under common support, Jensen gives <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Q</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><mi>Q</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>θ</mi><mn>0</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mo>log</mo><msub><mi>𝔼</mi><msub><mi>θ</mi><mn>0</mn></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mfrac><mrow><msub><mi>f</mi><mi>θ</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow><mrow><msub><mi>f</mi><msub><mi>θ</mi><mn>0</mn></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></mfrac><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>=</mo><mn>0</mn><mi>.</mi></mrow></semantics></math></span> Identifiability gives uniqueness. For strong consistency, assume uniform almost sure convergence and a strictly positive gap between <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Q</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>θ</mi><mn>0</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and the supremum outside each neighborhood. Once the uniform error is below one third of that gap, every maximizer lies inside the neighborhood. Use radii <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>m</mi></mrow></semantics></math>."
    ],
    [
     "Work the Bernoulli example",
     "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> successes in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> independent trials and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>&lt;</mo><mi>p</mi><mo>&lt;</mo><mn>1</mn></mrow></semantics></math>, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>ℓ</mo><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>p</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>k</mi><mo>log</mo><mi>p</mi><mo>+</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>n</mi><mo>−</mo><mi>k</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>log</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo>−</mo><mi>p</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> Differentiate to obtain <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>U</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>p</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mfrac><mrow><mi>k</mi><mo>−</mo><mi>n</mi><mi>p</mi></mrow><mrow><mi>p</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo>−</mo><mi>p</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></mfrac><mi>.</mi></mrow></semantics></math></span> For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>&lt;</mo><mi>k</mi><mo>&lt;</mo><mi>n</mi></mrow></semantics></math> the score changes from positive to negative at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mover><mi>p</mi><mo accent=\"true\">̂</mo></mover><mo>=</mo><mi>k</mi><mi>/</mi><mi>n</mi></mrow></semantics></math>. On <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math> the all-failure and all-success samples maximize at endpoints. For true <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>&lt;</mo><msub><mi>p</mi><mn>0</mn></msub><mo>&lt;</mo><mn>1</mn></mrow></semantics></math>, the strong law gives consistency and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>I</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>p</mi><mn>0</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msub><mi>p</mi><mn>0</mn></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo>−</mo><msub><mi>p</mi><mn>0</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>."
    ],
    [
     "A regular scalar model",
     "Assume an interior true value and a consistent MLE that solves the score equation with probability tending to one. Assume twice differentiable log likelihood nearby, mean-zero individual score with finite variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>I</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>θ</mi><mn>0</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, and local convergence of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><msub><mo>ℓ</mo><mi>n</mi></msub><mi>″</mi><mi>/</mi><mi>n</mi></mrow></semantics></math> to a deterministic function continuous at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>θ</mi><mn>0</mn></msub></semantics></math> with value <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>I</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>θ</mi><mn>0</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, uniformly in probability. These are sufficient conditions for the proof below."
    ]
   ],
   "proof": "Derive the regular MLE limit",
   "steps": [
    [
     "Apply the score CLT",
     "At the true parameter the score sums i.i.d. mean-zero terms of variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>I</mi><mo>=</mo><mi>I</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>θ</mi><mn>0</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Hence <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>U</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>θ</mi><mn>0</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><msqrt><mi>n</mi></msqrt><mover><mo>→</mo><mi>d</mi></mover><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mi>I</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>."
    ],
    [
     "Expand at the true value",
     "On the event of an interior solution in the neighborhood, Taylor’s theorem gives <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>=</mo><msub><mi>U</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>θ</mi><mn>0</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><msub><mo>ℓ</mo><mi>n</mi></msub><mi>″</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̃</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo>−</mo><msub><mi>θ</mi><mn>0</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math></span> for an intermediate point. Uniform curvature control applies throughout the segment, which shrinks to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>θ</mi><mn>0</mn></msub></semantics></math> in probability by consistency."
    ],
    [
     "Solve for the root",
     "Rearranging yields <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo>−</mo><msub><mi>θ</mi><mn>0</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mfrac><mrow><msub><mi>U</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>θ</mi><mn>0</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow><mrow><mo>−</mo><msub><mo>ℓ</mo><mi>n</mi></msub><mi>″</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̃</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mi>n</mi></mrow></mfrac><mi>.</mi></mrow></semantics></math></span> The denominator converges in probability to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>I</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, so is nonzero with probability tending to one."
    ],
    [
     "Use Slutsky",
     "The limiting law is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mi>I</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mi>I</mi></mrow></semantics></math>, that is, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mi>/</mi><mi>I</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Here <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>I</mi></semantics></math> is information per observation. Events excluded during the expansion have probability tending to zero and do not change the weak limit."
    ]
   ],
   "trap": "For continuous observations, likelihood uses a density. The probability of observing one exact data vector is zero. A pointwise strong law alone does not justify moving a maximizer through a limit."
  }
 ],
 [
  [
   [
    "Why does the CF exist even when <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> has no finite mean?",
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>=</mo><mn>1</mn></mrow></semantics></math> for real <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup></semantics></math> is always real",
     "Every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> has a density"
    ],
    "The integrand has constant modulus one. Both its real and imaginary parts are bounded and integrable."
   ],
   [
    "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Y</mi><mo>=</mo><mn>3</mn><mo>−</mo><mn>2</mn><mi>X</mi></mrow></semantics></math>, what is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>Y</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>?",
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>e</mi><mrow><mn>3</mn><mi>i</mi><mi>t</mi></mrow></msup><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mo>−</mo><mn>2</mn><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>3</mn><mo>−</mo><mn>2</mn><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>e</mi><mrow><mo>−</mo><mn>2</mn><mi>i</mi><mi>t</mi></mrow></msup><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>3</mn><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>"
    ],
    "Factor <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>3</mn><mo>−</mo><mn>2</mn><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></msup></semantics></math> into <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mn>3</mn><mi>i</mi><mi>t</mi></mrow></msup></semantics></math> times <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mo>−</mo><mn>2</mn><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup></semantics></math>. The constant shifts the phase, while the multiplier changes the frequency."
   ],
   [
    "Which assumption justifies factoring <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>Y</mi></mrow></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math> into two expectations for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>?",
    [
     "Independence",
     "Equal marginal distributions",
     "Zero covariance alone"
    ],
    "Measurable functions of independent variables are independent. Zero covariance controls a particular product of the original variables, not all such transformations."
   ]
  ],
  [
   [
    "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mi>X</mi><mo>=</mo><mn>3</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>Var</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>4</mn></mrow></semantics></math>, what is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mi>″</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>?",
    [
     "−13",
     "−4",
     "13"
    ],
    "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>X</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>=</mo><mn>4</mn><mo>+</mo><msup><mn>3</mn><mn>2</mn></msup><mo>=</mo><mn>13</mn></mrow></semantics></math>. Differentiating twice contributes <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>i</mi><mn>2</mn></msup><mo>=</mo><mo>−</mo><mn>1</mn></mrow></semantics></math>."
   ],
   [
    "Which sequence is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>?",
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msup><mi>n</mi><mn>2</mn></msup></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mi>/</mi><mi>n</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math>"
    ],
    "Multiply each choice by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. Only <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msup><mi>n</mi><mn>2</mn></msup></mrow></semantics></math> gives a ratio that tends to zero."
   ],
   [
    "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>φ</mi><mi>X</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>3</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></msubsup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> exists, which absolute moment does this guarantee among these choices?",
    [
     "Second",
     "Third",
     "Fourth"
    ],
    "The largest even order up to three is two. Existence of the odd derivative alone does not guarantee the matching absolute moment."
   ]
  ],
  [
   [
    "If CFs converge pointwise to a function <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>f</mi></semantics></math> for every real frequency, what additional check guarantees a weak limit?",
    [
     "Continuity of f at zero",
     "The value f(0) = 1",
     "Differentiability of every term at zero"
    ],
    "Pointwise convergence already gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>f</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn></mrow></semantics></math>. Continuity of the limit at zero is the extra hypothesis in Lévy’s theorem."
   ],
   [
    "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math>, why is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>0</mn></mrow></semantics></math> compatible with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mn>0</mn></mrow></semantics></math>?",
    [
     "The limiting CDF jumps at zero.",
     "Every CDF is continuous at zero.",
     "The CDFs must agree only at zero."
    ],
    "The definition tests all continuity points of the limiting CDF. To the left of zero the CDFs vanish, and to the right they eventually equal one."
   ],
   [
    "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>∼</mo><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> with variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. Which CF limit do you get?",
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><mi>t</mi><mo>=</mo><mn>0</mn><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>0</mn></semantics></math> everywhere",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mo>−</mo><msup><mi>t</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></msup></semantics></math>"
    ],
    "At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>=</mo><mn>0</mn></mrow></semantics></math> all CFs equal one. For fixed nonzero <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>e</mi><mrow><mo>−</mo><mi>n</mi><msup><mi>t</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></msup><mo>→</mo><mn>0</mn></mrow></semantics></math>. This discontinuous limit cannot be a CF."
   ]
  ],
  [
   [
    "The <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>j</mi></msub></semantics></math> are i.i.d. with finite absolute mean and infinite variance. Which argument proves the WLLN directly?",
    [
     "A first-order CF expansion",
     "Chebyshev applied directly to the untruncated mean",
     "A second-order expansion using finite variance"
    ],
    "The first absolute moment gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>+</mo><mi>i</mi><mi>μ</mi><mi>t</mi><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. A variance bound for the untruncated mean would be infinite."
   ],
   [
    "Which CF describes an i.i.d. sample mean?",
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>n</mi></msup></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>n</mi></msup><mi>/</mi><mi>n</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>/</mi><msqrt><mi>n</mi></msqrt><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>n</mi></msup></semantics></math>"
    ],
    "Each observation is divided by n before the sum is taken. Independence multiplies the n common factors."
   ],
   [
    "Why does <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>μ</mi></mrow></semantics></math> imply <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>μ</mi></mrow></semantics></math> in the WLLN?",
    [
     "The limiting law is a point mass.",
     "Convergence in law always implies convergence in probability.",
     "The sample mean must have finite variance."
    ],
    "The CDFs at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>−</mo><mi>ε</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>+</mo><mi>ε</mi></mrow></semantics></math> bound the error probability by a quantity tending to zero."
   ]
  ],
  [
   [
    "Why avoid applying the i.i.d. WLLN directly to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>i</mi></msub><mo>−</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup></semantics></math>?",
    [
     "Every term shares the random sample mean.",
     "Squaring always destroys integrability.",
     "The squared residuals have different laws in an i.i.d. sample."
    ],
    "The common sample mean generally makes the terms dependent. Squared distances to the fixed population mean preserve independence."
   ],
   [
    "For an i.i.d. sample, what moment assumption suffices to prove consistency of the sample variance by the WLLN?",
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>X</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math> alone",
     "No moments at all"
    ],
    "The transformed variable <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup></semantics></math> needs a finite mean. That mean is the population variance."
   ],
   [
    "Which correction transforms the average squared distance from <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math> into that from <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></semantics></math>?",
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>+</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mn>2</mn><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup></mrow></semantics></math>"
    ],
    "Expanding gives a cross term of minus twice the squared error and a positive squared error. Combining them leaves one negative squared error."
   ]
  ],
  [
   [
    "For i.i.d. observations with finite positive variance, which quantity tends in distribution to a standard normal?",
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mi>σ</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mi>σ</mi></mrow></semantics></math>"
    ],
    "The standard deviation of the mean is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>σ</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math>. Dividing the centered mean by it keeps the variance at one."
   ],
   [
    "Why does the linear term of the CF of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Y</mi><mo>=</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mi>σ</mi></mrow></semantics></math> vanish?",
    [
     "The mean of Y is zero.",
     "The variance of Y is one.",
     "Y must be symmetric."
    ],
    "The coefficient is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>i</mi><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>Y</mi><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>. Centering sets it to zero even for an asymmetric distribution."
   ],
   [
    "What is the limit of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>1</mn><mo>−</mo><msup><mi>t</mi><mn>2</mn></msup><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>2</mn><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>n</mi></msup></semantics></math> for fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>?",
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mo>−</mo><msup><mi>t</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></msup></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><msup><mi>t</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></msup></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>1</mn></semantics></math>"
    ],
    "Apply the exponential limit with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>z</mi><mo>=</mo><mo>−</mo><msup><mi>t</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></semantics></math>. The negative sign comes from <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>i</mi><mn>2</mn></msup></semantics></math>."
   ]
  ],
  [
   [
    "At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>3</mn><mi>/</mi><mn>2</mn></mrow></semantics></math>, what multiplies the mean error?",
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mn>3</mn></mrow></msup></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mrow><mn>2</mn><mi>/</mi><mn>3</mn></mrow></msup></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mi>n</mi></msqrt></semantics></math>"
    ],
    "The exponent is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>−</mo><mn>1</mn><mi>/</mi><mi>r</mi><mo>=</mo><mn>1</mn><mi>/</mi><mn>3</mn></mrow></semantics></math>."
   ],
   [
    "Why is the linear term absent?",
    [
     "The summands were centered.",
     "The variance is zero.",
     "The distribution is symmetric."
    ],
    "The derivative at zero equals <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>i</mi><mi>𝔼</mi><mi>U</mi><mo>=</mo><mn>0</mn></mrow></semantics></math>."
   ],
   [
    "What does this CF proof establish for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>≤</mo><mi>r</mi><mo>&lt;</mo><mn>2</mn></mrow></semantics></math>?",
    [
     "Convergence in probability to zero",
     "Almost sure convergence by Lévy alone",
     "A nondegenerate stable limit"
    ],
    "The CF limit identifies a constant. Pathwise convergence requires a separate argument."
   ]
  ],
  [
   [
    "Which implies the other?",
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> implies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> implies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "They are equivalent."
    ],
    "A vanishing sequence has small tail probability even at cutoff 1."
   ],
   [
    "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Z</mi><mi>n</mi></msub><mo>=</mo><mi>Z</mi></mrow></semantics></math> with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Z</mi></semantics></math> standard normal. Which is true?",
    [
     "Tight but not vanishing",
     "Vanishing in probability",
     "Bounded by 10 almost surely"
    ],
    "The fixed law has nonzero tails at every finite cutoff."
   ],
   [
    "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>U</mi><mi>n</mi></msub><mo>=</mo><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>V</mi><mi>n</mi></msub><mo>=</mo><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, what follows?",
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>U</mi><mi>n</mi></msub><msub><mi>V</mi><mi>n</mi></msub><mo>=</mo><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>V</mi><mi>n</mi></msub><mo>=</mo><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "Independence is required."
    ],
    "Split the product event at a large fixed cutoff for the tight factor."
   ]
  ],
  [
   [
    "What does the supremum measure?",
    [
     "Largest absolute CDF gap",
     "Largest density difference",
     "Variance of a single sample"
    ],
    "The comparison tests all real cutoffs at once."
   ],
   [
    "What does the usual i.i.d. Berry–Esseen bound need beyond finite positive variance?",
    [
     "A finite third absolute centered moment",
     "A finite MGF",
     "A continuous CDF"
    ],
    "Discrete populations such as Bernoulli are allowed."
   ],
   [
    "A CDF jumps by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>a</mi></semantics></math> at one point. How small can the uniform error against a continuous CDF be?",
    [
     "At least <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mi>/</mi><mn>2</mn></mrow></semantics></math>",
     "Always zero",
     "Exactly <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>a</mi><mn>2</mn></msup></semantics></math>"
    ],
    "The two one-sided values are distance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>a</mi></semantics></math> apart."
   ]
  ],
  [
   [
    "What is the conditional mean of one bootstrap draw?",
    [
     "The observed sample mean",
     "The unknown population mean",
     "Always zero"
    ],
    "Each observed index has mass <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math>."
   ],
   [
    "How many ordered resamples of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> indices are possible with replacement?",
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mi>n</mi></msup></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mi>!</mi></mrow></semantics></math> for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>",
     "Only one"
    ],
    "Each of the <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> slots allows all <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> indices."
   ],
   [
    "What happens if the observations are only permuted?",
    [
     "The mean stays fixed.",
     "The mean has positive conditional variance.",
     "The mean equals the population mean."
    ],
    "Reordering cannot change a sum."
   ]
  ],
  [
   [
    "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>c</mi></mrow></semantics></math> with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math> constant, which conclusion follows?",
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>c</mi></mrow></semantics></math>",
     "Always <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>L</mi><mn>2</mn></msup></semantics></math> convergence",
     "Always almost sure convergence"
    ],
    "At cutoffs on either side of the constant the limiting CDF is continuous."
   ],
   [
    "For a fair sign <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>n</mi></msub><mo>=</mo><mo>−</mo><mi>X</mi></mrow></semantics></math>, what is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>Y</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>?",
    [
     "1",
     "0",
     "1/2"
    ],
    "Both possible outcomes give a distance of 2."
   ],
   [
    "Which CDF points are tested in convergence in law?",
    [
     "Continuity points of the limit",
     "Every atom of the limit",
     "Only the origin"
    ],
    "Values at jumps need not converge."
   ]
  ],
  [
   [
    "For the shrinking spike at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>1</mn></mrow></semantics></math>, what is the expected absolute value?",
    [
     "1",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>"
    ],
    "Multiply height by width."
   ],
   [
    "What is needed to use Markov on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>Z</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup></semantics></math>?",
    [
     "A positive cutoff and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>",
     "Independence of two copies",
     "A density"
    ],
    "Take expectations in the indicator inequality. A finite moment makes the bound informative."
   ],
   [
    "Which series tests a finite second moment?",
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>∑</mo><mi>n</mi><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>∑</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> alone",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>∑</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> alone"
    ],
    "The weight is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mrow><mi>r</mi><mo>−</mo><mn>1</mn></mrow></msup></semantics></math>."
   ]
  ],
  [
   [
    "What does infinitely often mean for events <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>A</mi><mi>n</mi></msub></semantics></math>?",
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>⋂</mo><mi>k</mi></msub><msub><mo>⋃</mo><mrow><mi>n</mi><mo>≥</mo><mi>k</mi></mrow></msub><msub><mi>A</mi><mi>n</mi></msub></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>⋃</mo><mi>k</mi></msub><msub><mo>⋂</mo><mrow><mi>n</mi><mo>≥</mo><mi>k</mi></mrow></msub><msub><mi>A</mi><mi>n</mi></msub></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>⋂</mo><mi>n</mi></msub><msub><mi>A</mi><mi>n</mi></msub></mrow></semantics></math>"
    ],
    "Every tail must contain a hit."
   ],
   [
    "For the typewriter, how often does a fixed outcome get hit?",
    [
     "Once in every row",
     "Only finitely many times",
     "Never after the second row"
    ],
    "Each row partitions the whole interval."
   ],
   [
    "Which implication is valid without extra assumptions?",
    [
     "Almost sure implies probability convergence",
     "Probability implies almost sure convergence",
     "Mean square implies almost sure convergence"
    ],
    "One late event is contained in the union of all late events."
   ]
  ],
  [
   [
    "Which hypothesis is needed by the first lemma?",
    [
     "Summable event probabilities",
     "Mutual independence",
     "Identical distributions"
    ],
    "A union bound suffices."
   ],
   [
    "For independent events, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>A</mi><mi>n</mi></msub><mrow><mspace width=\"0.333em\"></mspace><mtext mathvariant=\"normal\"> i.o.</mtext></mrow><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>&lt;</mo><mn>1</mn></mrow></semantics></math> implies what?",
    [
     "The sum of probabilities is finite.",
     "The sum diverges.",
     "Every event is null."
    ],
    "This is the contrapositive of the second lemma."
   ],
   [
    "Why use a fourth moment in the elementary strong-law proof?",
    [
     "It gives a summable tail bound.",
     "It guarantees independence.",
     "It is necessary for any strong law."
    ],
    "The fourth moment of the centered average is of order at most <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mrow><mo>−</mo><mn>2</mn></mrow></msup></semantics></math>."
   ]
  ],
  [
   [
    "When do separate weak limits suffice for a sum by the CF product argument?",
    [
     "The summands are independent at each index and the target pair is independent.",
     "The two marginal laws match.",
     "Both variables have mean zero."
    ],
    "Both factorizations must describe the sum being studied."
   ],
   [
    "What follows if <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Z</mi><mi>n</mi></msub></semantics></math> converges in law to a standard normal?",
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>Z</mi><mi>n</mi><mn>2</mn></msubsup></semantics></math> converges in law to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>χ</mi><mn>1</mn><mn>2</mn></msubsup></semantics></math>.",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>Z</mi><mi>n</mi><mn>2</mn></msubsup></semantics></math> converges in probability to 1.",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>Z</mi><mi>n</mi><mn>2</mn></msubsup></semantics></math> must be normal."
    ],
    "Squaring is continuous on the real line."
   ],
   [
    "What does the Skorokhod construction preserve here?",
    [
     "The law of each individual variable",
     "Every original joint relationship",
     "The original sample space"
    ],
    "The copies may use a different coupling."
   ]
  ],
  [
   [
    "Which condition is unnecessary in Slutsky’s theorem?",
    [
     "Independence between the statistic and its estimated scale",
     "Convergence of the statistic in law in the stated theorem",
     "Constant coefficient limits in the stated theorem"
    ],
    "The event bounds use no independence."
   ],
   [
    "Why choose special <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>ε</mi><mi>j</mi></msub></semantics></math> in case 1?",
    [
     "Both shifted points must be continuity points.",
     "The random shifts must be positive.",
     "The limiting CDF must have a density."
    ],
    "Weak convergence only controls the CDF at continuity points."
   ],
   [
    "Which term is the vanishing remainder?",
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>A</mi><mi>n</mi></msub><mo>−</mo><mi>a</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><msub><mi>B</mi><mi>n</mi></msub><mo>−</mo><mi>b</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><mi>b</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><msub><mi>X</mi><mi>n</mi></msub></mrow></semantics></math> in all cases"
    ],
    "Subtract the constant-coefficient part and use tightness."
   ]
  ],
  [
   [
    "Which moment condition suffices here for i.i.d. data?",
    [
     "Finite positive variance",
     "A finite mean alone",
     "Zero variance"
    ],
    "Applying the weak law to squared deviations needs only the second moment."
   ],
   [
    "What estimates the scale in the denominator?",
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>S</mi><mi>n</mi></msub></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>S</mi><mi>n</mi><mn>2</mn></msubsup></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msub><mi>S</mi><mi>n</mi></msub></mrow></semantics></math>"
    ],
    "Divide by an estimate of the standard deviation."
   ],
   [
    "Which theorem combines the two dependent factors?",
    [
     "Slutsky’s theorem",
     "The second Borel–Cantelli lemma",
     "Bochner’s theorem"
    ],
    "The reciprocal scale has a constant limit in probability."
   ]
  ],
  [
   [
    "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>x</mi><mn>2</mn></msup></mrow></semantics></math> at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>θ</mi><mo>=</mo><mn>3</mn></mrow></semantics></math>, what multiplies the asymptotic variance?",
    [
     "36",
     "6",
     "9"
    ],
    "The derivative is 6, so its square is 36."
   ],
   [
    "What happens at a zero derivative under the first-order delta method?",
    [
     "A point mass at zero",
     "The original variance is preserved.",
     "A standard normal always appears."
    ],
    "The multiplier of the limiting variable vanishes."
   ],
   [
    "A root-n weak limit immediately implies which consistency?",
    [
     "Weak consistency",
     "Strong consistency in every model",
     "Neither"
    ],
    "Divide the tight sequence by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mi>n</mi></msqrt></semantics></math>."
   ]
  ],
  [
   [
    "Which assumptions identify the finite strong-law limit for i.i.d. observations?",
    [
     "A finite first absolute moment suffices.",
     "A fourth moment is necessary.",
     "A zero mean is necessary."
    ],
    "The finite limit equals the expectation."
   ],
   [
    "Why are the truncated variables generally not identically distributed?",
    [
     "Their thresholds change with the index.",
     "Truncation always introduces dependence.",
     "They all have zero means."
    ],
    "Each observation is transformed separately with its own threshold."
   ],
   [
    "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>i</mi></msub><mo>=</mo><msub><mi>Y</mi><mi>i</mi></msub></mrow></semantics></math> eventually almost surely, what follows for their averages?",
    [
     "Their difference tends to zero almost surely.",
     "The averages become exactly equal eventually.",
     "Every earlier difference is zero."
    ],
    "A finite pathwise sum divided by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> vanishes."
   ]
  ],
  [
   [
    "Why is Tonelli available in the geometric sum?",
    [
     "All summands are nonnegative.",
     "The original second moment is finite.",
     "Every summand is independent."
    ],
    "Finiteness of the resulting sum is what we are proving."
   ],
   [
    "What allows interpolation between geometric indices?",
    [
     "Nondecreasing partial sums",
     "Nondecreasing averages",
     "Identical truncated laws"
    ],
    "Nonnegative observations make partial sums monotone."
   ],
   [
    "Why let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>α</mi></semantics></math> approach one along a sequence?",
    [
     "Countable intersections preserve probability one.",
     "All floors then disappear.",
     "The indices must be independent."
    ],
    "Uncountable intersections of full-measure sets can fail to have full measure."
   ]
  ],
  [
   [
    "For zero successes in 20 Bernoulli trials on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math>, where is the MLE?",
    [
     "0",
     "1/2",
     "No maximum exists."
    ],
    "The likelihood <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo>−</mo><mi>p</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>20</mn></msup></semantics></math> decreases to the right."
   ],
   [
    "What closes the gap between a pointwise SLLN and MLE consistency here?",
    [
     "Uniform convergence and a separated maximum",
     "Independence of candidate parameters",
     "A zero score at every parameter"
    ],
    "A data-dependent maximizer can move with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>."
   ],
   [
    "With per-observation information <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>I</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> in the regular scalar model, what is the limiting variance of the root-n MLE error?",
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>I</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>I</mi></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msup><mi>I</mi><mn>2</mn></msup></mrow></semantics></math>"
    ],
    "Dividing a normal variable of variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>I</mi></semantics></math> by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>I</mi></semantics></math> divides its variance by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>I</mi><mn>2</mn></msup></semantics></math>."
   ]
  ]
 ],
 [
  [
   3,
   "Prove the weak law without using variance.",
   "Assume i.i.d. observations with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>. Find the CF of the sample mean and finish the argument in probability.",
   "Which argument goes into each of the n factors?",
   null
  ],
  [
   4,
   "Derive consistency of sample variance.",
   "Starting with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><msub><mo>∑</mo><mi>j</mi></msub><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>j</mi></msub><mo>−</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup></mrow></semantics></math>, explain why the squared residuals pose a problem. Derive an exact decomposition and state the weakest moment used in this proof.",
   "Subtract and add the population mean before you square.",
   null
  ],
  [
   2,
   "Disprove convergence in distribution.",
   "Take <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>∼</mo><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> with variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. Show that its CF has a pointwise limit but the laws do not converge on the real line.",
   "Compare zero with one fixed nonzero frequency.",
   null
  ],
  [
   0,
   "Prove uniform continuity of any CF.",
   "Prove uniform continuity on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ℝ</mi></semantics></math> without assuming any moments.",
   "Factor out <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup></semantics></math>, take absolute values and look for a constant bound.",
   null
  ],
  [
   5,
   "Prove the i.i.d. CLT with CFs.",
   "Assume <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>&lt;</mo><mo>Var</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>. Find a normalization that has a nondegenerate limit and identify its distribution.",
   "Standardize the summands. Which Taylor term survives?",
   null
  ],
  [
   1,
   "Compare two normalizations.",
   "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>j</mi></msub></semantics></math> independently take <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>±</mo><mn>1</mn></mrow></semantics></math> with equal probability. Prove the distributional limits of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>∑</mo><mi>j</mi></msub><msub><mi>X</mi><mi>j</mi></msub><mi>/</mi><mi>n</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>∑</mo><mi>j</mi></msub><msub><mi>X</mi><mi>j</mi></msub><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math> directly from the CF.",
   "The CF is the average of two complex conjugates.",
   "The common CF is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi></mrow></msup><mo>+</mo><msup><mi>e</mi><mrow><mo>−</mo><mi>i</mi><mi>t</mi></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mn>2</mn><mo>=</mo><mo>cos</mo><mi>t</mi></mrow></semantics></math>. Use <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>cos</mo><mi>u</mi><mo>=</mo><mn>1</mn><mo>−</mo><msup><mi>u</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>u</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mo>cos</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>n</mi></msup><mo>→</mo><mn>1</mn></mrow></semantics></math></span> <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mo>cos</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>/</mi><msqrt><mi>n</mi></msqrt><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>n</mi></msup><mo>→</mo><msup><mi>e</mi><mrow><mo>−</mo><msup><mi>t</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></msup></mrow></semantics></math></span> In the first case the total quadratic contribution is order <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math>. In the second it survives. Lévy gives a constant zero and a standard normal respectively."
  ],
  [
   0,
   "Find the missing MGF hypothesis.",
   "Suppose <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Y</mi><mo>≥</mo><mn>1</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>Y</mi><mo>&gt;</mo><mi>y</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn><mi>/</mi><mi>y</mi></mrow></semantics></math> for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>y</mi><mo>≥</mo><mn>1</mn></mrow></semantics></math>. Put <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mo>−</mo><mi>Y</mi></mrow></semantics></math>. Show that all positive MGF arguments give finite values even though the first absolute moment is infinite.",
   "Bound <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>t</mi><mi>X</mi></mrow></msup></semantics></math> for positive <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> and use the tail integral for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Y</mi></semantics></math>.",
   "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>e</mi><mrow><mi>t</mi><mi>X</mi></mrow></msup><mo>=</mo><msup><mi>e</mi><mrow><mo>−</mo><mi>t</mi><mi>Y</mi></mrow></msup><mo>≤</mo><mn>1</mn></mrow></semantics></math>. Yet <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>=</mo><mn>1</mn><mo>+</mo><msubsup><mo>∫</mo><mn>1</mn><mi>∞</mi></msubsup><msup><mi>y</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><mspace width=\"0.167em\"></mspace><mi>d</mi><mi>y</mi><mo>=</mo><mi>∞</mi></mrow></semantics></math>. A positive argument controls only the right tail. Finiteness on an open interval around zero controls both tails."
  ],
  [
   4,
   "Prove the tower property from the definition.",
   "Photo 3 review. If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Y</mi><mo>∈</mo><msup><mi>L</mi><mn>1</mn></msup></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝒢</mi><mo>⊆</mo><mi>ℋ</mi></mrow></semantics></math>, prove <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>Y</mi><mo>∣</mo><mi>ℋ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>∣</mo><mi>𝒢</mi><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>Y</mi><mo>∣</mo><mi>𝒢</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> almost surely.",
   "Test the defining identity against any event in the smaller σ-algebra.",
   "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>U</mi><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>Y</mi><mo>∣</mo><mi>ℋ</mi><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>V</mi><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>Y</mi><mo>∣</mo><mi>𝒢</mi><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>. For every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>A</mi><mo>∈</mo><mi>𝒢</mi></mrow></semantics></math>, we also have <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>A</mi><mo>∈</mo><mi>ℋ</mi></mrow></semantics></math>. Hence <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>U</mi><msub><mn>𝟏</mn><mi>A</mi></msub><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>Y</mi><msub><mn>𝟏</mn><mi>A</mi></msub><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>V</mi><msub><mn>𝟏</mn><mi>A</mi></msub><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>.</mi></mrow></semantics></math></span> Since <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>V</mi></semantics></math> is integrable and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>𝒢</mi></semantics></math>-measurable, it satisfies the defining conditions for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>U</mi><mo>∣</mo><mi>𝒢</mi><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>. Uniqueness gives equality almost surely."
  ],
  [
   6,
   "Recover the fractional-moment rate.",
   "For i.i.d. integrable observations with a finite absolute moment of order <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>≤</mo><mi>r</mi><mo>&lt;</mo><mn>2</mn></mrow></semantics></math>, prove <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>n</mi><mrow><mn>1</mn><mo>−</mo><mn>1</mn><mi>/</mi><mi>r</mi></mrow></msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mn>0</mn></mrow></semantics></math> in probability without assuming a variance.",
   "Bound the centered exponential remainder separately inside and outside the unit interval.",
   null
  ],
  [
   7,
   "Turn a weak limit into a tail bound.",
   "Prove that convergence in distribution to a real random variable implies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Address possible atoms.",
   "Choose a large symmetric interval whose two endpoints are continuity points.",
   null
  ],
  [
   8,
   "Disprove a universal little-o normal approximation.",
   "For an even number of fair coin tosses, use the central atom to show that the uniform CLT error need not be <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>.",
   "Compare a left limit with the value at the jump, then use Stirling’s formula.",
   null
  ],
  [
   9,
   "Compare the two centered sample means.",
   "Assume i.i.d. data with positive variance and finite third absolute moment. Prove uniform consistency of the conditional bootstrap CDF for the centered root.",
   "Insert two normal CDFs, one with the empirical scale and one with the population scale.",
   null
  ],
  [
   10,
   "Prove that probability convergence implies weak convergence.",
   "Starting from the probability of an error larger than <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ε</mi></semantics></math>, bound both sides of the CDF at a continuity point.",
   "On the good event move the cutoff in opposite directions for the two inclusions.",
   null
  ],
  [
   11,
   "Prove the weighted tail-sum test.",
   "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, show that finiteness of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup></mrow></semantics></math> is equivalent to summability of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>n</mi><mrow><mi>r</mi><mo>−</mo><mn>1</mn></mrow></msup><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>.",
   "Use Tonelli and partition the integral into unit intervals.",
   null
  ],
  [
   12,
   "Characterize almost sure convergence via tail unions.",
   "Show that almost sure convergence is equivalent to the probability of any error above a fixed tolerance after time <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> tending to zero, for every tolerance.",
   "Write failure as a countable union using tolerances <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>m</mi></mrow></semantics></math>.",
   null
  ],
  [
   13,
   "Prove the divergent half of Borel–Cantelli.",
   "Given mutually independent events with a divergent sum of probabilities, prove that infinitely many occur almost surely.",
   "Fix the starting index and bound the probability of avoiding all events through a finite endpoint.",
   null
  ],
  [
   14,
   "Use the subsequence criterion for continuous mapping.",
   "Suppose <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>X</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>g</mi></semantics></math> is continuous at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> almost surely. Prove <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mover><mo>→</mo><mi>P</mi></mover><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>.",
   "Extract a subsubsequence with summable probabilities at shrinking thresholds.",
   null
  ],
  [
   15,
   "Prove Slutsky’s theorem in the lecture order.",
   "Given <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>X</mi></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>a</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>B</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>b</mi></mrow></semantics></math> for constants <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>,</mo><mi>b</mi></mrow></semantics></math>, derive the affine weak limit without assuming independence.",
   "Start with the shift squeeze, control the small product and then decompose the general expression.",
   null
  ],
  [
   16,
   "Studentize a mean with an unknown scale.",
   "Derive the studentized limit for i.i.d. data with finite positive variance using the denominator <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> convention. Handle the event <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>S</mi><mi>n</mi></msub><mo>=</mo><mn>0</mn></mrow></semantics></math>.",
   "Separate the root-n numerator and the estimated reciprocal scale.",
   null
  ],
  [
   17,
   "Prove the delta method without an intermediate random point.",
   "Assume a root-n normal limit and differentiability at the parameter. Identify the transformed limit and handle a zero derivative.",
   "Extend the difference quotient by its limit at the parameter, then use Slutsky.",
   null
  ],
  [
   18,
   "Prove the necessary half of the i.i.d. strong law.",
   "Assume the sample averages have a finite almost sure constant limit. Deduce integrability and identify the limit.",
   "Express <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mi>/</mi><mi>n</mi></mrow></semantics></math> via two adjacent averages and invoke the second Borel–Cantelli lemma by contraposition.",
   null
  ],
  [
   19,
   "Complete the strong law under one absolute moment.",
   "Starting from truncation and convergence of the averaged expectations, prove the centered geometric estimate and interpolate to every index.",
   "Freeze <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mn>1</mn></msub><mo>=</mo><mi>x</mi></mrow></semantics></math> and sum the geometric tail beginning at the first <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>b</mi><mi>k</mi></msub></semantics></math> that reaches <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>.",
   null
  ],
  [
   20,
   "Prove asymptotic normality of a regular scalar MLE.",
   "Assume a consistent interior score root, a centered score with variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>I</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> per observation and normalized negative curvature converging to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>I</mi></semantics></math> along the shrinking segment. Derive the root-n limit.",
   "Expand the score, normalize the numerator and denominator separately and apply Slutsky.",
   null
  ]
 ],
 [
  [
   "2, 4",
   "characteristic-functions",
   "Correction",
   "One-sided MGF finiteness",
   "Finiteness at one positive argument does not control the left tail. Take <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mo>−</mo><mi>Y</mi></mrow></semantics></math> with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>Y</mi><mo>&gt;</mo><mi>y</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn><mi>/</mi><mi>y</mi></mrow></semantics></math> for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>y</mi><mo>≥</mo><mn>1</mn></mrow></semantics></math>. Then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>M</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mn>1</mn></mrow></semantics></math> for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> but <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>=</mo><mi>∞</mi></mrow></semantics></math>. Finiteness on an open interval around zero suffices for all absolute moments. See written prompt 7."
  ],
  [
   "2–4",
   "sample-variance",
   "Notation",
   "Center the influence function",
   "With a mean-zero influence function the left side is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo>−</mo><mi>θ</mi></mrow></semantics></math>, not <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub></semantics></math>. The uncentered summand for variance is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>i</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup></semantics></math>. Its mean is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>σ</mi><mn>2</mn></msup></semantics></math>. The remainder from fitting the mean is exactly <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup></mrow></semantics></math>. A general estimator needs its own justification."
  ],
  [
   "5–6",
   "characteristic-functions",
   "Correction",
   "Keep the modulus inside",
   "The inequality <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msup><mi>e</mi><mi>z</mi></msup><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>z</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></mrow></semantics></math> fails at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>z</mi><mo>=</mo><mn>1</mn></mrow></semantics></math>. For real <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>u</mi></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>u</mi></mrow></msup><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></mrow></semantics></math>. This gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>h</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></mrow></semantics></math> when integrable, not <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>h</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>𝔼</mi><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></mrow></semantics></math>. For uniform continuity without any moments use the bound 2 and dominated convergence. Differentiation under the expectation needs an appropriate moment."
  ],
  [
   "7–8",
   "moments",
   "Missing condition",
   "Odd derivatives and moments",
   "For a derivative of order <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> at zero the matching absolute moment follows for even <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math>. For odd <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> only order <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>k</mi><mo>−</mo><mn>1</mn></mrow></semantics></math> is guaranteed in general. The expansion with actual moments through order <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> is justified by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>k</mi></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>, as on photo 8."
  ],
  [
   "9–11",
   "weak-law",
   "Proof detail",
   "The remainder is multiplied by n",
   "At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mi>/</mi><mi>n</mi></mrow></semantics></math> the remainder is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> for fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>. Raising to the <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>th power preserves the target because <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mspace width=\"0.167em\"></mspace><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mn>0</mn></mrow></semantics></math>. A generic small term of order <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math> can change the limit. Use <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math> for a finite mean."
  ],
  [
   "11–14",
   "rates",
   "Proof detail",
   "Use an absolute fractional power",
   "For noninteger <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>r</mi></semantics></math>, write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> for two-sided limits. Center the summands first. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>2</mn></mrow></semantics></math> with positive finite variance the limit of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, not zero."
  ],
  [
   "14–17",
   "stochastic-order",
   "Notation",
   "Order of the quantifiers",
   "For each tail budget <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>η</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> choose <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>M</mi></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>N</mi></semantics></math> before requiring the bound for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>≥</mo><mi>N</mi></mrow></semantics></math>. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> does not mean a common almost sure bound. Keep the absolute value in the error event for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>."
  ],
  [
   "13, 15, 18",
   "berry-esseen",
   "Missing condition",
   "Distinguish a bound from a refinement",
   "Berry–Esseen uses <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mn>3</mn></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math> and positive variance. The bound is big-O. A signed third moment written without absolute values can obscure the hypothesis. A little-o conclusion is false in general, even for fair signs."
  ],
  [
   "16, 18",
   "bootstrap",
   "Correction",
   "The bootstrap rate is not automatic",
   "The proposed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> or almost sure little-o CDF error for unstudentized means does not follow from third moments alone. For odd fair-coin samples the true centered count jumps at half-integers and the conditional bootstrap count at integers. The central jump forces an error of order at least <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup></semantics></math>. First-order consistency still holds."
  ],
  [
   "18",
   "rates",
   "Missing condition",
   "A moment is not a domain of attraction",
   "A finite moment of order <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>≤</mo><mi>r</mi><mo>&lt;</mo><mn>2</mn></mrow></semantics></math> alone does not produce a nondegenerate stable limit at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mi>r</mi></mrow></msup></semantics></math>. At this scale the centered sum converges to zero in probability. Neither the stable-law remark nor the unit-root example is an i.i.d. CLT under just this assumption."
  ],
  [
   "19–24",
   "probability-law",
   "Already flagged",
   "Subtracting a random weak limit",
   "The crossed-out implication on photo 24 is indeed invalid. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>X</mi></mrow></semantics></math> alone does not give <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mover><mo>→</mo><mi>d</mi></mover><mn>0</mn></mrow></semantics></math>. Use <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><mo>−</mo><mi>X</mi></mrow></semantics></math> for a fair sign. On photos 22–23 the outside event <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>c</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi></mrow></semantics></math> is the one bounded by the two tails. Its complement tends to probability one."
  ],
  [
   "25–26",
   "moments-tails",
   "Correction",
   "Tail equivalence needs a prefactor",
   "If the symbol on photo 25 means asymptotic equivalence, the two-sided standard normal tail is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mrow><mn>2</mn><mi>/</mi><mi>π</mi></mrow></msqrt><mspace width=\"0.167em\"></mspace><msup><mi>a</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><msup><mi>e</mi><mrow><mo>−</mo><msup><mi>a</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></msup></mrow></semantics></math> to first order. Exponential decay alone describes only its rough size. For the moment test include the entire sum <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>∑</mo><mrow><mi>n</mi><mo>≥</mo><mn>1</mn></mrow></msub><msup><mi>n</mi><mrow><mi>r</mi><mo>−</mo><mn>1</mn></mrow></msup><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>."
  ],
  [
   "27–33",
   "almost-sure",
   "Already flagged",
   "Read the two counterexamples together",
   "The spike moment is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mrow><mi>r</mi><mo>−</mo><mn>1</mn></mrow></msup></semantics></math>, equal to 1 for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>1</mn></mrow></semantics></math> and divergent for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&gt;</mo><mn>1</mn></mrow></semantics></math>. The equivalence suggested on photo 31 is crossed out later. The typewriter gives convergence in every finite positive mean without almost sure convergence. The nested spike gives the reverse failure for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>≥</mo><mn>1</mn></mrow></semantics></math>."
  ],
  [
   "33, 38",
   "strong-law",
   "Proof detail",
   "Summable upper bounds",
   "An <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>O</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> bound alone proves neither convergence nor divergence of the probability series. A fourth moment yields a summable bound for a short proof. Only integrability is needed for the i.i.d. strong law."
  ],
  [
   "34–37",
   "mapping",
   "Correction",
   "Products depend on the mode",
   "The product question on photo 36 has a positive answer in probability and almost surely. In <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>L</mi><mi>r</mi></msup></semantics></math> a product can fail to converge in the same moment. For weak limits even sums can fail without joint control. Skorokhod copies preserve marginal laws, not a preassigned dependence structure."
  ],
  [
   "38–41",
   "studentization",
   "Correction",
   "Check the variance sign and scale",
   "The second line for the empirical variance on photo 38 appears to use a plus. The identity on photo 4 has the right minus sign. The identity is <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>S</mi><mi>n</mi><mn>2</mn></msubsup><mo>=</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><munder><mo>∑</mo><mi>i</mi></munder><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>i</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup><mo>−</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup><mi>.</mi></mrow></semantics></math></span> For example, when fair signs all equal one the result is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>−</mo><mn>1</mn><mo>=</mo><mn>0</mn></mrow></semantics></math>. Studentization requires <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>σ</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> and a convention if <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>S</mi><mi>n</mi></msub><mo>=</mo><mn>0</mn></mrow></semantics></math>."
  ],
  [
   "39–41",
   "delta",
   "Proof detail",
   "A multiplier is not a variance",
   "The notation <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>Z</mi></mrow></semantics></math> is correct for the limiting random variable. When writing its variance, square the derivative. If it is zero, the first-order limit is degenerate. A root-n weak limit alone gives weak consistency."
  ],
  [
   "42–47",
   "slutsky",
   "Proof detail",
   "Keep the tails until the limit",
   "On photo 43 retain both error terms for finite <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. Take the limits with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>±</mo><mi>ε</mi></mrow></semantics></math> at continuity points. For the tail bound on photo 46 use <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><msub><mi>F</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mo>−</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mn>1</mn><mo>−</mo><msub><mi>F</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> The inequality is strict at an atom at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mi>M</mi></mrow></semantics></math>. Fix a suitable <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>M</mi></semantics></math> before taking <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>→</mo><mi>∞</mi></mrow></semantics></math>."
  ],
  [
   "48–52",
   "borel-cantelli",
   "Missing condition",
   "Contraposition still requires independence",
   "The contrapositive of the second lemma is <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>A</mi><mi>n</mi></msub><mrow><mspace width=\"0.333em\"></mspace><mtext mathvariant=\"normal\"> i.o.</mtext></mrow><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>&lt;</mo><mn>1</mn><mo>⇒</mo><munder><mo>∑</mo><mi>n</mi></munder><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>A</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>&lt;</mo><mi>∞</mi><mi>.</mi></mrow></semantics></math></span> This step uses independence. Nested events of probabilities <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math> disprove the unrestricted claim. The large-jump events on photo 50 are independent."
  ],
  [
   "51–54",
   "strong-law",
   "Notation",
   "Check the variable in each average",
   "The reduction to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>i</mi></msub><mo>≥</mo><mn>0</mn></mrow></semantics></math> uses <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math> before splitting into positive and negative parts. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>i</mi></msub><mo>=</mo><msub><mi>X</mi><mi>i</mi></msub><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><msub><mi>X</mi><mi>i</mi></msub><mo>≤</mo><mi>i</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub></mrow></semantics></math>, the Cesàro limit concerns <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msub><mover><mi>Y</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></mrow></semantics></math>. In the decomposition the last average must be <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>Y</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></semantics></math>, leaving <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><msub><mover><mi>Y</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></mrow></semantics></math> as the finite-change term."
  ],
  [
   "55–58",
   "subsequences",
   "Correction",
   "Floors and the last squeeze",
   "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>b</mi><mi>k</mi></msub><mo>=</mo><mo stretchy=\"false\" form=\"prefix\">⌊</mo><msup><mi>α</mi><mi>k</mi></msup><mo stretchy=\"false\" form=\"postfix\">⌋</mo></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msub><mi>b</mi><mi>k</mi></msub></mrow></semantics></math> need not equal <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>α</mi><mrow><mo>−</mo><mi>k</mi></mrow></msup></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>b</mi><mrow><mi>k</mi><mo>+</mo><mn>1</mn></mrow></msub><mi>/</mi><msub><mi>b</mi><mi>k</mi></msub></mrow></semantics></math> need not equal <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>α</mi></semantics></math>. Use <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msub><mi>b</mi><mi>k</mi></msub><mo>≤</mo><mn>2</mn><msup><mi>α</mi><mrow><mo>−</mo><mi>k</mi></mrow></msup></mrow></semantics></math> and convergence of the ratios. The first eligible index uses the actual floor inequality. Take a countable sequence <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>α</mi><mo>↓</mo><mn>1</mn></mrow></semantics></math> to preserve a common probability-one event."
  ],
  [
   "48, 59–61",
   "likelihood",
   "Missing condition",
   "Pointwise convergence does not move an argmax",
   "The SLLN applies to the average log likelihood at each fixed parameter under integrability. A moving maximizer requires more, for example uniform convergence and a separated maximum. A differentiable interior maximum has zero score, but boundary maxima need not. For continuous data maximize a density. The inverse-information CLT requires regularity."
  ]
 ]
];
