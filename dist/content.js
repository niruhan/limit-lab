const units=['Foundations','Rates & approximation','Modes of convergence','Limit theorems & inference','Strong laws & likelihood']
const lessons=[
 ['characteristic-functions','Characteristic functions','2, 4–9',9,'c.f.',0],
 ['moments','Moments & Taylor expansions','5–8, 10, 12–13',6,'Taylor',0],
 ['levy','Continuity theorem','9–11',5,'Continuity theorem',0],
 ['weak-law','Weak law of large numbers','1, 10–11, 23–24',10,'WLLN',0],
 ['sample-variance','Sample variance','2–4, 38',8,'Variance',0],
 ['clt','Central limit theorem','1, 11–15, 22–24',10,'CLT',0],
 ['rates','Rates under fractional moments','11–14',9,'Rates',1],
 ['stochastic-order','Orders in probability','14, 17, 46',6,'Stochastic orders',1],
 ['berry-esseen','Berry–Esseen inequality','13, 15, 18',5,'Berry–Esseen',1],
 ['probability-law','Probability versus distribution','19–24, 30–32',10,'Probability & distribution',2],
 ['moments-tails','Lᵣ convergence & tail bounds','25–28, 32–33',10,'Moments & tails',2],
 ['almost-sure','Almost sure convergence','27–33, 36',10,'Almost surely',2],
 ['borel-cantelli','Borel–Cantelli lemmas','29–33, 41, 48–50, 52',12,'Borel–Cantelli',2],
 ['mapping','Continuous mapping & arithmetic','34–37',12,'Mapping',3],
 ['slutsky','Slutsky’s theorem','37, 41–47',15,'Slutsky',3],
 ['studentization','Consistency & studentization','37–39, 41',9,'Studentization',3],
 ['delta','The delta method','39–41',9,'Delta method',3],
 ['strong-law','Strong law & truncation','33, 48–54, 56',12,'Truncation',4],
 ['subsequences','Closing the strong law proof','55–58',14,'Geometric indices',4],
 ['likelihood','Maximum likelihood estimation','59–61',7,'MLE',4]
].map(([id,name,pages,min,short,unit],i)=>{
 const [c,l]=[['#b29aff','#7253cb'],['#62e1c7','#008373'],['#ffb678','#b05f17'],['#76b9ff','#2f71ab'],['#f19ccd','#b44483'],['#c2d98a','#598031']][i%6]
 return {id,name,pages,min,short,unit,c,l}
})

const [notes,checks,recalls,corrections,terms,guides,convergenceKey]=[
 [
  {
   "key": "characteristic-functions",
   "intro": "A <button type=\"button\" class=\"term\" data-term=\"variable\" aria-haspopup=\"dialog\">random variable</button> turns an outcome into a number. A characteristic function (c.f.) turns that number into a point on a circle, then averages the points using their probabilities.",
   "concept": "A distribution on a circle",
   "rule": "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> be a real-valued observation. Choose a real frequency <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> and write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>i</mi></semantics></math> for the imaginary unit, so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>i</mi><mn>2</mn></msup><mo>=</mo><mo>−</mo><mn>1</mn></mrow></semantics></math>. The symbol <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>𝔼</mi></semantics></math> means <button type=\"button\" class=\"term\" data-term=\"mean\" aria-haspopup=\"dialog\">expectation</button>, a probability-weighted average. The <button type=\"button\" class=\"term\" data-term=\"cf\" aria-haspopup=\"dialog\">characteristic function</button> is <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>.</mi></mrow></semantics></math></span> For an observed value <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>, <button type=\"button\" class=\"term\" data-term=\"complex\" aria-haspopup=\"dialog\">Euler’s identity</button> gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>x</mi></mrow></msup><mo>=</mo><mo>cos</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mi>i</mi><mo>sin</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Plot the cosine horizontally and the sine vertically. The angle is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mi>x</mi></mrow></semantics></math> in radians. Every point has distance 1 from the origin, so the average exists even if <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> has no finite mean. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>=</mo><mn>0</mn></mrow></semantics></math> every point is 1, so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn></mrow></semantics></math>.",
   "lab": "Why are there two points?",
   "prompt": "Read <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>∼</mo><mrow><mi mathvariant=\"normal\">B</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">l</mi><mi mathvariant=\"normal\">l</mi><mi mathvariant=\"normal\">i</mi></mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>p</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> as “<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> is one <button type=\"button\" class=\"term\" data-term=\"bernoulli\" aria-haspopup=\"dialog\">Bernoulli trial</button> with success probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>p</mi></semantics></math>.” A success gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mn>1</mn></mrow></semantics></math> with probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>p</mi></semantics></math>. A failure gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mn>0</mn></mrow></semantics></math> with probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>−</mo><mi>p</mi></mrow></semantics></math>. Substitute each value into <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup></semantics></math> to see where it lands.",
   "tryIt": "At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>=</mo><mi>π</mi></mrow></semantics></math> the points are opposite. Set <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>p</mi><mo>=</mo><mn>1</mn><mi>/</mi><mn>2</mn></mrow></semantics></math>, then change just <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>p</mi></semantics></math>. Watch where the weighted average lands.",
   "takeaway": "The average lies on the segment between the two points, so its distance from zero is at most 1. This is the bound <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>ϕ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mn>1</mn></mrow></semantics></math>. Equal weights on opposite points give zero. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>=</mo><mn>0</mn></mrow></semantics></math> the points coincide at 1 for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>p</mi></semantics></math>.",
   "outcomes": [
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mn>0</mn></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>−</mo><mi>p</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mo>⋅</mo><mn>0</mn></mrow></msup><mo>=</mo><msup><mi>e</mi><mn>0</mn></msup><mo>=</mo><mn>1</mn></mrow></semantics></math>"
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mn>1</mn></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>p</mi></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mo>⋅</mo><mn>1</mn></mrow></msup><mo>=</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi></mrow></msup></mrow></semantics></math>"
    ]
   ],
   "combine": "The first point stays at 1. The second rotates as <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> changes. When <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> is a multiple of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mi>π</mi></mrow></semantics></math>, the two points coincide. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>p</mi><mo>=</mo><mn>0</mn></mrow></semantics></math> or <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>p</mi><mo>=</mo><mn>1</mn></mrow></semantics></math>, only one row has positive probability. Multiply each point by its probability, then add. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo>−</mo><mi>p</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>⋅</mo><mn>1</mn><mo>+</mo><mi>p</mi><mspace width=\"0.167em\"></mspace><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi></mrow></msup><mi>.</mi></mrow></semantics></math></span>",
   "more": [
    [
     "The rules for sums",
     "We need the characteristic function of a whole average in <a class=\"lesson-ref-link\" href=\"#lesson/weak-law\">Lesson 4</a>. First see what happens to a single draw when we shift, scale or add it to an independent draw. Adding a fixed number <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>a</mi></semantics></math> rotates the average by angle <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mi>t</mi></mrow></semantics></math>. Multiplying <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> by a fixed number <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>b</mi></semantics></math> replaces <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>b</mi><mi>t</mi></mrow></semantics></math>. For a second variable <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Y</mi></semantics></math>, <button type=\"button\" class=\"term\" data-term=\"iid\" aria-haspopup=\"dialog\">independence</button> lets us multiply the two characteristic functions. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><mrow><mi>a</mi><mo>+</mo><mi>b</mi><mi>X</mi></mrow></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>a</mi><mi>t</mi></mrow></msup><msub><mi>ϕ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>b</mi><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math></span> <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><mrow><mi>X</mi><mo>+</mo><mi>Y</mi></mrow></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msub><mi>ϕ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><msub><mi>ϕ</mi><mi>Y</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math></span> For independent variables the expectation of the product factors. If the variables also have the same distribution, every factor is identical. This is why <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> observations lead to an <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>th power. The distribution of the independent sum is the convolution of the two distributions."
    ],
    [
     "Recognize the limit",
     "Write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo>≤</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> for the <button type=\"button\" class=\"term\" data-term=\"cdf\" aria-haspopup=\"dialog\">distribution function</button> (d.f.). The integral <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>∫</mo><mi>ℝ</mi></msub><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>x</mi></mrow></msup><mspace width=\"0.167em\"></mspace><mi>d</mi><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> averages the same points over the whole distribution of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math>. This is its Fourier transform. For a constant <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math>, “a.s.” means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mi>c</mi></mrow></semantics></math> with probability one. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mi>c</mi><mrow><mspace width=\"0.333em\"></mspace><mtext mathvariant=\"normal\"> a.s.</mtext></mrow><mspace width=\"1.0em\"></mspace><mo>⇒</mo><mspace width=\"1.0em\"></mspace><msub><mi>ϕ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>c</mi><mi>t</mi></mrow></msup></mrow></semantics></math></span> For a <button type=\"button\" class=\"term\" data-term=\"normal\" aria-haspopup=\"dialog\">normal distribution</button>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math> is the mean and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>σ</mi><mn>2</mn></msup></semantics></math> is the variance. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>∼</mo><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>μ</mi><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mspace width=\"1.0em\"></mspace><mo>⇒</mo><mspace width=\"1.0em\"></mspace><msub><mi>ϕ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>μ</mi><mi>t</mi><mo>−</mo><msup><mi>σ</mi><mn>2</mn></msup><msup><mi>t</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></msup></mrow></semantics></math></span>"
    ],
    [
     "Three characteristic function properties · Photos 6–7",
     "The class states that a complex function is a characteristic function exactly when it equals 1 at zero, is uniformly continuous, and satisfies the following nonnegativity condition. Choose finitely many real frequencies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>t</mi><mi>j</mi></msub></semantics></math> and complex weights <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>z</mi><mi>j</mi></msub></semantics></math>. The bar changes the sign of the imaginary part. Pairing a complex number with its conjugate gives its squared length, which cannot be negative. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><munder><mo>∑</mo><mrow><mi>j</mi><mo>,</mo><mi>k</mi></mrow></munder><msub><mi>z</mi><mi>j</mi></msub><mover><msub><mi>z</mi><mi>k</mi></msub><mo class=\"wide-bar\" accent=\"true\">¯</mo></mover><mspace width=\"0.167em\"></mspace><msub><mi>ϕ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>t</mi><mi>j</mi></msub><mo>−</mo><msub><mi>t</mi><mi>k</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≥</mo><mn>0</mn><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "When an MGF is enough",
     "The <button type=\"button\" class=\"term\" data-term=\"mgf\" aria-haspopup=\"dialog\">moment generating function</button> (MGF) is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>M</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>e</mi><mrow><mi>t</mi><mi>X</mi></mrow></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>. If finite in an open interval around zero, it determines the distribution and gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>M</mi><mi>X</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>k</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></msubsup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>X</mi><mi>k</mi></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>. Independence also gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>M</mi><mrow><mi>X</mi><mo>+</mo><mi>Y</mi></mrow></msub><mo>=</mo><msub><mi>M</mi><mi>X</mi></msub><msub><mi>M</mi><mi>Y</mi></msub></mrow></semantics></math> where finite. A <button type=\"button\" class=\"term\" data-term=\"student\" aria-haspopup=\"dialog\">Student t</button> variable has a characteristic function but its MGF diverges for every nonzero real argument."
    ]
   ],
   "proofPages": "6",
   "proof": "Uniform continuity with a finite first moment",
   "steps": [
    [
     "Compare two frequencies",
     "Assume <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>. For real <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>,</mo><mi>h</mi></mrow></semantics></math>, factor out the common exponential. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo>+</mo><mi>h</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><msub><mi>ϕ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>h</mi><mi>X</mi></mrow></msup><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Take the length",
     "The length of the average is at most the average length. Since <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>=</mo><mn>1</mn></mrow></semantics></math>, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>ϕ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo>+</mo><mi>h</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><msub><mi>ϕ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>h</mi><mi>X</mi></mrow></msup><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Use the same bound at every frequency",
     "For real <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>u</mi></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>u</mi></mrow></msup><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></mrow></semantics></math>. Substitute <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>u</mi><mo>=</mo><mi>h</mi><mi>X</mi></mrow></semantics></math> to get the bound <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>h</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></mrow></semantics></math>. It goes to zero with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>h</mi></semantics></math> independently of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>, which is uniform continuity."
    ]
   ],
   "trap": "Every characteristic function is uniformly continuous. The short argument on photo 6 assumes <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>. Keep this assumption when writing that proof.",
   "context": {
    "goal": "Assuming <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>, show that a small change <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>h</mi></semantics></math> changes the characteristic function by a small amount uniformly over <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>.",
    "why": "A bound independent of the starting frequency works over the entire real line.",
    "idea": "Factor out <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup></semantics></math> and use <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>u</mi></mrow></msup><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></mrow></semantics></math> for real <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>u</mi></semantics></math>.",
    "connections": "<a class=\"lesson-ref-link\" href=\"#lesson/levy\">Lesson 3</a> uses continuity at zero to recognize a limiting characteristic function."
   }
  },
  {
   "key": "moments",
   "intro": "For a normalized sum, the characteristic function is evaluated closer and closer to zero. The first two derivatives tell you which terms survive.",
   "concept": "Read off the moments",
   "rule": "The kth <button type=\"button\" class=\"term\" data-term=\"moment\" aria-haspopup=\"dialog\">absolute moment</button> averages <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>k</mi></msup></semantics></math>. For an integer <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>k</mi><mo>≥</mo><mn>1</mn></mrow></semantics></math>, a finite absolute moment lets us take <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> derivatives of the characteristic function with respect to frequency <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> inside the expectation. Each derivative of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup></semantics></math> contributes one factor <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>i</mi><mi>X</mi></mrow></semantics></math>. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>ϕ</mi><mi>X</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>k</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></msubsup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>i</mi><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>k</mi></msup><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>.</mi></mrow></semantics></math></span> At zero the exponential becomes 1. The table assumes the corresponding absolute moment is finite for each derivative. Here <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>i</mi><mn>2</mn></msup><mo>=</mo><mo>−</mo><mn>1</mn></mrow></semantics></math>.",
   "momentRows": [
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn></mrow></semantics></math>",
     "Total probability"
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><mi>X</mi></msub><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>i</mi><mi>μ</mi></mrow></semantics></math>",
     "Mean times the imaginary unit"
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><mi>X</mi></msub><mi>″</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mo>−</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>X</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>",
     "Negative of the raw second moment"
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>ϕ</mi><mi>X</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>k</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></msubsup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>i</mi><mi>k</mi></msup><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>X</mi><mi>k</mi></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>",
     "The <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math>th raw moment times <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>i</mi><mi>k</mi></msup></semantics></math>"
    ]
   ],
   "lab": "Why does the quadratic approximation work?",
   "prompt": "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>∼</mo><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> the solid curve is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>e</mi><mrow><mo>−</mo><msup><mi>u</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></msup></mrow></semantics></math>. The dashed curve keeps just <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>−</mo><msup><mi>u</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></semantics></math> from the Taylor expansion. The dots compare the two heights at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>u</mi><mo>=</mo><mi>t</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math>.",
   "tryIt": "Keep <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>=</mo><mn>3</mn></mrow></semantics></math> and change <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> from 4 to 100. The dots move toward <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>u</mi><mo>=</mo><mn>0</mn></mrow></semantics></math>. What happens to their vertical separation?",
   "takeaway": "Near zero the gap is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>u</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. For fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>u</mi><mo>=</mo><mi>t</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math>, that error is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. This is why the quadratic term survives in the CLT proof in <a class=\"lesson-ref-link\" href=\"#lesson/clt\">Lesson 6</a> while the remainder vanishes after taking the <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>th power.",
   "more": [
    [
     "Two Taylor expansions",
     "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>k</mi></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>, the expansion about zero is <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><munderover><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>0</mn></mrow><mi>k</mi></munderover><mfrac><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>i</mi><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>j</mi></msup><mrow><mi>j</mi><mi>!</mi></mrow></mfrac><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>X</mi><mi>j</mi></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>u</mi><mi>k</mi></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> For the weak law use the linear term with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>. For the quadratic expansion assume <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>X</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>. For the CLT, center first, so the linear term vanishes. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn><mo>+</mo><mi>i</mi><mi>μ</mi><mi>u</mi><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math></span> <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn><mo>+</mo><mi>i</mi><mi>μ</mi><mi>u</mi><mo>−</mo><mfrac displaystyle=\"false\"><mn>1</mn><mn>2</mn></mfrac><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>X</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><msup><mi>u</mi><mn>2</mn></msup><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>u</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math></span> For mean zero and variance one, the second expression simplifies to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>−</mo><msup><mi>u</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>u</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>."
    ],
    [
     "How much does a derivative guarantee?",
     "The converse depends on parity. A finite derivative of order <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> at zero guarantees a finite absolute moment of order <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> when <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> is even. For odd <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> you can safely conclude finiteness through order <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>k</mi><mo>−</mo><mn>1</mn></mrow></semantics></math>. A first derivative alone need not give integrability."
    ],
    [
     "Read the remainder",
     "For a scale <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>a</mi><mi>n</mi></msub></semantics></math> that is eventually nonzero, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>b</mi><mi>n</mi></msub><mo>=</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>a</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>b</mi><mi>n</mi></msub><mi>/</mi><msub><mi>a</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>→</mo><mn>0</mn></mrow></semantics></math>. With <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>b</mi><mi>n</mi></msub><mo>=</mo><mi>O</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>a</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> the ratio need only stay bounded. In the weak law the key check is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mspace width=\"0.167em\"></mspace><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mn>0</mn></mrow></semantics></math>."
    ]
   ],
   "proofPages": "5–8",
   "proof": "Apply the derivative formula and Taylor expansion",
   "focus": "The notes give the derivative formula. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>, substitute <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><mi>X</mi></msub><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>i</mi><mi>μ</mi></mrow></semantics></math> into the first-degree Taylor expansion. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn><mo>+</mo><mi>i</mi><mi>μ</mi><mi>u</mi><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> Use <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>u</mi><mo>=</mo><mi>t</mi><mi>/</mi><mi>n</mi></mrow></semantics></math> in <a class=\"lesson-ref-link\" href=\"#lesson/weak-law\">Lesson 4</a>. In <a class=\"lesson-ref-link\" href=\"#lesson/clt\">Lesson 6</a>, centering removes the linear term, so keep the quadratic term at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>u</mi><mo>=</mo><mi>t</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math>.",
   "steps": [],
   "trap": "The second derivative contains the raw second moment <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>X</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>=</mo><msup><mi>σ</mi><mn>2</mn></msup><mo>+</mo><msup><mi>μ</mi><mn>2</mn></msup></mrow></semantics></math>. You may replace it by the variance only after centering."
  },
  {
   "key": "levy",
   "intro": "A sequence of characteristic functions can converge at every frequency and still fail to describe a probability distribution. The decisive check is continuity of the limit at zero.",
   "concept": "Two ways to show convergence in distribution",
   "rule": "Read <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>X</mi></mrow></semantics></math> as “<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>n</mi></msub></semantics></math> <button type=\"button\" class=\"term\" data-term=\"weak\" aria-haspopup=\"dialog\">converges in distribution</button> to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math>.” Compare the probabilities of falling at or below a cutoff <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>. Write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo>≤</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> for the <button type=\"button\" class=\"term\" data-term=\"cdf\" aria-haspopup=\"dialog\">distribution function</button> (d.f.) of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math>. On photo 9, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>C</mi><mi>X</mi></msub></semantics></math> is the set of points where <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>F</mi><mi>X</mi></msub></semantics></math> is continuous. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>X</mi><mo>⇔</mo><msub><mi>F</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mspace width=\"1.0em\"></mspace><mrow><mtext mathvariant=\"normal\">for every </mtext><mspace width=\"0.333em\"></mspace></mrow><mi>x</mi><mo>∈</mo><msub><mi>C</mi><mi>X</mi></msub><mi>.</mi></mrow></semantics></math></span> The continuity theorem gives another way to check this using characteristic functions. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>X</mi><mo>⇔</mo><msub><mi>ϕ</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><msub><mi>ϕ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mspace width=\"1.0em\"></mspace><mrow><mtext mathvariant=\"normal\">for every </mtext><mspace width=\"0.333em\"></mspace></mrow><mi>t</mi><mo>∈</mo><mi>ℝ</mi><mi>.</mi></mrow></semantics></math></span> If you only know that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mi>ϕ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>, check that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ϕ</mi></semantics></math> is continuous at zero. Then there is a random variable <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> with characteristic function <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ϕ</mi></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>X</mi></mrow></semantics></math>.",
   "lab": "Why does a curve approaching 1 mean a limit of 0?",
   "prompt": "Average <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> independent <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> draws. Their mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></semantics></math> has distribution <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Both graphs describe this same random variable. The first shows <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>e</mi><mrow><mo>−</mo><msup><mi>t</mi><mn>2</mn></msup><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>2</mn><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></msup></mrow></semantics></math> at each frequency <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>. The second shows <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>≤</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> at each cutoff <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>. The dashed curves describe a variable that always equals zero.",
   "tryIt": "Leave <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>=</mo><mn>1</mn></mrow></semantics></math> fixed. Compare <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>=</mo><mn>1</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>=</mo><mn>93</mn></mrow></semantics></math>. The dot rises toward 1 while the probabilities change more sharply around <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>=</mo><mn>0</mn></mrow></semantics></math>. Choose another <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> and repeat.",
   "takeaway": "<p>Recall the circle in <a class=\"lesson-ref-link\" href=\"#lesson/characteristic-functions\">Lesson 1</a>. For fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>, as the means cluster near zero, the angles <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></mrow></semantics></math> get small. Most arrows point close to 1, so their average approaches 1.</p>  The continuity theorem lets us reason back from the curve to the distribution. For every fixed real <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>, the exponent <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><msup><mi>t</mi><mn>2</mn></msup><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>2</mn><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> tends to zero. The limit <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>e</mi><mn>0</mn></msup><mo>=</mo><mn>1</mn></mrow></semantics></math> is continuous at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>=</mo><mn>0</mn></mrow></semantics></math>. It is the characteristic function of the constant zero because <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mo>⋅</mo><mn>0</mn></mrow></msup><mo>=</mo><mn>1</mn></mrow></semantics></math> for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mn>1</mn><mo>=</mo><msub><mi>ϕ</mi><mn>0</mn></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mspace width=\"1.0em\"></mspace><mo>⇒</mo><mspace width=\"1.0em\"></mspace><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mn>0</mn><mi>.</mi></mrow></semantics></math></span> One dot illustrates a single frequency. The formula establishes the limit for every fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>. In <a class=\"lesson-ref-link\" href=\"#lesson/weak-law\">Lesson 4</a> the same argument identifies the constant <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math>.",
   "more": [
    [
     "Why the forward direction works",
     "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>X</mi></mrow></semantics></math>, why must <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><msub><mi>ϕ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> for every fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>? Recall the circle averages in <a class=\"lesson-ref-link\" href=\"#lesson/characteristic-functions\">Lesson 1</a>. Check the two coordinates separately. Convergence in distribution gives convergence of expectations against bounded continuous test functions. Apply this to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>cos</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>sin</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and combine their limits. There is no requirement that the <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>n</mi></msub></semantics></math> be independent."
    ]
   ],
   "proofPages": "9–11",
   "proof": "Identify the limit with the continuity theorem",
   "focus": "The continuity theorem turns a limit of characteristic functions into convergence in distribution. In <a class=\"lesson-ref-link\" href=\"#lesson/weak-law\">Lesson 4</a>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>i</mi><mi>μ</mi><mi>t</mi></mrow></msup></semantics></math> identifies a constant. In <a class=\"lesson-ref-link\" href=\"#lesson/clt\">Lesson 6</a>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mo>−</mo><msup><mi>σ</mi><mn>2</mn></msup><msup><mi>t</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></msup></semantics></math> identifies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. In each case check the limit for every fixed real <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>.",
   "steps": [],
   "trap": "For distribution functions, inspect continuity points of the limiting distribution function. For characteristic functions, check convergence at every real <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>. The continuity condition at zero concerns the limiting characteristic function."
  },
  {
   "key": "weak-law",
   "intro": "Averaging independent draws from the same population helps us estimate its mean. The characteristic function proof still works with infinite variance.",
   "concept": "What the weak law promises",
   "rule": "The weak law of large numbers (WLLN) concerns the average of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> draws. Write <button type=\"button\" class=\"term\" data-term=\"iid\" aria-haspopup=\"dialog\">i.i.d.</button> for independent and identically distributed. Each draw has the same distribution, and learning the other draws gives no information about this one. Assume <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math> and let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math> be the population mean. The <button type=\"button\" class=\"term\" data-term=\"sample\" aria-haspopup=\"dialog\">sample mean</button> satisfies <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>=</mo><mfrac><mn>1</mn><mi>n</mi></mfrac><munderover><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msub><mi>X</mi><mi>j</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>μ</mi><mi>.</mi></mrow></semantics></math></span> This means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mn>0</mn></mrow></semantics></math> for every fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>.",
   "lab": "How often does the mean miss?",
   "prompt": "For a fair toss, record heads as 1 and tails as 0. The running mean is the fraction of heads. Five lines show five of 500 simulated runs. The shaded band contains means within <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ε</mi></semantics></math> of the true mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mn>2</mn></mrow></semantics></math>.",
   "tryIt": "Keep <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>=</mo><mn>0.1</mn></mrow></semantics></math>. Compare 20 and 500 tosses. The count below the graph uses all 500 runs. Only the endpoint at the selected <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> matters, even if a line left the band earlier.",
   "takeaway": "The fraction outside estimates <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mn>1</mn><mi>/</mi><mn>2</mn><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. The weak law says this probability tends to zero for each fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>. It can fluctuate at finite <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. Following one entire path asks a different question, studied in <a class=\"lesson-ref-link\" href=\"#lesson/almost-sure\">Lesson 12</a>.",
   "more": [
    [
     "Why inspect the characteristic function near zero?",
     "The continuity theorem tests each fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>, but the argument of each factor is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mi>/</mi><mi>n</mi></mrow></semantics></math>. As <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> grows, that argument approaches zero for any fixed frequency. The linear Taylor expansion is enough because there are <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> factors."
    ],
    [
     "Constant limits are special",
     "<a class=\"lesson-ref-link\" href=\"#lesson/levy\">Lesson 3</a> gives convergence in distribution. To finish the weak law we need a small probability of being far from the mean. A constant target lets us bridge the gap that appears in <a class=\"lesson-ref-link\" href=\"#lesson/probability-law\">Lesson 10</a>. If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>c</mi></mrow></semantics></math> for a constant <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math>, evaluate the distribution functions at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>c</mi><mo>−</mo><mi>ε</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>c</mi><mo>+</mo><mi>ε</mi></mrow></semantics></math>. Both are continuity points of the limiting distribution function. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>c</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><msub><mi>F</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>c</mi><mo>−</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mn>1</mn><mo>−</mo><msub><mi>F</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>c</mi><mo>+</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mn>0</mn><mi>.</mi></mrow></semantics></math></span> This is the step that upgrades convergence in distribution to convergence in probability."
    ],
    [
     "Finite variance bound · Photo 25",
     "When <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>Var</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>σ</mi><mn>2</mn></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>, the mean squared error is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mn>2</mn></msup><mo>=</mo><msup><mi>σ</mi><mn>2</mn></msup><mi>/</mi><mi>n</mi><mo>→</mo><mn>0</mn></mrow></semantics></math>. Photo 25 writes this as <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mover><mo>→</mo><msub><mi>L</mi><mn>2</mn></msub></mover><mi>μ</mi></mrow></semantics></math>. The inequality in <a class=\"lesson-ref-link\" href=\"#lesson/moments-tails\">Lesson 11</a> bounds the error probability by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>σ</mi><mn>2</mn></msup><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>n</mi><msup><mi>ε</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>."
    ]
   ],
   "proofPages": "10–11, 22–23",
   "proof": "Prove the WLLN by characteristic functions",
   "steps": [
    [
     "Separate the factors",
     "Fix a real <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>. Linearity of the exponent and independence give <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><munderover><mo>∏</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msub><mi>ϕ</mi><msub><mi>X</mi><mi>j</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> Identical distributions make this <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msub><mi>ϕ</mi><msub><mi>X</mi><mn>1</mn></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>n</mi></msup></semantics></math>."
    ],
    [
     "Expand at zero",
     "The finite first absolute moment yields <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><msub><mi>X</mi><mn>1</mn></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn><mo>+</mo><mi>i</mi><mi>μ</mi><mi>u</mi><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Substitute <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>u</mi><mo>=</mo><mi>t</mi><mi>/</mi><mi>n</mi></mrow></semantics></math>. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>1</mn><mo>+</mo><mfrac><mrow><mi>i</mi><mi>μ</mi><mi>t</mi></mrow><mi>n</mi></mfrac><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>n</mi></msup><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Account for all n remainders",
     "Write the remainder as <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>r</mi><mi>n</mi></msub></semantics></math> with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><msub><mi>r</mi><mi>n</mi></msub><mo>→</mo><mn>0</mn></mrow></semantics></math>. The power is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>1</mn><mo>+</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>i</mi><mi>μ</mi><mi>t</mi><mo>+</mo><mi>n</mi><msub><mi>r</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>n</mi></msup></semantics></math>, which tends to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>i</mi><mi>μ</mi><mi>t</mi></mrow></msup></semantics></math>."
    ],
    [
     "Recognize the distribution",
     "The limiting function <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>i</mi><mi>μ</mi><mi>t</mi></mrow></msup></semantics></math> is the characteristic function of a constant equal to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math>. By the continuity theorem <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>μ</mi></mrow></semantics></math>."
    ],
    [
     "Upgrade to convergence in probability",
     "For every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, both <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>−</mo><mi>ε</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>+</mo><mi>ε</mi></mrow></semantics></math> are continuity points of the limiting distribution function. Then <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><msub><mi>F</mi><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>μ</mi><mo>−</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mn>1</mn><mo>−</mo><msub><mi>F</mi><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>μ</mi><mo>+</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mn>0</mn><mi>.</mi></mrow></semantics></math></span> This proves <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>μ</mi></mrow></semantics></math> for any integrable i.i.d. population."
    ]
   ],
   "trap": "A single running mean can move farther away on the next toss. The WLLN concerns the probability of a fixed-size error at sample size <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. It does not require monotone improvement.",
   "context": {
    "goal": "For i.i.d. draws with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>, prove that the sample mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></semantics></math> converges in probability to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>=</mo><mi>𝔼</mi><msub><mi>X</mi><mn>1</mn></msub></mrow></semantics></math>.",
    "why": "A few very large observations can make the variance infinite. Does averaging still give a reliable estimate of the mean? The usual Chebyshev bound cannot answer that case.",
    "idea": "Independence turns the characteristic function of the average into a power. As <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mi>/</mi><mi>n</mi></mrow></semantics></math> shrinks, keep the linear term and check that even <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> copies of the error vanish.",
    "connections": "Use the first-degree Taylor expansion from <a class=\"lesson-ref-link\" href=\"#lesson/moments\">Lesson 2</a> and the continuity theorem from <a class=\"lesson-ref-link\" href=\"#lesson/levy\">Lesson 3</a>. The limit is a constant, so we can conclude more than convergence in distribution. <a class=\"lesson-ref-link\" href=\"#lesson/probability-law\">Lesson 10</a> explains why this distinction matters."
   }
  },
  {
   "key": "sample-variance",
   "intro": "The observations are independent, but every squared residual contains the same sample mean. Rewriting the estimator around the population mean restores an i.i.d. average.",
   "concept": "Separate the average from the error",
   "rule": "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>j</mi></msub></semantics></math> be <button type=\"button\" class=\"term\" data-term=\"iid\" aria-haspopup=\"dialog\">i.i.d.</button> observations with finite second moment. The population <button type=\"button\" class=\"term\" data-term=\"variance\" aria-haspopup=\"dialog\">variance</button> <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>σ</mi><mn>2</mn></msup></semantics></math> is the average squared distance to the true mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math>. Estimate it by averaging the squared residuals <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>j</mi></msub><mo>−</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></mrow></semantics></math> around the observed mean. The hat on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mover><mi>σ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi><mn>2</mn></msubsup></semantics></math> marks the estimate. Photo 4 writes <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mover><mi>σ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi><mn>2</mn></msubsup></semantics></math> and photo 38 writes <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>S</mi><mi>n</mi><mn>2</mn></msubsup></semantics></math> for the same sample variance. With divisor <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> we have <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>S</mi><mi>n</mi><mn>2</mn></msubsup><mo>=</mo><msubsup><mover><mi>σ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi><mn>2</mn></msubsup><mo>=</mo><mfrac><mn>1</mn><mi>n</mi></mfrac><munderover><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>j</mi></msub><mo>−</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup></mrow></semantics></math></span> <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>=</mo><mfrac><mn>1</mn><mi>n</mi></mfrac><munderover><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>j</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup><mo>−</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup><mi>.</mi></mrow></semantics></math></span> The first term is an average of i.i.d. variables. The second is the cost of estimating the center.",
   "lab": "What changes when we estimate the center?",
   "prompt": "The dots are a <button type=\"button\" class=\"term\" data-term=\"normal\" aria-haspopup=\"dialog\">standard normal</button> sample with true mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>=</mo><mn>0</mn></mrow></semantics></math>. Each vertical segment measures the distance from a draw to the dashed center. Square these lengths and average to get the value below.",
   "tryIt": "Switch between the two centers on the same data. For a tiny example, the values 1 and 3 give average squared distances 5 about 0 and 1 about their mean 2.",
   "takeaway": "Using <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></semantics></math> reduces the average squared distance by exactly <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup></semantics></math>. In the example the drop is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mn>2</mn><mn>2</mn></msup><mo>=</mo><mn>4</mn></mrow></semantics></math>. The weak law makes that correction vanish in probability, which explains the subtraction in the proof of variance consistency.",
   "more": [
    [
     "A useful estimator pattern",
     "Can we reuse <a class=\"lesson-ref-link\" href=\"#lesson/weak-law\">Lesson 4</a> for an estimator that is only approximately an average? Separate out a vanishing error, as in <a class=\"lesson-ref-link\" href=\"#lesson/slutsky\">Lesson 15</a>. Suppose <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo>=</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><msubsup><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></msubsup><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>j</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><msub><mi>R</mi><mi>n</mi></msub></mrow></semantics></math> for a fixed measurable <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>g</mi></semantics></math>. If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>θ</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>R</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mn>0</mn></mrow></semantics></math>, then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>θ</mi></mrow></semantics></math>. The remainder can depend on the data."
    ],
    [
     "Connect to the influence function notation",
     "The <button type=\"button\" class=\"term\" data-term=\"influence\" aria-haspopup=\"dialog\">influence function</button> measures one observation’s contribution to the centered error. For variance, the centered form uses <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">F</mi></mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup><mo>−</mo><msup><mi>σ</mi><mn>2</mn></msup></mrow></semantics></math>. Then <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mover><mi>σ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi><mn>2</mn></msubsup><mo>−</mo><msup><mi>σ</mi><mn>2</mn></msup><mo>=</mo><mfrac><mn>1</mn><mi>n</mi></mfrac><munder><mo>∑</mo><mi>j</mi></munder><mrow><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">F</mi></mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>j</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup><mi>.</mi></mrow></semantics></math></span> Here <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mrow><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">F</mi></mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>=</mo><mn>0</mn></mrow></semantics></math>. The parameter belongs on the left when the summand is centered. A useful small remainder must be established for the estimator in question."
    ]
   ],
   "proofPages": "4, 38",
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
     "Subtract the vanishing squared error from the first average to obtain <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mover><mi>σ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi><mn>2</mn></msubsup><mover><mo>→</mo><mi>P</mi></mover><msup><mi>σ</mi><mn>2</mn></msup></mrow></semantics></math>."
    ]
   ],
   "trap": "The WLLN needs only <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>Y</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>. Requiring <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Y</mi><mn>1</mn></msub></semantics></math> to have finite variance would introduce an unnecessary fourth moment condition on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mn>1</mn></msub></semantics></math>.",
   "context": {
    "goal": "With i.i.d. observations of finite second moment, show that the sample variance approaches the population variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>σ</mi><mn>2</mn></msup></semantics></math> in probability.",
    "why": "In real data we center every observation using the same estimated mean. This ties the residuals together, so we cannot simply treat their squares as independent observations.",
    "idea": "Expand around the true mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math>. This leaves an average of independent squares and a correction equal to the squared error of the sample mean.",
    "connections": "Apply the weak law from <a class=\"lesson-ref-link\" href=\"#lesson/weak-law\">Lesson 4</a> to both averages. <a class=\"lesson-ref-link\" href=\"#lesson/studentization\">Lesson 16</a> uses this consistency to replace an unknown scale by one computed from the data."
   }
  },
  {
   "key": "clt",
   "intro": "How can the sample mean approach a constant and still look normal? Magnifying the error by the square root of the sample size reveals the fluctuations that survive.",
   "concept": "Center and scale the error",
   "rule": "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mn>1</mn></msub><mo>,</mo><mi>…</mi><mo>,</mo><msub><mi>X</mi><mi>n</mi></msub></mrow></semantics></math> be <button type=\"button\" class=\"term\" data-term=\"iid\" aria-haspopup=\"dialog\">i.i.d.</button> with mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math> and variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>&lt;</mo><msup><mi>σ</mi><mn>2</mn></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>. Write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></semantics></math> for the sample mean. On photos 12–14 the central limit theorem (CLT) is written for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Y</mi><mi>n</mi></msub></semantics></math>, the centered sum divided by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mi>n</mi></msqrt></semantics></math>. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>n</mi></msub><mo>=</mo><mfrac><mrow><munderover><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>j</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow><msqrt><mi>n</mi></msqrt></mfrac><mo>=</mo><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> Read the arrow as <button type=\"button\" class=\"term\" data-term=\"weak\" aria-haspopup=\"dialog\">convergence in distribution</button>. The limiting normal distribution has mean zero and variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>σ</mi><mn>2</mn></msup></semantics></math>. Dividing <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Y</mi><mi>n</mi></msub></semantics></math> by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>σ</mi></semantics></math> gives the standardized version used on photo 38. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mfrac><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow><mi>σ</mi></mfrac><mover><mo>→</mo><mi>D</mi></mover><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span>",
   "lab": "What does multiplying by the square root of n reveal?",
   "prompt": "Each draw is equally likely to be <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mn>1</mn></mrow></semantics></math> or <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>1</mn></semantics></math>, so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>=</mo><mn>0</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>σ</mi><mo>=</mo><mn>1</mn></mrow></semantics></math>. Each of 4,000 runs produces a sample mean. The area of a bar is the fraction of runs in that bin. The dashed curve shows the normal approximation.",
   "tryIt": "In Sample means, compare <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>=</mo><mn>4</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>=</mo><mn>64</mn></mrow></semantics></math>. Then choose Standardized errors and repeat. Watch the horizontal spread within each view.",
   "takeaway": "The weak law explains why <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></semantics></math> concentrates at 0. The CLT magnifies the error by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mi>n</mi></msqrt></semantics></math>, keeping its standard deviation at 1. The result <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mspace width=\"0.167em\"></mspace><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> describes the limiting shape. Finite samples of signs still give discrete values.",
   "more": [
    [
     "Why a square root?",
     "By independence the variance of the centered sum is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><msup><mi>σ</mi><mn>2</mn></msup></mrow></semantics></math>. Dividing the sum by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mi>n</mi></msqrt></semantics></math> divides this variance by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>, so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>Var</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>Y</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>σ</mi><mn>2</mn></msup></mrow></semantics></math>. Equivalently, the <button type=\"button\" class=\"term\" data-term=\"root\" aria-haspopup=\"dialog\">standard error</button> of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></semantics></math> is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>σ</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math>. If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>σ</mi><mo>=</mo><mn>0</mn></mrow></semantics></math>, each observation equals <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math> almost surely, so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>n</mi></msub><mo>=</mo><mn>0</mn></mrow></semantics></math> and standardization by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>σ</mi></semantics></math> is impossible."
    ],
    [
     "Interpret the approximation",
     "For large <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>, the CLT suggests <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></semantics></math> is approximately <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>μ</mi><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. For normal observations this is exact for each <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. The third absolute moment enters the approximation bound in <a class=\"lesson-ref-link\" href=\"#lesson/berry-esseen\">Lesson 9</a>."
    ]
   ],
   "proofPages": "12–14",
   "proof": "Prove the central limit theorem",
   "steps": [
    [
     "Center the observations",
     "Each <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>j</mi></msub><mo>−</mo><mi>μ</mi></mrow></semantics></math> has mean zero and second moment <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>σ</mi><mn>2</mn></msup></semantics></math>. Independence and identical distributions give <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><msub><mi>Y</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msub><mi>ϕ</mi><mrow><msub><mi>X</mi><mn>1</mn></msub><mo>−</mo><mi>μ</mi></mrow></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>/</mi><msqrt><mi>n</mi></msqrt><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>n</mi></msup><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Keep the quadratic term",
     "The linear term is zero because <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>0</mn></mrow></semantics></math>. Use the Taylor expansion from <a class=\"lesson-ref-link\" href=\"#lesson/moments\">Lesson 2</a>. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><mrow><msub><mi>X</mi><mn>1</mn></msub><mo>−</mo><mi>μ</mi></mrow></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn><mo>−</mo><mfrac><mrow><msup><mi>σ</mi><mn>2</mn></msup><msup><mi>u</mi><mn>2</mn></msup></mrow><mn>2</mn></mfrac><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>u</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Take the nth power",
     "For fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>, substitute <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>u</mi><mo>=</mo><mi>t</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math> and use <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mspace width=\"0.167em\"></mspace><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mn>0</mn></mrow></semantics></math>. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><msub><mi>Y</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>1</mn><mo>−</mo><mfrac><mrow><msup><mi>σ</mi><mn>2</mn></msup><msup><mi>t</mi><mn>2</mn></msup></mrow><mrow><mn>2</mn><mi>n</mi></mrow></mfrac><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>n</mi></msup><mo>→</mo><msup><mi>e</mi><mrow><mo>−</mo><msup><mi>σ</mi><mn>2</mn></msup><msup><mi>t</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></msup><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Apply the continuity theorem",
     "The limit is the characteristic function of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> for every real <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>. By <a class=\"lesson-ref-link\" href=\"#lesson/levy\">Lesson 3</a>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>."
    ]
   ],
   "trap": "The limit of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></semantics></math> is a point mass. A nondegenerate normal distribution appears after centering and scaling. Existence of the MGF near zero is unnecessary.",
   "context": {
    "goal": "For i.i.d. data with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>&lt;</mo><msup><mi>σ</mi><mn>2</mn></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>, prove that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>n</mi></msub><mo>=</mo><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mover><mo>→</mo><mi>D</mi></mover><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>.",
    "why": "The weak law tells us the error shrinks. How large is it typically, and what shape do the fluctuations have? Multiplying by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mi>n</mi></msqrt></semantics></math> keeps the variance of the rescaled error fixed.",
    "idea": "Centering removes the linear term in the Taylor expansion. Dividing each centered draw by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mi>n</mi></msqrt></semantics></math> makes its quadratic contribution of order <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math>, just large enough to survive the product of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> factors.",
    "connections": "Combine the quadratic expansion in <a class=\"lesson-ref-link\" href=\"#lesson/moments\">Lesson 2</a> with <a class=\"lesson-ref-link\" href=\"#lesson/levy\">Lesson 3</a>. Compare the <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math> scaling in <a class=\"lesson-ref-link\" href=\"#lesson/weak-law\">Lesson 4</a>. <a class=\"lesson-ref-link\" href=\"#lesson/berry-esseen\">Lesson 9</a> then asks how accurate the normal approximation is."
   }
  },
  {
   "key": "rates",
   "intro": "A law of large numbers says the error vanishes. How much can you magnify that error before it becomes visible again? The answer depends on the moment you can afford.",
   "concept": "Between the weak law and the CLT",
   "rule": "Take <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> <button type=\"button\" class=\"term\" data-term=\"iid\" aria-haspopup=\"dialog\">i.i.d.</button> draws with mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math>. Choose <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>≤</mo><mi>r</mi><mo>&lt;</mo><mn>2</mn></mrow></semantics></math> with finite <button type=\"button\" class=\"term\" data-term=\"moment\" aria-haspopup=\"dialog\">absolute moment</button> <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup></mrow></semantics></math>. As on photos 11–12, write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Y</mi><mi>n</mi></msub></semantics></math> for the centered sum divided by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mi>r</mi></mrow></msup></semantics></math>. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>n</mi></msub><mo>=</mo><mfrac><mrow><munderover><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>j</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mi>r</mi></mrow></msup></mfrac><mo>=</mo><msup><mi>n</mi><mrow><mn>1</mn><mo>−</mo><mn>1</mn><mi>/</mi><mi>r</mi></mrow></msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mn>0</mn><mspace width=\"1.0em\"></mspace><mo>⇔</mo><mspace width=\"1.0em\"></mspace><msub><mi>Y</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mn>0</mn><mi>.</mi></mrow></semantics></math></span> The two conclusions are equivalent because the limit is a constant. In <button type=\"button\" class=\"term\" data-term=\"op\" aria-haspopup=\"dialog\">little-o notation</button>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo>=</mo><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mi>r</mi><mo>−</mo><mn>1</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> says the error divided by this scale vanishes in probability. The endpoint <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>1</mn></mrow></semantics></math> gives the WLLN. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>2</mn></mrow></semantics></math> with finite positive variance, the CLT gives a nondegenerate limit instead.",
   "lab": "Which divisor makes the fluctuations disappear?",
   "prompt": "For this example each independent draw has variance 1. The centered sum has standard deviation <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mi>n</mi></msqrt></semantics></math>. After division by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mi>r</mi></mrow></msup></semantics></math>, its spread is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mn>2</mn><mo>−</mo><mn>1</mn><mi>/</mi><mi>r</mi></mrow></msup></semantics></math>. The dashed line shows the CLT spread of 1. Each step right multiplies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> by ten.",
   "tryIt": "Choose <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>1.5</mn></mrow></semantics></math> and move <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> toward 1,000. Then switch to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>2</mn></mrow></semantics></math>. The curves now coincide.",
   "takeaway": "When <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&lt;</mo><mn>2</mn></mrow></semantics></math>, the divisor grows faster than <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mi>n</mi></msqrt></semantics></math>, so the spread shrinks. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>2</mn></mrow></semantics></math> the CLT fluctuations remain. This picture uses finite variance to show the scales. The class proof only needs <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math> for the fractional rate.",
   "more": [
    [
     "The starting point on photo 12",
     "The notes use the centered expansion <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><mrow><msub><mi>X</mi><mn>1</mn></msub><mo>−</mo><mi>μ</mi></mrow></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>v</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>v</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>≤</mo><mi>r</mi><mo>&lt;</mo><mn>2</mn></mrow></semantics></math> when <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>1</mn></mrow></semantics></math>, the mean-zero linear term vanishes in <a class=\"lesson-ref-link\" href=\"#lesson/moments\">Lesson 2</a>. The fractional expansion is stated in class."
    ]
   ],
   "proofPages": "11–12",
   "proof": "Derive the fractional rate by characteristic functions",
   "steps": [
    [
     "Center each observation",
     "Subtract <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math> from each <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>j</mi></msub></semantics></math>. The variables <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>j</mi></msub><mo>−</mo><mi>μ</mi></mrow></semantics></math> are still i.i.d. and have mean zero."
    ],
    [
     "Substitute the fractional scale",
     "Fix <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>. Put <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>v</mi><mo>=</mo><mi>t</mi><mi>/</mi><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mi>r</mi></mrow></msup></mrow></semantics></math> so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>v</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>=</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mi>/</mi><mi>n</mi></mrow></semantics></math>. Apply the expansion from photo 12 to each independent factor. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><msub><mi>Y</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msub><mi>ϕ</mi><mrow><msub><mi>X</mi><mn>1</mn></msub><mo>−</mo><mi>μ</mi></mrow></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>v</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>n</mi></msup><mo>=</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>1</mn><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>n</mi></msup><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Recognize the limit",
     "The power tends to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>1</mn></semantics></math>, the characteristic function of the constant zero. The continuity theorem gives convergence in distribution to zero. Since the target is constant this is also convergence in probability."
    ]
   ],
   "trap": "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>2</mn></mrow></semantics></math> the quadratic remainder generally survives. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&lt;</mo><mn>2</mn></mrow></semantics></math> the rate can be slow when <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>r</mi></semantics></math> is close to one.",
   "context": {
    "goal": "For i.i.d. observations with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>≤</mo><mi>r</mi><mo>&lt;</mo><mn>2</mn></mrow></semantics></math>, prove <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>n</mi><mrow><mn>1</mn><mo>−</mo><mn>1</mn><mi>/</mi><mi>r</mi></mrow></msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mover><mo>→</mo><mi>P</mi></mover><mn>0</mn></mrow></semantics></math>.",
    "why": "The mean may exist while the variance is infinite. A moment between orders one and two can still tell us how fast the error shrinks. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>3</mn><mi>/</mi><mn>2</mn></mrow></semantics></math>, even multiplying the error by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mn>3</mn></mrow></msup></semantics></math> leaves a vanishing quantity.",
    "idea": "Start with the centered expansion on photo 12. Substitute <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mi>/</mi><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mi>r</mi></mrow></msup></mrow></semantics></math>, raise to the power <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> and recognize the constant limit.",
    "connections": "At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>1</mn></mrow></semantics></math> this recovers <a class=\"lesson-ref-link\" href=\"#lesson/weak-law\">Lesson 4</a>. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>2</mn></mrow></semantics></math> the quadratic term can survive, exactly as in <a class=\"lesson-ref-link\" href=\"#lesson/clt\">Lesson 6</a>. <a class=\"lesson-ref-link\" href=\"#lesson/stochastic-order\">Lesson 8</a> gives shorthand for these rates."
   }
  },
  {
   "key": "stochastic-order",
   "intro": "How do we describe the size of a random error? Divide it by the proposed scale and check whether the ratio vanishes or stays bounded in probability.",
   "concept": "Two different quantifiers",
   "rule": "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>n</mi></msub></semantics></math> be a random quantity at size <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. Choose a positive, nonrandom scale <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>a</mi><mi>n</mi></msub></semantics></math> and take the ratio <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Z</mi><mi>n</mi></msub><mo>=</mo><msub><mi>X</mi><mi>n</mi></msub><mi>/</mi><msub><mi>a</mi><mi>n</mi></msub></mrow></semantics></math>. Then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>a</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>Z</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mn>0</mn></mrow></semantics></math> for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>a</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Z</mi><mi>n</mi></msub></semantics></math> is <button type=\"button\" class=\"term\" data-term=\"tight\" aria-haspopup=\"dialog\">bounded in probability</button>. This means that for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>η</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> there exist <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>N</mi></semantics></math> such that <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>Z</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>&lt;</mo><mi>η</mi><mspace width=\"1.0em\"></mspace><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>n</mi><mo>≥</mo><mi>N</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> For deterministic sequences the <button type=\"button\" class=\"term\" data-term=\"op\" aria-haspopup=\"dialog\">orders in probability</button> reduce to little-o and big-O. On photo 17 a Bernoulli variable is bounded by 1, and a <button type=\"button\" class=\"term\" data-term=\"binomial\" aria-haspopup=\"dialog\">binomial count</button> in a fixed number of trials is bounded by that number. A fixed threshold tests vanishing. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> the cutoff can depend on the allowed tail probability.",
   "lab": "What makes an error small relative to a scale?",
   "prompt": "Imagine a sample mean with standard error <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math>. The curves show two choices of the divisor <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>a</mi><mi>n</mi></msub></semantics></math> used to judge the error <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi></mrow></semantics></math>. The dot marks the shrinking divisor at the selected sample size.",
   "tryIt": "At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>=</mo><mn>100</mn></mrow></semantics></math> the standard error is 0.1. Divide an error of 0.1 first by 1, then by 0.1. The same error looks small on one scale and ordinary on the other.",
   "takeaway": "The weak law gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo>=</mo><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Dividing by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math> leaves the CLT fluctuation, bounded in probability with a nondegenerate normal limit when <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>&lt;</mo><msup><mi>σ</mi><mn>2</mn></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>. Thus the error is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> but not <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>.",
   "more": [
    [
     "Read a rate from the CLT",
     "To distinguish a typical fluctuation from a negligible one, ask what remains after the scaling in <a class=\"lesson-ref-link\" href=\"#lesson/clt\">Lesson 6</a>. If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> converges in distribution to a normal variable with positive variance, then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo>=</mo><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. It cannot be <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> since that would force a degenerate limit. A sequence bounded in probability times a vanishing deterministic sequence is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>."
    ],
    [
     "The product rule on photo 46",
     "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><mo>=</mo><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. In <a class=\"lesson-ref-link\" href=\"#lesson/slutsky\">Lesson 15</a> this is the step that removes the small error in a multiplier."
    ]
   ],
   "proofPages": "14, 17, 46",
   "proof": "Read the order before using it",
   "focus": "Convergence in distribution to a real random variable implies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Convergence in probability to zero means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. In <a class=\"lesson-ref-link\" href=\"#lesson/slutsky\">Lesson 15</a> the class gives the detailed argument for the small product.",
   "steps": [],
   "trap": "A single deterministic bound holding almost surely is stronger than <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. The cutoff may depend on the tail budget, but must work for all sufficiently large indices."
  },
  {
   "key": "berry-esseen",
   "intro": "The CLT gives the limiting shape. Berry–Esseen controls the largest vertical discrepancy between the finite-sample distribution function and the normal distribution function, including near a jump.",
   "concept": "A uniform error bound",
   "rule": "For <button type=\"button\" class=\"term\" data-term=\"iid\" aria-haspopup=\"dialog\">i.i.d.</button> observations with mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math>, variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>&lt;</mo><msup><mi>σ</mi><mn>2</mn></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mn>3</mn></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>, set <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>n</mi></msub><mo>=</mo><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Compare its <button type=\"button\" class=\"term\" data-term=\"cdf\" aria-haspopup=\"dialog\">distribution function</button> with that of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Z</mi><mo>∼</mo><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. The <button type=\"button\" class=\"term\" data-term=\"sup\" aria-haspopup=\"dialog\">supremum</button> measures the largest vertical gap over all cutoffs <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>D</mi><mi>n</mi></msub><mo>=</mo><munder><mo>sup</mo><mi>x</mi></munder><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>Y</mi><mi>n</mi></msub><mo>≤</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>Z</mi><mo>≤</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>=</mo><mi>O</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><msqrt><mi>n</mi></msqrt><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> For a fixed population this means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>D</mi><mi>n</mi></msub><mo>≤</mo><mi>C</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math> for some finite constant <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>C</mi></semantics></math> and all sufficiently large <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>.",
   "lab": "How much more data halves the error bound?",
   "prompt": "The CLT gives a limiting distribution. Berry–Esseen bounds <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>D</mi><mi>n</mi></msub></semantics></math>, the largest vertical gap between two distribution functions. Here the solid curve is the sample size factor <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math> in the upper bound <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>C</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math>. The dashed line marks its value at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>=</mo><mn>25</mn></mrow></semantics></math>.",
   "tryIt": "Compare 25, 100 and 400 observations. Each step multiplies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> by four. Watch the height of the dot halve.",
   "takeaway": "For a fixed population the same constant <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>C</mi></semantics></math> applies throughout. With the stated third moment and variance conditions, the bound falls from <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0.2</mn><mi>C</mi></mrow></semantics></math> to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0.1</mn><mi>C</mi></mrow></semantics></math> to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0.05</mn><mi>C</mi></mrow></semantics></math>. The actual gap can be smaller, even zero for a normal population.",
   "more": [],
   "proofPages": "15, 18",
   "proof": "Use the normal approximation bound",
   "focus": "The notes state Berry–Esseen. Check the third absolute moment and positive variance, then read off the rate <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>O</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><msqrt><mi>n</mi></msqrt><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. This controls the approximation error in <a class=\"lesson-ref-link\" href=\"#lesson/clt\">Lesson 6</a> uniformly over cutoffs.",
   "steps": [],
   "trap": "A third absolute moment permits an <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>O</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> upper bound. It does not imply little-o. For a normal population the discrepancy is exactly zero for every sample size."
  },
  {
   "key": "probability-law",
   "intro": "Convergence in probability compares <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>n</mi></msub></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> on the same outcome. Convergence in distribution compares their distribution functions. The example <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><mo>−</mo><mi>X</mi></mrow></semantics></math> shows why these are different questions.",
   "concept": "Read the arrows on photo 19",
   "rule": "For variables on the same probability space, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>X</mi></mrow></semantics></math> means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mn>0</mn></mrow></semantics></math> for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>. This implies <button type=\"button\" class=\"term\" data-term=\"weak\" aria-haspopup=\"dialog\">convergence in distribution</button>. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>X</mi><mspace width=\"1.0em\"></mspace><mo>⇒</mo><mspace width=\"1.0em\"></mspace><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>X</mi><mi>.</mi></mrow></semantics></math></span> The second arrow means that the <button type=\"button\" class=\"term\" data-term=\"cdf\" aria-haspopup=\"dialog\">distribution functions</button> satisfy <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> for all <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>∈</mo><msub><mi>C</mi><mi>X</mi></msub></mrow></semantics></math>. Here <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>C</mi><mi>X</mi></msub></semantics></math> is the set of continuity points of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>F</mi><mi>X</mi></msub></semantics></math>. For a constant <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math> the implication works in both directions. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>c</mi><mspace width=\"1.0em\"></mspace><mo>⇔</mo><mspace width=\"1.0em\"></mspace><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>c</mi><mi>.</mi></mrow></semantics></math></span> The distribution function of the constant <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math> jumps only at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math>, so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>C</mi><mi>c</mi></msub><mo>=</mo><mi>ℝ</mi><mo>\\</mo><mo stretchy=\"false\" form=\"prefix\">{</mo><mi>c</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></semantics></math>. Both <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>c</mi><mo>−</mo><mi>ε</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>c</mi><mo>+</mo><mi>ε</mi></mrow></semantics></math> are in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>C</mi><mi>c</mi></msub></semantics></math>, with values 0 and 1 respectively.",
   "lab": "Can the distributions agree while the values disagree?",
   "prompt": "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> be a fair sign, either <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mn>1</mn></mrow></semantics></math> or <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>1</mn></semantics></math>. Set <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><mo>−</mo><mi>X</mi></mrow></semantics></math> for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. The two distribution functions lie exactly on top of one another. At a jump, the filled dot gives the value at the cutoff. The open circle shows the value just before it.",
   "tryIt": "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mn>1</mn></mrow></semantics></math> then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><mo>−</mo><mn>1</mn></mrow></semantics></math>, and vice versa. Compare the distance 2 with tolerances 1, 2 and 3. Watch the error probability below the graph.",
   "takeaway": "The matching distribution functions give <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>X</mi></mrow></semantics></math>. Yet for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>=</mo><mn>1</mn></mrow></semantics></math> the error probability is 1 at every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. This one tolerance disproves convergence in probability. The distinction is between comparing distributions and comparing values on the same outcome.",
   "more": [
    [
     "Reverse the signs",
     "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> equal <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mn>1</mn></mrow></semantics></math> or <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>1</mn></semantics></math> with probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mn>2</mn></mrow></semantics></math> each. Put <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><mo>−</mo><mi>X</mi></mrow></semantics></math> for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. Flipping the sign swaps two equally likely values. Write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>=</mo><mi>D</mi></mover><mi>X</mi></mrow></semantics></math> for equality in distribution at each <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. Their distribution functions agree everywhere, so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>X</mi></mrow></semantics></math>. Yet <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>=</mo><mn>2</mn></mrow></semantics></math> almost surely. This rules out convergence in probability."
    ],
    [
     "Why the CLT arrow matters",
     "The conclusion in <a class=\"lesson-ref-link\" href=\"#lesson/clt\">Lesson 6</a> compares distributions. It gives no general right to subtract a random limit and claim the difference tends to zero in probability. The constant limit in <a class=\"lesson-ref-link\" href=\"#lesson/weak-law\">Lesson 4</a> allows exactly that step."
    ]
   ],
   "proofPages": "19–23",
   "proof": "Compare convergence in probability and in distribution",
   "steps": [
    [
     "Isolate the bad event",
     "Fix <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>∈</mo><msub><mi>C</mi><mi>X</mi></msub></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>. Write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>B</mi><mi>n</mi></msub><mo>=</mo><mo stretchy=\"false\" form=\"prefix\">{</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></semantics></math>. Its probability tends to zero."
    ],
    [
     "Upper bound",
     "On <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>B</mi><mi>n</mi><mi>c</mi></msubsup></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>≤</mo><mi>x</mi></mrow></semantics></math> implies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>≤</mo><mi>x</mi><mo>+</mo><mi>ε</mi></mrow></semantics></math>. Thus <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo>+</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>B</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>."
    ],
    [
     "Lower bound",
     "On <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>B</mi><mi>n</mi><mi>c</mi></msubsup></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>≤</mo><mi>x</mi><mo>−</mo><mi>ε</mi></mrow></semantics></math> implies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>≤</mo><mi>x</mi></mrow></semantics></math>. Thus <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≥</mo><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo>−</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>B</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>."
    ],
    [
     "Take the limits in order",
     "First take liminf and limsup in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. Both lie in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo>−</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>,</mo><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo>+</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math>. Now let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>↓</mo><mn>0</mn></mrow></semantics></math> and use continuity at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>."
    ],
    [
     "Reverse the implication for a constant",
     "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>c</mi></mrow></semantics></math>, the distribution function of the constant <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math> is continuous at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>c</mi><mo>−</mo><mi>ε</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>c</mi><mo>+</mo><mi>ε</mi></mrow></semantics></math>. Thus <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>c</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><msub><mi>F</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>c</mi><mo>−</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mn>1</mn><mo>−</mo><msub><mi>F</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>c</mi><mo>+</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mn>0</mn><mi>.</mi></mrow></semantics></math></span>"
    ]
   ],
   "trap": "The event <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>B</mi><mi>n</mi></msub></semantics></math> uses the absolute difference <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></semantics></math>. For the reverse implication with a point mass, never test the distribution function at the jump itself.",
   "context": {
    "goal": "Show that convergence in probability implies convergence in distribution. Prove the reverse implication when the target is constant.",
    "why": "The first statement compares two values on the same outcome. The second compares the proportions lying below a threshold. How can a bound on the distance between two values control those proportions?",
    "idea": "Except on a rare event, the values differ by at most <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ε</mi></semantics></math>. Move the threshold left and right by that amount to obtain two bounds. Take the sample-size limit before shrinking the tolerance.",
    "connections": "<a class=\"lesson-ref-link\" href=\"#lesson/weak-law\">Lesson 4</a> treats the special reverse implication for a constant limit. <a class=\"lesson-ref-link\" href=\"#lesson/slutsky\">Lesson 15</a> reuses this threshold argument to absorb a small random shift."
   }
  },
  {
   "key": "moments-tails",
   "intro": "A rare event can disappear in probability and still carry most of the expected loss. To decide which mode of convergence holds, track both the size of a mistake and how often it occurs.",
   "concept": "Markov turns size into probability",
   "rule": "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>∈</mo><msub><mi>L</mi><mi>r</mi></msub></mrow></semantics></math> means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>. For variables in this class, <button type=\"button\" class=\"term\" data-term=\"lr\" aria-haspopup=\"dialog\">convergence in the rth mean</button> means the average of the absolute error raised to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>r</mi></semantics></math> goes to zero. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><msub><mi>L</mi><mi>r</mi></msub></mover><mi>X</mi><mo>⇔</mo><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>→</mo><mn>0</mn><mi>.</mi></mrow></semantics></math></span> Here <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>I</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>A</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> equals 1 if event <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>A</mi></semantics></math> occurs and 0 otherwise. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Z</mi><mo>=</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi></mrow></semantics></math> we have <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>ε</mi><mi>r</mi></msup><mi>I</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>Z</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>Z</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup></mrow></semantics></math>. Taking expectations gives <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mfrac><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup></mrow><msup><mi>ε</mi><mi>r</mi></msup></mfrac><mi>.</mi></mrow></semantics></math></span> Thus <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><msub><mi>L</mi><mi>r</mi></msub></mover><mi>X</mi></mrow></semantics></math> implies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>X</mi></mrow></semantics></math>. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>2</mn></mrow></semantics></math> this is mean square convergence. An i.i.d. sample mean with finite variance has mean squared error (MSE) <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>σ</mi><mn>2</mn></msup><mi>/</mi><mi>n</mi></mrow></semantics></math> about <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math>.",
   "lab": "Can a rare spike keep the average error large?",
   "prompt": "Draw <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>U</mi></semantics></math> uniformly on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math> once. The variable <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><mi>n</mi><mspace width=\"0.167em\"></mspace><mi>I</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>U</mi><mo>≤</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> equals <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> on an interval of width <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math> and zero elsewhere. The graph shows <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup></semantics></math>. Its shaded area is the expectation because <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>U</mi></semantics></math> has density 1.",
   "tryIt": "Keep <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>1</mn></mrow></semantics></math> and increase <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. The width shrinks as the height grows. Compare the numerical area for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>1</mn><mi>/</mi><mn>2</mn></mrow></semantics></math>, 1 and 2. The vertical axis rescales.",
   "takeaway": "The hit probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math> goes to zero, so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mn>0</mn></mrow></semantics></math>. But <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>=</mo><msup><mi>n</mi><mrow><mi>r</mi><mo>−</mo><mn>1</mn></mrow></msup></mrow></semantics></math> tends to zero only for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>&lt;</mo><mi>r</mi><mo>&lt;</mo><mn>1</mn></mrow></semantics></math>. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>1</mn></mrow></semantics></math> the area stays 1, giving a counterexample to the reverse of the Markov implication.",
   "more": [
    [
     "One counterexample, three regimes",
     "To see whether almost sure convergence from <a class=\"lesson-ref-link\" href=\"#lesson/almost-sure\">Lesson 12</a> controls moments, compare the shrinking probability of a spike with its growing size. Every fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>U</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> eventually lies outside the spike, so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mrow><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">.</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">.</mi></mrow></mover><mn>0</mn></mrow></semantics></math>. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>&lt;</mo><mi>ε</mi><mo>&lt;</mo><mn>1</mn></mrow></semantics></math>, the error probability is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math>. But <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>=</mo><msup><mi>n</mi><mrow><mi>r</mi><mo>−</mo><mn>1</mn></mrow></msup></mrow></semantics></math>. It vanishes for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&lt;</mo><mn>1</mn></mrow></semantics></math>, stays one at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>1</mn></mrow></semantics></math>, and diverges for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&gt;</mo><mn>1</mn></mrow></semantics></math>."
    ],
    [
     "Tail tests · stated on photo 25",
     "For any <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, the criterion is <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>&lt;</mo><mi>∞</mi><mo>⇔</mo><munderover><mo>∑</mo><mrow><mi>n</mi><mo>=</mo><mn>1</mn></mrow><mo accent=\"false\">∞</mo></munderover><msup><mi>n</mi><mrow><mi>r</mi><mo>−</mo><mn>1</mn></mrow></msup><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>&lt;</mo><mi>∞</mi><mi>.</mi></mrow></semantics></math></span> For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>1</mn></mrow></semantics></math> this is exactly the series needed to truncate observations in the strong law."
    ],
    [
     "Normal tails",
     "For standard normal <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Z</mi></semantics></math>, the two-sided tail satisfies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>Z</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>a</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>∼</mo><msqrt><mrow><mn>2</mn><mi>/</mi><mi>π</mi></mrow></msqrt><mspace width=\"0.167em\"></mspace><msup><mi>e</mi><mrow><mo>−</mo><msup><mi>a</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></msup><mi>/</mi><mi>a</mi></mrow></semantics></math> as <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>→</mo><mi>∞</mi></mrow></semantics></math>. Here <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mo>∼</mo></semantics></math> means the ratio tends to one. Keep the factor <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>a</mi></mrow></semantics></math>."
    ]
   ],
   "proofPages": "25–26",
   "proof": "Markov’s inequality and convergence in probability",
   "steps": [
    [
     "Bound the indicator",
     "For a nonnegative random variable <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Y</mi></semantics></math> and cutoff <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mspace width=\"0.167em\"></mspace><mi>I</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>Y</mi><mo>&gt;</mo><mi>a</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mi>Y</mi><mi>.</mi></mrow></semantics></math></span> On the event, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Y</mi></semantics></math> exceeds <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>a</mi></semantics></math>. Off it the left side is zero."
    ],
    [
     "Take expectations",
     "The expectation of an indicator is the probability of its event. Divide by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>a</mi></semantics></math> to get <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>Y</mi><mo>&gt;</mo><mi>a</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>Y</mi><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>/</mi><mi>a</mi><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Apply it to the error",
     "Choose <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Y</mi><mo>=</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>=</mo><msup><mi>ε</mi><mi>r</mi></msup></mrow></semantics></math> for fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>. The probability of an error larger than <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ε</mi></semantics></math> is at most <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mi>/</mi><msup><mi>ε</mi><mi>r</mi></msup></mrow></semantics></math>. Under <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>L</mi><mi>r</mi></msub></semantics></math> convergence this tends to zero."
    ]
   ],
   "trap": "The shrinking spike has height <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> and probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math>. Their product is always 1. A small probability of error alone does not ensure a small expected absolute error.",
   "context": {
    "goal": "Prove Markov’s inequality and use it to show that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>L</mi><mi>r</mi></msub></semantics></math> convergence implies convergence in probability.",
    "why": "A small expected loss puts a bound on how often a fixed error can occur.",
    "idea": "Multiply an event indicator by the threshold, then average both sides.",
    "connections": "This gives the probability bound on sample means used again in <a class=\"lesson-ref-link\" href=\"#lesson/subsequences\">Lesson 19</a>."
   }
  },
  {
   "key": "almost-sure",
   "intro": "A different small set can be exceptional at each time. Almost sure convergence asks whether one outcome keeps returning to those sets, however late you start watching.",
   "concept": "One path, all sufficiently late times",
   "rule": "An outcome <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ω</mi></semantics></math> fixes an entire path of values <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mn>1</mn></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ω</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>,</mo><msub><mi>X</mi><mn>2</mn></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ω</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>,</mo><mi>…</mi></mrow></semantics></math>. Write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mo stretchy=\"false\" form=\"prefix\">{</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></semantics></math> for the event of missing tolerance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ε</mi></semantics></math> at time <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. Read the arrow with “a.s.” as <button type=\"button\" class=\"term\" data-term=\"as\" aria-haspopup=\"dialog\">almost sure convergence</button>. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mrow><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">.</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">.</mi></mrow></mover><mi>X</mi><mo>⇔</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mo stretchy=\"false\" form=\"prefix\">{</mo><mi>ω</mi><mo>:</mo><msub><mi>X</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ω</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mi>X</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ω</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"false\" form=\"postfix\">}</mo><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn><mi>.</mi></mrow></semantics></math></span> Equivalently, for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><munder><mo>lim</mo><mrow><mi>k</mi><mo>→</mo><mi>∞</mi></mrow></munder><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><munder><mo>⋃</mo><mrow><mi>n</mi><mo>≥</mo><mi>k</mi></mrow></munder><msub><mi>A</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>0</mn><mi>.</mi></mrow></semantics></math></span> The union means at least one failure at or after <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math>. Its probability bounds <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>A</mi><mi>k</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, proving almost sure convergence implies convergence in probability.",
   "lab": "How can rare errors return forever?",
   "prompt": "Each row <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>m</mi></semantics></math> splits <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"false\" form=\"prefix\">[</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\" form=\"postfix\">)</mo></mrow></semantics></math> into <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mn>2</mn><mi>m</mi></msup></semantics></math> equal intervals. Time scans each row from left to right, then moves up. The active interval is where <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><mn>1</mn></mrow></semantics></math>. Elsewhere it is zero. The dashed line follows the same outcome <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>u</mi></semantics></math> through every row.",
   "tryIt": "Fix <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>u</mi><mo>=</mo><mn>0.41</mn></mrow></semantics></math>. Compare times 5, 6 and 11. The active interval hits this outcome, moves away, then hits again in a narrower row.",
   "takeaway": "The chance of a hit at a given time falls to zero because the interval width is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mn>2</mn><mrow><mo>−</mo><mi>m</mi></mrow></msup></semantics></math>. But every fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>u</mi></semantics></math> gets hit once per row forever. Thus <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mn>0</mn></mrow></semantics></math> while almost sure convergence to 0 fails. See the same pattern in <a class=\"lesson-ref-link\" href=\"#lesson/probability-law\">Lesson 10</a>.",
   "more": [
    [
     "Why the converse fails",
     "We want an example that passes the single-time test in <a class=\"lesson-ref-link\" href=\"#lesson/probability-law\">Lesson 10</a> but keeps failing on every path. Revisit the moving intervals in the lab. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>≤</mo><mi>j</mi><mo>&lt;</mo><msup><mn>2</mn><mi>m</mi></msup></mrow></semantics></math>, use <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"false\" form=\"prefix\">[</mo><mi>j</mi><mi>/</mi><msup><mn>2</mn><mi>m</mi></msup><mo>,</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>j</mi><mo>+</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><msup><mn>2</mn><mi>m</mi></msup><mo stretchy=\"false\" form=\"postfix\">)</mo></mrow></semantics></math>. Exactly one interval per row contains any given outcome. Under uniform measure, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>=</mo><msup><mn>2</mn><mrow><mo>−</mo><mi>m</mi></mrow></msup><mo>→</mo><mn>0</mn></mrow></semantics></math> for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>. Yet each path hits 1 once in every row and 0 infinitely often."
    ],
    [
     "Keep the arrows straight",
     "Almost sure convergence and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>L</mi><mi>r</mi></msub></semantics></math> convergence both imply convergence in probability, which implies convergence in distribution. Neither of the first two implies the other in general. Compare the typewriter with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mspace width=\"0.167em\"></mspace><mi>I</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>U</mi><mo>≤</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>1</mn></mrow></semantics></math>."
    ]
   ],
   "proofPages": "28–30",
   "proof": "Prove the tail-union characterization",
   "steps": [
    [
     "Describe failure of almost sure convergence",
     "A path fails to converge to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> exactly when it exceeds some positive tolerance infinitely often. Shrinking a tolerance handles the difference between strict and weak inequalities."
    ],
    [
     "Use countably many thresholds",
     "For the error event <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mo stretchy=\"false\" form=\"prefix\">{</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></semantics></math>, write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>B</mi><mi>ε</mi></msub><mo>=</mo><msub><mo>⋂</mo><mrow><mi>k</mi><mo>≥</mo><mn>1</mn></mrow></msub><msub><mo>⋃</mo><mrow><mi>n</mi><mo>≥</mo><mi>k</mi></mrow></msub><msub><mi>A</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. The failure event equals <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>⋃</mo><mrow><mi>m</mi><mo>≥</mo><mn>1</mn></mrow></msub><msub><mi>B</mi><mrow><mn>1</mn><mi>/</mi><mi>m</mi></mrow></msub></mrow></semantics></math>. Its probability is zero exactly when every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>B</mi><mrow><mn>1</mn><mi>/</mi><mi>m</mi></mrow></msub></semantics></math> has probability zero. By inclusion this then holds for every positive tolerance."
    ],
    [
     "Use continuity from above",
     "For fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ε</mi></semantics></math>, the tail unions decrease to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>B</mi><mi>ε</mi></msub></semantics></math>. Their probabilities therefore tend to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>B</mi><mi>ε</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, proving the equivalence."
    ]
   ],
   "trap": "The index after which a path stays close may depend on the outcome and the tolerance. A pointwise argument on one probability-one set must cover all tolerances.",
   "context": {
    "goal": "Prove that almost sure convergence is equivalent to the following test. For every tolerance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, the probability of even one error larger than <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ε</mi></semantics></math> from time <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> onward tends to zero as <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> grows.",
    "why": "A measurement can be accurate at any single late time and still fail again and again along a path. Almost sure convergence asks whether the path eventually stays accurate.",
    "idea": "Group all future errors into one event. As the cutoff advances these events shrink. Their intersection captures errors that recur forever. The tolerances <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>,</mo><mn>1</mn><mi>/</mi><mn>2</mn><mo>,</mo><mn>1</mn><mi>/</mi><mn>3</mn><mo>,</mo><mi>…</mi></mrow></semantics></math> suffice to test every positive tolerance.",
    "connections": "Compare the single-time condition in <a class=\"lesson-ref-link\" href=\"#lesson/probability-law\">Lesson 10</a>. <a class=\"lesson-ref-link\" href=\"#lesson/borel-cantelli\">Lesson 13</a> gives ways to decide whether those repeated errors occur, and <a class=\"lesson-ref-link\" href=\"#lesson/subsequences\">Lesson 19</a> applies them to averages."
   }
  },
  {
   "key": "borel-cantelli",
   "intro": "If the event probabilities have a finite sum, almost every outcome sees only finitely many hits. If the budget is infinite, dependence determines whether that reasoning can be reversed.",
   "concept": "Two lemmas for repeated events",
   "rule": "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>A</mi><mi>n</mi></msub></semantics></math> is an event at step <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>A</mi><mo>=</mo><mo stretchy=\"false\" form=\"prefix\">{</mo><msub><mi>A</mi><mi>n</mi></msub><mrow><mspace width=\"0.333em\"></mspace><mtext mathvariant=\"normal\"> i.o.</mtext></mrow><mo stretchy=\"false\" form=\"postfix\">}</mo><mo>=</mo><msub><mo>limsup</mo><mi>n</mi></msub><msub><mi>A</mi><mi>n</mi></msub></mrow></semantics></math> mean that there is another hit however late you start looking. This is “infinitely often,” abbreviated i.o. If the probabilities are <button type=\"button\" class=\"term\" data-term=\"bound\" aria-haspopup=\"dialog\">summable</button>, their infinite sum is finite. For arbitrary events, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><munder><mo>∑</mo><mi>n</mi></munder><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>A</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>&lt;</mo><mi>∞</mi><mspace width=\"0.222em\"></mspace><mo>⇒</mo><mspace width=\"0.222em\"></mspace><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>A</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>0</mn><mi>.</mi></mrow></semantics></math></span> For mutually independent events, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><munder><mo>∑</mo><mi>n</mi></munder><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>A</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>∞</mi><mspace width=\"0.222em\"></mspace><mo>⇒</mo><mspace width=\"0.222em\"></mspace><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>A</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn><mi>.</mi></mrow></semantics></math></span> For the first result, bound the probability of each tail union by its tail sum and let the starting index tend to infinity.",
   "lab": "Why does the fourth moment help?",
   "prompt": "Each height adds the first <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>N</mi></semantics></math> terms of a possible probability bound. The solid curve adds <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math>. The dashed curve adds <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msup><mi>n</mi><mn>2</mn></msup></mrow></semantics></math>. The two dots compare their totals for the same <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>N</mi></semantics></math>.",
   "tryIt": "Increase <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>N</mi></semantics></math> from 10 to 300. Both individual terms shrink, but only the dashed total approaches a finite number.",
   "takeaway": "In the fourth moment argument, the error probabilities are bounded by a constant times <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msup><mi>n</mi><mn>2</mn></msup></mrow></semantics></math>. Their sum is finite, so the first Borel–Cantelli lemma rules out infinitely many misses almost surely. A divergent upper bound like <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math> alone gives no conclusion about the actual sum.",
   "more": [
    [
     "Fourth moment argument · Photo 33",
     "For i.i.d. observations of mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math> and finite fourth moment, use the estimate <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mn>4</mn></msup><mo>=</mo><mi>O</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>2</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> from the notes. Markov’s inequality gives <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mfrac><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mn>4</mn></msup></mrow><msup><mi>ε</mi><mn>4</mn></msup></mfrac><mo>=</mo><mi>O</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>2</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> The series converges. By the first lemma the error exceeds <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>m</mi></mrow></semantics></math> only finitely often almost surely for each integer <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>m</mi><mo>≥</mo><mn>1</mn></mrow></semantics></math>. Taking their countable intersection proves the strong law in this case."
    ]
   ],
   "proofPages": "29–30, 48–49",
   "proof": "Prove both Borel–Cantelli lemmas",
   "steps": [
    [
     "First lemma · Use the union bound",
     "Write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>p</mi><mi>j</mi></msub><mo>=</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>A</mi><mi>j</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. For every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> the event of infinitely many hits is contained in the union of all events from <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> onward. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>A</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><munder><mo>⋃</mo><mrow><mi>j</mi><mo>≥</mo><mi>k</mi></mrow></munder><msub><mi>A</mi><mi>j</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><munder><mo>∑</mo><mrow><mi>j</mi><mo>≥</mo><mi>k</mi></mrow></munder><msub><mi>p</mi><mi>j</mi></msub><mi>.</mi></mrow></semantics></math></span> If the series is finite its tail tends to zero. Independence is unnecessary."
    ],
    [
     "Second lemma · Complement the event",
     "Now assume independence and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>∑</mo><mi>j</mi></msub><msub><mi>p</mi><mi>j</mi></msub><mo>=</mo><mi>∞</mi></mrow></semantics></math>. The complement of infinitely many hits is the union over <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>D</mi><mi>k</mi></msub><mo>=</mo><msub><mo>⋂</mo><mrow><mi>j</mi><mo>≥</mo><mi>k</mi></mrow></msub><msubsup><mi>A</mi><mi>j</mi><mi>c</mi></msubsup></mrow></semantics></math>, meaning no hits after the cutoff."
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
   "trap": "Use the contrapositive of the second lemma only after verifying independence. The first lemma does not have a converse for general events.",
   "context": {
    "goal": "Prove the finite-sum conclusion for arbitrary events and the divergent-sum conclusion for independent events.",
    "why": "Each event can become very unlikely while there are still enough independent chances for it to recur forever. Divergence alone cannot settle the question when the events are dependent.",
    "idea": "Bound the union by its tail sum in the first case. In the second case multiply the probabilities of consecutive misses.",
    "connections": "<a class=\"lesson-ref-link\" href=\"#lesson/almost-sure\">Lesson 12</a> identifies infinitely many errors as the obstacle to almost sure convergence. <a class=\"lesson-ref-link\" href=\"#lesson/strong-law\">Lesson 18</a> uses the contrapositive to deduce a finite mean from stable averages."
   }
  },
  {
   "key": "mapping",
   "intro": "If an estimator converges, what happens when we transform it? The class starts with a continuous function of one variable, then asks which arithmetic operations preserve convergence.",
   "concept": "Continuous mapping",
   "rule": "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>g</mi></semantics></math> be a continuous real function. If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>n</mi></msub></semantics></math> converges to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> almost surely, in probability or in distribution, then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> converges to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> in the same mode. Write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Z</mi><mi>n</mi></msub><mo>=</mo><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mi>σ</mi></mrow></semantics></math> for the standardized mean in <a class=\"lesson-ref-link\" href=\"#lesson/clt\">Lesson 6</a>, take <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>x</mi><mn>2</mn></msup></mrow></semantics></math>. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Z</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mspace width=\"0.222em\"></mspace><mo>⇒</mo><mspace width=\"0.222em\"></mspace><msubsup><mi>Z</mi><mi>n</mi><mn>2</mn></msubsup><mo>=</mo><mfrac><mrow><mi>n</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup></mrow><msup><mi>σ</mi><mn>2</mn></msup></mfrac><mover><mo>→</mo><mi>D</mi></mover><msubsup><mi>χ</mi><mn>1</mn><mn>2</mn></msubsup><mi>.</mi></mrow></semantics></math></span> The <button type=\"button\" class=\"term\" data-term=\"chisq\" aria-haspopup=\"dialog\">chi-square distribution</button> with one degree of freedom is the distribution of a squared standard normal.",
   "lab": "What happens to the CLT when we square the statistic?",
   "prompt": "The horizontal coordinate <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>z</mi></semantics></math> is a possible value of the standardized mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Z</mi><mi>n</mi></msub></semantics></math>. The solid curve sends it to height <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>z</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>z</mi><mn>2</mn></msup></mrow></semantics></math>. The dashed guide connects the input to its output.",
   "tryIt": "Try <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mn>1.5</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>1.5</mn></semantics></math>. Both give 2.25. Now nudge the input slightly and see how the output changes without a jump.",
   "takeaway": "Squaring is continuous. The continuous mapping theorem lets us square the limiting variable too. If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Z</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>Z</mi></mrow></semantics></math> with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Z</mi><mo>∼</mo><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>Z</mi><mi>n</mi><mn>2</mn></msubsup><mover><mo>→</mo><mi>D</mi></mover><msup><mi>Z</mi><mn>2</mn></msup></mrow></semantics></math>. A squared standard normal has distribution <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>χ</mi><mn>1</mn><mn>2</mn></msubsup></semantics></math>.",
   "more": [
    [
     "Arithmetic on photos 34–36",
     "Addition and subtraction preserve almost sure, probability and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>L</mi><mi>r</mi></msub></semantics></math> convergence of the two inputs. Products work almost surely and in probability. For the almost sure case, intersect the two events of probability one and use ordinary arithmetic on each path. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>L</mi><mi>r</mi></msub></semantics></math> products, the individual moment assumptions alone are insufficient."
    ],
    [
     "Independent sums in distribution",
     "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>n</mi></msub></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Y</mi><mi>n</mi></msub></semantics></math> are independent for each <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>, with limits in distribution <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>,</mo><mi>Y</mi></mrow></semantics></math> taken independent, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><msub><mi>Y</mi><mi>n</mi></msub></mrow></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msub><mi>ϕ</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><msub><mi>ϕ</mi><msub><mi>Y</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><msub><mi>ϕ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><msub><mi>ϕ</mi><mi>Y</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> By <a class=\"lesson-ref-link\" href=\"#lesson/levy\">Lesson 3</a> the sum converges in distribution to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>+</mo><mi>Y</mi></mrow></semantics></math>. Separate limits in distribution alone leave the dependence unspecified."
    ],
    [
     "Subsequence criterion · Outline on photo 37",
     "Convergence in probability is equivalent to every subsequence having a further subsequence converging almost surely to the same target. The class outline applies continuity along that further subsequence and then uses the criterion again."
    ]
   ],
   "proofPages": "35",
   "proof": "Continuous mapping in distribution",
   "steps": [
    [
     "Use the representation theorem",
     "By <button type=\"button\" class=\"term\" data-term=\"skorokhod\" aria-haspopup=\"dialog\">Skorokhod’s representation theorem</button>, take copies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>n</mi></msub><mo>,</mo><mi>Y</mi></mrow></semantics></math> on a common space with the same individual distributions as <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>,</mo><mi>X</mi></mrow></semantics></math> respectively and with almost sure convergence. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>=</mo><mi>D</mi></mover><msub><mi>Y</mi><mi>n</mi></msub><mo>,</mo><mspace width=\"2.0em\"></mspace><mi>X</mi><mover><mo>=</mo><mi>D</mi></mover><mi>Y</mi><mo>,</mo><mspace width=\"2.0em\"></mspace><msub><mi>Y</mi><mi>n</mi></msub><mover><mo>→</mo><mrow><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">.</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">.</mi></mrow></mover><mi>Y</mi><mi>.</mi></mrow></semantics></math></span> The <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>D</mi></semantics></math> over an equals sign means equal distributions. The arrow describes a limit."
    ],
    [
     "Apply continuity on each path",
     "Whenever <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ω</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mi>Y</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ω</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, continuity gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>Y</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ω</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>Y</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ω</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. This holds with probability one."
    ],
    [
     "Return to distributions",
     "Almost sure convergence implies convergence in probability and hence in distribution. Since <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>Y</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> has the distribution of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>Y</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> has the distribution of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, this proves <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mover><mo>→</mo><mi>D</mi></mover><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>."
    ]
   ],
   "trap": "Skorokhod’s representation is given in the notes. Use the representation to prove continuous mapping. The copies can live on a new probability space.",
   "context": {
    "goal": "Prove <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mover><mo>→</mo><mi>D</mi></mover><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> when <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>X</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>g</mi></semantics></math> is continuous.",
    "why": "The CLT gives the distribution of a standardized statistic. We may need the distribution of its square.",
    "idea": "Apply the given representation theorem to obtain almost sure convergence of copies, then use continuity.",
    "connections": "Use the implications in <a class=\"lesson-ref-link\" href=\"#lesson/almost-sure\">Lesson 12</a> and <a class=\"lesson-ref-link\" href=\"#lesson/probability-law\">Lesson 10</a> to get back to convergence in distribution."
   }
  },
  {
   "key": "slutsky",
   "intro": "Photo 42 marks this as a possible exam proof. First control a small shift, then a small multiplier. The last case combines them to replace both estimated coefficients.",
   "concept": "Random coefficients with constant limits",
   "rule": "Start with a statistic <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>n</mi></msub></semantics></math> that <button type=\"button\" class=\"term\" data-term=\"weak\" aria-haspopup=\"dialog\">converges in distribution</button> to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math>. Multiply by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>A</mi><mi>n</mi></msub></semantics></math> and shift by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>B</mi><mi>n</mi></msub></semantics></math>. Assume <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>a</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>B</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>b</mi></mrow></semantics></math>, meaning these two errors relative to the fixed numbers <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>,</mo><mi>b</mi></mrow></semantics></math> vanish in probability. Then <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><msub><mi>B</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>a</mi><mi>X</mi><mo>+</mo><mi>b</mi><mi>.</mi></mrow></semantics></math></span> The sequences can be dependent. Division works if the limiting denominator is nonzero, by applying continuous mapping to the reciprocal first.",
   "lab": "How do two bounds trap a shifted distribution?",
   "prompt": "For case 1 take <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>∼</mo><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> with distribution function <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Φ</mi></semantics></math>. Shift every value right by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mi>/</mi><mn>2</mn></mrow></semantics></math>. The solid curve gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo>+</mo><mi>ε</mi><mi>/</mi><mn>2</mn><mo>≤</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>Φ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo>−</mo><mi>ε</mi><mi>/</mi><mn>2</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. The dashed curves allow any shift of size at most <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ε</mi></semantics></math>.",
   "tryIt": "Keep the cutoff <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>=</mo><mn>0</mn></mrow></semantics></math> and shrink <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ε</mi></semantics></math> from 1 to 0.01. The vertical segment between the bounds shrinks around the solid dot.",
   "takeaway": "Both bounds approach <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Φ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> by continuity. Here the shift always lies within the tolerance. In the proof, a random shift <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>B</mi><mi>n</mi></msub></semantics></math> can exceed it, so we also account for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>p</mi><mi>n</mi></msub><mo>=</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>B</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> grow first so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>p</mi><mi>n</mi></msub></semantics></math> vanishes, then shrink <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ε</mi></semantics></math>.",
   "more": [],
   "proofPages": "42–47",
   "proof": "Prove all three cases of Slutsky’s theorem",
   "steps": [
    [
     "Case 1 · Bound a small shift",
     "Set <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><mo>=</mo><mn>1</mn></mrow></semantics></math>. Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>B</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mn>0</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>p</mi><mi>n</mi></msub><mo>=</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>B</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. When <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>B</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mi>ε</mi></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>≤</mo><mi>x</mi><mo>−</mo><mi>ε</mi></mrow></semantics></math> implies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><msub><mi>B</mi><mi>n</mi></msub><mo>≤</mo><mi>x</mi></mrow></semantics></math>, which in turn implies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>≤</mo><mi>x</mi><mo>+</mo><mi>ε</mi></mrow></semantics></math>. Hence <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo>−</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><msub><mi>p</mi><mi>n</mi></msub><mo>≤</mo><msub><mi>F</mi><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><msub><mi>B</mi><mi>n</mi></msub></mrow></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><msub><mi>F</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo>+</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><msub><mi>p</mi><mi>n</mi></msub><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Choose continuity points",
     "Fix <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>∈</mo><msub><mi>C</mi><mi>X</mi></msub></mrow></semantics></math>. Choose <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ε</mi><mi>j</mi></msub><mo>↓</mo><mn>0</mn></mrow></semantics></math> so both <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>±</mo><msub><mi>ε</mi><mi>j</mi></msub></mrow></semantics></math> are continuity points, avoiding countably many jumps. First take liminf and limsup in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> for each <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>j</mi></semantics></math>. Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>j</mi><mo>→</mo><mi>∞</mi></mrow></semantics></math>. Both bounds approach <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>."
    ],
    [
     "Case 2 · Build the shrinking cutoff",
     "Set <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>B</mi><mi>n</mi></msub><mo>=</mo><mn>0</mn></mrow></semantics></math>. Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mn>0</mn></mrow></semantics></math>. For each integer <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>j</mi><mo>≥</mo><mn>1</mn></mrow></semantics></math>, choose increasing integers <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>N</mi><mi>j</mi></msub></semantics></math> so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>A</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mn>1</mn><mi>/</mi><mi>j</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>&lt;</mo><mn>1</mn><mi>/</mi><mi>j</mi></mrow></semantics></math> for all <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>≥</mo><msub><mi>N</mi><mi>j</mi></msub></mrow></semantics></math>. Take <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>k</mi><mi>n</mi></msub><mo>=</mo><mn>1</mn></mrow></semantics></math> before <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>N</mi><mn>1</mn></msub></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>k</mi><mi>n</mi></msub><mo>=</mo><mn>1</mn><mi>/</mi><mi>j</mi></mrow></semantics></math> on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>N</mi><mi>j</mi></msub><mo>≤</mo><mi>n</mi><mo>&lt;</mo><msub><mi>N</mi><mrow><mi>j</mi><mo>+</mo><mn>1</mn></mrow></msub></mrow></semantics></math>. Then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>k</mi><mi>n</mi></msub><mo>↓</mo><mn>0</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>A</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><msub><mi>k</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mn>0</mn></mrow></semantics></math>."
    ],
    [
     "Split the product event",
     "Fix <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>η</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>. If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>A</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><msub><mi>k</mi><mi>n</mi></msub></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mi>η</mi><mi>/</mi><msub><mi>k</mi><mi>n</mi></msub></mrow></semantics></math>, the product has size at most <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>η</mi></semantics></math>. Therefore <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>A</mi><mi>n</mi></msub><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>η</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>A</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><msub><mi>k</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>η</mi><mi>/</mi><msub><mi>k</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Compare to a fixed cutoff",
     "Choose <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>±</mo><mi>M</mi><mo>∈</mo><msub><mi>C</mi><mi>X</mi></msub></mrow></semantics></math>. Eventually <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>η</mi><mi>/</mi><msub><mi>k</mi><mi>n</mi></msub><mo>&gt;</mo><mi>M</mi></mrow></semantics></math>. Bound the second term using <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><msub><mi>F</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mo>−</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mn>1</mn><mo>−</mo><msub><mi>F</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> Take the upper limit in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> to get at most <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mo>−</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mn>1</mn><mo>−</mo><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>M</mi></semantics></math> grow through such points. Both tails vanish, so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mn>0</mn></mrow></semantics></math>."
    ],
    [
     "Case 3 · Separate the constants",
     "Apply case 2 to the multiplier <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><mo>−</mo><mi>a</mi></mrow></semantics></math>. Write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><msub><mi>B</mi><mi>n</mi></msub><mo>=</mo><mi>a</mi><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><mi>b</mi><mo>+</mo><msub><mi>R</mi><mi>n</mi></msub></mrow></semantics></math>, where <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>R</mi><mi>n</mi></msub><mo>=</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>A</mi><mi>n</mi></msub><mo>−</mo><mi>a</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>B</mi><mi>n</mi></msub><mo>−</mo><mi>b</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Both terms in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>R</mi><mi>n</mi></msub></semantics></math> tend to zero in probability, so their sum does too."
    ],
    [
     "Use the affine characteristic function and case 1",
     "By the characteristic function rule for fixed constants, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><mrow><mi>a</mi><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><mi>b</mi></mrow></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>b</mi></mrow></msup><msub><mi>ϕ</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>a</mi><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>b</mi></mrow></msup><msub><mi>ϕ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>a</mi><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> The continuity theorem gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><mi>b</mi><mover><mo>→</mo><mi>D</mi></mover><mi>a</mi><mi>X</mi><mo>+</mo><mi>b</mi></mrow></semantics></math>. By case 1, adding <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>R</mi><mi>n</mi></msub></semantics></math> preserves that limit."
    ]
   ],
   "trap": "You cannot replace the constant limits by arbitrary random limits using only marginal convergence. In the squeeze proof, the finite-sample error probabilities must stay until the limit in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> is taken.",
   "context": {
    "goal": "Suppose <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>X</mi></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>a</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>B</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>b</mi></mrow></semantics></math> for constants <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>,</mo><mi>b</mi></mrow></semantics></math>. Show that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><msub><mi>B</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>a</mi><mi>X</mi><mo>+</mo><mi>b</mi></mrow></semantics></math> without assuming independence.",
    "why": "We usually estimate a scale or a shift from the same sample as the main statistic. This makes them dependent. We need to know when using those estimates preserves the limiting distribution.",
    "idea": "First deal with a small additive error. Then show that a small error in a multiplier still produces a small product. These two facts let us replace the random coefficients by their limits.",
    "connections": "Use the distribution function bounds from <a class=\"lesson-ref-link\" href=\"#lesson/probability-law\">Lesson 10</a> and boundedness in probability from <a class=\"lesson-ref-link\" href=\"#lesson/stochastic-order\">Lesson 8</a>. <a class=\"lesson-ref-link\" href=\"#lesson/studentization\">Lesson 16</a> and <a class=\"lesson-ref-link\" href=\"#lesson/likelihood\">Lesson 20</a> both use the resulting replacement rule."
   }
  },
  {
   "key": "studentization",
   "intro": "The CLT contains a population standard deviation that we usually do not know. Replacing it by a consistent estimate gives a statistic that can be calculated from the sample.",
   "concept": "Turn an unknown scale into a statistic",
   "rule": "A parameter <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math> is the fixed quantity of interest. Its <button type=\"button\" class=\"term\" data-term=\"estimator\" aria-haspopup=\"dialog\">estimator</button> <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub></semantics></math> is computed from <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> observations. Weak consistency means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>θ</mi></mrow></semantics></math>. Strong consistency means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mover><mo>→</mo><mrow><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">.</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">.</mi></mrow></mover><mi>θ</mi></mrow></semantics></math>. For i.i.d. observations with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>&lt;</mo><msup><mi>σ</mi><mn>2</mn></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math> let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>S</mi><mi>n</mi><mn>2</mn></msubsup><mo>=</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><msub><mo>∑</mo><mi>i</mi></msub><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>i</mi></msub><mo>−</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup></mrow></semantics></math>. Then <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mfrac><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow><msub><mi>S</mi><mi>n</mi></msub></mfrac><mover><mo>→</mo><mi>D</mi></mover><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> Define the ratio to be zero when <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>S</mi><mi>n</mi></msub><mo>=</mo><mn>0</mn></mrow></semantics></math>. This exception has vanishing probability.",
   "lab": "Can we replace the unknown standard deviation?",
   "prompt": "Each of 2,000 samples contains <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> independent <button type=\"button\" class=\"term\" data-term=\"normal\" aria-haspopup=\"dialog\">standard normal</button> draws. Compare the fraction of runs at or below each cutoff. The dashed curve divides <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mspace width=\"0.167em\"></mspace><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></mrow></semantics></math> by the true <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>σ</mi><mo>=</mo><mn>1</mn></mrow></semantics></math>. The solid curve divides by the <button type=\"button\" class=\"term\" data-term=\"samplevar\" aria-haspopup=\"dialog\">sample standard deviation</button> <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>S</mi><mi>n</mi></msub></semantics></math>.",
   "tryIt": "Compare <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>=</mo><mn>5</mn></mrow></semantics></math> with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>=</mo><mn>80</mn></mrow></semantics></math>. Check the percentages outside <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mo>−</mo><mn>2</mn><mo>,</mo><mn>2</mn><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math>. A small estimate such as <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>S</mi><mi>n</mi></msub><mo>=</mo><mn>0.5</mn></mrow></semantics></math> doubles the error and can send it into a tail.",
   "takeaway": "As <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> increases, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>S</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mn>1</mn></mrow></semantics></math>. Slutsky’s theorem in <a class=\"lesson-ref-link\" href=\"#lesson/slutsky\">Lesson 15</a> explains why both statistics have the same <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> limit even though <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>S</mi><mi>n</mi></msub></semantics></math> and the mean use the same data. Simulation noise can leave a small gap.",
   "more": [],
   "proofPages": "38–39",
   "proof": "Prove the studentized CLT",
   "steps": [
    [
     "Identify the numerator",
     "The classical CLT gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mover><mo>→</mo><mi>D</mi></mover><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> under the stated assumptions."
    ],
    [
     "Prove variance consistency",
     "Expand about the population mean. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>S</mi><mi>n</mi><mn>2</mn></msubsup><mo>=</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><munder><mo>∑</mo><mi>i</mi></munder><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>i</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup><mo>−</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup><mi>.</mi></mrow></semantics></math></span> By the WLLN the first term converges in probability to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>σ</mi><mn>2</mn></msup></semantics></math>, and the second to zero by continuity."
    ],
    [
     "Take the reciprocal",
     "At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>σ</mi><mn>2</mn></msup><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, the function <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>s</mi><mo>↦</mo><mn>1</mn><mi>/</mi><msqrt><mi>s</mi></msqrt></mrow></semantics></math> is continuous. Thus <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><mo>=</mo><mn>1</mn><mi>/</mi><msub><mi>S</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mn>1</mn><mi>/</mi><mi>σ</mi></mrow></semantics></math>, taking the reciprocal to be zero when <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>S</mi><mi>n</mi></msub><mo>=</mo><mn>0</mn></mrow></semantics></math>."
    ],
    [
     "Multiply by Slutsky",
     "The scaled statistic <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><msub><mi>X</mi><mi>n</mi></msub></mrow></semantics></math> converges in distribution to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Z</mi><mi>/</mi><mi>σ</mi></mrow></semantics></math> with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Z</mi><mo>∼</mo><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. This is standard normal, even though both factors use the same data."
    ]
   ],
   "trap": "Do not assume a general sample mean and sample variance are independent. The fact that the estimated scale converges to a positive constant does the work.",
   "context": {
    "goal": "For i.i.d. data with finite positive variance, prove that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><msub><mi>S</mi><mi>n</mi></msub></mrow></semantics></math> converges in distribution to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, where <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>S</mi><mi>n</mi></msub></semantics></math> is the sample standard deviation.",
    "why": "The classical CLT divides by the true standard deviation. We rarely know it. Can the same observations supply both the numerator and the scale for a normal approximation?",
    "idea": "Separate the scaled error and the reciprocal of the sample standard deviation. One converges in distribution and the other converges in probability to a constant.",
    "connections": "Combine variance consistency from <a class=\"lesson-ref-link\" href=\"#lesson/sample-variance\">Lesson 5</a>, the CLT from <a class=\"lesson-ref-link\" href=\"#lesson/clt\">Lesson 6</a>, and the replacement rule from <a class=\"lesson-ref-link\" href=\"#lesson/slutsky\">Lesson 15</a>. <a class=\"lesson-ref-link\" href=\"#lesson/mapping\">Lesson 14</a> justifies taking the reciprocal square root."
   }
  },
  {
   "key": "delta",
   "intro": "We know the limiting distribution of an estimator’s error. How does a smooth transformation change that error? The mean value theorem gives the multiplier.",
   "concept": "Transform a root-n limit",
   "rule": "Estimate a fixed parameter <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math> with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub></semantics></math>. Suppose the <button type=\"button\" class=\"term\" data-term=\"root\" aria-haspopup=\"dialog\">scaled error</button> <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo>−</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> converges in distribution to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Z</mi><mo>∼</mo><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><msubsup><mi>σ</mi><mi>θ</mi><mn>2</mn></msubsup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, a normal variable of mean zero and variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>σ</mi><mi>θ</mi><mn>2</mn></msubsup></semantics></math>. If the transformation <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>g</mi></semantics></math> is differentiable near <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math> with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mi>′</mi></mrow></semantics></math> continuous at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math>, its local slope <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> multiplies the limit. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mo stretchy=\"false\" form=\"prefix\">{</mo><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"false\" form=\"postfix\">}</mo><mover><mo>→</mo><mi>D</mi></mover><mi>g</mi><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>Z</mi><mi>.</mi></mrow></semantics></math></span> The <button type=\"button\" class=\"term\" data-term=\"asymptotic\" aria-haspopup=\"dialog\">limiting variance</button> is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>g</mi><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mn>2</mn></msup><msubsup><mi>σ</mi><mi>θ</mi><mn>2</mn></msubsup></mrow></semantics></math>. If the derivative is zero, the first-order limit is the constant zero.",
   "lab": "Why is the slope squared in the variance?",
   "prompt": "Let the scaled estimation error have limit <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Z</mi><mo>∼</mo><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. The horizontal axis is the slope <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>m</mi><mo>=</mo><msup><mi>g</mi><mi>′</mi></msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. The straight line gives the multiplier on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Z</mi></semantics></math>, and the parabola gives the multiplier on its variance.",
   "tryIt": "Compare <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>m</mi><mo>=</mo><mo>−</mo><mn>1.5</mn></mrow></semantics></math> with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>m</mi><mo>=</mo><mn>1.5</mn></mrow></semantics></math>. The sign of the multiplier flips but the variance stays 2.25. Then try zero.",
   "takeaway": "The mean value theorem turns the transformed error into a slope times the original error. Slutsky gives the limit <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>m</mi><mi>Z</mi></mrow></semantics></math>. Since <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>Var</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>m</mi><mi>Z</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>m</mi><mn>2</mn></msup><mo>Var</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>Z</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, the variance multiplier is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>m</mi><mn>2</mn></msup></semantics></math>. A zero slope makes the first-order limit constant.",
   "more": [],
   "proofPages": "39–41",
   "proof": "First-order delta method by the mean value theorem",
   "steps": [
    [
     "Recover consistency",
     "Put <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo>−</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Since <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>Z</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msqrt><mi>n</mi></msqrt><mo>→</mo><mn>0</mn></mrow></semantics></math>, Slutsky gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mi>/</mi><msqrt><mi>n</mi></msqrt><mover><mo>→</mo><mi>D</mi></mover><mn>0</mn></mrow></semantics></math>. The limit is constant, so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>θ</mi></mrow></semantics></math>."
    ],
    [
     "Find the intermediate slope",
     "With probability tending to one, the estimate is in the differentiability neighborhood. The mean value theorem gives a point <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>θ</mi><mi>n</mi><mo>*</mo></msubsup></semantics></math> between <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub></semantics></math> such that <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>g</mi><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msubsup><mi>θ</mi><mi>n</mi><mo>*</mo></msubsup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo>−</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Let the slope settle",
     "Since <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msubsup><mi>θ</mi><mi>n</mi><mo>*</mo></msubsup><mo>−</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo>−</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></mrow></semantics></math>, the intermediate point tends to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math> in probability. Continuity of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mi>′</mi></mrow></semantics></math> gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><mo>=</mo><mi>g</mi><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msubsup><mi>θ</mi><mi>n</mi><mo>*</mo></msubsup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mover><mo>→</mo><mi>P</mi></mover><mi>g</mi><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>."
    ],
    [
     "Apply Slutsky again",
     "Multiply the identity by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mi>n</mi></msqrt></semantics></math>. The right side is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>g</mi><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>Z</mi></mrow></semantics></math>. If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Z</mi><mo>∼</mo><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><msubsup><mi>σ</mi><mi>θ</mi><mn>2</mn></msubsup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, its scaled version has variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>g</mi><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mn>2</mn></msup><msubsup><mi>σ</mi><mi>θ</mi><mn>2</mn></msubsup></mrow></semantics></math>."
    ]
   ],
   "trap": "Square the derivative when writing a variance. If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo>−</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> converges in distribution, then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub></semantics></math> is weakly consistent. Strong consistency needs a separate argument.",
   "context": {
    "goal": "Assume <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo>−</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mover><mo>→</mo><mi>D</mi></mover><mi>Z</mi><mo>∼</mo><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><msubsup><mi>σ</mi><mi>θ</mi><mn>2</mn></msubsup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>g</mi></semantics></math> is continuously differentiable near <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math>. Find the limit of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>.",
    "why": "The slope of the transformation determines how much it changes the estimation error.",
    "idea": "Write the exact difference using a derivative evaluated between the estimate and the truth.",
    "connections": "<a class=\"lesson-ref-link\" href=\"#lesson/slutsky\">Lesson 15</a> gives consistency first and combines the slope with the scaled error at the end."
   }
  },
  {
   "key": "strong-law",
   "intro": "Can a single observation keep changing the average by a fixed amount? This question gives the necessary condition for the strong law and suggests how to prove sufficiency.",
   "concept": "Kolmogorov’s i.i.d. strong law",
   "rule": "For <button type=\"button\" class=\"term\" data-term=\"iid\" aria-haspopup=\"dialog\">i.i.d.</button> real observations, the average <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></semantics></math> <button type=\"button\" class=\"term\" data-term=\"as\" aria-haspopup=\"dialog\">converges almost surely</button> to some finite constant if and only if <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>. Then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mover><mo>→</mo><mrow><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">.</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">.</mi></mrow></mover><mi>μ</mi></mrow></semantics></math> where <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>=</mo><mi>𝔼</mi><msub><mi>X</mi><mn>1</mn></msub></mrow></semantics></math>. The weak law uses convergence in probability. The strong law uses almost sure convergence. The definitions themselves do not require independence.",
   "lab": "Which observations does truncation change?",
   "prompt": "In the nonnegative part of the strong law proof, the cutoff is the observation index <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>i</mi></semantics></math>. The horizontal coordinate <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math> is one possible value of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>i</mi></msub></semantics></math>. The height is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>i</mi></msub><mo>=</mo><msub><mi>X</mi><mi>i</mi></msub><mspace width=\"0.167em\"></mspace><mi>I</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>i</mi></msub><mo>≤</mo><mi>i</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, the value kept in the sum.",
   "tryIt": "Use <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>=</mo><mn>12</mn></mrow></semantics></math>. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>i</mi><mo>=</mo><mn>8</mn></mrow></semantics></math> the output is zero. Move the cutoff to 12. The filled dot at equality tells you to keep the whole observation.",
   "takeaway": "For nonnegative i.i.d. draws of finite mean, the tail sum <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>∑</mo><mi>i</mi></msub><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>i</mi></msub><mo>&gt;</mo><mi>i</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> is finite. By <a class=\"lesson-ref-link\" href=\"#lesson/borel-cantelli\">Lesson 13</a>, only finitely many observations are changed almost surely. Their total contribution divided by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> tends to zero, so the two averages share the same limit.",
   "more": [],
   "proofPages": "50–54",
   "proof": "Strong law · Necessity and truncation",
   "steps": [
    [
     "Recover a single observation",
     "Suppose <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mover><mo>→</mo><mrow><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">.</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">.</mi></mrow></mover><mi>c</mi></mrow></semantics></math> with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math> finite. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>≥</mo><mn>2</mn></mrow></semantics></math>, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mfrac><msub><mi>X</mi><mi>n</mi></msub><mi>n</mi></mfrac><mo>=</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mfrac><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow><mi>n</mi></mfrac><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub><mover><mo>→</mo><mrow><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">.</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">.</mi></mrow></mover><mn>0</mn></mrow></semantics></math></span>"
    ],
    [
     "Use independent large jumps",
     "The events <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><mo>=</mo><mo stretchy=\"false\" form=\"prefix\">{</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>n</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></semantics></math> are independent. They occur only finitely often almost surely by the preceding limit. The contrapositive of the second Borel–Cantelli lemma gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>∑</mo><mi>n</mi></msub><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>A</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>."
    ],
    [
     "Use identical distributions",
     "The series equals <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>∑</mo><mi>n</mi></msub><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. The tail-sum test yields <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>. Now the WLLN and uniqueness of limits in probability imply <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>c</mi><mo>=</mo><mi>𝔼</mi><msub><mi>X</mi><mn>1</mn></msub></mrow></semantics></math>."
    ],
    [
     "Reduce to nonnegative variables",
     "To prove the strong law from a finite mean, we want increasing partial sums for the argument in <a class=\"lesson-ref-link\" href=\"#lesson/subsequences\">Lesson 19</a>. Splitting each draw by sign makes that possible. Assume integrability. Set <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>X</mi><mi>i</mi><mo>+</mo></msubsup><mo>=</mo><mo>max</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>i</mi></msub><mo>,</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>X</mi><mi>i</mi><mo>−</mo></msubsup><mo>=</mo><mo>max</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mo>−</mo><msub><mi>X</mi><mi>i</mi></msub><mo>,</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Each sequence is i.i.d. and both means are finite because <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>i</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>=</mo><msubsup><mi>X</mi><mi>i</mi><mo>+</mo></msubsup><mo>+</mo><msubsup><mi>X</mi><mi>i</mi><mo>−</mo></msubsup></mrow></semantics></math>. Prove the strong law separately for both parts, intersect their probability-one events and subtract. The two parts need not be independent."
    ],
    [
     "Discard only finitely many terms",
     "We need to discard unusually large observations without changing the limit. Combine the tail test in <a class=\"lesson-ref-link\" href=\"#lesson/moments-tails\">Lesson 11</a> with <a class=\"lesson-ref-link\" href=\"#lesson/borel-cantelli\">Lesson 13</a> to count the changes. Now let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>i</mi></msub><mo>≥</mo><mn>0</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>i</mi></msub><mo>=</mo><msub><mi>X</mi><mi>i</mi></msub><mspace width=\"0.167em\"></mspace><mi>I</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>i</mi></msub><mo>≤</mo><mi>i</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>∑</mo><mi>i</mi></msub><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>i</mi></msub><mo>≠</mo><msub><mi>Y</mi><mi>i</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msub><mo>∑</mo><mi>i</mi></msub><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo>&gt;</mo><mi>i</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>. By the first lemma only finitely many changes occur almost surely. On almost every path, the sum of their differences eventually stops growing, so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><msub><mover><mi>Y</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mover><mo>→</mo><mrow><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">.</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">.</mi></mrow></mover><mn>0</mn></mrow></semantics></math>."
    ],
    [
     "Recover the mean",
     "Before controlling the random error in <a class=\"lesson-ref-link\" href=\"#lesson/subsequences\">Lesson 19</a>, check whether discarding extreme observations has shifted the target in the long run. The <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Y</mi><mi>i</mi></msub></semantics></math> remain independent but usually have different distributions. By identical distribution of the original data, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msub><mi>Y</mi><mi>i</mi></msub><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msub><mi>X</mi><mn>1</mn></msub><mspace width=\"0.167em\"></mspace><mi>I</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo>≤</mo><mi>i</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>↑</mo><mi>μ</mi></mrow></semantics></math> by <button type=\"button\" class=\"term\" data-term=\"mct\" aria-haspopup=\"dialog\">monotone convergence</button>. <button type=\"button\" class=\"term\" data-term=\"cesaro\" aria-haspopup=\"dialog\">Cesàro averaging</button> gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msub><mover><mi>Y</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>→</mo><mi>μ</mi></mrow></semantics></math>. The next lesson handles the random fluctuations."
    ]
   ],
   "trap": "The first lemma is used to justify truncation. Necessity runs in the opposite direction and uses independence through the second lemma.",
   "context": {
    "goal": "Suppose i.i.d. sample means converge almost surely to a finite constant <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math>. Prove that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math> and that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>c</mi><mo>=</mo><mi>𝔼</mi><msub><mi>X</mi><mn>1</mn></msub></mrow></semantics></math>. For the converse, reduce to nonnegative observations and show that truncation preserves the limiting average.",
    "why": "If averages converge along a path, can a new observation still change the average by a fixed amount infinitely often?",
    "idea": "Compare two consecutive averages to isolate the newest observation. A convergent path cannot keep making large jumps. Independence converts that observation into a restriction on the tail probabilities.",
    "connections": "Use <a class=\"lesson-ref-link\" href=\"#lesson/borel-cantelli\">Lesson 13</a> and the tail-sum test in <a class=\"lesson-ref-link\" href=\"#lesson/moments-tails\">Lesson 11</a> to deduce integrability. <a class=\"lesson-ref-link\" href=\"#lesson/weak-law\">Lesson 4</a> identifies the constant. <a class=\"lesson-ref-link\" href=\"#lesson/subsequences\">Lesson 19</a> proves the converse."
   }
  },
  {
   "key": "subsequences",
   "intro": "The variance of a truncated observation can grow with its index. Check the averages at geometric indices first. Nonnegative partial sums then control every omitted time.",
   "concept": "The remaining half of the strong law",
   "rule": "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>i</mi></msub></semantics></math> be nonnegative <button type=\"button\" class=\"term\" data-term=\"iid\" aria-haspopup=\"dialog\">i.i.d.</button> observations of finite mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math>. The truncated observation <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>i</mi></msub><mo>=</mo><msub><mi>X</mi><mi>i</mi></msub><mspace width=\"0.167em\"></mspace><mi>I</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>i</mi></msub><mo>≤</mo><mi>i</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> keeps the value up to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>i</mi></semantics></math> and becomes zero above it. Pick a ratio <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>α</mi><mo>&gt;</mo><mn>1</mn></mrow></semantics></math>. The kth checkpoint <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>β</mi><mi>k</mi></msub><mo>=</mo><mo stretchy=\"false\" form=\"prefix\">⌊</mo><msup><mi>α</mi><mi>k</mi></msup><mo stretchy=\"false\" form=\"postfix\">⌋</mo></mrow></semantics></math> rounds <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>α</mi><mi>k</mi></msup></semantics></math> down to an integer. Our aim is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mover><mo>→</mo><mrow><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">.</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">.</mi></mrow></mover><mi>μ</mi></mrow></semantics></math>. First show <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><munder><mo>∑</mo><mrow><mi>k</mi><mo>≥</mo><mn>1</mn></mrow></munder><mfrac><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msubsup><mi>X</mi><mn>1</mn><mn>2</mn></msubsup><mspace width=\"0.167em\"></mspace><mi>I</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo>≤</mo><msub><mi>β</mi><mi>k</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow><msub><mi>β</mi><mi>k</mi></msub></mfrac><mo>&lt;</mo><mi>∞</mi><mi>.</mi></mrow></semantics></math></span> The series trades one power of the observation for the reciprocal of its first eligible index.",
   "lab": "How do checkpoints control the averages in between?",
   "prompt": "The data alternate 2 and 0. The line is their running mean. Dots mark <button type=\"button\" class=\"term\" data-term=\"floor\" aria-haspopup=\"dialog\">checkpoints</button> <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>β</mi><mi>k</mi></msub><mo>=</mo><mo stretchy=\"false\" form=\"prefix\">⌊</mo><msup><mi>α</mi><mi>k</mi></msup><mo stretchy=\"false\" form=\"postfix\">⌋</mo></mrow></semantics></math>. The shaded band uses the sums at neighboring checkpoints to bound every mean between them.",
   "tryIt": "Choose <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>α</mi><mo>=</mo><mn>2</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>=</mo><mn>5</mn></mrow></semantics></math>. The sums at 4 and 8 are 4 and 8. The fifth mean is trapped between <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>4</mn><mi>/</mi><mn>8</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>8</mn><mi>/</mi><mn>4</mn></mrow></semantics></math>. Move <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>α</mi></semantics></math> toward 1 to bring the checkpoints closer.",
   "takeaway": "Nonnegative observations make the partial sums nondecreasing even when the averages fall. Once the checkpoint averages converge to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math>, the limiting bounds are <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mi>/</mi><mi>α</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>α</mi><mi>μ</mi></mrow></semantics></math>. Letting <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>α</mi></semantics></math> decrease to 1 squeezes the full sequence to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math>.",
   "more": [
    [
     "Why a subsequence alone is insufficient",
     "Can <a class=\"lesson-ref-link\" href=\"#lesson/borel-cantelli\">Lesson 13</a> turn a weak law into a strong law by checking only some sample sizes? With finite variance, Chebyshev gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>O</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>k</mi><mrow><mo>−</mo><mn>2</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> along <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>=</mo><msup><mi>k</mi><mn>2</mn></msup></mrow></semantics></math>. The first lemma then yields convergence on those indices. A sequence can behave differently between them, so a separate interpolation step is essential. The geometric argument works with just a first moment."
    ],
    [
     "Handle the floor explicitly",
     "We need integer sample sizes for <a class=\"lesson-ref-link\" href=\"#lesson/borel-cantelli\">Lesson 13</a>. Check that rounding preserves both geometric decay and the ratio between neighboring checkpoints. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>u</mi><mo>≥</mo><mn>1</mn></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>u</mi><mi>/</mi><mn>2</mn><mo>≤</mo><mo stretchy=\"false\" form=\"prefix\">⌊</mo><mi>u</mi><mo stretchy=\"false\" form=\"postfix\">⌋</mo><mo>≤</mo><mi>u</mi></mrow></semantics></math>. Thus <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msub><mi>β</mi><mi>k</mi></msub><mo>≤</mo><mn>2</mn><msup><mi>α</mi><mrow><mo>−</mo><mi>k</mi></mrow></msup></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>β</mi><mrow><mi>k</mi><mo>+</mo><mn>1</mn></mrow></msub><mi>/</mi><msub><mi>β</mi><mi>k</mi></msub><mo>→</mo><mi>α</mi></mrow></semantics></math>. Some initial checkpoints can repeat. They eventually increase strictly and repetitions do not affect convergence."
    ]
   ],
   "proofPages": "55–58",
   "proof": "Prove sufficiency by geometric subsequences",
   "steps": [
    [
     "Bound the centered probability",
     "First take <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>i</mi></msub><mo>≥</mo><mn>0</mn></mrow></semantics></math> and set <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>i</mi></msub><mo>=</mo><msub><mi>X</mi><mi>i</mi></msub><mspace width=\"0.167em\"></mspace><mi>I</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>i</mi></msub><mo>≤</mo><mi>i</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>α</mi><mo>&gt;</mo><mn>1</mn></mrow></semantics></math> use checkpoints <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>β</mi><mi>k</mi></msub><mo>=</mo><mo stretchy=\"false\" form=\"prefix\">⌊</mo><msup><mi>α</mi><mi>k</mi></msup><mo stretchy=\"false\" form=\"postfix\">⌋</mo></mrow></semantics></math>. Independence and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>i</mi><mo>≤</mo><msub><mi>β</mi><mi>k</mi></msub></mrow></semantics></math> give <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>Var</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>Y</mi><mi>i</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msubsup><mi>X</mi><mn>1</mn><mn>2</mn></msubsup><mspace width=\"0.167em\"></mspace><mi>I</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo>≤</mo><msub><mi>β</mi><mi>k</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>. Therefore Chebyshev gives <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mover><mi>Y</mi><mo accent=\"true\">‾</mo></mover><msub><mi>β</mi><mi>k</mi></msub></msub><mo>−</mo><mi>𝔼</mi><msub><mover><mi>Y</mi><mo accent=\"true\">‾</mo></mover><msub><mi>β</mi><mi>k</mi></msub></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mfrac><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msubsup><mi>X</mi><mn>1</mn><mn>2</mn></msubsup><mspace width=\"0.167em\"></mspace><mi>I</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo>≤</mo><msub><mi>β</mi><mi>k</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow><mrow><msup><mi>ε</mi><mn>2</mn></msup><msub><mi>β</mi><mi>k</mi></msub></mrow></mfrac><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Sum at a fixed observation",
     "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>K</mi><mo>=</mo><mo>min</mo><mo stretchy=\"false\" form=\"prefix\">{</mo><mi>k</mi><mo>≥</mo><mn>1</mn><mo>:</mo><msub><mi>β</mi><mi>k</mi></msub><mo>≥</mo><mi>x</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></semantics></math>. Since <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>α</mi><mi>K</mi></msup><mo>≥</mo><msub><mi>β</mi><mi>K</mi></msub><mo>≥</mo><mi>x</mi></mrow></semantics></math>, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>x</mi><mn>2</mn></msup><munder><mo>∑</mo><mrow><mi>k</mi><mo>≥</mo><mi>K</mi></mrow></munder><mfrac><mn>1</mn><msub><mi>β</mi><mi>k</mi></msub></mfrac><mo>≤</mo><mfrac><mrow><mn>2</mn><msup><mi>x</mi><mn>2</mn></msup><msup><mi>α</mi><mrow><mo>−</mo><mi>K</mi></mrow></msup></mrow><mrow><mn>1</mn><mo>−</mo><msup><mi>α</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup></mrow></mfrac><mo>≤</mo><mfrac><mrow><mn>2</mn><mi>x</mi></mrow><mrow><mn>1</mn><mo>−</mo><msup><mi>α</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup></mrow></mfrac><mi>.</mi></mrow></semantics></math></span> For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>=</mo><mn>0</mn></mrow></semantics></math> the weighted sum is zero."
    ],
    [
     "Sum the nonnegative terms and apply Borel–Cantelli",
     "Substitute <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>=</mo><msub><mi>X</mi><mn>1</mn></msub></mrow></semantics></math> and take expectations. Monotone convergence allows the nonnegative sum to pass through expectation. The bound is integrable. The first lemma at tolerances <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>m</mi></mrow></semantics></math> gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>Y</mi><mo accent=\"true\">‾</mo></mover><msub><mi>β</mi><mi>k</mi></msub></msub><mo>−</mo><mi>𝔼</mi><msub><mover><mi>Y</mi><mo accent=\"true\">‾</mo></mover><msub><mi>β</mi><mi>k</mi></msub></msub><mover><mo>→</mo><mrow><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">.</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">.</mi></mrow></mover><mn>0</mn></mrow></semantics></math>. By the previous lesson the expectations tend to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><msub><mi>β</mi><mi>k</mi></msub></msub><mo>−</mo><msub><mover><mi>Y</mi><mo accent=\"true\">‾</mo></mover><msub><mi>β</mi><mi>k</mi></msub></msub><mover><mo>→</mo><mrow><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">.</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">.</mi></mrow></mover><mn>0</mn></mrow></semantics></math>."
    ],
    [
     "Interpolate by positivity",
     "When <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>β</mi><mi>k</mi></msub><mo>≤</mo><mi>n</mi><mo>&lt;</mo><msub><mi>β</mi><mrow><mi>k</mi><mo>+</mo><mn>1</mn></mrow></msub></mrow></semantics></math> the partial sums are nondecreasing. Dividing and bounding the denominators gives <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mfrac><msub><mi>β</mi><mi>k</mi></msub><msub><mi>β</mi><mrow><mi>k</mi><mo>+</mo><mn>1</mn></mrow></msub></mfrac><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><msub><mi>β</mi><mi>k</mi></msub></msub><mo>≤</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>≤</mo><mfrac><msub><mi>β</mi><mrow><mi>k</mi><mo>+</mo><mn>1</mn></mrow></msub><msub><mi>β</mi><mi>k</mi></msub></mfrac><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><msub><mi>β</mi><mrow><mi>k</mi><mo>+</mo><mn>1</mn></mrow></msub></msub><mi>.</mi></mrow></semantics></math></span> Hence the liminf is at least <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mi>/</mi><mi>α</mi></mrow></semantics></math> and the limsup at most <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>α</mi><mi>μ</mi></mrow></semantics></math>."
    ],
    [
     "Take a countable intersection",
     "Work simultaneously with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>α</mi><mi>j</mi></msub><mo>=</mo><mn>1</mn><mo>+</mo><mn>1</mn><mi>/</mi><mi>j</mi></mrow></semantics></math> for positive integers <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>j</mi></semantics></math>. The intersection of their probability-one events still has probability one. Send <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>j</mi><mo>→</mo><mi>∞</mi></mrow></semantics></math> to squeeze the full sequence to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math>. Apply to positive and negative parts and subtract to conclude the signed case."
    ]
   ],
   "trap": "Never replace a floor by the number inside it in an exact equality. Keep the geometric bound inside the expectation until the factor <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>x</mi><mn>2</mn></msup></semantics></math> has been reduced to a constant times <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>.",
   "context": {
    "goal": "Finish the other direction of the strong law. For i.i.d. integrable observations, prove <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mover><mo>→</mo><mrow><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">.</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">.</mi></mrow></mover><mi>μ</mi></mrow></semantics></math> for all sample sizes, even if the variance is infinite.",
    "why": "Truncation controls isolated large observations. We still have to stop the many smaller fluctuations from accumulating. Summing a separate variance bound at every sample size can fail.",
    "idea": "Check a sequence of geometrically spaced sample sizes first. For nonnegative data, the partial sums can only increase, so neighboring checkpoints bound the intervening sums. Then let the spacing ratio approach one.",
    "connections": "<a class=\"lesson-ref-link\" href=\"#lesson/strong-law\">Lesson 18</a> shows why truncating a few large observations preserves the limit. <a class=\"lesson-ref-link\" href=\"#lesson/borel-cantelli\">Lesson 13</a> controls the checkpoint errors. Compare this guarantee along almost every path with the single-time probability bound in <a class=\"lesson-ref-link\" href=\"#lesson/weak-law\">Lesson 4</a>."
   }
  },
  {
   "key": "likelihood",
   "intro": "Fix the observations and vary the parameter. Which candidate gives these data the largest likelihood? The class uses the strong law to describe the average log likelihood.",
   "concept": "Likelihood, log likelihood and score",
   "rule": "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mn>1</mn></msub><mo>,</mo><mi>…</mi><mo>,</mo><msub><mi>X</mi><mi>n</mi></msub></mrow></semantics></math> be <button type=\"button\" class=\"term\" data-term=\"iid\" aria-haspopup=\"dialog\">i.i.d.</button> observations under the true parameter <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>θ</mi><mn>0</mn></msub></semantics></math>. Fix the observed data <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>=</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>x</mi><mn>1</mn></msub><mo>,</mo><mi>…</mi><mo>,</mo><msub><mi>x</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. For each candidate <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>θ</mi><mo>∈</mo><mi>Θ</mi></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>f</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>,</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> is the <button type=\"button\" class=\"term\" data-term=\"mass\" aria-haspopup=\"dialog\">probability mass</button> or <button type=\"button\" class=\"term\" data-term=\"density\" aria-haspopup=\"dialog\">density</button> at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>x</mi><mi>i</mi></msub></semantics></math>. Independence lets us multiply these values. Photos 59–61 use a script <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ℒ</mi></semantics></math> for the likelihood and a plain <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>L</mi></semantics></math> for its natural logarithm. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℒ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo>∣</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><munderover><mo>∏</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><mi>f</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>,</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>L</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo>∣</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mo>log</mo><mi>ℒ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo>∣</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><mo>log</mo><mi>f</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>,</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> A <button type=\"button\" class=\"term\" data-term=\"mle\" aria-haspopup=\"dialog\">maximum likelihood estimate</button> <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub></semantics></math> maximizes the likelihood. Taking logs preserves the maximizer. In a differentiable scalar model the <button type=\"button\" class=\"term\" data-term=\"score\" aria-haspopup=\"dialog\">score</button> <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>L</mi><mn>1</mn></msub></semantics></math> is the derivative of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>L</mi></semantics></math> with respect to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math>. At an interior maximum with positive likelihood, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>L</mi><mn>1</mn></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo>∣</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msub><mrow><mfrac><mi>d</mi><mrow><mi>d</mi><mi>θ</mi></mrow></mfrac><mi>L</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo>∣</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mrow><mi>θ</mi><mo>=</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub></mrow></msub><mo>=</mo><mn>0</mn><mi>.</mi></mrow></semantics></math></span> Check the boundary and global optimality separately.",
   "lab": "Why does taking logs preserve the best parameter?",
   "prompt": "For two independent observations, write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>f</mi><mn>1</mn></msub></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>f</mi><mn>2</mn></msub></semantics></math> for their positive masses or densities at a candidate parameter. The solid curve shows their product. The dashed curve shows its logarithm. The dots use the selected <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>f</mi><mn>1</mn></msub></semantics></math> on the horizontal axis.",
   "tryIt": "Hold <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>f</mi><mn>2</mn></msub><mo>=</mo><mn>0.5</mn></mrow></semantics></math> fixed. Increase <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>f</mi><mn>1</mn></msub></semantics></math> from 0.2 to 0.8. The product rises from 0.1 to 0.4. The log values are negative but rise in the same order.",
   "takeaway": "The logarithm is strictly increasing, so the candidate with the greatest likelihood also maximizes the sum of the logs. In a fitted model the data stay fixed and changing <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math> can change both factors. Here you vary them separately to see the arithmetic.",
   "more": [
    [
     "What the strong law gives · Photos 59 and 61",
     "Now treat the data <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo>,</mo><mi>…</mi><mo>,</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> as random. For each fixed candidate <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math>, assume <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>𝔼</mi><msub><mi>θ</mi><mn>0</mn></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mo>log</mo><mi>f</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo>,</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>. The log likelihood is a sum of i.i.d. terms under the true distribution. By <a class=\"lesson-ref-link\" href=\"#lesson/subsequences\">Lesson 19</a>, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mfrac><mrow><mi>L</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo>∣</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow><mi>n</mi></mfrac><mover><mo>→</mo><mrow><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">.</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">.</mi></mrow></mover><msub><mi>𝔼</mi><msub><mi>θ</mi><mn>0</mn></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mo>log</mo><mi>f</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo>,</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>.</mi></mrow></semantics></math></span> This controls the value at a fixed candidate. Consistency of the maximizing parameter needs additional assumptions."
    ],
    [
     "Large-sample statement · Photo 59",
     "In a regular one-parameter model with positive finite Fisher information <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>I</mi><msub><mi>θ</mi><mn>0</mn></msub></msub></semantics></math> per observation, the notes state <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo>−</mo><msub><mi>θ</mi><mn>0</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mover><mo>→</mo><mi>D</mi></mover><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mi>/</mi><msub><mi>I</mi><msub><mi>θ</mi><mn>0</mn></msub></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> The notes name Taylor expansion and <a class=\"lesson-ref-link\" href=\"#lesson/slutsky\">Lesson 15</a> as the tools and stop there."
    ]
   ],
   "proofPages": "59–61",
   "proof": "Set up the likelihood and state the limits",
   "focus": "Hold the data fixed. Multiply the masses or densities, take logs, and maximize over <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Θ</mi></semantics></math>. For a differentiable interior maximum the score is zero. The strong law is applied at a fixed parameter. The asymptotic normality result is stated without a full proof.",
   "steps": [],
   "trap": "For continuous observations, likelihood uses a density. The probability of observing one exact data vector is zero. A pointwise strong law alone does not justify moving a maximizer through a limit."
  }
 ],
 [
  [
   [
    "Why does the characteristic function exist even when <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> has no finite mean?",
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>=</mo><mn>1</mn></mrow></semantics></math> for real <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup></semantics></math> is always real",
     "Every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> has a density"
    ],
    "The integrand has constant modulus one. Both its real and imaginary parts are bounded and integrable."
   ],
   [
    "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Y</mi><mo>=</mo><mn>3</mn><mo>−</mo><mn>2</mn><mi>X</mi></mrow></semantics></math>, what is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><mi>Y</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>?",
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>e</mi><mrow><mn>3</mn><mi>i</mi><mi>t</mi></mrow></msup><msub><mi>ϕ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mo>−</mo><mn>2</mn><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>3</mn><mo>−</mo><mn>2</mn><msub><mi>ϕ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>e</mi><mrow><mo>−</mo><mn>2</mn><mi>i</mi><mi>t</mi></mrow></msup><msub><mi>ϕ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>3</mn><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>"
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
    "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mi>X</mi><mo>=</mo><mn>3</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>Var</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>4</mn></mrow></semantics></math>, what is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><mi>X</mi></msub><mi>″</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>?",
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
    "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>ϕ</mi><mi>X</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>3</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></msubsup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> exists, which absolute moment does this guarantee among these choices?",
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
    "If characteristic functions converge pointwise to a function <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>f</mi></semantics></math> for every real frequency, what additional check guarantees convergence in distribution?",
    [
     "Continuity of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>f</mi></semantics></math> at zero",
     "The value <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>f</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn></mrow></semantics></math>",
     "Differentiability of every term at zero"
    ],
    "Pointwise convergence already gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>f</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn></mrow></semantics></math>. Continuity of the limit at zero is the extra hypothesis in the continuity theorem."
   ],
   [
    "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>X</mi></mrow></semantics></math>, at which points must <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>F</mi><msub><mi>X</mi><mi>n</mi></msub></msub></semantics></math> converge to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>F</mi><mi>X</mi></msub></semantics></math>?",
    [
     "At every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>∈</mo><msub><mi>C</mi><mi>X</mi></msub></mrow></semantics></math>",
     "Only at zero",
     "Only at jumps"
    ],
    "A jump of the limiting distribution function is excluded from the test."
   ],
   [
    "Which distribution has characteristic function <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>i</mi><mi>μ</mi><mi>t</mi></mrow></msup></semantics></math>?",
    [
     "A constant <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math>",
     "A standard normal",
     "A constant zero for every mean"
    ],
    "The exponential is fixed when <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mi>μ</mi></mrow></semantics></math> almost surely."
   ]
  ],
  [
   [
    "The <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>j</mi></msub></semantics></math> are i.i.d. with finite absolute mean and infinite variance. Which argument proves the WLLN directly?",
    [
     "A first-order characteristic function expansion",
     "Chebyshev applied directly to the untruncated mean",
     "A second-order expansion using finite variance"
    ],
    "The first absolute moment gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>+</mo><mi>i</mi><mi>μ</mi><mi>t</mi><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. A variance bound for the untruncated mean would be infinite."
   ],
   [
    "Which characteristic function describes an i.i.d. sample mean?",
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msub><mi>ϕ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>n</mi></msup></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><mi>X</mi></msub><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>n</mi></msup><mi>/</mi><mi>n</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msub><mi>ϕ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>/</mi><msqrt><mi>n</mi></msqrt><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>n</mi></msup></semantics></math>"
    ],
    "Each observation is divided by n before the sum is taken. Independence multiplies the n common factors."
   ],
   [
    "Why does <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>μ</mi></mrow></semantics></math> imply <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>μ</mi></mrow></semantics></math> in the WLLN?",
    [
     "The limiting distribution is a point mass.",
     "Convergence in distribution always implies convergence in probability.",
     "The sample mean must have finite variance."
    ],
    "The distribution functions at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>−</mo><mi>ε</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>+</mo><mi>ε</mi></mrow></semantics></math> bound the error probability by a quantity tending to zero."
   ]
  ],
  [
   [
    "Why avoid applying the i.i.d. WLLN directly to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>i</mi></msub><mo>−</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup></semantics></math>?",
    [
     "Every term shares the random sample mean.",
     "Squaring always destroys integrability.",
     "The squared residuals have different distributions in an i.i.d. sample."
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
    "Why does the linear term of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>ϕ</mi><mrow><msub><mi>X</mi><mn>1</mn></msub><mo>−</mo><mi>μ</mi></mrow></msub></semantics></math> vanish?",
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>0</mn></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>σ</mi><mn>2</mn></msup><mo>=</mo><mn>1</mn></mrow></semantics></math>",
     "The distribution must be symmetric."
    ],
    "The coefficient is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>i</mi><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Centering makes it zero."
   ],
   [
    "What is the limit of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>1</mn><mo>−</mo><msup><mi>σ</mi><mn>2</mn></msup><msup><mi>t</mi><mn>2</mn></msup><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>2</mn><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>n</mi></msup></semantics></math> for fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>?",
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mo>−</mo><msup><mi>σ</mi><mn>2</mn></msup><msup><mi>t</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></msup></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><msup><mi>σ</mi><mn>2</mn></msup><msup><mi>t</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></msup></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>1</mn></semantics></math>"
    ],
    "The limit is the characteristic function of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. The negative sign comes from <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>i</mi><mn>2</mn></msup></semantics></math>."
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
    "The derivative at zero equals <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>i</mi><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>0</mn></mrow></semantics></math>."
   ],
   [
    "What does this characteristic function proof establish for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>≤</mo><mi>r</mi><mo>&lt;</mo><mn>2</mn></mrow></semantics></math>?",
    [
     "Convergence in probability to zero",
     "Almost sure convergence by the continuity theorem alone",
     "A nondegenerate stable limit"
    ],
    "The characteristic function limit identifies a constant. Almost sure convergence requires a separate argument."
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
    "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> has a nondegenerate normal limit, which rate follows?",
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>"
    ],
    "The scaled error converges in distribution, so it is bounded in probability. The limit is not concentrated at zero."
   ],
   [
    "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><mo>=</mo><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, what follows?",
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "Independence is required."
    ],
    "The multiplier vanishes in probability and the other factor is bounded in probability. This is the product rule on photo 46."
   ]
  ],
  [
   [
    "What does the supremum measure?",
    [
     "Largest absolute distribution function gap",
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
     "A continuous distribution function"
    ],
    "Discrete populations such as Bernoulli are allowed."
   ],
   [
    "For a normal population with positive variance, how large is the distribution function error for the scaled, centered mean?",
    [
     "Zero for every sample size",
     "Exactly <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math>",
     "Always positive"
    ],
    "The centered and scaled normal mean has exactly the target normal distribution."
   ]
  ],
  [
   [
    "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>c</mi></mrow></semantics></math> with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math> constant, which conclusion follows?",
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>c</mi></mrow></semantics></math>",
     "Always <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>L</mi><mn>2</mn></msub></semantics></math> convergence",
     "Always almost sure convergence"
    ],
    "At cutoffs on either side of the constant the limiting distribution function is continuous."
   ],
   [
    "For a fair sign <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><mo>−</mo><mi>X</mi></mrow></semantics></math>, what is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>?",
    [
     "1",
     "0",
     "1/2"
    ],
    "Both possible outcomes give a distance of 2."
   ],
   [
    "Which points do we test for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>X</mi></mrow></semantics></math>?",
    [
     "The points <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>∈</mo><msub><mi>C</mi><mi>X</mi></msub></mrow></semantics></math>",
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
     "Almost sure implies convergence in probability",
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
    "When do separate limits in distribution suffice for a sum by the characteristic function product argument?",
    [
     "The summands are independent at each index and the target pair is independent.",
     "The two marginal distributions match.",
     "Both variables have mean zero."
    ],
    "Both factorizations must describe the sum being studied."
   ],
   [
    "What follows if <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Z</mi><mi>n</mi></msub></semantics></math> converges in distribution to a standard normal?",
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>Z</mi><mi>n</mi><mn>2</mn></msubsup></semantics></math> converges in distribution to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>χ</mi><mn>1</mn><mn>2</mn></msubsup></semantics></math>.",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>Z</mi><mi>n</mi><mn>2</mn></msubsup></semantics></math> converges in probability to 1.",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>Z</mi><mi>n</mi><mn>2</mn></msubsup></semantics></math> must be normal."
    ],
    "Squaring is continuous on the real line."
   ],
   [
    "What does the Skorokhod construction preserve here?",
    [
     "The distribution of each individual variable",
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
     "Convergence of the statistic in distribution in the stated theorem",
     "Constant coefficient limits in the stated theorem"
    ],
    "The event bounds use no independence."
   ],
   [
    "Why choose special <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>ε</mi><mi>j</mi></msub></semantics></math> in case 1?",
    [
     "Both shifted points must be continuity points.",
     "The random shifts must be positive.",
     "The limiting distribution function must have a density."
    ],
    "Convergence in distribution only controls the distribution function at continuity points."
   ],
   [
    "Which term is the vanishing remainder?",
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>A</mi><mi>n</mi></msub><mo>−</mo><mi>a</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><msub><mi>B</mi><mi>n</mi></msub><mo>−</mo><mi>b</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><mi>b</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><msub><mi>X</mi><mi>n</mi></msub></mrow></semantics></math> in all cases"
    ],
    "Subtract <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><mi>b</mi></mrow></semantics></math> and apply case 2 to the product."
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
     "The first Borel–Cantelli lemma"
    ],
    "The reciprocal scale has a constant limit in probability."
   ]
  ],
  [
   [
    "What multiplies the variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>σ</mi><mi>θ</mi><mn>2</mn></msubsup></semantics></math> in the delta method?",
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>g</mi><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mn>2</mn></msup></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>"
    ],
    "Variance scales with the square of the multiplier."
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
    "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo>−</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> converges in distribution, what follows?",
    [
     "Weak consistency",
     "Strong consistency in every model",
     "Neither"
    ],
    "Since the scaled error is bounded in probability, divide it by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mi>n</mi></msqrt></semantics></math>."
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
    "On almost every path the sum eventually stays fixed. Dividing by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> makes it tend to zero."
   ]
  ],
  [
   [
    "Why can we move the expectation through the geometric sum?",
    [
     "All summands are nonnegative.",
     "All observations are bounded by one.",
     "The series is finite by definition."
    ],
    "Monotone convergence applies to the increasing partial sums."
   ],
   [
    "What allows interpolation between geometric indices?",
    [
     "Nondecreasing partial sums",
     "Nondecreasing averages",
     "Identical truncated distributions"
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
    "When maximizing the likelihood, what do you vary?",
    [
     "The candidate parameter",
     "The observed data",
     "The sample size"
    ],
    "The data are fixed while we compare possible parameter values."
   ],
   [
    "What does the strong law on photo 61 establish directly?",
    [
     "The limit of the average log likelihood at each fixed parameter",
     "That every score root is the MLE",
     "That the maximum is always unique"
    ],
    "Apply the strong law to the integrable log density or log mass for the fixed candidate."
   ],
   [
    "Which limiting variance is stated on photo 59 for a regular scalar MLE with information <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>I</mi><msub><mi>θ</mi><mn>0</mn></msub></msub><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> per observation?",
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msub><mi>I</mi><msub><mi>θ</mi><mn>0</mn></msub></msub></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>I</mi><msub><mi>θ</mi><mn>0</mn></msub></msub></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msqrt><msub><mi>I</mi><msub><mi>θ</mi><mn>0</mn></msub></msub></msqrt></mrow></semantics></math>"
    ],
    "The variance of the limiting distribution of the scaled error is the reciprocal of the information."
   ]
  ]
 ],
 [
  [
   0,
   "Uniform continuity with a finite first moment",
   "Assuming <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>, show that a small change <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>h</mi></semantics></math> changes the characteristic function by a small amount uniformly over <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>.",
   "Factor out <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup></semantics></math> and use <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>u</mi></mrow></msup><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></mrow></semantics></math> for real <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>u</mi></semantics></math>.",
   null
  ],
  [
   3,
   "Prove the WLLN by characteristic functions",
   "For i.i.d. draws with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>, prove that the sample mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></semantics></math> converges in probability to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>=</mo><mi>𝔼</mi><msub><mi>X</mi><mn>1</mn></msub></mrow></semantics></math>.",
   "Independence turns the characteristic function of the average into a power. As <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mi>/</mi><mi>n</mi></mrow></semantics></math> shrinks, keep the linear term and check that even <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> copies of the error vanish.",
   null
  ],
  [
   4,
   "Prove consistency of the sample variance",
   "With i.i.d. observations of finite second moment, show that the sample variance approaches the population variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>σ</mi><mn>2</mn></msup></semantics></math> in probability.",
   "Expand around the true mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math>. This leaves an average of independent squares and a correction equal to the squared error of the sample mean.",
   null
  ],
  [
   5,
   "Prove the central limit theorem",
   "For i.i.d. data with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>&lt;</mo><msup><mi>σ</mi><mn>2</mn></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>, prove that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>n</mi></msub><mo>=</mo><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mover><mo>→</mo><mi>D</mi></mover><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>.",
   "Centering removes the linear term in the Taylor expansion. Dividing each centered draw by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mi>n</mi></msqrt></semantics></math> makes its quadratic contribution of order <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math>, just large enough to survive the product of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> factors.",
   null
  ],
  [
   6,
   "Derive the fractional rate by characteristic functions",
   "For i.i.d. observations with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>≤</mo><mi>r</mi><mo>&lt;</mo><mn>2</mn></mrow></semantics></math>, prove <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>n</mi><mrow><mn>1</mn><mo>−</mo><mn>1</mn><mi>/</mi><mi>r</mi></mrow></msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mover><mo>→</mo><mi>P</mi></mover><mn>0</mn></mrow></semantics></math>.",
   "Start with the centered expansion on photo 12. Substitute <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mi>/</mi><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mi>r</mi></mrow></msup></mrow></semantics></math>, raise to the power <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> and recognize the constant limit.",
   null
  ],
  [
   9,
   "Compare convergence in probability and in distribution",
   "Show that convergence in probability implies convergence in distribution. Prove the reverse implication when the target is constant.",
   "Except on a rare event, the values differ by at most <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ε</mi></semantics></math>. Move the threshold left and right by that amount to obtain two bounds. Take the sample-size limit before shrinking the tolerance.",
   null
  ],
  [
   10,
   "Markov’s inequality and convergence in probability",
   "Prove Markov’s inequality and use it to show that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>L</mi><mi>r</mi></msub></semantics></math> convergence implies convergence in probability.",
   "Multiply an event indicator by the threshold, then average both sides.",
   null
  ],
  [
   11,
   "Prove the tail-union characterization",
   "Prove that almost sure convergence is equivalent to the following test. For every tolerance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, the probability of even one error larger than <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ε</mi></semantics></math> from time <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> onward tends to zero as <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> grows.",
   "Group all future errors into one event. As the cutoff advances these events shrink. Their intersection captures errors that recur forever. The tolerances <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>,</mo><mn>1</mn><mi>/</mi><mn>2</mn><mo>,</mo><mn>1</mn><mi>/</mi><mn>3</mn><mo>,</mo><mi>…</mi></mrow></semantics></math> suffice to test every positive tolerance.",
   null
  ],
  [
   12,
   "Prove both Borel–Cantelli lemmas",
   "Prove the finite-sum conclusion for arbitrary events and the divergent-sum conclusion for independent events.",
   "Bound the union by its tail sum in the first case. In the second case multiply the probabilities of consecutive misses.",
   null
  ],
  [
   13,
   "Continuous mapping in distribution",
   "Prove <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mover><mo>→</mo><mi>D</mi></mover><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> when <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>X</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>g</mi></semantics></math> is continuous.",
   "Apply the given representation theorem to obtain almost sure convergence of copies, then use continuity.",
   null
  ],
  [
   14,
   "Prove all three cases of Slutsky’s theorem",
   "Suppose <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>X</mi></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>a</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>B</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>b</mi></mrow></semantics></math> for constants <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>,</mo><mi>b</mi></mrow></semantics></math>. Show that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><msub><mi>B</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>a</mi><mi>X</mi><mo>+</mo><mi>b</mi></mrow></semantics></math> without assuming independence.",
   "First deal with a small additive error. Then show that a small error in a multiplier still produces a small product. These two facts let us replace the random coefficients by their limits.",
   null
  ],
  [
   15,
   "Prove the studentized CLT",
   "For i.i.d. data with finite positive variance, prove that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><msub><mi>S</mi><mi>n</mi></msub></mrow></semantics></math> converges in distribution to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, where <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>S</mi><mi>n</mi></msub></semantics></math> is the sample standard deviation.",
   "Separate the scaled error and the reciprocal of the sample standard deviation. One converges in distribution and the other converges in probability to a constant.",
   null
  ],
  [
   16,
   "First-order delta method by the mean value theorem",
   "Assume <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo>−</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mover><mo>→</mo><mi>D</mi></mover><mi>Z</mi><mo>∼</mo><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><msubsup><mi>σ</mi><mi>θ</mi><mn>2</mn></msubsup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>g</mi></semantics></math> is continuously differentiable near <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math>. Find the limit of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>.",
   "Write the exact difference using a derivative evaluated between the estimate and the truth.",
   null
  ],
  [
   17,
   "Strong law · Necessity and truncation",
   "Suppose i.i.d. sample means converge almost surely to a finite constant <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math>. Prove that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math> and that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>c</mi><mo>=</mo><mi>𝔼</mi><msub><mi>X</mi><mn>1</mn></msub></mrow></semantics></math>. For the converse, reduce to nonnegative observations and show that truncation preserves the limiting average.",
   "Compare two consecutive averages to isolate the newest observation. A convergent path cannot keep making large jumps. Independence converts that observation into a restriction on the tail probabilities.",
   null
  ],
  [
   18,
   "Prove sufficiency by geometric subsequences",
   "Finish the other direction of the strong law. For i.i.d. integrable observations, prove <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mover><mo>→</mo><mrow><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">.</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">.</mi></mrow></mover><mi>μ</mi></mrow></semantics></math> for all sample sizes, even if the variance is infinite.",
   "Check a sequence of geometrically spaced sample sizes first. For nonnegative data, the partial sums can only increase, so neighboring checkpoints bound the intervening sums. Then let the spacing ratio approach one.",
   null
  ],
  [
   4,
   "Tower property · Photo 3",
   "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Y</mi></semantics></math> be integrable, so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Y</mi><mo>∈</mo><msub><mi>L</mi><mn>1</mn></msub></mrow></semantics></math>. The <button type=\"button\" class=\"term\" data-term=\"sigmafield\" aria-haspopup=\"dialog\">σ-algebras</button> <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>𝒢</mi></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ℋ</mi></semantics></math> represent available information. <button type=\"button\" class=\"term\" data-term=\"conditional\" aria-haspopup=\"dialog\">Conditioning</button> on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>𝒢</mi></semantics></math> means averaging using only that information. If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝒢</mi><mo>⊆</mo><mi>ℋ</mi></mrow></semantics></math>, prove <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>Y</mi><mo>∣</mo><mi>ℋ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>∣</mo><mi>𝒢</mi><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>Y</mi><mo>∣</mo><mi>𝒢</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> almost surely.",
   "Test the defining identity against any event in the smaller σ-algebra.",
   "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>U</mi><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>Y</mi><mo>∣</mo><mi>ℋ</mi><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>V</mi><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>Y</mi><mo>∣</mo><mi>𝒢</mi><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>. For every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>A</mi><mo>∈</mo><mi>𝒢</mi></mrow></semantics></math>, we also have <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>A</mi><mo>∈</mo><mi>ℋ</mi></mrow></semantics></math>. Hence <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>U</mi><mspace width=\"0.167em\"></mspace><mi>I</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>A</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>Y</mi><mspace width=\"0.167em\"></mspace><mi>I</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>A</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>V</mi><mspace width=\"0.167em\"></mspace><mi>I</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>A</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>.</mi></mrow></semantics></math></span> Since <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>V</mi></semantics></math> is integrable and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>𝒢</mi></semantics></math>-measurable, it satisfies the defining conditions for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>U</mi><mo>∣</mo><mi>𝒢</mi><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>. Uniqueness gives equality almost surely.",
   "conditional",
   {
    "goal": "Prove that conditioning first on finer information and then on coarser information gives the same prediction as conditioning directly on the coarser information.",
    "why": "The smaller information set is contained in the larger one. An event in the smaller set can be used in both defining identities.",
    "idea": "Test the defining integral identity on each event in the smaller collection. Such an event also belongs to the larger collection, so both predictions can be compared with the same original variable.",
    "connections": "This is the conditional expectation review on photo 3. Both steps require an integrable variable."
   }
  ]
 ],
 [
  [
   "2, 4",
   "characteristic-functions",
   "Correction",
   "One-sided MGF finiteness",
   "Finiteness at one positive argument controls only the right tail. For the moment formula assume the MGF is finite on an open interval around zero."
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
   "For real <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>u</mi></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>u</mi></mrow></msup><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></mrow></semantics></math>. The correct uniform bound on photo 6 is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>h</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></mrow></semantics></math>, with the absolute value inside the expectation."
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
   "14, 17",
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
   "Assume <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mn>3</mn></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math> and positive variance. The bound is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>O</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. The signed third moment can conceal cancellation."
  ],
  [
   "19–24",
   "probability-law",
   "Already flagged",
   "Can we subtract a random limit?",
   "The crossed-out implication on photo 24 is indeed invalid. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>X</mi></mrow></semantics></math> alone does not give <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mover><mo>→</mo><mi>D</mi></mover><mn>0</mn></mrow></semantics></math>. Use <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><mo>−</mo><mi>X</mi></mrow></semantics></math> for a fair sign. On photos 22–23 the outside event <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>c</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi></mrow></semantics></math> is the one bounded by the two tails. Its complement tends to probability one."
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
   "Products preserve convergence in probability and almost sure convergence. For products in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>L</mi><mi>r</mi></msub></semantics></math>, more moment control may be needed. Separate convergence in distribution alone does not determine the distribution of a sum."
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
   "The notation <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>Z</mi></mrow></semantics></math> is correct for the limiting random variable. When writing its variance, square the derivative. If it is zero, the first-order limit is degenerate. Convergence in distribution of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo>−</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> implies weak consistency."
  ],
  [
   "42–47",
   "slutsky",
   "Proof detail",
   "Keep the tails until the limit",
   "On photo 43 retain both error terms for finite <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. Take the limits with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>±</mo><mi>ε</mi></mrow></semantics></math> at continuity points. For the tail bound on photo 46 use <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><msub><mi>F</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mo>−</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mn>1</mn><mo>−</mo><msub><mi>F</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> The inequality is strict at an atom at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mi>M</mi></mrow></semantics></math>. Fix a suitable <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>M</mi></semantics></math> before taking <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>→</mo><mi>∞</mi></mrow></semantics></math>."
  ],
  [
   "48–52",
   "borel-cantelli",
   "Missing condition",
   "Contraposition still requires independence",
   "The contrapositive of the second lemma is <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>A</mi><mi>n</mi></msub><mrow><mspace width=\"0.333em\"></mspace><mtext mathvariant=\"normal\"> i.o.</mtext></mrow><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>&lt;</mo><mn>1</mn><mo>⇒</mo><munder><mo>∑</mo><mi>n</mi></munder><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>A</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>&lt;</mo><mi>∞</mi><mi>.</mi></mrow></semantics></math></span> This step uses independence."
  ],
  [
   "51–54",
   "strong-law",
   "Notation",
   "Check the variable in each average",
   "The reduction to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>i</mi></msub><mo>≥</mo><mn>0</mn></mrow></semantics></math> uses <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math> before splitting into positive and negative parts. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>i</mi></msub><mo>=</mo><msub><mi>X</mi><mi>i</mi></msub><mspace width=\"0.167em\"></mspace><mi>I</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>i</mi></msub><mo>≤</mo><mi>i</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, the Cesàro limit concerns <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msub><mover><mi>Y</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></mrow></semantics></math>. In the decomposition the last average must be <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>Y</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></semantics></math>, leaving <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><msub><mover><mi>Y</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></mrow></semantics></math> as the finite-change term."
  ],
  [
   "55–58",
   "subsequences",
   "Correction",
   "Floors and the last squeeze",
   "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>β</mi><mi>k</mi></msub><mo>=</mo><mo stretchy=\"false\" form=\"prefix\">⌊</mo><msup><mi>α</mi><mi>k</mi></msup><mo stretchy=\"false\" form=\"postfix\">⌋</mo></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msub><mi>β</mi><mi>k</mi></msub></mrow></semantics></math> need not equal <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>α</mi><mrow><mo>−</mo><mi>k</mi></mrow></msup></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>β</mi><mrow><mi>k</mi><mo>+</mo><mn>1</mn></mrow></msub><mi>/</mi><msub><mi>β</mi><mi>k</mi></msub></mrow></semantics></math> need not equal <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>α</mi></semantics></math>. Use <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msub><mi>β</mi><mi>k</mi></msub><mo>≤</mo><mn>2</mn><msup><mi>α</mi><mrow><mo>−</mo><mi>k</mi></mrow></msup></mrow></semantics></math> and convergence of the ratios. The first eligible index uses the actual floor inequality. Take a countable sequence <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>α</mi><mo>↓</mo><mn>1</mn></mrow></semantics></math> to preserve a common probability-one event."
  ],
  [
   "59–61",
   "likelihood",
   "Missing condition",
   "Pointwise convergence does not move an argmax",
   "The SLLN applies to the average log likelihood at each fixed parameter under integrability. Pointwise convergence alone does not prove that the maximizing parameter converges. The normal limit on photo 59 also requires regularity assumptions."
  ]
 ],
 {
  "variable": {
   "title": "Random variable and outcome",
   "aliases": "X x ω omega Ω sample space random variables realization",
   "body": "An outcome <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ω</mi></semantics></math> is one possible result of an experiment. The sample space <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Ω</mi></semantics></math> contains all outcomes. A real random variable <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> is a measurable rule assigning a number <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ω</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> to each outcome. A lowercase <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math> often denotes an observed value. For a coin, heads can give <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mn>1</mn></mrow></semantics></math> and tails <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mn>0</mn></mrow></semantics></math>.",
   "category": "Probability"
  },
  "event": {
   "title": "Event and probability",
   "aliases": "P ℙ A B probability space union ∪ intersection ∩ complement subset ∈ ⊆",
   "body": "An event <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>A</mi></semantics></math> is a set of outcomes that we can assign a probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>A</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> between 0 and 1. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>A</mi><mi>c</mi></msup></semantics></math> means “A fails,” <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>A</mi><mo>∪</mo><mi>B</mi></mrow></semantics></math> means “at least one,” and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>A</mi><mo>∩</mo><mi>B</mi></mrow></semantics></math> means “both.” If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>A</mi><mo>⊆</mo><mi>B</mi></mrow></semantics></math>, every outcome in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>A</mi></semantics></math> also belongs to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>B</mi></semantics></math>, so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>A</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>B</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>.",
   "category": "Probability"
  },
  "law": {
   "title": "Distribution",
   "aliases": "law ~ ∼ distributed as follows distribution population support",
   "body": "A distribution specifies the probabilities of the possible values or ranges of a random variable. Read <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>∼</mo><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> as “<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> has the standard normal distribution.” Two independent fair tosses share the same distribution even when they give different results. The support describes where the probability is concentrated.",
   "category": "Probability"
  },
  "indicator": {
   "title": "Indicator",
   "aliases": "I(A) I 1_A 1{ } 𝟙 𝐈 𝟏 characteristic of an event",
   "body": "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>I</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>A</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> is 1 on the event <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>A</mi></semantics></math> and 0 otherwise. For example, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>I</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo>≤</mo><mn>3</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> records whether <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> is at most 3. Its expected value is the probability of that event.",
   "category": "Probability"
  },
  "mean": {
   "title": "Expectation and population mean",
   "aliases": "E EX 𝔼 μ mu expected value population average",
   "body": "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math> averages the transformed values using their probabilities. For discrete <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> sum <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo>=</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> over all possible <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>. For a density <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>f</mi></semantics></math> integrate <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>f</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> over the real line. Choosing <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>x</mi></mrow></semantics></math> gives the population mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math>. For complex values average real and imaginary parts separately.",
   "category": "Probability"
  },
  "variance": {
   "title": "Variance and standard deviation",
   "aliases": "Var σ σ² sigma SD std deviation stddev spread scale centering centring",
   "body": "Center by subtracting the population mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math>. Variance is the average squared distance from it, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>σ</mi><mn>2</mn></msup><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>. The standard deviation <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>σ</mi><mo>=</mo><msqrt><msup><mi>σ</mi><mn>2</mn></msup></msqrt></mrow></semantics></math> measures spread in the original units. When <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>σ</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, standardizing gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mi>σ</mi></mrow></semantics></math>, with mean 0 and variance 1.",
   "category": "Probability"
  },
  "sample": {
   "title": "Sample, index and sample mean",
   "aliases": "n i j Xi X_i Xj X_j Xn X_n Xbar X̄ bar X observations summation ∑",
   "body": "A sample <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mn>1</mn></msub><mo>,</mo><mi>…</mi><mo>,</mo><msub><mi>X</mi><mi>n</mi></msub></mrow></semantics></math> contains <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> observations. The subscript <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>j</mi></semantics></math> labels one. The sample mean is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>=</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo>+</mo><mi>⋯</mi><mo>+</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mi>n</mi></mrow></semantics></math>. It changes across samples. For data <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>,</mo><mn>0</mn><mo>,</mo><mn>1</mn></mrow></semantics></math> it is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mi>/</mi><mn>3</mn></mrow></semantics></math>. Elsewhere <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>n</mi></msub></semantics></math> may simply label the nth variable of a sequence.",
   "category": "Probability"
  },
  "samplevar": {
   "title": "Sample variance and residual",
   "aliases": "Sn S_n² S^2 sigma hat estimated scale degrees of freedom",
   "body": "A residual <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>i</mi></msub><mo>−</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></mrow></semantics></math> is an observation minus the sample mean. Here <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>S</mi><mi>n</mi><mn>2</mn></msubsup></semantics></math> averages the squared residuals using denominator <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>, and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>S</mi><mi>n</mi></msub></semantics></math> is its nonnegative square root.",
   "category": "Probability"
  },
  "iid": {
   "title": "Independent and identically distributed",
   "aliases": "iid i.i.d. independent independence draws mutually",
   "body": "“Identically distributed” means every draw has the same probability distribution. Independence means the probability of any finite collection of separate conditions on distinct draws factors into the product of their probabilities. Repeating a fair toss independently is i.i.d. Copying the first result each time preserves its distribution but creates dependence.",
   "category": "Probability"
  },
  "joint": {
   "title": "Joint distribution, marginals and coupling",
   "aliases": "dependent dependence pairing random vector joint convergence marginal",
   "body": "A joint distribution describes a pair <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo>,</mo><mi>Y</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></semantics></math> together. Its marginals describe each coordinate alone. A coupling is a choice of joint distribution with specified marginals. For a fair sign <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math>, both <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo>,</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo>,</mo><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></semantics></math> have fair marginals. Their sums are <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mi>X</mi></mrow></semantics></math> and 0. Joint convergence concerns the whole vector.",
   "category": "Probability"
  },
  "covariance": {
   "title": "Covariance",
   "aliases": "uncorrelated Cov",
   "body": "With finite second moments, covariance is the expectation of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo>−</mo><mi>𝔼</mi><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>Y</mi><mo>−</mo><mi>𝔼</mi><mi>Y</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. It measures linear association. Independence gives zero covariance. The converse can fail, as for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> uniform on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mo>−</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Y</mi><mo>=</mo><msup><mi>X</mi><mn>2</mn></msup></mrow></semantics></math>.",
   "category": "Probability"
  },
  "mass": {
   "title": "Probability mass and atom",
   "aliases": "PMF discrete P(X=x) support point jump lattice",
   "body": "A discrete variable puts probabilities on individual points. Its mass function assigns <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>p</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo>=</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. A point with positive probability is an atom and causes a distribution function jump of that size. A lattice distribution lives on evenly spaced grid points, possibly skipping some.",
   "category": "Probability"
  },
  "density": {
   "title": "Probability density",
   "aliases": "f(x) PDF continuous area histogram frequency",
   "body": "A density <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>f</mi></semantics></math> is nonnegative and integrates to 1. The probability of an interval is the area under <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>f</mi></semantics></math> over that interval. A single point has probability zero, even where the density is high. In a density histogram, the area of a bar is its fraction of observations.",
   "category": "Probability"
  },
  "cdf": {
   "title": "Distribution function",
   "aliases": "d.f. CDF F(x) F_X Fn F_n cutoff cumulative tail probability",
   "body": "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo>≤</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> is the chance of landing at or below cutoff <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>−</mo><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> is the right tail. The left limit <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo>−</mo><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> counts values strictly below <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>. For a fair coin coded 0 and 1, the distribution function is 0 below 0, one half from 0 up to 1, and 1 from 1 onward.",
   "category": "Probability"
  },
  "moment": {
   "title": "Moments and integrability",
   "aliases": "kth absolute moment central centered raw fractional L1 integrable rho ρ",
   "body": "A raw moment of integer order <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>X</mi><mi>k</mi></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math> when defined. An absolute moment is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup></mrow></semantics></math> for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>. Centered moments use <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>−</mo><mi>μ</mi></mrow></semantics></math>. Integrability means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>. A finite second moment gives variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>X</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>−</mo><msup><mi>μ</mi><mn>2</mn></msup></mrow></semantics></math>.",
   "category": "Probability"
  },
  "sigmafield": {
   "title": "Sigma-algebra and measurability",
   "aliases": "σ-algebra sigma field measurable G H ℱ ℋ 𝒢 information",
   "body": "A σ-algebra is a collection of events containing the whole space and closed under complements and countable unions. It describes available information. A real variable is measurable with respect to it if every event <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><mi>X</mi><mo>≤</mo><mi>x</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></semantics></math> belongs to it. The σ-algebra generated by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> is the smallest one making this true.",
   "category": "Probability"
  },
  "conditional": {
   "title": "Conditional expectation and tower property",
   "aliases": "conditioning E[Y|G] G H conditional probability given",
   "body": "Given an event of positive probability, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>A</mi><mo>∣</mo><mi>B</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> is the fraction of the probability of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>B</mi></semantics></math> also in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>A</mi></semantics></math>. For integrable <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Y</mi></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>Y</mi><mo>∣</mo><mi>𝒢</mi><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math> is a prediction using information <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>𝒢</mi></semantics></math>. It is measurable with that information and has the same integral as <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Y</mi></semantics></math> on each event in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>𝒢</mi></semantics></math>. The tower property says averaging a finer prediction using coarser information gives the coarser prediction.",
   "category": "Probability"
  },
  "bernoulli": {
   "title": "Bernoulli",
   "aliases": "Bernoulli(p) p binary success failure coin toss 0 1",
   "body": "One trial with two numerical outcomes. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>≤</mo><mi>p</mi><mo>≤</mo><mn>1</mn></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mn>1</mn></mrow></semantics></math> with probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>p</mi></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mn>0</mn></mrow></semantics></math> with probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>−</mo><mi>p</mi></mrow></semantics></math>. Thus <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mi>X</mi><mo>=</mo><mi>p</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>Var</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>p</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo>−</mo><mi>p</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>p</mi><mo>=</mo><mn>0.7</mn></mrow></semantics></math> you get 1 about 70% of the time over many independent trials.",
   "category": "Distributions"
  },
  "binomial": {
   "title": "Binomial",
   "aliases": "Bin(n,p) Binomial(n,p) K k count heads choose combinations factorial",
   "body": "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>K</mi></semantics></math> counts successes in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> independent Bernoulli trials with the same probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>p</mi></semantics></math>. For an integer <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>≤</mo><mi>k</mi><mo>≤</mo><mi>n</mi></mrow></semantics></math>, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>K</mi><mo>=</mo><mi>k</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mfrac linethickness=\"0\"><mi>n</mi><mi>k</mi></mfrac><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><msup><mi>p</mi><mi>k</mi></msup><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo>−</mo><mi>p</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mrow><mi>n</mi><mo>−</mo><mi>k</mi></mrow></msup><mi>.</mi></mrow></semantics></math></span> The coefficient counts placements of the <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> successes. The mean is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mi>p</mi></mrow></semantics></math> and variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mi>p</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo>−</mo><mi>p</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. For three fair tosses, exactly two heads has probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>3</mn><mi>/</mi><mn>8</mn></mrow></semantics></math>.",
   "category": "Distributions"
  },
  "sign": {
   "title": "Fair sign or Rademacher",
   "aliases": "Rademacher symmetric signs ±1 plus minus",
   "body": "A fair sign <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>R</mi></semantics></math> equals <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mn>1</mn></mrow></semantics></math> or <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>+</mo><mn>1</mn></mrow></semantics></math>, each with probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mn>2</mn></mrow></semantics></math>. It has mean 0 and variance 1. If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>B</mi></semantics></math> is a fair Bernoulli draw, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>R</mi><mo>=</mo><mn>2</mn><mi>B</mi><mo>−</mo><mn>1</mn></mrow></semantics></math> recodes the two outcomes. Its characteristic function is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>cos</mo><mi>t</mi></mrow></semantics></math>.",
   "category": "Distributions"
  },
  "constant": {
   "title": "Point mass",
   "aliases": "degenerate constant delta Dirac nondegenerate",
   "body": "All probability is at one number <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math>. Then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mi>c</mi></mrow></semantics></math> almost surely, its variance is zero, its distribution function steps from 0 to 1 at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math> and its characteristic function is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>c</mi></mrow></msup></semantics></math>. A nondegenerate distribution puts probability on more than one possible value.",
   "category": "Distributions"
  },
  "uniform": {
   "title": "Uniform",
   "aliases": "U Unif(a,b) uniform measure continuous interval",
   "body": "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>&lt;</mo><mi>b</mi></mrow></semantics></math>, a uniform draw on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>a</mi><mo>,</mo><mi>b</mi><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math> has constant density <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>b</mi><mo>−</mo><mi>a</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> on the interval and zero outside. A subinterval gets its length divided by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>b</mi><mo>−</mo><mi>a</mi></mrow></semantics></math>. Thus for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>U</mi></semantics></math> uniform on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>U</mi><mo>≤</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>u</mi></mrow></semantics></math> for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>≤</mo><mi>u</mi><mo>≤</mo><mn>1</mn></mrow></semantics></math>. A uniform choice of one of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> indices gives each index probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math>.",
   "category": "Distributions"
  },
  "normal": {
   "title": "Normal distribution",
   "aliases": "Gaussian N(μ,σ²) N(0,1) Z standard normal Φ bell curve",
   "body": "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>μ</mi><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> is a symmetric bell curve centered at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math> with variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>σ</mi><mn>2</mn></msup><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>. The second parameter is the variance. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Z</mi><mo>∼</mo><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> the density is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>e</mi><mrow><mo>−</mo><msup><mi>z</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></msup><mi>/</mi><msqrt><mrow><mn>2</mn><mi>π</mi></mrow></msqrt></mrow></semantics></math> and the distribution function is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Φ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>z</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>Z</mi><mo>≤</mo><mi>z</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. The variable <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>+</mo><mi>σ</mi><mi>Z</mi></mrow></semantics></math> has the stated general normal distribution.",
   "category": "Distributions"
  },
  "chisq": {
   "title": "Chi-square",
   "aliases": "chi square chi squared χ χ² chi2 df degrees of freedom",
   "body": "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>χ</mi><mi>k</mi><mn>2</mn></msubsup></semantics></math> is the distribution of the sum of squares of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> independent standard normals. The integer <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> counts degrees of freedom here. With one normal <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Z</mi></semantics></math>, the square <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>Z</mi><mn>2</mn></msup></semantics></math> is nonnegative and has distribution <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>χ</mi><mn>1</mn><mn>2</mn></msubsup></semantics></math>.",
   "category": "Distributions"
  },
  "student": {
   "title": "Student’s t",
   "aliases": "t t distribution t-test t statistic degrees of freedom df ν",
   "body": "For independent <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Z</mi><mo>∼</mo><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>V</mi><mo>∼</mo><msubsup><mi>χ</mi><mi>ν</mi><mn>2</mn></msubsup></mrow></semantics></math>, the ratio <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Z</mi><mi>/</mi><msqrt><mrow><mi>V</mi><mi>/</mi><mi>ν</mi></mrow></msqrt></mrow></semantics></math> has Student’s <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>t</mi><mi>ν</mi></msub></semantics></math> distribution. The uncertain denominator makes its tails heavier than normal. Its MGF is infinite at every nonzero real argument.",
   "category": "Distributions"
  },
  "math": {
   "title": "Numbers, indices and quantifiers",
   "aliases": "ℝ real ∀ ∃ ≥ ≤ ∞ ⇒ ⇔ ∈ := ≈ ∼ ∝ arrows",
   "body": "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ℝ</mi></semantics></math> is the real line. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mo>∀</mo></semantics></math> means “for every” and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mo>∃</mo></semantics></math> means “there is.” <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mo>⇒</mo></semantics></math> means “implies” and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mo>⇔</mo></semantics></math> means “if and only if.” <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mo>≤</mo></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mo>≥</mo></semantics></math> allow equality. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>→</mo><mi>∞</mi></mrow></semantics></math> means we consider larger and larger indices. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>↓</mo><mn>0</mn></mrow></semantics></math> means positive tolerances decreasing to zero.",
   "category": "Notation"
  },
  "sum": {
   "title": "Sums and products",
   "aliases": "Σ ∑ ∏ Π sum product j k n factorial ! binomial coefficient",
   "body": "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></msubsup><msub><mi>a</mi><mi>j</mi></msub></mrow></semantics></math> adds all terms from the first through the nth. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mo>∏</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></msubsup><msub><mi>a</mi><mi>j</mi></msub></mrow></semantics></math> multiplies them. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>a</mi><mi>j</mi></msub><mo>=</mo><mi>j</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>=</mo><mn>3</mn></mrow></semantics></math> this gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>+</mo><mn>2</mn><mo>+</mo><mn>3</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>⋅</mo><mn>2</mn><mo>⋅</mo><mn>3</mn></mrow></semantics></math>. The factorial <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mi>!</mi></mrow></semantics></math> multiplies the first <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> positive integers, with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mi>!</mi><mo>=</mo><mn>1</mn></mrow></semantics></math>. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mfrac linethickness=\"0\"><mi>n</mi><mi>k</mi></mfrac><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>n</mi><mi>!</mi><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>k</mi><mi>!</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>n</mi><mo>−</mo><mi>k</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>!</mi><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math> counts choices of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> out of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>.",
   "category": "Notation"
  },
  "power": {
   "title": "Powers, roots and logarithms",
   "aliases": "√n n^-1 n^(-1/2) log exp e ln logarithmic scale",
   "body": "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><mo>=</mo><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup><mo>=</mo><msqrt><mi>n</mi></msqrt></mrow></semantics></math>. Thus <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup><mo>=</mo><mn>1</mn><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math>, equal to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>0.1</mn></semantics></math> at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>=</mo><mn>100</mn></mrow></semantics></math>. The natural logarithm <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>log</mo><mi>x</mi></mrow></semantics></math> undoes the exponential <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>exp</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>e</mi><mi>x</mi></msup></mrow></semantics></math>. It turns products of positive numbers into sums. On a base-10 log axis, increasing by one multiplies the original value by ten.",
   "category": "Notation"
  },
  "complex": {
   "title": "Complex exponential and Euler’s identity",
   "aliases": "i e^it e^{itX} eit t imaginary real part Re Im radians circle π pi phase cosine sine",
   "body": "The imaginary unit satisfies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>i</mi><mn>2</mn></msup><mo>=</mo><mo>−</mo><mn>1</mn></mrow></semantics></math>. Think of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>+</mo><mi>i</mi><mi>b</mi></mrow></semantics></math> as the point <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>a</mi><mo>,</mo><mi>b</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></semantics></math> with real part <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>a</mi></semantics></math> and imaginary part <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>b</mi></semantics></math>. Euler’s identity <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>e</mi><mrow><mi>i</mi><mi>u</mi></mrow></msup><mo>=</mo><mo>cos</mo><mi>u</mi><mo>+</mo><mi>i</mi><mo>sin</mo><mi>u</mi></mrow></semantics></math> puts it on the unit circle at angle <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>u</mi></semantics></math> in radians. Angles <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>,</mo><mi>π</mi><mi>/</mi><mn>2</mn><mo>,</mo><mi>π</mi><mo>,</mo><mn>2</mn><mi>π</mi></mrow></semantics></math> give <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>,</mo><mi>i</mi><mo>,</mo><mo>−</mo><mn>1</mn><mo>,</mo><mn>1</mn></mrow></semantics></math> respectively.",
   "category": "Notation"
  },
  "modulus": {
   "title": "Absolute value, modulus and conjugate",
   "aliases": "|x| |z| distance norm bar conjugate triangle inequality",
   "body": "For a real number <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></semantics></math> is distance from 0. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>z</mi><mo>=</mo><mi>a</mi><mo>+</mo><mi>i</mi><mi>b</mi></mrow></semantics></math> its modulus is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mrow><msup><mi>a</mi><mn>2</mn></msup><mo>+</mo><msup><mi>b</mi><mn>2</mn></msup></mrow></msqrt></semantics></math> and its conjugate is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mover><mi>z</mi><mo accent=\"true\">‾</mo></mover><mo>=</mo><mi>a</mi><mo>−</mo><mi>i</mi><mi>b</mi></mrow></semantics></math>. Then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>z</mi><mover><mi>z</mi><mo accent=\"true\">‾</mo></mover><mo>=</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>z</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mn>2</mn></msup></mrow></semantics></math>. The triangle inequality <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>u</mi><mo>+</mo><mi>v</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>+</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>v</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></mrow></semantics></math> also gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>𝔼</mi><mi>Z</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>Z</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></mrow></semantics></math> for integrable <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Z</mi></semantics></math>.",
   "category": "Notation"
  },
  "cf": {
   "title": "Characteristic function",
   "aliases": "c.f. CF φ ϕ phi varphi frequency Fourier transform e^itX",
   "body": "Choose a real frequency <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>. For each possible value <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math> mark the point <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>x</mi></mrow></msup></semantics></math> on the unit circle, then take the probability-weighted average. This is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>. The integral against <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>d</mi><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> means this same average using the distribution of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math>. All frequencies together determine that distribution.",
   "category": "Notation"
  },
  "mgf": {
   "title": "Moment generating function",
   "aliases": "MGF M_X(t) MX Laplace",
   "body": "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>M</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>e</mi><mrow><mi>t</mi><mi>X</mi></mrow></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math> uses a real exponential. It can be infinite. When it is finite on an open interval around 0, its kth derivative at zero gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>X</mi><mi>k</mi></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>. Positive arguments emphasize large positive values and negative arguments probe the left tail.",
   "category": "Notation"
  },
  "derivative": {
   "title": "Derivative and Taylor expansion",
   "aliases": "g' g'' slope tangent kth derivative differentiable h remainder expansion MVT mean value theorem",
   "body": "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> is the limiting ratio of output change to input change as the input step shrinks to zero. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mi>″</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> measures how the slope changes. The superscript <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>k</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></semantics></math> means differentiate <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> times. Taylor expansion approximates <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>g</mi></semantics></math> using its local value and derivatives, leaving a remainder. The mean value theorem equates an interval’s average slope with a derivative somewhere inside under continuity and interior differentiability.",
   "category": "Notation"
  },
  "continuous": {
   "title": "Continuity and uniform continuity",
   "aliases": "continuous at zero δ delta epsilon ε continuity point jump",
   "body": "Continuity at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math> means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>y</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> approaches <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> when <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>y</mi></semantics></math> approaches <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>. A distribution function is continuous at a point with no atom. Uniform continuity means that for every allowed output error one input tolerance works at every starting point. In the characteristic function proof, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>h</mi></semantics></math> is the input step and the bound works for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>.",
   "category": "Notation"
  },
  "sup": {
   "title": "Supremum and infimum",
   "aliases": "sup inf max min upper bound lower bound worst case",
   "body": "The supremum is the least upper bound, even if never attained. For example, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>sup</mo><mrow><mn>0</mn><mo>&lt;</mo><mi>x</mi><mo>&lt;</mo><mn>1</mn></mrow></msub><mi>x</mi><mo>=</mo><mn>1</mn></mrow></semantics></math> although 1 is excluded. The infimum is the greatest lower bound. For two distribution functions the supremum of their absolute difference measures the largest possible vertical gap, allowing limits just before jumps.",
   "category": "Notation"
  },
  "limsup": {
   "title": "Limsup and liminf",
   "aliases": "lim sup lim inf subsequential limits infinitely often i.o.",
   "body": "For numbers, take the supremum or infimum over each remaining tail, then take its limit as the tail starts later. The alternating sequence <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>,</mo><mn>1</mn><mo>,</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo>,</mo><mi>…</mi></mrow></semantics></math> has liminf 0 and limsup 1. For events, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>limsup</mo><mi>n</mi></msub><msub><mi>A</mi><mi>n</mi></msub></mrow></semantics></math> means membership in infinitely many of them, written “i.o.”",
   "category": "Notation"
  },
  "floor": {
   "title": "Floor and geometric sequence",
   "aliases": "⌊ ⌋ floor α alpha geometric series ratio β beta β_k",
   "body": "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"false\" form=\"prefix\">⌊</mo><mi>x</mi><mo stretchy=\"false\" form=\"postfix\">⌋</mo></mrow></semantics></math> is the largest integer at most <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>. For example, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"false\" form=\"prefix\">⌊</mo><mn>2.9</mn><mo stretchy=\"false\" form=\"postfix\">⌋</mo><mo>=</mo><mn>2</mn></mrow></semantics></math>. A geometric sequence multiplies by a fixed ratio each step. Flooring the terms can cause repetitions. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>&lt;</mo><mi>q</mi><mo>&lt;</mo><mn>1</mn></mrow></semantics></math>, the infinite sum starting at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>q</mi><mi>K</mi></msup></semantics></math> equals <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>q</mi><mi>K</mi></msup><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo>−</mo><mi>q</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>.",
   "category": "Notation"
  },
  "order": {
   "title": "Little-o, big-O and equivalence",
   "aliases": "o O o(1) O(1) ~ ∼ asymptotic equivalent bounded ratio rate",
   "body": "For an eventually positive scale <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>a</mi><mi>n</mi></msub></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>b</mi><mi>n</mi></msub><mo>=</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>a</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>b</mi><mi>n</mi></msub><mi>/</mi><msub><mi>a</mi><mi>n</mi></msub><mo>→</mo><mn>0</mn></mrow></semantics></math>. Big-O means that ratio stays bounded in absolute value. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>b</mi><mi>n</mi></msub><mo>∼</mo><msub><mi>a</mi><mi>n</mi></msub></mrow></semantics></math> means the ratio tends to 1. For example, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msup><mi>n</mi><mn>2</mn></msup><mo>=</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Between a variable and a distribution, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mo>∼</mo></semantics></math> instead reads “has distribution.”",
   "category": "Notation"
  },
  "sequence": {
   "title": "Sequence and subsequence",
   "aliases": "Xn X_n n_k m_j extraction subsubsequence",
   "body": "A sequence lists variables in order. A subsequence keeps infinitely many in the original order using strictly increasing indices, for example <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mn>2</mn></msub><mo>,</mo><msub><mi>X</mi><mn>4</mn></msub><mo>,</mo><msub><mi>X</mi><mn>6</mn></msub><mo>,</mo><mi>…</mi></mrow></semantics></math>. A further subsequence selects again. Any limit of the full sequence must persist along every subsequence in the same mode.",
   "category": "Limits"
  },
  "weak": {
   "title": "Convergence in distribution",
   "aliases": "D →D X_n limit C_X continuity points convergence in law weak convergence",
   "body": "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>X</mi></mrow></semantics></math> means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>∈</mo><msub><mi>C</mi><mi>X</mi></msub></mrow></semantics></math>, the set where <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>F</mi><mi>X</mi></msub></semantics></math> is continuous. The variables can live on different probability spaces. Compare <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>=</mo><mi>D</mi></mover><mi>X</mi></mrow></semantics></math>, which says that the two distribution functions agree at every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math> for that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>.",
   "category": "Limits"
  },
  "prob": {
   "title": "Convergence in probability",
   "aliases": "→P P probability limit ε epsilon tolerance error",
   "body": "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>X</mi></mrow></semantics></math> means that for every fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, the probability of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi></mrow></semantics></math> tends to zero. Compare paired values on the same space. The index needed for a small error probability may depend on the tolerance.",
   "category": "Limits"
  },
  "as": {
   "title": "Almost sure convergence",
   "aliases": "a.s. as almost surely pathwise ω null event probability one",
   "body": "An event holds almost surely if its probability is 1. A path fixes one outcome <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ω</mi></semantics></math> and follows <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ω</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> through all indices. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mrow><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">.</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">.</mi></mrow></mover><mi>X</mi></mrow></semantics></math> means these paths converge to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ω</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> except on an event of probability zero. Each path can have its own settling time.",
   "category": "Limits"
  },
  "lr": {
   "title": "Lᵣ convergence",
   "aliases": "L_r Lr Lᵣ L_1 L1 L_2 L2 rth mean mean square MSE moment convergence",
   "body": "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>∈</mo><msub><mi>L</mi><mi>r</mi></msub></mrow></semantics></math> means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>. For variables in this class, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><msub><mi>L</mi><mi>r</mi></msub></mover><mi>X</mi></mrow></semantics></math> means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>→</mo><mn>0</mn></mrow></semantics></math>. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>1</mn></mrow></semantics></math> this measures average absolute error. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>2</mn></mrow></semantics></math> the quantity is mean squared error, or MSE. A rare large value can keep it high.",
   "category": "Limits"
  },
  "tight": {
   "title": "Bounded in probability",
   "aliases": "tightness O_p(1) Op tail budget η eta M",
   "body": "Write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> if for each allowed probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>η</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> there are numbers <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>N</mi></semantics></math> with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>&lt;</mo><mi>η</mi></mrow></semantics></math> for all <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>≥</mo><mi>N</mi></mrow></semantics></math>. You choose the cutoff after setting the allowed probability. The same cutoff must work for every sufficiently large <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>.",
   "category": "Limits"
  },
  "op": {
   "title": "Orders in probability",
   "aliases": "stochastic little o_p big O_p op Op oₚ Oₚ scale rate",
   "body": "Divide by the proposed positive scale <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>a</mi><mi>n</mi></msub></semantics></math>. With <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>a</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> the ratio tends to zero in probability. With <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>a</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> the ratio is bounded in probability. If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Z</mi></semantics></math> is standard normal, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Z</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math> is of order <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and dividing by that scale leaves <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Z</mi></semantics></math>.",
   "category": "Limits"
  },
  "wlln": {
   "title": "Weak law of large numbers",
   "aliases": "WLLN LLN law of averages",
   "body": "For an i.i.d. sample with finite absolute first moment, the sample mean approaches the population mean in probability. For every fixed tolerance, the chance of missing by more than that tolerance tends to zero.",
   "category": "Limits"
  },
  "slln": {
   "title": "Strong law of large numbers",
   "aliases": "SLLN LLN Kolmogorov integrability",
   "body": "For an i.i.d. sample with finite absolute first moment, almost every sequence of running sample means approaches <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>=</mo><mi>𝔼</mi><msub><mi>X</mi><mn>1</mn></msub></mrow></semantics></math>. On such a path, after some path-dependent time all later means stay inside any prescribed positive tolerance.",
   "category": "Limits"
  },
  "clt": {
   "title": "Central limit theorem",
   "aliases": "CLT standardized sum root n normal approximation",
   "body": "For i.i.d. observations with mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math> and variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>&lt;</mo><msup><mi>σ</mi><mn>2</mn></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>n</mi></msub><mo>=</mo><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mover><mo>→</mo><mi>D</mi></mover><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Standardizing gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>n</mi></msub><mi>/</mi><mi>σ</mi><mover><mo>→</mo><mi>D</mi></mover><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>.",
   "category": "Limits"
  },
  "levy": {
   "title": "Continuity theorem",
   "aliases": "Levy c.f. pointwise limit",
   "body": "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>X</mi></mrow></semantics></math> if and only if <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><msub><mi>ϕ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> for every real <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>. When the limit function is unknown, check continuity at zero. If the pointwise limit is continuous there, it is a characteristic function and determines the limiting distribution.",
   "category": "Limits"
  },
  "be": {
   "title": "Berry–Esseen inequality",
   "aliases": "Berry Esseen approximation rate Dn C third moment",
   "body": "With i.i.d. data, positive finite variance and a finite third absolute centered moment, the largest distribution function gap between the scaled mean error and its normal limit is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>O</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>.",
   "category": "Limits"
  },
  "bc": {
   "title": "Borel–Cantelli lemmas",
   "aliases": "BC1 BC2 limsup infinitely often i.o. summable",
   "body": "If the sum of event probabilities is finite, almost surely only finitely many of the events happen. If the events are mutually independent and the sum diverges, infinitely many happen almost surely. Nested events show why dependence matters.",
   "category": "Limits"
  },
  "mapping": {
   "title": "Continuous mapping theorem",
   "aliases": "CMT g(X) transformation",
   "body": "A continuous real function preserves almost sure convergence, convergence in probability and convergence in distribution in the same mode. Squaring a standard normal limit gives a chi-square limit with one degree of freedom.",
   "category": "Limits"
  },
  "skorokhod": {
   "title": "Skorokhod representation theorem",
   "aliases": "copies coupling representation",
   "body": "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>X</mi></mrow></semantics></math>, we can construct <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>n</mi></msub><mo>,</mo><mi>Y</mi></mrow></semantics></math> on a common probability space with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>=</mo><mi>D</mi></mover><msub><mi>Y</mi><mi>n</mi></msub></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mover><mo>=</mo><mi>D</mi></mover><mi>Y</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>n</mi></msub><mover><mo>→</mo><mrow><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">.</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">.</mi></mrow></mover><mi>Y</mi></mrow></semantics></math>. Each copy has its original distribution. The dependence between the copies can change.",
   "category": "Limits"
  },
  "slutsky": {
   "title": "Slutsky’s theorem",
   "aliases": "affine coefficients random shift product ratio",
   "body": "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>n</mi></msub></semantics></math> converges in distribution to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><mo>,</mo><msub><mi>B</mi><mi>n</mi></msub></mrow></semantics></math> converge in probability to constants <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>,</mo><mi>b</mi></mrow></semantics></math>, then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><msub><mi>B</mi><mi>n</mi></msub></mrow></semantics></math> converges in distribution to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mi>X</mi><mo>+</mo><mi>b</mi></mrow></semantics></math>. No independence is required. For division use the reciprocal when the limiting denominator is nonzero.",
   "category": "Limits"
  },
  "delta": {
   "title": "Delta method",
   "aliases": "transformed estimates g prime derivative first order",
   "body": "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>g</mi></semantics></math> continuously differentiable near <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math>, the slope <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> multiplies the limiting variable. The variance multiplier is its square.",
   "category": "Limits"
  },
  "truncation": {
   "title": "Truncation",
   "aliases": "truncate bounded heavy tails WLLN SLLN",
   "body": "Replace draws beyond a cutoff by zero. For example <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Y</mi><mo>=</mo><mi>X</mi><mi>I</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mn>10</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> keeps 8 and replaces 12 by 0. This makes <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Y</mi></semantics></math> bounded. You still need to account for the chance or size of what you discarded. The cutoff can grow with sample size.",
   "category": "Proof tools"
  },
  "bound": {
   "title": "Union bound and summability",
   "aliases": "Boole subadditivity sum series tail union countable",
   "body": "The chance of at least one event occurring is at most the sum of their probabilities. Overlap can make the sum too large. A nonnegative series is summable if its sum is finite. Then the sum of terms beyond a moving starting index tends to zero.",
   "category": "Proof tools"
  },
  "above": {
   "title": "Continuity from above",
   "aliases": "decreasing events increasing below intersection tail unions",
   "body": "If events shrink, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>B</mi><mrow><mi>k</mi><mo>+</mo><mn>1</mn></mrow></msub><mo>⊆</mo><msub><mi>B</mi><mi>k</mi></msub></mrow></semantics></math>, then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>B</mi><mi>k</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> tends to the probability of their intersection. For growing events the limit is the probability of their union. The latter is continuity from below.",
   "category": "Proof tools"
  },
  "markov": {
   "title": "Markov and Chebyshev inequalities",
   "aliases": "probability bound nonnegative deviations variance",
   "body": "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Y</mi><mo>≥</mo><mn>0</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>Y</mi><mo>≥</mo><mi>a</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mi>𝔼</mi><mi>Y</mi><mi>/</mi><mi>a</mi></mrow></semantics></math> since <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Y</mi></semantics></math> is at least <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>a</mi></semantics></math> on that event. Applying this to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Y</mi><mo>=</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup></mrow></semantics></math> at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>=</mo><msup><mi>ε</mi><mn>2</mn></msup></mrow></semantics></math> gives Chebyshev’s bound <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>σ</mi><mn>2</mn></msup><mi>/</mi><msup><mi>ε</mi><mn>2</mn></msup></mrow></semantics></math> for deviations of at least <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ε</mi></semantics></math>.",
   "category": "Proof tools"
  },
  "mct": {
   "title": "Monotone convergence",
   "aliases": "MCT increasing expectations ↑",
   "body": "If nonnegative variables increase pointwise to a limit, their expectations increase to its expectation, possibly infinity. For example, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mi>I</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo>≤</mo><mi>j</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> increases to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> for a fixed nonnegative <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> as the cutoff <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>j</mi></semantics></math> rises.",
   "category": "Proof tools"
  },
  "cesaro": {
   "title": "Cesàro averaging",
   "aliases": "Cesaro arithmetic average averages convergent sequence",
   "body": "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>a</mi><mi>j</mi></msub><mo>→</mo><mi>a</mi></mrow></semantics></math>, then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>a</mi><mn>1</mn></msub><mo>+</mo><mi>⋯</mi><mo>+</mo><msub><mi>a</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mi>n</mi><mo>→</mo><mi>a</mi></mrow></semantics></math>. A fixed initial part contributes less and less to the average, while the remaining terms are all close to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>a</mi></semantics></math>. In the strong law the numbers being averaged are expectations.",
   "category": "Proof tools"
  },
  "squeeze": {
   "title": "Squeeze argument",
   "aliases": "sandwich upper and lower bounds limsup liminf",
   "body": "If a sequence lies between two bounds and both bounds approach the same number, the sequence must approach it too. In the strong law, first bound the liminf and limsup for fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>α</mi></semantics></math>, then let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>α</mi></semantics></math> decrease to one.",
   "category": "Proof tools"
  },
  "estimator": {
   "title": "Parameter, statistic and estimator",
   "aliases": "θ theta θ0 hat estimate unknown population sampling distribution estimated value",
   "body": "A parameter <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math> is a fixed number describing the population. A statistic is a function of the sample. An estimator <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub></semantics></math> is a statistic used to estimate the parameter. The estimate is its observed value. Its sampling distribution describes how the estimator varies over repeated samples of size <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>.",
   "category": "Statistics"
  },
  "asymptotic": {
   "title": "Asymptotic normality",
   "aliases": "asymptotic variance asymptotically normal limiting distribution",
   "body": "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo>−</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mover><mo>→</mo><mi>D</mi></mover><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><msubsup><mi>σ</mi><mi>θ</mi><mn>2</mn></msubsup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, the asymptotic variance of the scaled error is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>σ</mi><mi>θ</mi><mn>2</mn></msubsup></semantics></math>. A large-sample normal approximation for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub></semantics></math> uses variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>σ</mi><mi>θ</mi><mn>2</mn></msubsup><mi>/</mi><mi>n</mi></mrow></semantics></math>. Convergence in distribution alone does not imply convergence of the actual variances.",
   "category": "Statistics"
  },
  "consistency": {
   "title": "Consistency",
   "aliases": "weak strong consistent convergence estimator theta hat",
   "body": "An estimator is weakly consistent when it converges in probability to the true parameter and strongly consistent when it converges almost surely. These describe increasing sample size. Unbiasedness instead means the estimator’s expectation equals the target at a given size.",
   "category": "Statistics"
  },
  "influence": {
   "title": "Influence function",
   "aliases": "IF influence remainder asymptotically linear",
   "body": "In an asymptotically linear expansion, the estimation error is an average of centered contributions plus a remainder negligible on the root-n scale. The influence function gives the contribution from one observation. For the population variance it is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup><mo>−</mo><msup><mi>σ</mi><mn>2</mn></msup></mrow></semantics></math>.",
   "category": "Statistics"
  },
  "root": {
   "title": "Root-n scaling and standard error",
   "aliases": "√n root n scaled error centered root SE normalization",
   "body": "A standard error is the standard deviation of an estimator across samples. For an i.i.d. mean it is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>σ</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math>. A centered root such as <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> magnifies an error of size <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math> into one of order 1.",
   "category": "Statistics"
  },
  "studentize": {
   "title": "Studentization",
   "aliases": "studentized standardize unknown denominator estimated standard error",
   "body": "Divide a centered estimator by an estimate of its standard error. For the sample mean this is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>S</mi><mi>n</mi></msub><mi>/</mi><msqrt><mi>n</mi></msqrt><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Using the true <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>σ</mi></semantics></math> instead of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>S</mi><mi>n</mi></msub></semantics></math> gives the known-scale standardized statistic.",
   "category": "Statistics"
  },
  "mle": {
   "title": "Maximum likelihood and argmax",
   "aliases": "MLE 𝓛 L log likelihood Θ maximizer objective score equation",
   "body": "Hold the observed data fixed and vary the candidate <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math> within its allowed set <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Θ</mi></semantics></math>. Likelihood assigns each candidate the joint mass or density of the data. Its logarithm is the log likelihood. The argmax gives the maximizing parameter values. Pick one as the maximum likelihood estimate. The maximum itself is the height attained.",
   "category": "Statistics"
  },
  "score": {
   "title": "Score and Fisher information",
   "aliases": "L_1 score function I theta_0 information regular per observation",
   "body": "The score <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>L</mi><mn>1</mn></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo>∣</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> is the derivative of the log likelihood <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>L</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo>∣</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> with respect to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math>. In a regular scalar model the Fisher information <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>I</mi><msub><mi>θ</mi><mn>0</mn></msub></msub></semantics></math> per observation is the expected square of one observation’s score at the true parameter <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>θ</mi><mn>0</mn></msub></semantics></math>.",
   "category": "Statistics"
  }
 },
 {
  "characteristic-functions": {
   "terms": [
    "variable",
    "law",
    "bernoulli",
    "complex",
    "mean",
    "cf",
    "modulus",
    "normal",
    "constant",
    "cdf",
    "iid",
    "mgf",
    "student",
    "continuous",
    "sup",
    "covariance",
    "math",
    "sum"
   ],
   "symbols": [
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>,</mo><mi>x</mi><mo>,</mo><mi>p</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> is the random observation and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math> one possible value. In this lab <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>p</mi></semantics></math> is the chance of a 1. The chance of a 0 is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>−</mo><mi>p</mi></mrow></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>i</mi><mo>,</mo><mi>t</mi><mo>,</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>x</mi></mrow></msup></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>i</mi><mn>2</mn></msup><mo>=</mo><mo>−</mo><mn>1</mn></mrow></semantics></math>. Choose an angle per unit <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> in radians. A value <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math> rotates the point 1 by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mi>x</mi></mrow></semantics></math>. The real and imaginary axes give its horizontal and vertical coordinates."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>ϕ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>,</mo><mi>𝔼</mi></mrow></semantics></math>",
     "Read “phi of X at t.” The expectation averages those points with the probabilities of their inputs. The average can be inside the circle."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>z</mi><mo>,</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>z</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>,</mo><mover><mi>z</mi><mo accent=\"true\">‾</mo></mover></mrow></semantics></math>",
     "Write a complex point as <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>z</mi><mo>=</mo><mi>a</mi><mo>+</mo><mi>i</mi><mi>b</mi></mrow></semantics></math> with horizontal coordinate <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>a</mi></semantics></math> and vertical coordinate <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>b</mi></semantics></math>. The bars give a distance, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>z</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>=</mo><msqrt><mrow><msup><mi>a</mi><mn>2</mn></msup><mo>+</mo><msup><mi>b</mi><mn>2</mn></msup></mrow></msqrt></mrow></semantics></math>. The overbar gives a reflected point, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mover><mi>z</mi><mo accent=\"true\">‾</mo></mover><mo>=</mo><mi>a</mi><mo>−</mo><mi>i</mi><mi>b</mi></mrow></semantics></math>. For example, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mn>3</mn><mo>+</mo><mn>4</mn><mi>i</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>=</mo><mn>5</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mover><mrow><mn>3</mn><mo>+</mo><mn>4</mn><mi>i</mi></mrow><mo class=\"wide-bar\" accent=\"true\">¯</mo></mover><mo>=</mo><mn>3</mn><mo>−</mo><mn>4</mn><mi>i</mi></mrow></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>,</mo><mi>b</mi><mo>,</mo><mi>c</mi><mo>,</mo><mi>Y</mi></mrow></semantics></math>",
     "In the rules for sums, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>a</mi></semantics></math> is a fixed shift, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>b</mi></semantics></math> a multiplier, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math> a fixed value and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Y</mi></semantics></math> another random variable."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>X</mi></msub><mo>,</mo><mi>μ</mi><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> counts probability up to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>. The normal example has mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math> and variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>σ</mi><mn>2</mn></msup></semantics></math>. “a.s.” means with probability one."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>t</mi><mi>j</mi></msub><mo>,</mo><msub><mi>z</mi><mi>j</mi></msub><mo>,</mo><msub><mover><mi>z</mi><mo accent=\"true\">‾</mo></mover><mi>j</mi></msub></mrow></semantics></math>",
     "Photo 7 uses a finite list of frequencies and complex weights. A bar on a complex number reverses the sign of its imaginary part. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>j</mi><mo>,</mo><mi>k</mi></mrow></semantics></math> run over pairs of list positions."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>h</mi></semantics></math>",
     "The increment from frequency <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>+</mo><mi>h</mi></mrow></semantics></math>."
    ]
   ]
  },
  "moments": {
   "terms": [
    "moment",
    "cf",
    "derivative",
    "complex",
    "modulus",
    "mean",
    "variance",
    "order",
    "power",
    "normal",
    "iid",
    "sample",
    "levy",
    "wlln",
    "clt"
   ],
   "symbols": [
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>,</mo><mi>μ</mi><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> is a draw, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math> its mean and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>σ</mi><mn>2</mn></msup></semantics></math> its variance. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>X</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math> averages the squares before centering."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>k</mi><mo>,</mo><mi>j</mi><mo>,</mo><mi>j</mi><mi>!</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> is the highest derivative order being used. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>j</mi></semantics></math> runs from 0 to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> in the expansion. The factorial <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>j</mi><mi>!</mi></mrow></semantics></math> is the product from 1 through <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>j</mi></semantics></math>, with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mi>!</mi><mo>=</mo><mn>1</mn></mrow></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>ϕ</mi><mi>X</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>k</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></msubsup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "The kth derivative of the characteristic function with respect to frequency <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>. Each differentiation of the exponential brings down one factor <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>i</mi><mi>X</mi></mrow></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>u</mi><mi>k</mi></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>,</mo><mi>O</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>a</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "The first remainder divided by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>u</mi><mi>k</mi></msup></semantics></math> goes to zero. A big-O remainder divided by its scale <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>a</mi><mi>n</mi></msub></semantics></math> stays bounded in magnitude."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>,</mo><mi>u</mi><mo>,</mo><mi>i</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> is a fixed frequency, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>u</mi></semantics></math> approaches zero and the imaginary unit satisfies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>i</mi><mn>2</mn></msup><mo>=</mo><mo>−</mo><mn>1</mn></mrow></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>,</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></mrow></semantics></math>",
     "The sample size and the mean of its <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> observations."
    ]
   ]
  },
  "levy": {
   "terms": [
    "cdf",
    "cf",
    "weak",
    "continuous",
    "levy",
    "normal",
    "constant",
    "mean",
    "sample"
   ],
   "symbols": [
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>,</mo><mi>X</mi><mo>,</mo><mi>x</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>n</mi></msub></semantics></math> labels the nth variable, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> a proposed limit, and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math> a real cutoff. This sequence need not consist of independent observations."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>C</mi><mi>X</mi></msub></semantics></math>",
     "The set of continuity points of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>F</mi><mi>X</mi></msub></semantics></math>. For a constant <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math> the only jump is at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math>, so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>C</mi><mi>c</mi></msub><mo>=</mo><mi>ℝ</mi><mo>\\</mo><mo stretchy=\"false\" form=\"prefix\">{</mo><mi>c</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>,</mo><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "The probabilities of landing at or below the same <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math> under the two distributions. A continuity point of the limit is a cutoff with no atom."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>,</mo><msub><mi>ϕ</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "Choose a fixed real frequency <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> before taking <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> large. Pointwise convergence repeats this test separately at every frequency."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup><mi>/</mi><mi>n</mi></mrow></semantics></math>",
     "The mean and variance of an average of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> independent draws with mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math> and variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>σ</mi><mn>2</mn></msup></semantics></math>."
    ]
   ]
  },
  "weak-law": {
   "terms": [
    "iid",
    "sample",
    "mean",
    "moment",
    "wlln",
    "prob",
    "bernoulli",
    "cf",
    "levy",
    "constant",
    "cdf",
    "markov",
    "variance",
    "sigmafield"
   ],
   "symbols": [
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>j</mi></msub><mo>,</mo><mi>n</mi><mo>,</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>j</mi></msub></semantics></math> is draw number <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>j</mi></semantics></math>. The bar means add the first <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> draws and divide by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. For a coin coded heads 1 and tails 0, this is the fraction of heads."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math> is the mean of a single draw. The shorter proof also assumes a finite single-draw variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>σ</mi><mn>2</mn></msup></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>,</mo><mi>ℙ</mi></mrow></semantics></math>",
     "Epsilon is the allowed error. The lab estimates the chance of leaving the band by counting misses across 500 repetitions."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>,</mo><mi>u</mi><mo>,</mo><msub><mi>r</mi><mi>n</mi></msub></mrow></semantics></math>",
     "The proof fixes frequency <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> and uses <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>u</mi><mo>=</mo><mi>t</mi><mi>/</mi><mi>n</mi></mrow></semantics></math> for each observation. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>r</mi><mi>n</mi></msub></semantics></math> collects the error left by the linear expansion."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>,</mo><mi>c</mi><mo>,</mo><msub><mi>F</mi><msub><mi>X</mi><mi>n</mi></msub></msub></mrow></semantics></math>",
     "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>c</mi></mrow></semantics></math> we compare the distribution function <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>F</mi><msub><mi>X</mi><mi>n</mi></msub></msub></semantics></math> at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>c</mi><mo>−</mo><mi>ε</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>c</mi><mo>+</mo><mi>ε</mi></mrow></semantics></math>. Both cutoffs lie in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>C</mi><mi>c</mi></msub></semantics></math>."
    ]
   ]
  },
  "sample-variance": {
   "terms": [
    "sample",
    "variance",
    "samplevar",
    "normal",
    "estimator",
    "consistency",
    "moment",
    "iid",
    "wlln",
    "influence",
    "conditional",
    "sigmafield"
   ],
   "symbols": [
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>j</mi></msub><mo>,</mo><mi>μ</mi><mo>,</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></mrow></semantics></math>",
     "Observation <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>j</mi></semantics></math>, the fixed population mean, and the average of the <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> observed values. In this lab the population is standard normal, so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>=</mo><mn>0</mn></mrow></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>σ</mi><mn>2</mn></msup><mo>,</mo><msubsup><mover><mi>σ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi><mn>2</mn></msubsup></mrow></semantics></math>",
     "The true variance and the sample-based estimate. Here the hat means “estimated” and the denominator is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>d</mi><mo>,</mo><msub><mi>Y</mi><mi>j</mi></msub></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>d</mi></semantics></math> is the error <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi></mrow></semantics></math>. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Y</mi><mi>j</mi></msub></semantics></math> squares the distance from observation <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>j</mi></semantics></math> to the true mean. These distances use a fixed center."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>θ</mi><mo>,</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo>,</mo><mi>g</mi><mo>,</mo><msub><mi>R</mi><mi>n</mi></msub></mrow></semantics></math>",
     "In the general pattern, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math> is the target and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub></semantics></math> estimates it. Apply <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>g</mi></semantics></math> to each observation, average, then add the remaining error <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>R</mi><mi>n</mi></msub></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">F</mi></mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "The centered contribution of one value <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math> to the estimation error. For variance, subtract <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>σ</mi><mn>2</mn></msup></semantics></math> from its squared distance to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math>."
    ]
   ]
  },
  "clt": {
   "terms": [
    "iid",
    "sample",
    "mean",
    "variance",
    "root",
    "normal",
    "density",
    "clt",
    "weak",
    "moment",
    "cf",
    "order",
    "levy"
   ],
   "symbols": [
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>,</mo><msub><mi>X</mi><mi>j</mi></msub><mo>,</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></mrow></semantics></math>",
     "A sample has <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> independent draws. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>j</mi></msub></semantics></math> denotes one, and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></semantics></math> their average. Each bar in the lab collects results from many separate samples."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>,</mo><mi>σ</mi><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup></mrow></semantics></math>",
     "The population mean, standard deviation and variance. The fair signs in the lab have <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>=</mo><mn>0</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>σ</mi><mo>=</mo><mn>1</mn></mrow></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Y</mi><mi>n</mi></msub></semantics></math>",
     "The centered sum divided by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mi>n</mi></msqrt></semantics></math>. Here <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Y</mi><mi>n</mi></msub></semantics></math> has variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>σ</mi><mn>2</mn></msup></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>n</mi></msub><mi>/</mi><mi>σ</mi></mrow></semantics></math> has variance one."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>,</mo><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>μ</mi><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "The first is the limiting distribution of the standardized error. The second approximates the distribution of the sample mean at size <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>,</mo><mi>u</mi><mo>,</mo><msub><mi>ϕ</mi><mrow><msub><mi>X</mi><mn>1</mn></msub><mo>−</mo><mi>μ</mi></mrow></msub></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> is a frequency for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Y</mi><mi>n</mi></msub></semantics></math>. Each centered draw has the same characteristic function, evaluated at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>u</mi><mo>=</mo><mi>t</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math>."
    ]
   ]
  },
  "rates": {
   "terms": [
    "iid",
    "moment",
    "mean",
    "sample",
    "variance",
    "clt",
    "op",
    "cf",
    "wlln",
    "order"
   ],
   "symbols": [
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>,</mo><mi>n</mi><mo>,</mo><mi>μ</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>r</mi></semantics></math> is the order of the finite absolute moment, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> the sample size, and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math> the population mean. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>3</mn><mi>/</mi><mn>2</mn></mrow></semantics></math>, the divisor of the sum is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mrow><mn>2</mn><mi>/</mi><mn>3</mn></mrow></msup></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Y</mi><mi>n</mi></msub></semantics></math>",
     "Add <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> centered draws and divide by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mi>r</mi></mrow></msup></semantics></math>. In the CLT the divisor is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mi>n</mi></msqrt></semantics></math>. Here <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>≤</mo><mi>r</mi><mo>&lt;</mo><mn>2</mn></mrow></semantics></math> makes the divisor larger for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>&gt;</mo><mn>1</mn></mrow></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>σ</mi><mn>2</mn></msup><mo>,</mo><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mi>r</mi></mrow></msup></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>σ</mi><mn>2</mn></msup></semantics></math> is the single-draw variance when finite. Dividing the sum by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mi>r</mi></mrow></msup></semantics></math> determines which fluctuations remain visible."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>,</mo><mi>v</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> is a fixed real frequency. Each observation sees <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>v</mi><mo>=</mo><mi>t</mi><mi>/</mi><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mi>r</mi></mrow></msup></mrow></semantics></math>."
    ]
   ]
  },
  "stochastic-order": {
   "terms": [
    "order",
    "op",
    "prob",
    "tight",
    "binomial",
    "clt",
    "weak",
    "sample",
    "variance"
   ],
   "symbols": [
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>,</mo><msub><mi>a</mi><mi>n</mi></msub><mo>,</mo><msub><mi>Z</mi><mi>n</mi></msub></mrow></semantics></math>",
     "Compare the random quantity <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>n</mi></msub></semantics></math> with a fixed positive scale <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>a</mi><mi>n</mi></msub></semantics></math> by taking their ratio <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Z</mi><mi>n</mi></msub><mo>=</mo><msub><mi>X</mi><mi>n</mi></msub><mi>/</mi><msub><mi>a</mi><mi>n</mi></msub></mrow></semantics></math>. For a mean error the usual CLT scale is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>,</mo><mi>η</mi></mrow></semantics></math>",
     "Epsilon sets a size of error. Eta sets how much probability of exceeding a cutoff you will tolerate. Keeping these roles separate matters."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi><mo>,</mo><mi>N</mi><mo>,</mo><mi>n</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>M</mi></semantics></math> is the cutoff you choose, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>N</mi></semantics></math> the first index from which the guarantee holds and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> any index from then on."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><mo>,</mo><msub><mi>X</mi><mi>n</mi></msub></mrow></semantics></math>",
     "In the product rule <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>A</mi><mi>n</mi></msub></semantics></math> vanishes in probability and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>n</mi></msub></semantics></math> stays bounded in probability. They may use the same data."
    ]
   ]
  },
  "berry-esseen": {
   "terms": [
    "be",
    "clt",
    "sup",
    "normal",
    "cdf",
    "moment",
    "iid",
    "root",
    "order"
   ],
   "symbols": [
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>n</mi></msub><mo>,</mo><mi>Z</mi></mrow></semantics></math>",
     "The centered average magnified by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mi>n</mi></msqrt></semantics></math>, and the normal target for comparison."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>D</mi><mi>n</mi></msub><mo>,</mo><mi>C</mi></mrow></semantics></math>",
     "The supremum of the absolute distribution function differences, and a finite constant in the big-O bound."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup><mo>,</mo><mi>x</mi></mrow></semantics></math>",
     "The mean and variance of one draw, and a real cutoff for comparing the two distribution functions."
    ]
   ]
  },
  "probability-law": {
   "terms": [
    "prob",
    "weak",
    "cdf",
    "joint",
    "constant",
    "sign",
    "indicator",
    "uniform",
    "as",
    "lr"
   ],
   "symbols": [
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>,</mo><mi>X</mi><mo>,</mo><mi>x</mi></mrow></semantics></math>",
     "Compare the nth variable <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>n</mi></msub></semantics></math> with the proposed limit <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math>. Lowercase <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math> is a cutoff for the distribution function. The sign example uses <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mn>1</mn></mrow></semantics></math> or <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mo>−</mo><mn>1</mn></mrow></semantics></math> with equal probability."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mo>,</mo><msub><mi>F</mi><mi>X</mi></msub><mo>,</mo><msub><mi>C</mi><mi>X</mi></msub></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> is the probability that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>≤</mo><mi>x</mi></mrow></semantics></math>. Check its limit at every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>∈</mo><msub><mi>C</mi><mi>X</mi></msub></mrow></semantics></math>, where <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>F</mi><mi>X</mi></msub></semantics></math> is continuous. For a constant <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math>, only <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>=</mo><mi>c</mi></mrow></semantics></math> is excluded."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>,</mo><msub><mi>B</mi><mi>n</mi></msub></mrow></semantics></math>",
     "Epsilon is the allowed distance. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>B</mi><mi>n</mi></msub></semantics></math> records errors larger than that distance. Its complement <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>B</mi><mi>n</mi><mi>c</mi></msubsup></semantics></math> includes equality."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><mo>−</mo><mi>X</mi></mrow></semantics></math>",
     "For a fair sign, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>=</mo><mi>D</mi></mover><mi>X</mi></mrow></semantics></math>. The two outcomes always differ by 2, so convergence in probability fails."
    ]
   ]
  },
  "moments-tails": {
   "terms": [
    "lr",
    "moment",
    "indicator",
    "markov",
    "mean",
    "prob",
    "uniform",
    "normal",
    "derivative",
    "order"
   ],
   "symbols": [
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>,</mo><mi>ε</mi><mo>,</mo><mi>Z</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> controls how strongly large errors count. Epsilon sets the tolerance. In Markov’s argument <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Z</mi></semantics></math> is any error, here <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi></mrow></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>U</mi><mo>,</mo><msub><mi>X</mi><mi>n</mi></msub></mrow></semantics></math>",
     "Draw <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>U</mi></semantics></math> uniformly from <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math> once. At time <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>n</mi></msub></semantics></math> equals <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> inside the interval <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>0</mn><mo>,</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math> and zero elsewhere."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Z</mi><mo>,</mo><mi>a</mi><mo>,</mo><mo>∼</mo></mrow></semantics></math>",
     "In the normal-tail example <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Z</mi></semantics></math> is a standard normal draw and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>a</mi></semantics></math> a large positive cutoff. Between two positive expressions the tilde says their ratio tends to one."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Y</mi><mo>,</mo><mi>a</mi></mrow></semantics></math>",
     "A nonnegative quantity and a fixed positive cutoff in Markov’s inequality."
    ]
   ]
  },
  "almost-sure": {
   "terms": [
    "as",
    "prob",
    "weak",
    "lr",
    "event",
    "indicator",
    "uniform",
    "limsup",
    "above",
    "sequence"
   ],
   "symbols": [
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ω</mi><mo>,</mo><mi>u</mi><mo>,</mo><msub><mi>X</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ω</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "Fix an outcome <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ω</mi></semantics></math> for the whole path. In the lab this is a number <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>u</mi></semantics></math> drawn uniformly from <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"false\" form=\"prefix\">[</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\" form=\"postfix\">)</mo></mrow></semantics></math>. The indicator records a hit at time <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "The event that the absolute error at time <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> exceeds tolerance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ε</mi></semantics></math>. The union over <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>≥</mo><mi>k</mi></mrow></semantics></math> asks whether there is any miss from time <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> onward."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>B</mi><mi>ε</mi></msub><mo>,</mo><mn>1</mn><mi>/</mi><mi>m</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>B</mi><mi>ε</mi></msub></semantics></math> means every tail contains a miss of that size. Testing tolerances <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>,</mo><mn>1</mn><mi>/</mi><mn>2</mn><mo>,</mo><mn>1</mn><mi>/</mi><mn>3</mn><mo>,</mo><mi>…</mi></mrow></semantics></math> suffices since one is smaller than any given positive error."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>m</mi><mo>,</mo><mi>j</mi><mo>,</mo><msup><mn>2</mn><mi>m</mi></msup></mrow></semantics></math>",
     "In the typewriter, row <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>m</mi></semantics></math> contains <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mn>2</mn><mi>m</mi></msup></semantics></math> intervals of equal width. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>j</mi></semantics></math> counts from 0 on the left. The time label <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>=</mo><msup><mn>2</mn><mi>m</mi></msup><mo>+</mo><mi>j</mi></mrow></semantics></math> specifies exactly one interval."
    ]
   ]
  },
  "borel-cantelli": {
   "terms": [
    "bc",
    "event",
    "limsup",
    "above",
    "bound",
    "markov",
    "iid",
    "as",
    "slln",
    "moment"
   ],
   "symbols": [
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>j</mi></msub><mo>,</mo><msub><mi>p</mi><mi>j</mi></msub><mo>,</mo><mi>A</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>A</mi><mi>j</mi></msub></semantics></math> is a hit at index <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>j</mi></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>p</mi><mi>j</mi></msub></semantics></math> its probability and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>A</mi></semantics></math> the event of infinitely many hits. Its complement means there is a last hit or no hits at all."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>k</mi><mo>,</mo><mi>m</mi><mo>,</mo><msub><mi>D</mi><mi>k</mi></msub></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> starts a window and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>m</mi></semantics></math> ends it. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>D</mi><mi>k</mi></msub></semantics></math> means no hits from <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> onward. Its finite version asks that every event from <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> through <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>m</mi></semantics></math> fail."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>,</mo><mi>m</mi></mrow></semantics></math>",
     "An error tolerance and the integer used to choose the countable tolerances <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>m</mi></mrow></semantics></math>."
    ]
   ]
  },
  "mapping": {
   "terms": [
    "mapping",
    "as",
    "prob",
    "weak",
    "lr",
    "sum",
    "cf",
    "iid",
    "normal",
    "chisq",
    "skorokhod"
   ],
   "symbols": [
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>,</mo><mi>X</mi><mo>,</mo><mi>g</mi></mrow></semantics></math>",
     "A sequence, its target and a continuous real function applied to each value."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Z</mi><mi>n</mi></msub><mo>,</mo><msubsup><mi>χ</mi><mn>1</mn><mn>2</mn></msubsup></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Z</mi><mi>n</mi></msub></semantics></math> has a standard normal limit. Squaring the limiting normal gives a chi-square distribution with one degree of freedom."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>n</mi></msub><mo>,</mo><mi>Y</mi></mrow></semantics></math>",
     "Copies of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>,</mo><mi>X</mi></mrow></semantics></math> on one space. Each has the same distribution as the corresponding original variable and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>n</mi></msub><mover><mo>→</mo><mrow><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">.</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">.</mi></mrow></mover><mi>Y</mi></mrow></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>n</mi></msub><mo>,</mo><mi>Y</mi></mrow></semantics></math>",
     "The second summand and its limit in the independent sum rule."
    ]
   ]
  },
  "slutsky": {
   "terms": [
    "slutsky",
    "weak",
    "prob",
    "tight",
    "op",
    "normal",
    "sign",
    "cdf",
    "squeeze",
    "continuous",
    "cf",
    "mapping"
   ],
   "symbols": [
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>,</mo><mi>X</mi><mo>,</mo><msub><mi>A</mi><mi>n</mi></msub><mo>,</mo><msub><mi>B</mi><mi>n</mi></msub></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>X</mi></mrow></semantics></math>. The multiplier <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>A</mi><mi>n</mi></msub></semantics></math> and shift <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>B</mi><mi>n</mi></msub></semantics></math> approach fixed numbers <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>a</mi></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>b</mi></semantics></math> in probability. An affine function has the form <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>↦</mo><mi>a</mi><mi>x</mi><mo>+</mo><mi>b</mi></mrow></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>B</mi><mi>n</mi></msub><mo>,</mo><msub><mi>p</mi><mi>n</mi></msub><mo>,</mo><mi>ε</mi></mrow></semantics></math>",
     "In case 1 the shift <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>B</mi><mi>n</mi></msub></semantics></math> tends to zero in probability. Here <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>p</mi><mi>n</mi></msub></semantics></math> is the chance that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>B</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></semantics></math> exceeds <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ε</mi></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mo>,</mo><msub><mi>F</mi><mi>X</mi></msub><mo>,</mo><msub><mi>C</mi><mi>X</mi></msub></mrow></semantics></math>",
     "Compare the two distribution functions near a cutoff <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>∈</mo><msub><mi>C</mi><mi>X</mi></msub></mrow></semantics></math>. Moving the cutoff left and right accounts for the shift."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><mo>,</mo><mi>η</mi><mo>,</mo><mi>M</mi></mrow></semantics></math>",
     "In case 2, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mn>0</mn></mrow></semantics></math>. The tolerance for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>A</mi><mi>n</mi></msub><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></semantics></math> is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>η</mi></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>M</mi></semantics></math> cuts off large values of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>R</mi><mi>n</mi></msub></semantics></math>",
     "In case 3 the remaining error is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>A</mi><mi>n</mi></msub><mo>−</mo><mi>a</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>B</mi><mi>n</mi></msub><mo>−</mo><mi>b</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>k</mi><mi>n</mi></msub><mo>,</mo><msub><mi>N</mi><mi>j</mi></msub><mo>,</mo><mi>j</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>k</mi><mi>n</mi></msub></semantics></math> is a slowly shrinking cutoff. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>N</mi><mi>j</mi></msub></semantics></math> begins the block where we use <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>j</mi></mrow></semantics></math>. The starting points are chosen late enough that the corresponding error probabilities are small."
    ]
   ]
  },
  "studentization": {
   "terms": [
    "studentize",
    "sample",
    "samplevar",
    "consistency",
    "estimator",
    "root",
    "variance",
    "normal",
    "clt",
    "wlln",
    "slln",
    "mapping",
    "slutsky"
   ],
   "symbols": [
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>θ</mi><mo>,</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub></mrow></semantics></math>",
     "The fixed quantity you want to learn and the rule estimating it from <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> observations. For the mean, these are <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>σ</mi><mo>,</mo><msub><mi>S</mi><mi>n</mi></msub></mrow></semantics></math>",
     "Sigma is the unknown population standard deviation. Here <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>S</mi><mi>n</mi></msub></semantics></math> estimates it by taking the square root of the average squared residual, using divisor <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>,</mo><msub><mi>A</mi><mi>n</mi></msub><mo>,</mo><mi>Z</mi></mrow></semantics></math>",
     "In Slutsky’s theorem use <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><mo>=</mo><mn>1</mn><mi>/</mi><msub><mi>S</mi><mi>n</mi></msub></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>B</mi><mi>n</mi></msub><mo>=</mo><mn>0</mn></mrow></semantics></math>. The limit in distribution of the numerator is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Z</mi><mo>∼</mo><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>."
    ]
   ]
  },
  "delta": {
   "terms": [
    "delta",
    "estimator",
    "root",
    "asymptotic",
    "normal",
    "derivative",
    "variance",
    "mapping",
    "consistency",
    "slutsky"
   ],
   "symbols": [
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>θ</mi><mo>,</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo>,</mo><msub><mi>X</mi><mi>n</mi></msub></mrow></semantics></math>",
     "The parameter, its estimate and the scaled error <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo>−</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>A</mi><mi>n</mi></msub></semantics></math>",
     "The slope <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msubsup><mi>θ</mi><mi>n</mi><mo>*</mo></msubsup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> plays the role of the multiplier in Slutsky’s theorem."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Z</mi><mo>,</mo><msubsup><mi>σ</mi><mi>θ</mi><mn>2</mn></msubsup></mrow></semantics></math>",
     "The limiting normal variable and its variance."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mo>,</mo><mi>g</mi><mi>′</mi><mo>,</mo><msubsup><mi>θ</mi><mi>n</mi><mo>*</mo></msubsup></mrow></semantics></math>",
     "The transformation, its derivative and a point between the estimate and the true parameter."
    ]
   ]
  },
  "strong-law": {
   "terms": [
    "slln",
    "wlln",
    "iid",
    "as",
    "moment",
    "lr",
    "bc",
    "indicator",
    "mct",
    "cesaro",
    "truncation"
   ],
   "symbols": [
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>i</mi></msub><mo>,</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>,</mo><mi>μ</mi><mo>,</mo><mi>c</mi></mrow></semantics></math>",
     "Observation <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>i</mi></semantics></math>, average up to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>, population mean when defined and a candidate finite constant limit. The proof identifies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math> with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>X</mi><mi>i</mi><mo>+</mo></msubsup><mo>,</mo><msubsup><mi>X</mi><mi>i</mi><mo>−</mo></msubsup></mrow></semantics></math>",
     "These record respectively the positive part and the magnitude of the negative part. For a value of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mn>3</mn></mrow></semantics></math> they are 0 and 3. Subtract them to recover the original value."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>i</mi></msub><mo>,</mo><msub><mover><mi>Y</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></mrow></semantics></math>",
     "In the nonnegative case, keep <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>i</mi></msub></semantics></math> if it is at most <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>i</mi></semantics></math> and replace it by zero otherwise. Average these truncated observations to get <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>Y</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>A</mi><mi>n</mi></msub></semantics></math>",
     "The event <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>n</mi></mrow></semantics></math> describes a large jump in the necessity proof."
    ]
   ]
  },
  "subsequences": {
   "terms": [
    "slln",
    "iid",
    "sequence",
    "floor",
    "indicator",
    "sample",
    "variance",
    "markov",
    "bc",
    "cesaro",
    "limsup",
    "squeeze",
    "truncation"
   ],
   "symbols": [
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>i</mi></msub><mo>,</mo><msub><mi>Y</mi><mi>i</mi></msub><mo>,</mo><mi>μ</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>i</mi></msub></semantics></math> is a nonnegative observation with finite mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math>. The truncated <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Y</mi><mi>i</mi></msub></semantics></math> equals <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>i</mi></msub></semantics></math> up to cutoff <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>i</mi></semantics></math> and zero beyond it."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>α</mi><mo>,</mo><mi>k</mi><mo>,</mo><msub><mi>β</mi><mi>k</mi></msub></mrow></semantics></math>",
     "Choose a fixed growth factor <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>α</mi><mo>&gt;</mo><mn>1</mn></mrow></semantics></math>. The index <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> counts checkpoints and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>β</mi><mi>k</mi></msub><mo>=</mo><mo stretchy=\"false\" form=\"prefix\">⌊</mo><msup><mi>α</mi><mi>k</mi></msup><mo stretchy=\"false\" form=\"postfix\">⌋</mo></mrow></semantics></math> gives the sample size at checkpoint <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>Y</mi><mo accent=\"true\">‾</mo></mover><msub><mi>β</mi><mi>k</mi></msub></msub><mo>,</mo><mi>ε</mi></mrow></semantics></math>",
     "Average the first <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>β</mi><mi>k</mi></msub></semantics></math> truncated observations. Epsilon is the allowed distance between that average and its expectation."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>,</mo><mi>K</mi></mrow></semantics></math>",
     "Temporarily freeze a possible observation at value <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>K</mi></semantics></math> is the first checkpoint index whose cutoff reaches <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>. All later checkpoints also include it."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>,</mo><mi>j</mi><mo>,</mo><msub><mi>α</mi><mi>j</mi></msub></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> can lie between checkpoints. In the last step <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>j</mi></semantics></math> chooses growth factors <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>+</mo><mn>1</mn><mi>/</mi><mi>j</mi></mrow></semantics></math> approaching one, so only countably many probability-one events are needed."
    ]
   ]
  },
  "likelihood": {
   "terms": [
    "mle",
    "estimator",
    "score",
    "asymptotic",
    "consistency",
    "iid",
    "density",
    "mass",
    "slln",
    "derivative",
    "normal",
    "slutsky"
   ],
   "symbols": [
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>i</mi></msub><mo>,</mo><msub><mi>x</mi><mi>i</mi></msub><mo>,</mo><mi>X</mi><mo>,</mo><mi>x</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>i</mi></msub></semantics></math> is the random observation before seeing it. Lowercase <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>x</mi><mi>i</mi></msub></semantics></math> is its measured value. The full random sample is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> and the observed sample is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>f</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>,</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "The mass or density at the observed value <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>x</mi><mi>i</mi></msub></semantics></math> under the candidate <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℒ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo>∣</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>,</mo><mi>L</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo>∣</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "The likelihood is the product of the individual masses or densities. The log likelihood is its natural logarithm."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>θ</mi><mn>0</mn></msub><mo>,</mo><mi>θ</mi><mo>,</mo><mi>Θ</mi><mo>,</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub></mrow></semantics></math>",
     "The true value, a candidate value, the allowed parameter set and the maximizing estimate."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>L</mi><mn>1</mn></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo>∣</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>,</mo><msub><mi>I</mi><msub><mi>θ</mi><mn>0</mn></msub></msub></mrow></semantics></math>",
     "The derivative of the log likelihood and the Fisher information per observation at the true parameter."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>𝔼</mi><msub><mi>θ</mi><mn>0</mn></msub></msub></semantics></math>",
     "Expectation computed under the true distribution."
    ]
   ]
  }
 },
 [
  [
   "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>X</mi></mrow></semantics></math>",
   "Convergence in probability. For each <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mn>0</mn></mrow></semantics></math>."
  ],
  [
   "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mrow><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">.</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">.</mi></mrow></mover><mi>X</mi></mrow></semantics></math>",
   "Almost sure convergence. The values <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ω</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> approach <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ω</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> for almost every outcome <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ω</mi></semantics></math>."
  ],
  [
   "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><msub><mi>L</mi><mi>r</mi></msub></mover><mi>X</mi></mrow></semantics></math>",
   "Convergence in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>L</mi><mi>r</mi></msub></semantics></math>. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>,</mo><mi>X</mi><mo>∈</mo><msub><mi>L</mi><mi>r</mi></msub></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>→</mo><mn>0</mn></mrow></semantics></math>."
  ],
  [
   "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>D</mi></mover><mi>X</mi></mrow></semantics></math>",
   "Convergence in distribution. Check <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> at every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>∈</mo><msub><mi>C</mi><mi>X</mi></msub></mrow></semantics></math>, the continuity points of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>F</mi><mi>X</mi></msub></semantics></math>."
  ]
 ]
];
