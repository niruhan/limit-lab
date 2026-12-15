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

const [notes,checks,recalls,corrections,terms,guides,paper]=[
 [
  {
   "intro": "A <button type=\"button\" class=\"term\" data-term=\"variable\" aria-haspopup=\"dialog\">random variable</button> turns an outcome into a number. A characteristic function (CF) turns that number into a point on a circle, then averages the points using their probabilities.",
   "concept": "A distribution on a circle",
   "rule": "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> be a real-valued observation. Choose a real frequency <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> and write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>i</mi></semantics></math> for the imaginary unit, so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>i</mi><mn>2</mn></msup><mo>=</mo><mo>−</mo><mn>1</mn></mrow></semantics></math>. The symbol <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>𝔼</mi></semantics></math> means <button type=\"button\" class=\"term\" data-term=\"mean\" aria-haspopup=\"dialog\">expectation</button>, a probability-weighted average. The <button type=\"button\" class=\"term\" data-term=\"cf\" aria-haspopup=\"dialog\">characteristic function</button> is <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>.</mi></mrow></semantics></math></span> For an observed value <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>, <button type=\"button\" class=\"term\" data-term=\"complex\" aria-haspopup=\"dialog\">Euler’s identity</button> gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>x</mi></mrow></msup><mo>=</mo><mo>cos</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mi>i</mi><mo>sin</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Plot the cosine horizontally and the sine vertically. The angle is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mi>x</mi></mrow></semantics></math> in radians. Every point has distance 1 from the origin, so the average exists even if <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> has no finite mean. Two random variables have the same distribution exactly when their CFs agree for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>.",
   "lab": "Why are there two points?",
   "prompt": "Read <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>∼</mo><mrow><mi mathvariant=\"normal\">B</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">l</mi><mi mathvariant=\"normal\">l</mi><mi mathvariant=\"normal\">i</mi></mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>p</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> as “<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> is one <button type=\"button\" class=\"term\" data-term=\"bernoulli\" aria-haspopup=\"dialog\">Bernoulli trial</button> with success probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>p</mi></semantics></math>.” A success gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mn>1</mn></mrow></semantics></math> with probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>p</mi></semantics></math>. A failure gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mn>0</mn></mrow></semantics></math> with probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>−</mo><mi>p</mi></mrow></semantics></math>. Substitute each value into <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup></semantics></math> to see where it lands.",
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
   "combine": "The first point stays at 1. The second rotates as <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> changes. When <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> is a multiple of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mi>π</mi></mrow></semantics></math>, the two points coincide. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>p</mi><mo>=</mo><mn>0</mn></mrow></semantics></math> or <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>p</mi><mo>=</mo><mn>1</mn></mrow></semantics></math>, only one row has positive probability. Multiply each point by its probability, then add. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo>−</mo><mi>p</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>⋅</mo><mn>1</mn><mo>+</mo><mi>p</mi><mspace width=\"0.167em\"></mspace><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi></mrow></msup><mi>.</mi></mrow></semantics></math></span> Try <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>=</mo><mi>π</mi></mrow></semantics></math>. The second point becomes <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mn>1</mn></mrow></semantics></math>. What value of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>p</mi></semantics></math> makes the two contributions cancel?",
   "cf": {
    "title": "Three facts about every characteristic function",
    "intro": "Think of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> as a single point, the probability-weighted average of the points <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>x</mi></mrow></msup></semantics></math>. Each of those points is on the unit circle. Where can their average be?These checks will help us recognize impossible candidates in <a class=\"lesson-ref-link\" href=\"#lesson/levy\">Lesson 3</a> and locate the starting point for the slope in <a class=\"lesson-ref-link\" href=\"#lesson/moments\">Lesson 2</a>. ",
    "facts": [
     [
      "At zero frequency, every point lands at 1",
      "Set <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>=</mo><mn>0</mn></mrow></semantics></math> and let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> take any value <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>. The angle <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mi>x</mi></mrow></semantics></math> is always zero, so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>e</mi><mrow><mi>i</mi><mo>⋅</mo><mn>0</mn><mo>⋅</mo><mi>x</mi></mrow></msup><mo>=</mo><msup><mi>e</mi><mn>0</mn></msup><mo>=</mo><mn>1</mn></mrow></semantics></math>. Averaging a collection of ones gives one. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>=</mo><mn>1</mn><mi>.</mi></mrow></semantics></math></span> The zero in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> is the frequency. We have made no assumption that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mn>0</mn></mrow></semantics></math>."
     ],
     [
      "The average stays inside or on the circle",
      "The vertical bars give the <button type=\"button\" class=\"term\" data-term=\"modulus\" aria-haspopup=\"dialog\">modulus</button>, meaning distance from the origin. A complex number <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>z</mi><mo>=</mo><mi>a</mi><mo>+</mo><mi>i</mi><mi>b</mi></mrow></semantics></math> is the point <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>a</mi><mo>,</mo><mi>b</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></semantics></math>, so Pythagoras gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>z</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>=</mo><msqrt><mrow><msup><mi>a</mi><mn>2</mn></msup><mo>+</mo><msup><mi>b</mi><mn>2</mn></msup></mrow></msqrt></mrow></semantics></math>. Every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>x</mi></mrow></msup></semantics></math> has distance 1. When points pull in different directions, their average can be closer to zero. The triangle inequality says the distance of the average is at most the average of the distances. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>=</mo><mn>1</mn><mi>.</mi></mrow></semantics></math></span> For example, the midpoint of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>1</mn></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mn>1</mn></mrow></semantics></math> is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>0</mn></semantics></math>. Both points have distance 1, but their average has distance 0."
     ],
     [
      "Changing the sign of t reflects the average",
      "An overbar means <button type=\"button\" class=\"term\" data-term=\"modulus\" aria-haspopup=\"dialog\">complex conjugate</button>. Keep the horizontal coordinate and flip the vertical one, so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mover><mrow><mi>a</mi><mo>+</mo><mi>i</mi><mi>b</mi></mrow><mo class=\"wide-bar\" accent=\"true\">¯</mo></mover><mo>=</mo><mi>a</mi><mo>−</mo><mi>i</mi><mi>b</mi></mrow></semantics></math>. This reflects the point across the real axis. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>e</mi><mrow><mo>−</mo><mi>i</mi><mi>t</mi><mi>x</mi></mrow></msup><mo>=</mo><mo>cos</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><mi>i</mi><mo>sin</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> Compared with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>x</mi></mrow></msup></semantics></math>, the cosine stays the same and the sine changes sign. Every point reflects. Its probability stays the same, so the weighted average reflects too. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mo>−</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>e</mi><mrow><mo>−</mo><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>=</mo><mover><mrow><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow><mo class=\"wide-bar\" accent=\"true\">¯</mo></mover><mi>.</mi></mrow></semantics></math></span> The reflected point has the same distance from zero. Only its imaginary part changes sign."
     ]
    ],
    "example": "Take <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>∼</mo><mrow><mi mathvariant=\"normal\">B</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">l</mi><mi mathvariant=\"normal\">l</mi><mi mathvariant=\"normal\">i</mi></mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><mn>2</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. The outcomes 0 and 1 are equally likely, so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> is the midpoint of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>1</mn></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi></mrow></msup></semantics></math>. Switch between <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>π</mi><mi>/</mi><mn>2</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mi>π</mi><mi>/</mi><mn>2</mn></mrow></semantics></math> to see the reflection.",
    "turns": [
     [
      0,
      "0",
      "Both outcomes land at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>1</mn></semantics></math>. Their midpoint is also <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>1</mn></semantics></math>. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mfrac><mrow><mn>1</mn><mo>+</mo><mn>1</mn></mrow><mn>2</mn></mfrac><mo>=</mo><mn>1</mn><mi>.</mi></mrow></semantics></math></span> The distance from zero is exactly 1."
     ],
     [
      1,
      "π/2",
      "A quarter turn takes <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>1</mn></semantics></math> to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>i</mi></semantics></math>. The midpoint is halfway right and halfway up. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>π</mi><mi>/</mi><mn>2</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mfrac><mrow><mn>1</mn><mo>+</mo><mi>i</mi></mrow><mn>2</mn></mfrac><mi>.</mi></mrow></semantics></math></span> Its distance is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mrow><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><mn>2</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup><mo>+</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><mn>2</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup></mrow></msqrt><mo>=</mo><mn>1</mn><mi>/</mi><msqrt><mn>2</mn></msqrt></mrow></semantics></math>, about <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>0.707</mn></semantics></math>."
     ],
     [
      -1,
      "−π/2",
      "A clockwise quarter turn gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mi>i</mi></mrow></semantics></math>. The midpoint is halfway right and halfway down. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mo>−</mo><mi>π</mi><mi>/</mi><mn>2</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mfrac><mrow><mn>1</mn><mo>−</mo><mi>i</mi></mrow><mn>2</mn></mfrac><mi>.</mi></mrow></semantics></math></span> This is the conjugate of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo>+</mo><mi>i</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mn>2</mn></mrow></semantics></math>. The distance is still <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msqrt><mn>2</mn></msqrt></mrow></semantics></math>, about <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>0.707</mn></semantics></math>."
     ],
     [
      2,
      "π",
      "A half turn gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mn>1</mn></mrow></semantics></math>. The two points have equal weights and cancel. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>π</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mfrac><mrow><mn>1</mn><mo>+</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow><mn>2</mn></mfrac><mo>=</mo><mn>0</mn><mi>.</mi></mrow></semantics></math></span> The midpoint is the origin. This is why the bound allows distances strictly below 1."
     ]
    ]
   },
   "more": [
    [
     "The rules for sums",
     "We need the CF of a whole average in <a class=\"lesson-ref-link\" href=\"#lesson/weak-law\">Lesson 4</a>. First see what happens to a single draw when we shift, scale or add it to an independent draw. Adding a fixed number <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>a</mi></semantics></math> rotates the average by angle <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mi>t</mi></mrow></semantics></math>. Multiplying <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> by a fixed number <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>b</mi></semantics></math> replaces <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>b</mi><mi>t</mi></mrow></semantics></math>. For a second variable <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Y</mi></semantics></math>, <button type=\"button\" class=\"term\" data-term=\"iid\" aria-haspopup=\"dialog\">independence</button> lets us multiply the two CFs. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mrow><mi>a</mi><mo>+</mo><mi>b</mi><mi>X</mi></mrow></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>a</mi><mi>t</mi></mrow></msup><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>b</mi><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math></span> <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mrow><mi>X</mi><mo>+</mo><mi>Y</mi></mrow></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><msub><mi>φ</mi><mi>Y</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math></span> For independent variables the expectation of the product factors. If the variables also have the same law, every factor is identical. This is why <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> observations lead to an <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>th power."
    ],
    [
     "Recognize the limit",
     "Write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo>≤</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> for the <button type=\"button\" class=\"term\" data-term=\"cdf\" aria-haspopup=\"dialog\">cumulative distribution function</button> (CDF). The integral <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>∫</mo><mi>ℝ</mi></msub><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>x</mi></mrow></msup><mspace width=\"0.167em\"></mspace><mi>d</mi><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> averages the same points over the whole law of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math>. This is its Fourier transform. For a constant <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math>, “a.s.” means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mi>c</mi></mrow></semantics></math> with probability one. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mi>c</mi><mrow><mspace width=\"0.333em\"></mspace><mtext mathvariant=\"normal\"> a.s.</mtext></mrow><mspace width=\"1.0em\"></mspace><mo>⇒</mo><mspace width=\"1.0em\"></mspace><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>c</mi><mi>t</mi></mrow></msup></mrow></semantics></math></span> For a <button type=\"button\" class=\"term\" data-term=\"normal\" aria-haspopup=\"dialog\">normal distribution</button>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math> is the mean and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>σ</mi><mn>2</mn></msup></semantics></math> is the variance. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>∼</mo><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>μ</mi><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mspace width=\"1.0em\"></mspace><mo>⇒</mo><mspace width=\"1.0em\"></mspace><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>μ</mi><mi>t</mi><mo>−</mo><msup><mi>σ</mi><mn>2</mn></msup><msup><mi>t</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></msup></mrow></semantics></math></span>"
    ],
    [
     "Three conditions from Bochner’s theorem",
     "<button type=\"button\" class=\"term\" data-term=\"bochner\" aria-haspopup=\"dialog\">Bochner’s theorem</button> says a function on the real line is a CF exactly when it equals 1 at zero, is continuous at zero and is positive definite. In fact, every CF is uniformly continuous. Positive definiteness means that for every finite choice of real <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>t</mi><mi>j</mi></msub></semantics></math> and complex <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>z</mi><mi>j</mi></msub></semantics></math>, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><munder><mo>∑</mo><mrow><mi>j</mi><mo>,</mo><mi>k</mi></mrow></munder><msub><mi>z</mi><mi>j</mi></msub><mover><msub><mi>z</mi><mi>k</mi></msub><mo class=\"wide-bar\" accent=\"true\">¯</mo></mover><mi>φ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>t</mi><mi>j</mi></msub><mo>−</mo><msub><mi>t</mi><mi>k</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≥</mo><mn>0</mn><mi>.</mi></mrow></semantics></math></span> To see why, insert the expectation and collect the conjugates. The sum becomes <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mo>∑</mo><mi>j</mi></msub><msub><mi>z</mi><mi>j</mi></msub><msup><mi>e</mi><mrow><mi>i</mi><msub><mi>t</mi><mi>j</mi></msub><mi>X</mi></mrow></msup><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mn>2</mn></msup></mrow></semantics></math>, which is nonnegative."
    ],
    [
     "When an MGF is enough",
     "The <button type=\"button\" class=\"term\" data-term=\"mgf\" aria-haspopup=\"dialog\">moment generating function</button> (MGF) is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>M</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>e</mi><mrow><mi>t</mi><mi>X</mi></mrow></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>. If finite in an open interval around zero, it determines the law and gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>M</mi><mi>X</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>k</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></msubsup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>X</mi><mi>k</mi></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>. Independence also gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>M</mi><mrow><mi>X</mi><mo>+</mo><mi>Y</mi></mrow></msub><mo>=</mo><msub><mi>M</mi><mi>X</mi></msub><msub><mi>M</mi><mi>Y</mi></msub></mrow></semantics></math> where finite. A <button type=\"button\" class=\"term\" data-term=\"student\" aria-haspopup=\"dialog\">Student t</button> variable has a CF but its MGF diverges for every nonzero real argument."
    ]
   ],
   "proof": "Prove uniform continuity",
   "steps": [
    [
     "Factor the difference",
     "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>h</mi></semantics></math> be a small change in frequency. <button type=\"button\" class=\"term\" data-term=\"continuous\" aria-haspopup=\"dialog\">Uniform continuity</button> asks whether the resulting change in the CF is small for every starting <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> at once. Subtract the averages, then use <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>e</mi><mrow><mi>i</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo>+</mo><mi>h</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>X</mi></mrow></msup><mo>=</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup><msup><mi>e</mi><mrow><mi>i</mi><mi>h</mi><mi>X</mi></mrow></msup></mrow></semantics></math>. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo>+</mo><mi>h</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>h</mi><mi>X</mi></mrow></msup><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Remove the dependence on t",
     "The distance of an average from zero is at most the average distance. Apply <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>𝔼</mi><mi>Z</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>Z</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></mrow></semantics></math> to the expression inside the expectation and use <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>=</mo><mn>1</mn></mrow></semantics></math>. The <button type=\"button\" class=\"term\" data-term=\"sup\" aria-haspopup=\"dialog\">supremum</button> takes the worst case over <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><munder><mo>sup</mo><mi>t</mi></munder><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo>+</mo><mi>h</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>h</mi><mi>X</mi></mrow></msup><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Apply dominated convergence",
     "The integrand tends to zero for each value of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> as <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>h</mi><mo>→</mo><mn>0</mn></mrow></semantics></math>, and its magnitude is at most 2. <button type=\"button\" class=\"term\" data-term=\"dct\" aria-haspopup=\"dialog\">Dominated convergence</button> sends the bound to zero for all <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> at once. No moment assumption is needed."
    ]
   ],
   "trap": "For real <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>u</mi></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>u</mi></mrow></msup><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></mrow></semantics></math>. The version <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msup><mi>e</mi><mi>z</mi></msup><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>z</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></mrow></semantics></math> fails for general complex <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>z</mi></semantics></math>. Try <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>z</mi><mo>=</mo><mn>1</mn></mrow></semantics></math>.",
   "context": {
    "goal": "Show that a small change <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>h</mi></semantics></math> in frequency moves <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> only a little, with the same upper bound on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>h</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></semantics></math> working for every starting frequency <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>.",
    "why": "A distribution can have no mean at all. Can its characteristic function still be free of jumps? Uniform continuity gives that guarantee without requiring any moments.",
    "idea": "Rotating a point does not change its distance from zero. Factor out the rotation that depends on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> and bound the remaining displacement by the diameter of the circle.",
    "connections": "<a class=\"lesson-ref-link\" href=\"#lesson/levy\">Lesson 3</a> uses continuity at zero to reject an impossible limit. <a class=\"lesson-ref-link\" href=\"#lesson/moments\">Lesson 2</a> asks a stronger question about slopes, where the size of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> matters."
   },
   "start": {
    "hook": "How could you recognize a distribution without listing all its possible values? Imagine running a test on every output of a randomized program and keeping the average result.",
    "example": "Suppose a request succeeds 1 time in 4 on average. Encode success as <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mn>1</mn></mrow></semantics></math> and failure as <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mn>0</mn></mrow></semantics></math>. Choose an angle <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> and turn an arrow by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mi>X</mi></mrow></semantics></math> radians from the right. Take <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>=</mo><mi>π</mi></mrow></semantics></math>, a half turn. A failure leaves the arrow pointing right at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>+</mo><mn>1</mn></mrow></semantics></math>. A success sends it left to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mn>1</mn></mrow></semantics></math>. The average position is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mfrac displaystyle=\"false\"><mn>3</mn><mn>4</mn></mfrac><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mfrac displaystyle=\"false\"><mn>1</mn><mn>4</mn></mfrac><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mfrac displaystyle=\"false\"><mn>1</mn><mn>2</mn></mfrac></mrow></semantics></math>.",
    "question": "Where does the average land for an even split?",
    "answer": "At zero. The arrows point in opposite directions with equal weights. Changing <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> gives a new test. Together the answers for all real <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> determine the entire distribution.",
    "read": "Read <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup></semantics></math> as the coordinates of one arrow and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>𝔼</mi></semantics></math> as a weighted average over possible outputs. The horizontal coordinate is the cosine and the vertical coordinate is the sine. The frequency <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> is a setting you choose. The observation <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> is random."
   }
  },
  {
   "intro": "For a normalized sum, the characteristic function is evaluated closer and closer to zero. The first two derivatives tell you which terms survive.",
   "concept": "Read off the moments",
   "rule": "The kth <button type=\"button\" class=\"term\" data-term=\"moment\" aria-haspopup=\"dialog\">absolute moment</button> averages <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>k</mi></msup></semantics></math>. For an integer <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>k</mi><mo>≥</mo><mn>1</mn></mrow></semantics></math>, a finite absolute moment lets us take <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> derivatives of the CF with respect to frequency <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> inside the expectation. Each derivative of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup></semantics></math> contributes one factor <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>i</mi><mi>X</mi></mrow></semantics></math>. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>φ</mi><mi>X</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>k</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></msubsup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>i</mi><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>k</mi></msup><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>.</mi></mrow></semantics></math></span> At zero the exponential becomes 1. The table assumes the corresponding absolute moment is finite for each derivative. Here <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>i</mi><mn>2</mn></msup><mo>=</mo><mo>−</mo><mn>1</mn></mrow></semantics></math>.",
   "momentRows": [
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn></mrow></semantics></math>",
     "Total probability"
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>i</mi><mi>μ</mi></mrow></semantics></math>",
     "Mean times the imaginary unit"
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mi>″</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mo>−</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>X</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>",
     "Negative of the raw second moment"
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>φ</mi><mi>X</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>k</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></msubsup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>i</mi><mi>k</mi></msup><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>X</mi><mi>k</mi></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>",
     "The <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math>th raw moment times <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>i</mi><mi>k</mi></msup></semantics></math>"
    ]
   ],
   "lab": "Zoom in near the origin",
   "prompt": "A <button type=\"button\" class=\"term\" data-term=\"sign\" aria-haspopup=\"dialog\">fair sign</button> <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mn>1</mn></mrow></semantics></math> or <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>1</mn></semantics></math>, each with probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mn>2</mn></mrow></semantics></math>. At frequency <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>u</mi></semantics></math> these outcomes give opposite imaginary parts. Their average is real. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mfrac displaystyle=\"false\"><mn>1</mn><mn>2</mn></mfrac><msup><mi>e</mi><mrow><mo>−</mo><mi>i</mi><mi>u</mi></mrow></msup><mo>+</mo><mfrac displaystyle=\"false\"><mn>1</mn><mn>2</mn></mfrac><msup><mi>e</mi><mrow><mi>i</mi><mi>u</mi></mrow></msup><mo>=</mo><mo>cos</mo><mi>u</mi><mi>.</mi></mrow></semantics></math></span> For a sum of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> such draws divided by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mi>n</mi></msqrt></semantics></math>, each draw sees frequency <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>u</mi><mo>=</mo><mi>t</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math>. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>=</mo><mn>3</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>=</mo><mn>9</mn></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>u</mi><mo>=</mo><mn>1</mn></mrow></semantics></math>. Increase <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> to see why the <button type=\"button\" class=\"term\" data-term=\"derivative\" aria-haspopup=\"dialog\">Taylor approximation</button> <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>−</mo><msup><mi>u</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></semantics></math> improves.",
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
     "For a scale <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>a</mi><mi>n</mi></msub></semantics></math> that is eventually nonzero, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>b</mi><mi>n</mi></msub><mo>=</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>a</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>b</mi><mi>n</mi></msub><mi>/</mi><msub><mi>a</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>→</mo><mn>0</mn></mrow></semantics></math>. With <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>b</mi><mi>n</mi></msub><mo>=</mo><mi>O</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>a</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> the ratio need only stay bounded. For example, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msup><mi>n</mi><mn>2</mn></msup><mo>=</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, while <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mi>/</mi><mi>n</mi><mo>=</mo><mi>O</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and has ratio 2. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>1</mn><mo>+</mo><mi>z</mi><mi>/</mi><mi>n</mi><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>n</mi></msup><mo>→</mo><msup><mi>e</mi><mi>z</mi></msup><mi>.</mi></mrow></semantics></math></span> A term <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mi>/</mi><mi>n</mi></mrow></semantics></math> inside the brackets would change the answer to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>z</mi><mo>+</mo><mn>2</mn></mrow></msup></semantics></math>."
    ]
   ],
   "proof": "Justify the first derivative",
   "warmup": [
    "Start with a coin toss",
    "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> be <button type=\"button\" class=\"term\" data-term=\"bernoulli\" aria-haspopup=\"dialog\">Bernoulli</button> with success probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>p</mi></semantics></math>. A failure gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mn>0</mn></mrow></semantics></math> with probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>−</mo><mi>p</mi></mrow></semantics></math>, so the point <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup></semantics></math> stays at 1. A success gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mn>1</mn></mrow></semantics></math> with probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>p</mi></semantics></math>, so its point is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi></mrow></msup></semantics></math>. The mean is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>⋅</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo>−</mo><mi>p</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mn>1</mn><mo>⋅</mo><mi>p</mi><mo>=</mo><mi>p</mi></mrow></semantics></math>. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo>−</mo><mi>p</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mi>p</mi><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi></mrow></msup><mi>.</mi></mrow></semantics></math></span> Differentiate the two terms with respect to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>. The constant vanishes and the rotating point contributes <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>i</mi><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi></mrow></msup></mrow></semantics></math> with weight <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>p</mi></semantics></math>. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>i</mi><mi>p</mi><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi></mrow></msup><mo>,</mo><mspace width=\"2.0em\"></mspace><msub><mi>φ</mi><mi>X</mi></msub><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>i</mi><mi>p</mi><mi>.</mi></mrow></semantics></math></span> So the mean is the initial slope divided by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>i</mi></semantics></math>. For a general distribution the average may involve infinitely many terms or an integral. Can we still differentiate inside it?"
   ],
   "steps": [
    [
     "Start from the definition of a derivative",
     "Fix a real frequency <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>. Change it by a nonzero real amount <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>h</mi></semantics></math>. The derivative is the limit as <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>h</mi><mo>→</mo><mn>0</mn></mrow></semantics></math> of the change in the CF per unit of frequency. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Q</mi><mi>h</mi></msub><mo>=</mo><mfrac><mrow><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo>+</mo><mi>h</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow><mi>h</mi></mfrac><mi>.</mi></mrow></semantics></math></span> Our task is to find that limit using only <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>."
    ],
    [
     "Put both terms inside one average",
     "Substitute <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math> and use linearity of expectation. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Q</mi><mi>h</mi></msub><mo>=</mo><mi>𝔼</mi><mspace width=\"-0.167em\"></mspace><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mfrac><mrow><msup><mi>e</mi><mrow><mi>i</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo>+</mo><mi>h</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>X</mi></mrow></msup><mo>−</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup></mrow><mi>h</mi></mfrac><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>.</mi></mrow></semantics></math></span> Since <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>e</mi><mrow><mi>i</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo>+</mo><mi>h</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>X</mi></mrow></msup><mo>=</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup><msup><mi>e</mi><mrow><mi>i</mi><mi>h</mi><mi>X</mi></mrow></msup></mrow></semantics></math>, both terms contain <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup></semantics></math>. Factoring it out of the numerator gives <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Q</mi><mi>h</mi></msub><mo>=</mo><mi>𝔼</mi><mspace width=\"-0.167em\"></mspace><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup><mfrac><mrow><msup><mi>e</mi><mrow><mi>i</mi><mi>h</mi><mi>X</mi></mrow></msup><mo>−</mo><mn>1</mn></mrow><mi>h</mi></mfrac><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>.</mi></mrow></semantics></math></span> So far we have only rearranged an average at a fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>h</mi></semantics></math>."
    ],
    [
     "Find the limit for one possible observation",
     "Hold <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mi>x</mi></mrow></semantics></math> fixed. The fraction below is the difference quotient of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>s</mi><mo>↦</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>s</mi><mi>x</mi></mrow></msup></mrow></semantics></math> at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>s</mi><mo>=</mo><mn>0</mn></mrow></semantics></math>. The chain rule gives its limit <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>i</mi><mi>x</mi></mrow></semantics></math>. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>x</mi></mrow></msup><mfrac><mrow><msup><mi>e</mi><mrow><mi>i</mi><mi>h</mi><mi>x</mi></mrow></msup><mo>−</mo><mn>1</mn></mrow><mi>h</mi></mfrac><mo>→</mo><mi>i</mi><mi>x</mi><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>x</mi></mrow></msup><mi>.</mi></mrow></semantics></math></span> This tells us what happens for each <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>. We still need to show that the averages converge too."
    ],
    [
     "Control even the largest observations",
     "For a real angle <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>u</mi></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>u</mi></mrow></msup><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></semantics></math> is the straight distance between two points on the unit circle. The arc you travel has length <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></semantics></math>, so the straight distance is at most <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></semantics></math>. Take <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>u</mi><mo>=</mo><mi>h</mi><mi>X</mi></mrow></semantics></math> and use <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>=</mo><mn>1</mn></mrow></semantics></math>. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup><mfrac><mrow><msup><mi>e</mi><mrow><mi>i</mi><mi>h</mi><mi>X</mi></mrow></msup><mo>−</mo><mn>1</mn></mrow><mi>h</mi></mfrac><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mfrac><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>h</mi><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>h</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></mfrac><mo>=</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>.</mi></mrow></semantics></math></span> The same bound works for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>h</mi><mo>≠</mo><mn>0</mn></mrow></semantics></math>. This is exactly where we need <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>."
    ],
    [
     "Take the limit inside the expectation",
     "We have a limit for each observation and one integrable bound. <button type=\"button\" class=\"term\" data-term=\"dct\" aria-haspopup=\"dialog\">Dominated convergence</button> now allows us to average those limits. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><munder><mo>lim</mo><mrow><mi>h</mi><mo>→</mo><mn>0</mn></mrow></munder><msub><mi>Q</mi><mi>h</mi></msub><mo>=</mo><mi>i</mi><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>X</mi><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>.</mi></mrow></semantics></math></span> At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>=</mo><mn>0</mn></mrow></semantics></math> every exponential is 1. We recover the mean just as we did for the coin. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>i</mi><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>=</mo><mi>i</mi><mi>μ</mi><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Turn the slope into a local approximation",
     "The CF starts at 1 with slope <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>i</mi><mi>μ</mi></mrow></semantics></math>. Call the error in its linear approximation <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. By the definition of the derivative, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mfrac><mrow><mi>r</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow><mi>u</mi></mfrac><mo>=</mo><mfrac><mrow><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><mn>1</mn></mrow><mi>u</mi></mfrac><mo>−</mo><mi>i</mi><mi>μ</mi><mo>→</mo><mn>0</mn><mi>.</mi></mrow></semantics></math></span> That is what <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> means. We have proved <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn><mo>+</mo><mi>i</mi><mi>μ</mi><mi>u</mi><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Use the result for a sample mean",
     "For <button type=\"button\" class=\"term\" data-term=\"iid\" aria-haspopup=\"dialog\">independent, identically distributed</button> copies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mn>1</mn></msub><mo>,</mo><mi>…</mi><mo>,</mo><msub><mi>X</mi><mi>n</mi></msub></mrow></semantics></math> of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math>, let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>=</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo>+</mo><mi>⋯</mi><mo>+</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mi>n</mi></mrow></semantics></math>. Each observation is divided by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>, so its frequency is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mi>/</mi><mi>n</mi></mrow></semantics></math>. Independence multiplies the <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> factors. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>n</mi></msup><mi>.</mi></mrow></semantics></math></span> For fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mspace width=\"0.167em\"></mspace><mi>r</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mn>0</mn></mrow></semantics></math>. The error vanishes even after combining all <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> contributions, while the linear term survives. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>1</mn><mo>+</mo><mi>i</mi><mi>μ</mi><mi>t</mi><mi>/</mi><mi>n</mi><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>n</mi></msup><mo>→</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>μ</mi><mi>t</mi></mrow></msup><mi>.</mi></mrow></semantics></math></span> This is the CF of the constant <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math>. <button type=\"button\" class=\"term\" data-term=\"levy\" aria-haspopup=\"dialog\">Lévy’s theorem</button> from <a class=\"lesson-ref-link\" href=\"#lesson/levy\">Lesson 3</a> gives convergence in distribution. Since the limit is constant, we also have convergence in probability. That is the <button type=\"button\" class=\"term\" data-term=\"wlln\" aria-haspopup=\"dialog\">weak law</button> in <a class=\"lesson-ref-link\" href=\"#lesson/weak-law\">Lesson 4</a>. In <a class=\"lesson-ref-link\" href=\"#lesson/clt\">Lesson 6</a>, centering removes the linear term, so the second derivative determines the limit instead."
    ]
   ],
   "trap": "The second derivative contains the raw second moment <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>X</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>=</mo><msup><mi>σ</mi><mn>2</mn></msup><mo>+</mo><msup><mi>μ</mi><mn>2</mn></msup></mrow></semantics></math>. You may replace it by the variance only after centering.",
   "context": {
    "goal": "Assume <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>. Prove that the slope of the characteristic function at zero is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>i</mi><mi>μ</mi></mrow></semantics></math>, where <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>.",
    "why": "Every characteristic function equals 1 at zero, whatever the mean. As <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> increases from zero, the point for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math> starts moving vertically at rate <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>. If we can average those rates, the vertical component of the slope tells us the mean.",
    "idea": "Differentiating an expectation means moving a limit through an average. That exchange needs a reason. We will bound the size of the difference quotient inside the expectation by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></semantics></math> and use <button type=\"button\" class=\"term\" data-term=\"dct\" aria-haspopup=\"dialog\">dominated convergence</button>.",
    "connections": "<a class=\"lesson-ref-link\" href=\"#lesson/characteristic-functions\">Lesson 1</a> gives the circle picture. <a class=\"lesson-ref-link\" href=\"#lesson/weak-law\">Lesson 4</a> uses the linear term near zero for the sample mean. <a class=\"lesson-ref-link\" href=\"#lesson/clt\">Lesson 6</a> centers the observations, so the quadratic term takes over."
   },
   "start": {
    "hook": "All characteristic functions give the same answer at zero. How can you tell two coins with different success probabilities apart? Watch what happens just after you turn the frequency dial.",
    "example": "Encode heads as 1 and tails as 0. Only the heads arrow moves. For a tiny positive angle <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>u</mi></semantics></math>, its height <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>sin</mo><mi>u</mi></mrow></semantics></math> is close to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>u</mi></semantics></math>. With heads probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>0.8</mn></semantics></math>, the average height is about <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0.8</mn><mi>u</mi></mrow></semantics></math>. With probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>0.2</mn></semantics></math>, it is about <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0.2</mn><mi>u</mi></mrow></semantics></math>. The two curves start together but leave at different rates.",
    "question": "At 0.01 radians, what height would you predict for a fair coin?",
    "answer": "About <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0.5</mn><mo>×</mo><mn>0.01</mn><mo>=</mo><mn>0.005</mn></mrow></semantics></math>. Exactly half the probability moves, so the exact height is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mfrac displaystyle=\"false\"><mn>1</mn><mn>2</mn></mfrac><mo>sin</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0.01</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. The slope at zero is the mean in this vertical direction.",
    "read": "Taylor expansion means keeping a few local features of a curve. Its value, slope and curvature give the constant, linear and quadratic terms. A moment is an average of a power. Here <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>i</mi></semantics></math> is the imaginary unit, with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>i</mi><mn>2</mn></msup><mo>=</mo><mo>−</mo><mn>1</mn></mrow></semantics></math>. Each derivative brings down <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>i</mi><mi>X</mi></mrow></semantics></math>, so at zero the <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math>th derivative reveals the <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math>th moment when <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>k</mi></msup></mrow></semantics></math> is finite."
   }
  },
  {
   "intro": "A sequence of characteristic functions can converge at every frequency and still fail to describe a probability law. The decisive check is continuity of the limit at zero.",
   "concept": "Two ways to show convergence in law",
   "rule": "Here <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>n</mi></msub></semantics></math> is the nth variable in a sequence and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> is a proposed limit. For any variable <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Y</mi></semantics></math>, the <button type=\"button\" class=\"term\" data-term=\"cdf\" aria-haspopup=\"dialog\">CDF</button> <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>Y</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>Y</mi><mo>≤</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> measures probability up to a cutoff <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>. We say <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>n</mi></msub></semantics></math> <button type=\"button\" class=\"term\" data-term=\"weak\" aria-haspopup=\"dialog\">converges in distribution</button> to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math>, written <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>X</mi></mrow></semantics></math>, when <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> at every continuity point of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>F</mi><mi>X</mi></msub></semantics></math>. Lévy’s continuity theorem gives an equivalent test for a specified target. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>X</mi><mo>⇔</mo><msub><mi>φ</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mspace width=\"1.0em\"></mspace><mo>∀</mo><mi>t</mi><mo>∈</mo><mi>ℝ</mi><mi>.</mi></mrow></semantics></math></span> If all you know is a pointwise limit <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>φ</mi></semantics></math>, verify that it is continuous at zero. Then it is a CF, and the laws converge to the law it identifies.",
   "lab": "One sequence converges, the other escapes",
   "prompt": "A <button type=\"button\" class=\"term\" data-term=\"normal\" aria-haspopup=\"dialog\">normal variable</button> with mean zero and variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>v</mi></semantics></math> has CF <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mo>−</mo><mi>v</mi><msup><mi>t</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></msup></semantics></math>. The switch chooses <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>v</mi><mo>=</mo><mi>n</mi></mrow></semantics></math> or <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>v</mi><mo>=</mo><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math>. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>=</mo><mn>0</mn></mrow></semantics></math> both give 1. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>=</mo><mn>1</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>=</mo><mn>4</mn></mrow></semantics></math>, compare <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mo>−</mo><mn>2</mn></mrow></msup></semantics></math> with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mo>−</mo><mn>1</mn><mi>/</mi><mn>8</mn></mrow></msup></semantics></math>. Move <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> to see which limit stays continuous at zero.",
   "more": [
    [
     "A CDF can fail at a jump",
     "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mn>0</mn></mrow></semantics></math> be constants. For every fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>&lt;</mo><mn>0</mn></mrow></semantics></math> both CDFs equal zero. For fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> both eventually equal one. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>=</mo><mn>0</mn></mrow></semantics></math> the CDFs disagree for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>, since <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>0</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn></mrow></semantics></math>. This is allowed because the limit jumps at zero."
    ],
    [
     "Why the forward direction works",
     "If the laws converge, why must the circle averages from <a class=\"lesson-ref-link\" href=\"#lesson/characteristic-functions\">Lesson 1</a> follow them? Check the two coordinates separately. Convergence in distribution gives convergence of expectations against bounded continuous test functions. For fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>, apply this to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>cos</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>sin</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and combine their limits. There is no requirement that the <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>n</mi></msub></semantics></math> be independent."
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
     "At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>=</mo><mn>0</mn></mrow></semantics></math>, the value is always 1. For every fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>≠</mo><mn>0</mn></mrow></semantics></math>, the exponent tends to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mi>∞</mi></mrow></semantics></math>. The pointwise limit is the <button type=\"button\" class=\"term\" data-term=\"indicator\" aria-haspopup=\"dialog\">indicator</button> <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><mi>t</mi><mo>=</mo><mn>0</mn><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub></semantics></math>, equal to 1 only at zero."
    ],
    [
     "Rule out a limiting law",
     "The limit jumps at zero. Every characteristic function is continuous there. If a weak limit existed, Lévy’s theorem would identify this discontinuous function as its CF, a contradiction."
    ]
   ],
   "trap": "For CDFs, inspect continuity points of the limiting CDF. For CFs, check convergence at every real <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>. The continuity condition at zero concerns the limiting CF.",
   "context": {
    "goal": "Show that the characteristic functions of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> have a limit at every frequency even though the distributions have no weak limit on the real line.",
    "why": "With each increase in variance, more probability escapes any fixed interval. A pointwise calculation alone could make us mistake the resulting function for a probability law.",
    "idea": "Check <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>=</mo><mn>0</mn></mrow></semantics></math> separately from every fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>≠</mo><mn>0</mn></mrow></semantics></math>. Then ask whether the limiting function is continuous at zero.",
    "connections": "<a class=\"lesson-ref-link\" href=\"#lesson/characteristic-functions\">Lesson 1</a> supplies the continuity test. <a class=\"lesson-ref-link\" href=\"#lesson/weak-law\">Lesson 4</a> and <a class=\"lesson-ref-link\" href=\"#lesson/clt\">Lesson 6</a> use the other side of Lévy’s theorem when the limiting function really is a CF."
   },
   "start": {
    "hook": "Suppose each version of a simulator produces a different distribution. How could you tell whether the outputs are approaching a particular law?",
    "example": "Ask what fraction of outputs fall at or below a cutoff <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>. This is the cumulative distribution function, or CDF. Suppose version <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> always returns <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math> and the target always returns 0. At cutoff <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>0.01</mn></semantics></math>, every version from 100 onward passes. At cutoff 0, none ever passes, although its output gets arbitrarily close to zero.",
    "question": "Which cutoff creates the apparent contradiction?",
    "answer": "Exactly zero. The target puts all its probability there, so its CDF jumps there. Moving a value by an arbitrarily small amount can flip a comparison at a jump. This is why the definition tests continuity points of the target.",
    "read": "Keep two checks separate. For CDFs test each continuous cutoff of the limit. For characteristic functions test every fixed frequency. If you obtained a new function by taking a limit, continuity at zero ensures it describes a probability distribution."
   }
  },
  {
   "intro": "The average of independent observations with a common integrable law concentrates around the population mean. The characteristic function proof still works with infinite variance.",
   "concept": "What the weak law promises",
   "rule": "The weak law of large numbers (WLLN) concerns the average of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> draws. Write <button type=\"button\" class=\"term\" data-term=\"iid\" aria-haspopup=\"dialog\">i.i.d.</button> for independent and identically distributed. Each draw has the same law, and learning the other draws gives no information about this one. Assume <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math> and let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math> be the population mean. The <button type=\"button\" class=\"term\" data-term=\"sample\" aria-haspopup=\"dialog\">sample mean</button> satisfies <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>=</mo><mfrac><mn>1</mn><mi>n</mi></mfrac><munderover><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msub><mi>X</mi><mi>j</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>μ</mi><mi>.</mi></mrow></semantics></math></span> This means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mn>0</mn></mrow></semantics></math> for every fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>.",
   "lab": "How often does the mean miss?",
   "prompt": "Code a fair toss as a <button type=\"button\" class=\"term\" data-term=\"bernoulli\" aria-haspopup=\"dialog\">Bernoulli</button> draw with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>p</mi><mo>=</mo><mn>1</mn><mi>/</mi><mn>2</mn></mrow></semantics></math>. Heads gives 1 and tails gives 0, so the sum counts heads and the mean is their fraction. For heads, tails, heads, the running means are <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>,</mo><mn>1</mn><mi>/</mi><mn>2</mn><mo>,</mo><mn>2</mn><mi>/</mi><mn>3</mn></mrow></semantics></math>. The lines show five runs from 500 independent experiments. The shaded band is the interval within <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ε</mi></semantics></math> of 0.5. Increase <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> and check how many of all 500 final means fall outside.",
   "more": [
    [
     "Why inspect the CF near zero?",
     "Lévy requires every fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>, but the argument of each factor is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mi>/</mi><mi>n</mi></mrow></semantics></math>. As <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> grows, that argument approaches zero for any fixed frequency. The linear Taylor expansion is enough because there are <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> factors."
    ],
    [
     "Constant limits are special",
     "<a class=\"lesson-ref-link\" href=\"#lesson/levy\">Lesson 3</a> gives convergence in law. To finish the weak law we need a small probability of being far from the mean. A constant target lets us bridge the gap that appears in <a class=\"lesson-ref-link\" href=\"#lesson/probability-law\">Lesson 11</a>. If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>W</mi><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>c</mi></mrow></semantics></math> for a constant <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math>, evaluate the CDFs at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>c</mi><mo>−</mo><mi>ε</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>c</mi><mo>+</mo><mi>ε</mi></mrow></semantics></math>. Both are continuity points of the limiting CDF. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>W</mi><mi>n</mi></msub><mo>−</mo><mi>c</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><msub><mi>F</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>c</mi><mo>−</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mn>1</mn><mo>−</mo><msub><mi>F</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>c</mi><mo>+</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mn>0</mn><mi>.</mi></mrow></semantics></math></span> This is the step that upgrades convergence in distribution to convergence in probability."
    ],
    [
     "A shorter proof when variance is finite",
     "With the extra moment used in <a class=\"lesson-ref-link\" href=\"#lesson/clt\">Lesson 6</a>, we can prove the weak law by bounding the chance of an error directly. If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>Var</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>σ</mi><mn>2</mn></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>, independence gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>Var</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>σ</mi><mn>2</mn></msup><mi>/</mi><mi>n</mi></mrow></semantics></math>. Chebyshev’s inequality bounds the probability of missing by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>σ</mi><mn>2</mn></msup><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>n</mi><msup><mi>ε</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Infinite variance makes this particular bound useless."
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
     "For every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, both <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>−</mo><mi>ε</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>+</mo><mi>ε</mi></mrow></semantics></math> are continuity points of the limiting CDF. Write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>F</mi><mi>n</mi></msub></semantics></math> for the CDF of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></semantics></math>. Then <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><msub><mi>F</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>μ</mi><mo>−</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mn>1</mn><mo>−</mo><msub><mi>F</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>μ</mi><mo>+</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mn>0</mn><mi>.</mi></mrow></semantics></math></span> This proves <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>μ</mi></mrow></semantics></math> for any integrable i.i.d. population."
    ]
   ],
   "trap": "A single running mean can move farther away on the next toss. The WLLN concerns the probability of a fixed-size error at sample size <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. It does not require monotone improvement.",
   "context": {
    "goal": "For i.i.d. draws with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>, prove that the sample mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></semantics></math> converges in probability to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>=</mo><mi>𝔼</mi><msub><mi>X</mi><mn>1</mn></msub></mrow></semantics></math>.",
    "why": "A few very large observations can make the variance infinite. Does averaging still give a reliable estimate of the mean? The usual Chebyshev bound cannot answer that case.",
    "idea": "Independence turns the CF of the average into a power. As <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mi>/</mi><mi>n</mi></mrow></semantics></math> shrinks, keep the linear term and check that even <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> copies of the error vanish.",
    "connections": "Use the derivative from <a class=\"lesson-ref-link\" href=\"#lesson/moments\">Lesson 2</a> and Lévy’s theorem from <a class=\"lesson-ref-link\" href=\"#lesson/levy\">Lesson 3</a>. The limit is a constant, so we can conclude more than convergence in law. <a class=\"lesson-ref-link\" href=\"#lesson/probability-law\">Lesson 11</a> explains why this distinction matters."
   },
   "start": {
    "hook": "If you benchmark a randomized algorithm, how many runs can you trust to give a representative average? First decide what counts as a bad estimate.",
    "example": "Suppose each independent run succeeds with probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>0.7</mn></semantics></math>. Record success as 1 and failure as 0. The mean of the first <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> values is the observed success fraction. Allow an error of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>0.05</mn></semantics></math>. A batch with 62 successes out of 100 misses the allowed range because <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mn>0.62</mn><mo>−</mo><mn>0.7</mn><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>=</mo><mn>0.08</mn></mrow></semantics></math>.",
    "question": "Does one bad batch of 100 runs contradict the law?",
    "answer": "No. Imagine repeating the whole batch many times. The fraction of batches missing by more than <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>0.05</mn></semantics></math> estimates the error probability at size 100. The weak law says that probability tends to zero as the batch size grows.",
    "read": "First fix any positive tolerance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ε</mi></semantics></math>. Then increase <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. The probability outside the band <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>±</mo><mi>ε</mi></mrow></semantics></math> tends to zero. The proof below works even with infinite variance, provided the observations are i.i.d. and their absolute mean is finite."
   }
  },
  {
   "intro": "The observations are independent, but every squared residual contains the same sample mean. Rewriting the estimator around the population mean restores an i.i.d. average.",
   "concept": "Separate the average from the error",
   "rule": "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>j</mi></msub></semantics></math> be <button type=\"button\" class=\"term\" data-term=\"iid\" aria-haspopup=\"dialog\">i.i.d.</button> observations with finite second moment. The population <button type=\"button\" class=\"term\" data-term=\"variance\" aria-haspopup=\"dialog\">variance</button> <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>σ</mi><mn>2</mn></msup></semantics></math> is the average squared distance to the true mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math>. Estimate it by averaging the squared residuals <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>j</mi></msub><mo>−</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></mrow></semantics></math> around the observed mean. The hat on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mover><mi>σ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi><mn>2</mn></msubsup></semantics></math> marks the estimate. Using divisor <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> gives <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mover><mi>σ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi><mn>2</mn></msubsup><mo>=</mo><mfrac><mn>1</mn><mi>n</mi></mfrac><munderover><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>j</mi></msub><mo>−</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup></mrow></semantics></math></span> <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>=</mo><mfrac><mn>1</mn><mi>n</mi></mfrac><munderover><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>j</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup><mo>−</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup><mi>.</mi></mrow></semantics></math></span> The first term is an average of i.i.d. variables. The second is the cost of estimating the center.",
   "lab": "Change the center of the residuals",
   "prompt": "For data 1 and 3 with population mean 0, the observed mean is 2. The average squared distance to 0 is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo>+</mo><mn>9</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mn>2</mn><mo>=</mo><mn>5</mn></mrow></semantics></math>. Around 2 it is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo>+</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mn>2</mn><mo>=</mo><mn>1</mn></mrow></semantics></math>. The drop is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mn>2</mn><mn>2</mn></msup><mo>=</mo><mn>4</mn></mrow></semantics></math>. Now switch centers on a simulated <button type=\"button\" class=\"term\" data-term=\"normal\" aria-haspopup=\"dialog\">standard normal</button> sample, whose population mean is 0 and variance is 1.",
   "more": [
    [
     "A useful estimator pattern",
     "Can we reuse <a class=\"lesson-ref-link\" href=\"#lesson/weak-law\">Lesson 4</a> for an estimator that is only approximately an average? Separate out a vanishing error, as in <a class=\"lesson-ref-link\" href=\"#lesson/slutsky\">Lesson 16</a>. Suppose <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo>=</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><msubsup><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></msubsup><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>j</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><msub><mi>R</mi><mi>n</mi></msub></mrow></semantics></math> for a fixed measurable <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>g</mi></semantics></math>. If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>θ</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>R</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mn>0</mn></mrow></semantics></math>, then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>θ</mi></mrow></semantics></math>. The remainder can depend on the data."
    ],
    [
     "Connect to the influence function notation",
     "The <button type=\"button\" class=\"term\" data-term=\"influence\" aria-haspopup=\"dialog\">influence function</button> measures one observation’s contribution to the centered error. For variance, the centered form uses <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">F</mi></mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup><mo>−</mo><msup><mi>σ</mi><mn>2</mn></msup></mrow></semantics></math>. Then <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mover><mi>σ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi><mn>2</mn></msubsup><mo>−</mo><msup><mi>σ</mi><mn>2</mn></msup><mo>=</mo><mfrac><mn>1</mn><mi>n</mi></mfrac><munder><mo>∑</mo><mi>j</mi></munder><mrow><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">F</mi></mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>j</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup><mi>.</mi></mrow></semantics></math></span> Here <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mrow><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">F</mi></mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>=</mo><mn>0</mn></mrow></semantics></math>. The parameter belongs on the left when the summand is centered. A useful small remainder must be established for the estimator in question."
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
   "trap": "The WLLN needs only <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>Y</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>. Requiring <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Y</mi><mn>1</mn></msub></semantics></math> to have finite variance would introduce an unnecessary fourth moment condition on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mn>1</mn></msub></semantics></math>.",
   "context": {
    "goal": "With i.i.d. observations of finite second moment, show that the sample variance approaches the population variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>σ</mi><mn>2</mn></msup></semantics></math> in probability.",
    "why": "In real data we center every observation using the same estimated mean. This ties the residuals together, so we cannot simply treat their squares as independent observations.",
    "idea": "Expand around the true mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math>. This leaves an average of independent squares and a correction equal to the squared error of the sample mean.",
    "connections": "Apply the weak law from <a class=\"lesson-ref-link\" href=\"#lesson/weak-law\">Lesson 4</a> to both averages. <a class=\"lesson-ref-link\" href=\"#lesson/studentization\">Lesson 17</a> uses this consistency to replace an unknown scale by one computed from the data."
   },
   "start": {
    "hook": "Two servers can have the same mean response time and very different reliability. How can you estimate the spread when you have to estimate the center from the same log?",
    "example": "Take two response times, 10 and 14 milliseconds (ms). Their average is 12. The deviations from 12 are <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mn>2</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>2</mn></semantics></math>. Squaring and averaging gives 4 square milliseconds. If the long-run mean were 11 instead, the same calculation around 11 would give <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo>+</mo><mn>9</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mn>2</mn><mo>=</mo><mn>5</mn></mrow></semantics></math>.",
    "question": "Why is the second answer larger by exactly 1?",
    "answer": "The centers differ by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>12</mn><mo>−</mo><mn>11</mn><mo>=</mo><mn>1</mn></mrow></semantics></math>. The average squared distance drops by the square of this difference when you center at the sample mean. The mixed term vanishes because the deviations from 12 add up to zero.",
    "read": "The hat means estimated from data. This lesson divides by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. The identity below says that estimating the center subtracts a squared error that goes to zero. Using <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></semantics></math> instead multiplies the estimate by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>n</mi><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, which also leaves its limit unchanged."
   }
  },
  {
   "intro": "How can the sample mean approach a constant and still look normal? Magnifying the error by the square root of the sample size reveals the fluctuations that survive.",
   "concept": "Center and scale the error",
   "rule": "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> <button type=\"button\" class=\"term\" data-term=\"iid\" aria-haspopup=\"dialog\">i.i.d.</button> observations with mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math> and finite positive variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>σ</mi><mn>2</mn></msup></semantics></math>, let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></semantics></math> be their sample mean. Subtract <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math> to measure its error. Divide by the <button type=\"button\" class=\"term\" data-term=\"root\" aria-haspopup=\"dialog\">standard error</button> <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>σ</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math> to measure that error in units of its usual spread. The central limit theorem (CLT) gives <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Z</mi><mi>n</mi></msub><mo>=</mo><mfrac><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow><mi>σ</mi></mfrac><mover><mo>→</mo><mi>d</mi></mover><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> The arrow means <button type=\"button\" class=\"term\" data-term=\"weak\" aria-haspopup=\"dialog\">convergence in distribution</button>. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> is the standard normal law with mean zero and variance one. The unscaled mean approaches <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math>. Its standard deviation is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>σ</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math>, so dividing the error by that quantity keeps its variance at one.",
   "lab": "Make a normal curve from skewed data",
   "prompt": "Each draw is a nonnegative waiting time from the rate-one <button type=\"button\" class=\"term\" data-term=\"exponential\" aria-haspopup=\"dialog\">exponential distribution</button>. Its mean and variance are both 1, and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo>&gt;</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>e</mi><mrow><mo>−</mo><mi>x</mi></mrow></msup></mrow></semantics></math> for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>≥</mo><mn>0</mn></mrow></semantics></math>. Each of 4,000 samples contributes one mean. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>=</mo><mn>4</mn></mrow></semantics></math>, a mean of 1.5 becomes the standardized error <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1.5</mn><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn></mrow></semantics></math>. Switch views to see how the bars change. A bar’s area gives its sample fraction.",
   "more": [
    [
     "Why a square root?",
     "In <a class=\"lesson-ref-link\" href=\"#lesson/weak-law\">Lesson 4</a>, dividing the sum by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> makes the fluctuations disappear. To see them we need a scale that keeps their variance fixed. With <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>j</mi></msub><mo>=</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>j</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mi>σ</mi></mrow></semantics></math>, the mean of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Y</mi><mi>j</mi></msub></semantics></math> is zero and its variance is one. The variance of the sum is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. Dividing by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mi>n</mi></msqrt></semantics></math> gives variance one. The same scale makes the quadratic Taylor term of size <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math>, just large enough to survive the <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>th power."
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
   "trap": "The limit of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></semantics></math> is a point mass. A fixed nondegenerate normal law appears after centering and scaling. Existence of the MGF near zero is unnecessary.",
   "context": {
    "goal": "For i.i.d. data with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>&lt;</mo><msup><mi>σ</mi><mn>2</mn></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>, prove that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mi>σ</mi></mrow></semantics></math> converges in distribution to a standard normal variable.",
    "why": "The weak law tells us the error shrinks. How large is it typically, and what shape do the fluctuations have? Multiplying by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mi>n</mi></msqrt></semantics></math> keeps the variance of the rescaled error fixed.",
    "idea": "Centering removes the linear CF term. Dividing each standardized draw by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mi>n</mi></msqrt></semantics></math> makes its quadratic contribution of order <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math>, just large enough to survive the product of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> factors.",
    "connections": "Combine the second derivative in <a class=\"lesson-ref-link\" href=\"#lesson/moments\">Lesson 2</a> with <a class=\"lesson-ref-link\" href=\"#lesson/levy\">Lesson 3</a>. Compare the <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math> scaling in <a class=\"lesson-ref-link\" href=\"#lesson/weak-law\">Lesson 4</a>. <a class=\"lesson-ref-link\" href=\"#lesson/berry-esseen\">Lesson 9</a> then asks how accurate the normal approximation is."
   },
   "start": {
    "hook": "Your benchmark average gets more accurate as you collect data. If you zoom in on the remaining error, what does its distribution look like?",
    "example": "Suppose independent runs from the same distribution have mean 50 ms and standard deviation 10 ms. For 100 runs the mean has standard deviation <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>10</mn><mi>/</mi><msqrt><mn>100</mn></msqrt><mo>=</mo><mn>1</mn></mrow></semantics></math> ms. An observed mean of 52 is two standard errors above 50. The standard error is the standard deviation of the mean across repeated batches. Repeat this whole experiment and plot the resulting scores.",
    "question": "What changes if you collect 400 runs?",
    "answer": "The standard error halves to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>0.5</mn></semantics></math> ms. An observed mean of 51 now gives the same score of 2. Four times the data buys a factor of two in precision.",
    "read": "Subtract the true mean to move the center to zero. Divide by the standard error to make the spread one. The central limit theorem predicts a bell-shaped distribution for these scores in the limit. It does not require individual latencies to have a normal distribution."
   }
  },
  {
   "key": "rates",
   "intro": "A law of large numbers says the error vanishes. How much can you magnify that error before it becomes visible again? The answer depends on the moment you can afford.",
   "concept": "Between the weak law and the CLT",
   "rule": "Take <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> <button type=\"button\" class=\"term\" data-term=\"iid\" aria-haspopup=\"dialog\">i.i.d.</button> draws with mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math>. Choose <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>≤</mo><mi>r</mi><mo>&lt;</mo><mn>2</mn></mrow></semantics></math> with finite <button type=\"button\" class=\"term\" data-term=\"moment\" aria-haspopup=\"dialog\">absolute moment</button> <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup></mrow></semantics></math>. Here <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>S</mi><mi>n</mi></msub><mo>=</mo><msubsup><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></msubsup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>j</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> is the sum of the centered draws. Since <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>S</mi><mi>n</mi></msub><mo>=</mo><mi>n</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, dividing by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mi>r</mi></mrow></msup></semantics></math> gives <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mfrac><msub><mi>S</mi><mi>n</mi></msub><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mi>r</mi></mrow></msup></mfrac><mo>=</mo><msup><mi>n</mi><mrow><mn>1</mn><mo>−</mo><mn>1</mn><mi>/</mi><mi>r</mi></mrow></msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mover><mo>→</mo><mi>P</mi></mover><mn>0</mn><mi>.</mi></mrow></semantics></math></span> In <button type=\"button\" class=\"term\" data-term=\"op\" aria-haspopup=\"dialog\">little-o notation</button>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo>=</mo><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mi>r</mi><mo>−</mo><mn>1</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> says the error divided by this scale vanishes in probability. The endpoint <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>1</mn></mrow></semantics></math> gives the WLLN. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>2</mn></mrow></semantics></math> with finite positive variance, the CLT gives a nondegenerate limit instead.",
   "lab": "Find the critical scale",
   "prompt": "Each <button type=\"button\" class=\"term\" data-term=\"sign\" aria-haspopup=\"dialog\">fair sign</button> is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>+</mo><mn>1</mn></mrow></semantics></math> or <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mn>1</mn></mrow></semantics></math> with equal chance. It has mean 0 and variance 1. Independence makes the sum’s variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>, so its standard deviation is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mi>n</mi></msqrt></semantics></math>. After division by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mi>r</mi></mrow></msup></semantics></math> the spread is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mn>2</mn><mo>−</mo><mn>1</mn><mi>/</mi><mi>r</mi></mrow></msup></semantics></math>. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>=</mo><mn>100</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>1</mn></mrow></semantics></math> this is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>0.1</mn></semantics></math>. Move <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>r</mi></semantics></math> towards 2 to compare with the CLT spread of 1.",
   "more": [
    [
     "A fractional remainder",
     "We want the linear approximation in <a class=\"lesson-ref-link\" href=\"#lesson/moments\">Lesson 2</a> to give a rate even without a second moment. First check that centering preserves the available moment. With <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>U</mi><mo>=</mo><msub><mi>X</mi><mn>1</mn></msub><mo>−</mo><mi>μ</mi></mrow></semantics></math>, the inequality <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>U</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>≤</mo><msup><mn>2</mn><mrow><mi>r</mi><mo>−</mo><mn>1</mn></mrow></msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>+</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> gives integrability of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>U</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup></semantics></math>. A fractional moment controls the remainder even though there is no fractional derivative in this argument."
    ],
    [
     "What the rate leaves open",
     "This proves convergence in probability. The stronger <button type=\"button\" class=\"term\" data-term=\"mz\" aria-haspopup=\"dialog\">Marcinkiewicz–Zygmund law</button> gives the almost sure conclusion under these i.i.d. assumptions. The CF calculation alone establishes only the weaker result."
    ],
    [
     "Other normalizations on photo 18",
     "A finite fractional moment alone does not identify a stable limit. A non-Gaussian <button type=\"button\" class=\"term\" data-term=\"stable\" aria-haspopup=\"dialog\">stable limit</button> requires suitable tail and normalization hypotheses. The <button type=\"button\" class=\"term\" data-term=\"walk\" aria-haspopup=\"dialog\">unit-root example</button> concerns dependence. In a driftless random walk started at zero with standard normal innovations, the no-intercept least-squares slope has <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mover><mi>ρ</mi><mo accent=\"true\">̂</mo></mover><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> converging in law to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>W</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>2</mn><msubsup><mo>∫</mo><mn>0</mn><mn>1</mn></msubsup><mi>W</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup><mspace width=\"0.167em\"></mspace><mi>d</mi><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> for standard Brownian motion <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>W</mi></semantics></math>. This is a separate model."
    ]
   ],
   "proof": "Derive the fractional rate by CFs",
   "steps": [
    [
     "Bound the exponential remainder",
     "Center one draw as <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>U</mi><mo>=</mo><msub><mi>X</mi><mn>1</mn></msub><mo>−</mo><mi>μ</mi></mrow></semantics></math> and write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>S</mi><mi>n</mi></msub><mo>=</mo><msubsup><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></msubsup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>j</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Put <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>R</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>v</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>v</mi></mrow></msup><mo>−</mo><mn>1</mn><mo>−</mo><mi>i</mi><mi>v</mi></mrow></semantics></math>. Integrating <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>i</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>s</mi></mrow></msup><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>R</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>v</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><msup><mi>v</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></semantics></math>. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>v</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mn>1</mn></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>R</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>v</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mn>2</mn><mo>+</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>v</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mn>3</mn><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>v</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup></mrow></semantics></math>. Thus <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>R</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>v</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mn>3</mn><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>v</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup></mrow></semantics></math> everywhere."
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
   "trap": "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>2</mn></mrow></semantics></math> the quadratic remainder generally survives. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&lt;</mo><mn>2</mn></mrow></semantics></math> the rate can be slow when <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>r</mi></semantics></math> is close to one.",
   "context": {
    "goal": "For i.i.d. observations with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>≤</mo><mi>r</mi><mo>&lt;</mo><mn>2</mn></mrow></semantics></math>, prove <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>n</mi><mrow><mn>1</mn><mo>−</mo><mn>1</mn><mi>/</mi><mi>r</mi></mrow></msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mover><mo>→</mo><mi>P</mi></mover><mn>0</mn></mrow></semantics></math>.",
    "why": "The mean may exist while the variance is infinite. A moment between orders one and two can still tell us how fast the error shrinks. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>3</mn><mi>/</mi><mn>2</mn></mrow></semantics></math>, even multiplying the error by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mn>3</mn></mrow></msup></semantics></math> leaves a vanishing quantity.",
    "idea": "Subtract the constant and linear terms of the complex exponential. Bound the remaining error differently for small and large inputs, then use the available moment to justify taking a limit inside the expectation.",
    "connections": "At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>1</mn></mrow></semantics></math> this recovers <a class=\"lesson-ref-link\" href=\"#lesson/weak-law\">Lesson 4</a>. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>2</mn></mrow></semantics></math> the quadratic term can survive, exactly as in <a class=\"lesson-ref-link\" href=\"#lesson/clt\">Lesson 6</a>. <a class=\"lesson-ref-link\" href=\"#lesson/stochastic-order\">Lesson 8</a> gives shorthand for these rates."
   },
   "start": {
    "hook": "A few extremely long jobs can dominate a running time average. If the variance might be infinite, how much accuracy can you still guarantee?",
    "example": "Take independent draws from the same distribution. Imagine magnifying the sample mean’s error on a graph. A finite mean lets us watch the error shrink without any zoom. If the average of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mrow><mn>3</mn><mi>/</mi><mn>2</mn></mrow></msup></semantics></math> is finite, we can zoom by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mn>3</mn></mrow></msup></semantics></math> and still see the error vanish in probability. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>=</mo><mn>1000</mn></mrow></semantics></math> that zoom is 10.",
    "question": "Does a zoom of 10 guarantee an error below 0.1 at 1,000 runs?",
    "answer": "No. The statement describes a limit as the sample size increases. It supplies no numerical failure probability for a particular sample size. A finite sample guarantee would need more information.",
    "read": "The exponent <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>−</mo><mn>1</mn><mi>/</mi><mi>r</mi></mrow></semantics></math> is the zoom power. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>1</mn></mrow></semantics></math> it is zero. As <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>r</mi></semantics></math> approaches 2 it approaches one half. The proof needs <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&lt;</mo><mn>2</mn></mrow></semantics></math> because at the square-root scale the fluctuations can have a nonzero spread, as in <a class=\"lesson-ref-link\" href=\"#lesson/clt\">Lesson 6</a>."
   }
  },
  {
   "key": "stochastic-order",
   "intro": "A normal random variable is unbounded, yet one large interval captures almost all its mass. Boundedness in probability asks for an interval that works for the entire late part of a sequence.",
   "concept": "Two different quantifiers",
   "rule": "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>n</mi></msub></semantics></math> be a random quantity at size <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. Choose a positive, nonrandom scale <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>a</mi><mi>n</mi></msub></semantics></math> and take the ratio <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Z</mi><mi>n</mi></msub><mo>=</mo><msub><mi>X</mi><mi>n</mi></msub><mi>/</mi><msub><mi>a</mi><mi>n</mi></msub></mrow></semantics></math>. Then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>a</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>Z</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mn>0</mn></mrow></semantics></math> for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>. In contrast, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>a</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> means that for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>η</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> there exist <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>N</mi></semantics></math> such that <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>Z</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>&lt;</mo><mi>η</mi><mspace width=\"1.0em\"></mspace><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>n</mi><mo>≥</mo><mi>N</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> With deterministic sequences these reduce to little-o and big-O. A fixed threshold tests vanishing. An adjustable threshold tests tightness.",
   "lab": "How wide must the band be?",
   "prompt": "A <button type=\"button\" class=\"term\" data-term=\"uniform\" aria-haspopup=\"dialog\">uniform draw</button> gives equal probability to intervals of equal length within its range. Compare a fixed range <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mo>−</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math> with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mo>−</mo><mn>1</mn><mi>/</mi><msqrt><mi>n</mi></msqrt><mo>,</mo><mn>1</mn><mi>/</mi><msqrt><mi>n</mi></msqrt><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math>. The chance of landing outside <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mo>−</mo><mi>M</mi><mo>,</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math> equals the fraction of length outside. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>=</mo><mn>16</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi><mo>=</mo><mn>0.2</mn></mrow></semantics></math>, the fixed range leaves 80% outside while the smaller one leaves 20%.",
   "more": [
    [
     "Read a rate from the CLT",
     "To distinguish a typical fluctuation from a negligible one, ask what remains after the scaling in <a class=\"lesson-ref-link\" href=\"#lesson/clt\">Lesson 6</a>. If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> converges to a nondegenerate normal law, then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo>=</mo><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. It cannot be <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> since that would force a degenerate limit. A bounded sequence in probability times a vanishing deterministic sequence is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>."
    ],
    [
     "The product rule",
     "Will multiplying a small error by a random statistic spoil the approximation? This is the step needed to replace a coefficient in <a class=\"lesson-ref-link\" href=\"#lesson/slutsky\">Lesson 16</a>. If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>U</mi><mi>n</mi></msub><mo>=</mo><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>V</mi><mi>n</mi></msub><mo>=</mo><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, fix <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>,</mo><mi>η</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>. Choose <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>V</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>&lt;</mo><mi>η</mi><mi>/</mi><mn>2</mn></mrow></semantics></math> eventually. Then <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>U</mi><mi>n</mi></msub><msub><mi>V</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>V</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>U</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mi>/</mi><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> The second term is eventually below <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>η</mi><mi>/</mi><mn>2</mn></mrow></semantics></math>. No independence was used."
    ]
   ],
   "proof": "Prove weak convergence implies tightness",
   "steps": [
    [
     "Choose the tail budget",
     "<button type=\"button\" class=\"term\" data-term=\"tight\" aria-haspopup=\"dialog\">Tightness</button> means a sufficiently wide fixed interval captures as much probability as requested, uniformly over the sequence. Suppose <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Z</mi><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>Z</mi></mrow></semantics></math> with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Z</mi></semantics></math> real. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>η</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, choose <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> large enough that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>Z</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mo>−</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mn>1</mn><mo>−</mo><msub><mi>F</mi><mi>Z</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>&lt;</mo><mi>η</mi><mi>/</mi><mn>2</mn></mrow></semantics></math>."
    ],
    [
     "Avoid atoms",
     "Choose both <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mi>M</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>M</mi></semantics></math> to be continuity points of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>F</mi><mi>Z</mi></msub></semantics></math>. This is possible because the set of jumps is countable and enlarging <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>M</mi></semantics></math> only improves the bound."
    ],
    [
     "Pass to a fixed threshold",
     "Use the two CDF tails. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>Z</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><msub><mi>F</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mo>−</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mn>1</mn><mo>−</mo><msub><mi>F</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> The right side converges to a number below <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>η</mi><mi>/</mi><mn>2</mn></mrow></semantics></math>. It is eventually below <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>η</mi></semantics></math>. This proves <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. To cover every index, enlarge <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>M</mi></semantics></math> once more to control the finitely many earlier distributions. Each has vanishing tails."
    ]
   ],
   "trap": "A single deterministic bound holding almost surely is stronger than <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. The cutoff may depend on the tail budget, but must work for all sufficiently large indices.",
   "context": {
    "goal": "Show that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Z</mi><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>Z</mi></mrow></semantics></math> for a real random variable <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Z</mi></semantics></math> implies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Z</mi><mi>n</mi></msub><mo>=</mo><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, meaning the sequence is bounded in probability.",
    "why": "A normal limit has unbounded support. We still need to know that extremely large values have uniformly small probability before multiplying by an estimation error.",
    "idea": "First choose how much tail probability you can tolerate. Find a wide interval for the limit law whose endpoints have no atoms. Only then use convergence of the CDFs at those endpoints.",
    "connections": "<a class=\"lesson-ref-link\" href=\"#lesson/clt\">Lesson 6</a> gives an example of a sequence with a weak limit. <a class=\"lesson-ref-link\" href=\"#lesson/slutsky\">Lesson 16</a> and <a class=\"lesson-ref-link\" href=\"#lesson/delta\">Lesson 18</a> use this bound to control products involving errors that vanish in probability."
   },
   "start": {
    "hook": "Big O in algorithms compares costs with a scale. Here the cost can change on every run. We also have to say how often an unusually large value is allowed.",
    "example": "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Z</mi></semantics></math> be a standard normal draw with mean zero and variance one. Compare <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Z</mi></semantics></math> with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Z</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math>. The first keeps the same spread, so a large fixed band catches nearly all draws. The second shrinks, so even a narrow fixed band eventually catches nearly all draws.",
    "question": "Can a quantity be bounded in probability without going to zero?",
    "answer": "Yes. The constant 5 always fits inside <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mo>−</mo><mn>6</mn><mo>,</mo><mn>6</mn><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math>, so it is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. It never fits inside <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mo>−</mo><mn>1</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math>, so it is not <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. A standard normal draw illustrates the same distinction with unbounded possible values.",
    "read": "For little-o, someone gives you the size cutoff and the chance of exceeding it must vanish. For big-O, someone gives you a small allowed probability and you choose a cutoff large enough. Divide by the proposed scale first, just as you would when comparing two running times."
   }
  },
  {
   "key": "berry-esseen",
   "intro": "The CLT gives the limiting shape. Berry–Esseen controls the largest vertical discrepancy between the finite-sample CDF and the normal CDF, including near a jump.",
   "concept": "A uniform error bound",
   "rule": "For <button type=\"button\" class=\"term\" data-term=\"iid\" aria-haspopup=\"dialog\">i.i.d.</button> draws with mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math> and finite positive standard deviation <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>σ</mi></semantics></math>, standardize the mean as <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Z</mi><mi>n</mi></msub><mo>=</mo><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mi>σ</mi></mrow></semantics></math>. Assume the average cubed absolute deviation <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ρ</mi><mo>=</mo><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mn>3</mn></msup></mrow></semantics></math> is finite. Compare the <button type=\"button\" class=\"term\" data-term=\"cdf\" aria-haspopup=\"dialog\">CDF</button> of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Z</mi><mi>n</mi></msub></semantics></math> with the standard normal CDF <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Φ</mi></semantics></math> at each cutoff <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>. The <button type=\"button\" class=\"term\" data-term=\"sup\" aria-haspopup=\"dialog\">supremum</button> takes the largest gap. For a universal constant <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>C</mi></semantics></math>, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>D</mi><mi>n</mi></msub><mo>=</mo><munder><mo>sup</mo><mi>x</mi></munder><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>F</mi><msub><mi>Z</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><mi>Φ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mfrac><mrow><mi>C</mi><mi>ρ</mi></mrow><mrow><msup><mi>σ</mi><mn>3</mn></msup><msqrt><mi>n</mi></msqrt></mrow></mfrac><mi>.</mi></mrow></semantics></math></span> Rescaling the horizontal cutoff for both distributions by the same positive standard deviation gives the version for the unstandardized error in the notes.",
   "lab": "Look on both sides of a jump",
   "prompt": "Each independent <button type=\"button\" class=\"term\" data-term=\"bernoulli\" aria-haspopup=\"dialog\">Bernoulli trial</button> gives 1 with chance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>p</mi></semantics></math> and 0 otherwise. The count <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>K</mi></semantics></math> of successes has the <button type=\"button\" class=\"term\" data-term=\"binomial\" aria-haspopup=\"dialog\">binomial distribution</button> with mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mi>p</mi></mrow></semantics></math> and variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mi>p</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo>−</mo><mi>p</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. The plot uses <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>K</mi><mo>−</mo><mi>n</mi><mi>p</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><msqrt><mrow><mi>n</mi><mi>p</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo>−</mo><mi>p</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></msqrt></mrow></semantics></math>. Each possible count produces a step. The highlighted segment measures the largest gap, including the height just before a jump.",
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
     "<button type=\"button\" class=\"term\" data-term=\"stirling\" aria-haspopup=\"dialog\">Stirling’s formula</button> gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>p</mi><mi>m</mi></msub><mo>∼</mo><mn>1</mn><mi>/</mi><msqrt><mrow><mi>π</mi><mi>m</mi></mrow></msqrt></mrow></semantics></math>. Thus <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mrow><mn>2</mn><mi>m</mi></mrow></msqrt><mspace width=\"0.167em\"></mspace><msub><mi>D</mi><mrow><mn>2</mn><mi>m</mi></mrow></msub></mrow></semantics></math> stays bounded away from zero even though every moment exists."
    ]
   ],
   "trap": "A third absolute moment permits an <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>O</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> upper bound. It does not imply little-o. For a normal population the discrepancy is exactly zero for every sample size.",
   "context": {
    "goal": "Show by example that the largest CDF error in the normal approximation need not shrink faster than <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math>.",
    "why": "Berry–Esseen gives an upper bound. Could a better universal rate be hiding behind a loose inequality? Even a fair coin, which has every moment, gives an obstruction.",
    "idea": "With an even number of tosses, exactly half heads has positive probability. A continuous curve cannot follow both sides of the resulting jump. Estimate the jump to get a lower bound on the error.",
    "connections": "<a class=\"lesson-ref-link\" href=\"#lesson/clt\">Lesson 6</a> establishes the limit without a rate. Compare a bounded ratio with a vanishing ratio in <a class=\"lesson-ref-link\" href=\"#lesson/stochastic-order\">Lesson 8</a>. <a class=\"lesson-ref-link\" href=\"#lesson/bootstrap\">Lesson 10</a> uses the Berry–Esseen upper bound conditionally."
   },
   "start": {
    "hook": "At a finite sample size, how far off could a normal approximation be? Think of checking a model at every possible decision threshold.",
    "example": "For a score <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>T</mi></semantics></math>, suppose the exact probability of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>T</mi><mo>≤</mo><mn>0</mn></mrow></semantics></math> is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>0.60</mn></semantics></math> and the normal approximation gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>0.50</mn></semantics></math>. The error there is 0.10. Checking all cutoffs could reveal a bigger gap, so this one measurement gives a lower bound on the worst error.",
    "question": "If the sample size quadruples, must the actual error halve?",
    "answer": "No. For a fixed population satisfying the moment assumptions, the theorem’s upper bound halves because it contains <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math>. The actual error may already be much smaller or even zero.",
    "read": "The symbol <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mo>sup</mo></semantics></math> asks for the least upper bound over cutoffs. The third absolute centered moment gives extra weight to extreme observations. Dividing it by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>σ</mi><mn>3</mn></msup></semantics></math> makes the bound independent of whether you used seconds or milliseconds."
   }
  },
  {
   "key": "bootstrap",
   "intro": "In the original experiment the population is unknown. In the bootstrap experiment the observed data are fixed and become the population. Their respective means are <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></semantics></math>.",
   "concept": "Condition on the observations",
   "rule": "In a <button type=\"button\" class=\"term\" data-term=\"bootstrap\" aria-haspopup=\"dialog\">bootstrap</button> sample, draw one of the <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> observed entries at random, put it back, and repeat until you have <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> independent draws. Given the original data, each draw has the <button type=\"button\" class=\"term\" data-term=\"empirical\" aria-haspopup=\"dialog\">empirical distribution</button>. Its CDF at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math> is the fraction of entries at most <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>. Each <button type=\"button\" class=\"term\" data-term=\"indicator\" aria-haspopup=\"dialog\">indicator</button> contributes 1 for a match and 0 otherwise. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mfrac><mn>1</mn><mi>n</mi></mfrac><munderover><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><msub><mi>X</mi><mi>j</mi></msub><mo>≤</mo><mi>x</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub><mi>.</mi></mrow></semantics></math></span> A star marks a resampled quantity. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>ℙ</mi><mo>*</mo></msup></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>𝔼</mi><mo>*</mo></msup></semantics></math> mean probability and expectation holding the original data fixed. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>S</mi><mi>n</mi><mn>2</mn></msubsup></semantics></math> is the sample variance. Then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>𝔼</mi><mo>*</mo></msup><msubsup><mi>X</mi><mn>1</mn><mo>*</mo></msubsup><mo>=</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mo>Var</mo><mo>*</mo></msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msubsup><mi>X</mi><mn>1</mn><mo>*</mo></msubsup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msubsup><mi>S</mi><mi>n</mi><mn>2</mn></msubsup></mrow></semantics></math> with denominator <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. Use <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msubsup><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi><mo>*</mo></msubsup><mo>−</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> to approximate the law of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>.",
   "lab": "Replace the coin by the data",
   "prompt": "A fair coin has probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mn>2</mn></mrow></semantics></math> of heads. If 2 of 3 observed entries are heads, a fresh pick from them has probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mi>/</mi><mn>3</mn></mrow></semantics></math> of heads. In general <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> heads give <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>k</mi><mi>/</mi><mi>n</mi></mrow></semantics></math>. The count in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> new draws has a <button type=\"button\" class=\"term\" data-term=\"binomial\" aria-haspopup=\"dialog\">binomial law</button> with probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mn>2</mn></mrow></semantics></math> for the real coin or <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>k</mi><mi>/</mi><mi>n</mi></mrow></semantics></math> for the bootstrap. Each graph subtracts its own expected count and divides by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mi>n</mi></msqrt></semantics></math>. Try all heads.",
   "more": [
    [
     "Replacement matters",
     "There are <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mi>n</mi></msup></semantics></math> ordered index samples with replacement, versus <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mi>!</mi></mrow></semantics></math> permutations. Each permutation leaves the mean unchanged. Repeated values can yield fewer distinct data sequences. To estimate a variance estimator’s sampling variance, recompute that estimator on each resample and take the sample variance of the replicates."
    ],
    [
     "Check the claimed refinement",
     "Can resampling always improve the rate in <a class=\"lesson-ref-link\" href=\"#lesson/berry-esseen\">Lesson 9</a>? Look for a jump in one distribution that the other misses. For odd <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> with fair coins, the true centered count lies on half-integers while the bootstrap centered count lies on integers, before division by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mi>n</mi></msqrt></semantics></math>. At a central true jump the bootstrap CDF is continuous. The jump mass is of order <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup></semantics></math> by Stirling, so the uniform gap cannot be <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Studentization and further regularity matter for higher-order results."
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
   "trap": "The empirical scale is random. Convergence to the same limit does not specify how fast the two distributions approach each other.",
   "context": {
    "goal": "With i.i.d. data, positive variance and a finite third absolute moment, show that the conditional CDF of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msubsup><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi><mo>*</mo></msubsup><mo>−</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> approaches the CDF of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> uniformly, almost surely.",
    "why": "We usually see just one sample. If we resample from it, can the spread of the new means stand in for the uncertainty we would see across independent experiments?",
    "idea": "Hold the observed data fixed. Compare each distribution to a normal curve, then show that the empirical and population scales agree in the limit.",
    "connections": "<a class=\"lesson-ref-link\" href=\"#lesson/berry-esseen\">Lesson 9</a> controls both approximation errors. <a class=\"lesson-ref-link\" href=\"#lesson/sample-variance\">Lesson 5</a> explains the scale estimate. For the almost sure conclusion we use the stronger law proved in <a class=\"lesson-ref-link\" href=\"#lesson/subsequences\">Lesson 20</a>."
   },
   "start": {
    "hook": "You have one log file and cannot rerun the experiment. How much would the average change if you could collect another log of the same size?",
    "example": "Treat the three recorded times <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>2</mn><mo>,</mo><mn>4</mn><mo>,</mo><mn>9</mn><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math> as an array. Draw a random index uniformly three times, replacing the index each time. One possible resample is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>9</mn><mo>,</mo><mn>2</mn><mo>,</mo><mn>9</mn><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math>. Its mean is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>20</mn><mi>/</mi><mn>3</mn></mrow></semantics></math>. The original mean is 5, so the resampled mean is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>5</mn><mi>/</mi><mn>3</mn></mrow></semantics></math> above it.",
    "question": "Why would shuffling the rows fail?",
    "answer": "A shuffle keeps each row exactly once, so its average is always 5. Sampling with replacement allows duplicates and omissions. Repeating the resampling gives a distribution of errors conditional on the observed log.",
    "read": "A star means a draw or quantity from resampling. The real sample mean is compared with the population mean. The resampled mean is compared with the original sample mean, because the observed data serve as the population in the resampling experiment."
   }
  },
  {
   "key": "probability-law",
   "intro": "Two variables can have identical histograms and be far apart on every outcome. Probability convergence compares paired values on one space. Distributional convergence sees only the marginal laws.",
   "concept": "Compare the events",
   "rule": "On a common probability space, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>X</mi></mrow></semantics></math> means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mn>0</mn></mrow></semantics></math> for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>. This implies <button type=\"button\" class=\"term\" data-term=\"weak\" aria-haspopup=\"dialog\">convergence in distribution</button> <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>X</mi></mrow></semantics></math>, which compares the <button type=\"button\" class=\"term\" data-term=\"cdf\" aria-haspopup=\"dialog\">CDFs</button> <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>n</mi></msub><mo>≤</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> at continuity points of the latter. If the target is a constant <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math>, both directions hold. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>c</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><msub><mi>F</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>c</mi><mo>−</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mn>1</mn><mo>−</mo><msub><mi>F</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>c</mi><mo>+</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> Under weak convergence to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math>, these cutoffs are continuity points with limiting CDF values 0 and 1.",
   "lab": "Move a CDF inside the bounds",
   "prompt": "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> be <button type=\"button\" class=\"term\" data-term=\"uniform\" aria-haspopup=\"dialog\">uniform</button> on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math>. Inside this interval <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo>≤</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>x</mi></mrow></semantics></math> because the interval up to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math> has length <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>. Use the same draw for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><mi>X</mi><mo>+</mo><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math>. Then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>≤</mo><mi>x</mi></mrow></semantics></math> exactly when <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>≤</mo><mi>x</mi><mo>−</mo><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math>. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>=</mo><mn>4</mn></mrow></semantics></math> the distance is always <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>0.25</mn></semantics></math>, so every draw misses tolerance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>0.2</mn></semantics></math>. Compare the shifted CDF with the dashed tolerance bounds.",
   "more": [
    [
     "Reverse the signs",
     "To disprove the reverse implication for random limits, keep the fair-sign distribution from <a class=\"lesson-ref-link\" href=\"#lesson/moments\">Lesson 2</a> fixed while moving every outcome. Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> be equally likely to be <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mn>1</mn></mrow></semantics></math> or <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>1</mn></semantics></math> and take <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>n</mi></msub><mo>=</mo><mo>−</mo><mi>X</mi></mrow></semantics></math> for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. Then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Y</mi><mi>n</mi></msub></semantics></math> has exactly the law of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math>, but <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>Y</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>=</mo><mn>2</mn></mrow></semantics></math> almost surely. Matching laws cannot force closeness on this space."
    ],
    [
     "Why you cannot subtract a CLT limit",
     "Does the normal limit in <a class=\"lesson-ref-link\" href=\"#lesson/clt\">Lesson 6</a> mean that the standardized values get close to one random variable on the same path? If so, values at two late times must get close to each other. For a single i.i.d. sequence with finite positive variance write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>T</mi><mi>n</mi></msub><mo>=</mo><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mi>σ</mi></mrow></semantics></math>. For the next independent block define <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>T</mi><msub><mi>′</mi><mi>n</mi></msub></mrow></semantics></math> in the same way. Then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>T</mi><mrow><mn>2</mn><mi>n</mi></mrow></msub><mo>−</mo><msub><mi>T</mi><mi>n</mi></msub><mo>=</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><msqrt><mn>2</mn></msqrt><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><msub><mi>T</mi><mi>n</mi></msub><mo>+</mo><mi>T</mi><msub><mi>′</mi><mi>n</mi></msub><mi>/</mi><msqrt><mn>2</mn></msqrt></mrow></semantics></math>. Independence factors the CF, so the CLT gives a normal limit of variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mo>−</mo><msqrt><mn>2</mn></msqrt><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>. Convergence in probability to any variable would force that difference to vanish."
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
   "trap": "The bad event is an absolute difference. For the reverse implication with a point mass, never test the CDF at the jump itself.",
   "context": {
    "goal": "Prove that convergence in probability of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>n</mi></msub></semantics></math> to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> implies convergence in distribution, by comparing their CDFs at every continuity point of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>F</mi><mi>X</mi></msub></semantics></math>.",
    "why": "The first statement compares two values on the same outcome. The second compares the proportions lying below a threshold. How can a bound on the distance between two values control those proportions?",
    "idea": "Except on a rare event, the values differ by at most <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ε</mi></semantics></math>. Move the threshold left and right by that amount to obtain two bounds. Take the sample-size limit before shrinking the tolerance.",
    "connections": "<a class=\"lesson-ref-link\" href=\"#lesson/weak-law\">Lesson 4</a> treats the special reverse implication for a constant limit. <a class=\"lesson-ref-link\" href=\"#lesson/slutsky\">Lesson 16</a> reuses this threshold argument to absorb a small random shift."
   },
   "start": {
    "hook": "Two classifiers report the same fraction of positive predictions. Do they agree on individual inputs? This is the difference between looking at a histogram and comparing paired outputs.",
    "example": "Run both on four equally likely inputs. Classifier A returns <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>1</mn><mo>,</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo>,</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math>. Classifier B returns <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo>,</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math>. Each gives a 1 half the time. Yet the absolute difference on every input is 1. Repeating this pattern at every sample size keeps the laws identical and the disagreement permanent.",
    "question": "What if the target always outputs zero?",
    "answer": "Every pairing then uses the same target. The probability of missing it by more than a fixed amount can be read directly from the output distribution. This is why a constant limit makes the two modes equivalent.",
    "read": "The arrow marked <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>P</mi></semantics></math> asks whether the chance of a large paired error tends to zero. The arrow marked <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>d</mi></semantics></math> compares distributions at fixed cutoffs. For the first, keep the row IDs. For the second, the two distributions suffice."
   }
  },
  {
   "key": "moments-tails",
   "intro": "A rare event can disappear in probability and still carry most of the expected loss. To decide which mode of convergence holds, track both the size of a mistake and how often it occurs.",
   "concept": "Markov turns size into probability",
   "rule": "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, membership in the <button type=\"button\" class=\"term\" data-term=\"lr\" aria-haspopup=\"dialog\">moment class</button> <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>L</mi><mi>r</mi></msup></semantics></math> means the average of the absolute value raised to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>r</mi></semantics></math> is finite. For variables in this class, convergence in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>r</mi></semantics></math>th mean means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>→</mo><mn>0</mn></mrow></semantics></math>. Since <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>ε</mi><mi>r</mi></msup><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>Z</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub><mo>≤</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>Z</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup></mrow></semantics></math>, taking expectations yields <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mfrac><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup></mrow><msup><mi>ε</mi><mi>r</mi></msup></mfrac><mi>.</mi></mrow></semantics></math></span> Thus <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>L</mi><mi>r</mi></msup></semantics></math> implies probability convergence. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>2</mn></mrow></semantics></math> this is mean square convergence. An i.i.d. mean with finite variance has mean squared error (MSE) <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>σ</mi><mn>2</mn></msup><mi>/</mi><mi>n</mi></mrow></semantics></math> about <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math>.",
   "lab": "Follow a shrinking spike",
   "prompt": "Draw one <button type=\"button\" class=\"term\" data-term=\"uniform\" aria-haspopup=\"dialog\">uniform</button> number <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>U</mi></semantics></math> on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math> and keep it for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. The <button type=\"button\" class=\"term\" data-term=\"indicator\" aria-haspopup=\"dialog\">indicator</button> in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><mi>n</mi><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><mi>U</mi><mo>≤</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub></mrow></semantics></math> equals 1 when <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>U</mi><mo>≤</mo><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math> and 0 otherwise. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>=</mo><mn>4</mn></mrow></semantics></math>, the value is 4 with probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mn>4</mn></mrow></semantics></math> and 0 otherwise. The shaded area is height <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mi>r</mi></msup></semantics></math> times width <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math>, the expected powered size.",
   "more": [
    [
     "One counterexample, three regimes",
     "To see whether pathwise convergence from <a class=\"lesson-ref-link\" href=\"#lesson/almost-sure\">Lesson 13</a> controls moments, compare the shrinking probability of a spike with its growing size. Every fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>U</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> eventually lies outside the spike, so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>→</mo><mn>0</mn></mrow></semantics></math> almost surely. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>&lt;</mo><mi>ε</mi><mo>&lt;</mo><mn>1</mn></mrow></semantics></math>, the error probability is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math>. But <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>=</mo><msup><mi>n</mi><mrow><mi>r</mi><mo>−</mo><mn>1</mn></mrow></msup></mrow></semantics></math>. It vanishes for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&lt;</mo><mn>1</mn></mrow></semantics></math>, stays one at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>1</mn></mrow></semantics></math>, and diverges for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&gt;</mo><mn>1</mn></mrow></semantics></math>."
    ],
    [
     "Test a moment by tails",
     "For any <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, the criterion is <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>&lt;</mo><mi>∞</mi><mo>⇔</mo><munderover><mo>∑</mo><mrow><mi>n</mi><mo>=</mo><mn>1</mn></mrow><mo accent=\"false\">∞</mo></munderover><msup><mi>n</mi><mrow><mi>r</mi><mo>−</mo><mn>1</mn></mrow></msup><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>&lt;</mo><mi>∞</mi><mi>.</mi></mrow></semantics></math></span> For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>1</mn></mrow></semantics></math> this is exactly the series needed to truncate observations in the strong law."
    ],
    [
     "Normal tails",
     "For the limiting law in <a class=\"lesson-ref-link\" href=\"#lesson/clt\">Lesson 6</a>, how rare are extreme observations? Compare the tail integral to an explicit function to see why the exponential alone misses a factor. For a standard normal <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Z</mi></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>Z</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>a</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>∼</mo><msqrt><mrow><mn>2</mn><mi>/</mi><mi>π</mi></mrow></msqrt><mspace width=\"0.167em\"></mspace><msup><mi>e</mi><mrow><mo>−</mo><msup><mi>a</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></msup><mi>/</mi><mi>a</mi></mrow></semantics></math> as <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>→</mo><mi>∞</mi></mrow></semantics></math>. This follows by l’Hôpital’s rule applied to the tail integral and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>e</mi><mrow><mo>−</mo><msup><mi>a</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></msup><mi>/</mi><mi>a</mi></mrow></semantics></math>. The missing factor matters for equivalence."
    ]
   ],
   "proof": "Prove the tail-sum criterion",
   "steps": [
    [
     "Write the area",
     "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Y</mi><mo>=</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></mrow></semantics></math>. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>Y</mi><mi>r</mi></msup><mo>=</mo><msubsup><mo>∫</mo><mn>0</mn><mi>∞</mi></msubsup><mi>r</mi><msup><mi>t</mi><mrow><mi>r</mi><mo>−</mo><mn>1</mn></mrow></msup><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><mi>Y</mi><mo>&gt;</mo><mi>t</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub><mspace width=\"0.167em\"></mspace><mi>d</mi><mi>t</mi></mrow></semantics></math>. <button type=\"button\" class=\"term\" data-term=\"tonelli\" aria-haspopup=\"dialog\">Tonelli’s theorem</button> allows expectation inside because the integrand is nonnegative."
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
   "trap": "A finite <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>r</mi></semantics></math>th moment implies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>t</mi><mi>r</mi></msup><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mn>0</mn></mrow></semantics></math> by bounding it by the truncated tail expectation. The converse can fail, for example with a tail proportional to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>t</mi><mi>r</mi></msup><mo>log</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> for large <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>.",
   "context": {
    "goal": "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, show that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math> exactly when <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>∑</mo><mrow><mi>n</mi><mo>≥</mo><mn>1</mn></mrow></msub><msup><mi>n</mi><mrow><mi>r</mi><mo>−</mo><mn>1</mn></mrow></msup><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> is finite.",
    "why": "Sometimes we know how frequently extreme observations occur but have no convenient density to integrate. This test turns that tail information into a moment condition.",
    "idea": "Express the moment as an area under a weighted tail curve. Split the area into unit intervals. Because the tail probability decreases, its endpoint values give upper and lower sums.",
    "connections": "When <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>1</mn></mrow></semantics></math> the weights disappear. <a class=\"lesson-ref-link\" href=\"#lesson/borel-cantelli\">Lesson 14</a> turns summable probabilities into statements about entire paths. <a class=\"lesson-ref-link\" href=\"#lesson/strong-law\">Lesson 19</a> combines the two tools to control extreme observations."
   },
   "start": {
    "hook": "A system can fail less often each year while its expected cost rises. To understand why, keep track of the cost of a failure as well as its probability.",
    "example": "At size <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>, a job incurs a loss of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> with probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math> and zero otherwise. At size 100 it fails only 1% of the time. The average loss is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>100</mn><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0.01</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn></mrow></semantics></math>. The average squared loss is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mn>100</mn><mn>2</mn></msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0.01</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>100</mn></mrow></semantics></math>.",
    "question": "What happens to the average loss at size 1,000?",
    "answer": "It is still 1. Raising the loss to a power <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> gives average <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>n</mi><mi>r</mi></msup><mi>/</mi><mi>n</mi><mo>=</mo><msup><mi>n</mi><mrow><mi>r</mi><mo>−</mo><mn>1</mn></mrow></msup></mrow></semantics></math>. That tends to zero only when <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&lt;</mo><mn>1</mn></mrow></semantics></math>. A rare mistake can dominate a metric that penalizes large errors.",
    "read": "Read <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>L</mi><mi>r</mi></msup></semantics></math> convergence as a test on the average powered error. Put the absolute value and the power inside the expectation. Markov’s inequality converts this average into a bound on how often a tolerance can be exceeded."
   }
  },
  {
   "key": "almost-sure",
   "intro": "A different small set can be exceptional at each time. Almost sure convergence asks whether one outcome keeps returning to those sets, however late you start watching.",
   "concept": "One path, all sufficiently late times",
   "rule": "An outcome <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ω</mi></semantics></math> fixes an entire path of values <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mn>1</mn></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ω</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>,</mo><msub><mi>X</mi><mn>2</mn></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ω</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>,</mo><mi>…</mi></mrow></semantics></math>. Write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mo stretchy=\"false\" form=\"prefix\">{</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></semantics></math> for the event of missing tolerance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ε</mi></semantics></math> at time <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. <button type=\"button\" class=\"term\" data-term=\"as\" aria-haspopup=\"dialog\">Almost sure convergence</button> means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mo stretchy=\"false\" form=\"prefix\">{</mo><mi>ω</mi><mo>:</mo><msub><mi>X</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ω</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mi>X</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ω</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"false\" form=\"postfix\">}</mo><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn></mrow></semantics></math>. Equivalently, for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><munder><mo>lim</mo><mrow><mi>k</mi><mo>→</mo><mi>∞</mi></mrow></munder><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><munder><mo>⋃</mo><mrow><mi>n</mi><mo>≥</mo><mi>k</mi></mrow></munder><msub><mi>A</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>0</mn><mi>.</mi></mrow></semantics></math></span> The union means at least one failure at or after <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math>. Its probability bounds <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>A</mi><mi>k</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, proving almost sure convergence implies convergence in probability.",
   "lab": "Run the typewriter sequence",
   "prompt": "Row <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>m</mi></semantics></math> splits <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"false\" form=\"prefix\">[</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\" form=\"postfix\">)</mo></mrow></semantics></math> into <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mn>2</mn><mi>m</mi></msup></semantics></math> equal intervals. Scan left to right. At time <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>=</mo><msup><mn>2</mn><mi>m</mi></msup><mo>+</mo><mi>j</mi></mrow></semantics></math>, the <button type=\"button\" class=\"term\" data-term=\"indicator\" aria-haspopup=\"dialog\">indicator</button> <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> is 1 inside interval <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>j</mi></semantics></math> and 0 outside, counting from <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>j</mi><mo>=</mo><mn>0</mn></mrow></semantics></math>. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>=</mo><mn>5</mn><mo>=</mo><mn>4</mn><mo>+</mo><mn>1</mn></mrow></semantics></math> the active interval is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"false\" form=\"prefix\">[</mo><mn>1</mn><mi>/</mi><mn>4</mn><mo>,</mo><mn>1</mn><mi>/</mi><mn>2</mn><mo stretchy=\"false\" form=\"postfix\">)</mo></mrow></semantics></math>. A fixed outcome <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>u</mi><mo>=</mo><mn>0.41</mn></mrow></semantics></math> is hit. Find its next hit.",
   "more": [
    [
     "Why the converse fails",
     "We want an example that passes the single-time test in <a class=\"lesson-ref-link\" href=\"#lesson/probability-law\">Lesson 11</a> but keeps failing on every path. Revisit the moving intervals in the lab. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>≤</mo><mi>j</mi><mo>&lt;</mo><msup><mn>2</mn><mi>m</mi></msup></mrow></semantics></math>, use <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"false\" form=\"prefix\">[</mo><mi>j</mi><mi>/</mi><msup><mn>2</mn><mi>m</mi></msup><mo>,</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>j</mi><mo>+</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><msup><mn>2</mn><mi>m</mi></msup><mo stretchy=\"false\" form=\"postfix\">)</mo></mrow></semantics></math>. Exactly one interval per row contains any given outcome. Under uniform measure, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>=</mo><msup><mn>2</mn><mrow><mo>−</mo><mi>m</mi></mrow></msup><mo>→</mo><mn>0</mn></mrow></semantics></math> for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>. Yet each path hits 1 once in every row and 0 infinitely often."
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
    "connections": "Compare the single-time condition in <a class=\"lesson-ref-link\" href=\"#lesson/probability-law\">Lesson 11</a>. <a class=\"lesson-ref-link\" href=\"#lesson/borel-cantelli\">Lesson 14</a> gives ways to decide whether those repeated errors occur, and <a class=\"lesson-ref-link\" href=\"#lesson/subsequences\">Lesson 20</a> applies them to averages."
   },
   "start": {
    "hook": "Imagine a table of training runs. Each row is one random seed and each column is one training step. Does a small fraction of bad runs in every late column mean each run eventually stays good?",
    "example": "At step <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>, flag a run if its error exceeds a chosen tolerance. Convergence in probability looks down column <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. Almost sure convergence follows a row across time. A moving band of failures can be narrow in every late column and still revisit every row forever.",
    "question": "Must every successful row settle at the same time?",
    "answer": "No. Each row that settles can have its own last bad step for each tolerance. Almost sure convergence allows a set of exceptional rows with probability zero. The table represents a population of possible runs that can be infinite.",
    "read": "In the tail union, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mo>⋃</mo><mrow><mi>n</mi><mo>≥</mo><mi>k</mi></mrow></msub></semantics></math> means at least one failure from time <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> onward. Moving <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> to the right makes the test stricter. The intersection over all <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> means there is always another failure, however late you start."
   }
  },
  {
   "key": "borel-cantelli",
   "intro": "If the event probabilities have a finite sum, almost every outcome sees only finitely many hits. If the budget is infinite, dependence determines whether that reasoning can be reversed.",
   "concept": "Two lemmas for repeated events",
   "rule": "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>A</mi><mi>n</mi></msub></semantics></math> is an event at step <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>A</mi><mo>=</mo><msub><mo>limsup</mo><mi>n</mi></msub><msub><mi>A</mi><mi>n</mi></msub></mrow></semantics></math> mean that there is another hit however late you start looking. This is “infinitely often,” abbreviated i.o. If the probabilities are <button type=\"button\" class=\"term\" data-term=\"bound\" aria-haspopup=\"dialog\">summable</button>, their infinite sum is finite. For arbitrary events, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><munder><mo>∑</mo><mi>n</mi></munder><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>A</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>&lt;</mo><mi>∞</mi><mspace width=\"0.222em\"></mspace><mo>⇒</mo><mspace width=\"0.222em\"></mspace><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>A</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>0</mn><mi>.</mi></mrow></semantics></math></span> For mutually independent events, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><munder><mo>∑</mo><mi>n</mi></munder><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>A</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>∞</mi><mspace width=\"0.222em\"></mspace><mo>⇒</mo><mspace width=\"0.222em\"></mspace><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>A</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn><mi>.</mi></mrow></semantics></math></span> For the first result, bound the probability of each tail union by its tail sum and let the starting index tend to infinity.",
   "lab": "Same probabilities, different outcomes",
   "prompt": "At trial <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>j</mi></semantics></math> the chance of a hit is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>j</mi><mo>+</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. For independent hits draw a fresh <button type=\"button\" class=\"term\" data-term=\"uniform\" aria-haspopup=\"dialog\">uniform</button> number on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math> each time. For nested hits reuse one number <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>U</mi></semantics></math>. A hit means the number is at most <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>j</mi><mo>+</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. At trials 1 and 2 the thresholds are <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mn>2</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mn>3</mn></mrow></semantics></math>. Reusing <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>U</mi></semantics></math> means every second-trial hit was already a first-trial hit. Compare the chance of at least one hit in the chosen window.",
   "more": [
    [
     "Why divergence is inconclusive alone",
     "To see why independence matters, apply the future-error test from <a class=\"lesson-ref-link\" href=\"#lesson/almost-sure\">Lesson 13</a> to the two arrangements in the lab. For nested events, the tail union is the first event in the tail and has probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>k</mi><mo>+</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mn>0</mn></mrow></semantics></math> despite the divergent series. For independent events the probability of at least one hit from <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> through <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>m</mi></semantics></math> is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>−</mo><mi>k</mi><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>m</mi><mo>+</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. First fix <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> and send <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>m</mi></semantics></math> to infinity."
    ],
    [
     "Prove a strong law with four moments",
     "The goal is almost sure convergence of the average to zero. Unlike the variance bound in <a class=\"lesson-ref-link\" href=\"#lesson/weak-law\">Lesson 4</a>, a fourth-moment bound can make the error probabilities summable. <a class=\"lesson-ref-link\" href=\"#lesson/subsequences\">Lesson 20</a> later removes this extra assumption. For i.i.d. centered <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Z</mi><mi>i</mi></msub></semantics></math> with fourth moment <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>m</mi><mn>4</mn></msub></semantics></math> and variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>σ</mi><mn>2</mn></msup></semantics></math>, independence kills all terms with a singleton index. Four equal indices and two pairs remain. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msub><mi>Z</mi><mi>i</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>4</mn></msup><mo>=</mo><mi>n</mi><msub><mi>m</mi><mn>4</mn></msub><mo>+</mo><mn>3</mn><mi>n</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>n</mi><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><msup><mi>σ</mi><mn>4</mn></msup><mi>.</mi></mrow></semantics></math></span> Divide by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mn>4</mn></msup></semantics></math>. Markov gives a summable <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>O</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>2</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> bound for each fixed tolerance. The first lemma and countably many thresholds give the strong law. A second-moment bound of order <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math> alone cannot finish this proof."
    ],
    [
     "A weak law without a strong law",
     "Can the distinction in <a class=\"lesson-ref-link\" href=\"#lesson/almost-sure\">Lesson 13</a> persist even for averages? Choose increments whose sum collapses to a single rare spike. Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>B</mi><mi>j</mi></msub></semantics></math> be independent Bernoulli variables of mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>j</mi></mrow></semantics></math>, put <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>T</mi><mi>j</mi></msub><mo>=</mo><mi>j</mi><msub><mi>B</mi><mi>j</mi></msub></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>T</mi><mn>0</mn></msub><mo>=</mo><mn>0</mn></mrow></semantics></math>, and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>j</mi></msub><mo>=</mo><msub><mi>T</mi><mi>j</mi></msub><mo>−</mo><msub><mi>T</mi><mrow><mi>j</mi><mo>−</mo><mn>1</mn></mrow></msub></mrow></semantics></math>. The averages equal <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>B</mi><mi>n</mi></msub></semantics></math>, hence converge in probability to zero. The second lemma forces infinitely many ones. These <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>j</mi></msub></semantics></math> are not i.i.d."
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
   "trap": "Use the contrapositive of the second lemma only after verifying independence. The first lemma does not have a converse for general events.",
   "context": {
    "goal": "Prove that mutually independent events <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>A</mi><mi>n</mi></msub></semantics></math> with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>∑</mo><mi>n</mi></msub><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>A</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>∞</mi></mrow></semantics></math> occur infinitely often with probability one.",
    "why": "Each event can become very unlikely while there are still enough independent chances for it to recur forever. Divergence alone cannot settle the question when the events are dependent.",
    "idea": "Study the opposite event. If hits ever stop, some cutoff has no hits after it. For a fixed cutoff, independence lets us multiply the probabilities of missing each chance in a finite block.",
    "connections": "<a class=\"lesson-ref-link\" href=\"#lesson/almost-sure\">Lesson 13</a> identifies infinitely many errors as the obstacle to pathwise convergence. <a class=\"lesson-ref-link\" href=\"#lesson/strong-law\">Lesson 19</a> uses the contrapositive to deduce a finite mean from stable averages."
   },
   "start": {
    "hook": "A monitoring system sends an alert at random times. If alerts get rarer, will they eventually stop? The answer depends on their probabilities and on how the trials are related.",
    "example": "At time <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>, suppose an alert has chance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>n</mi><mo>+</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Fresh independent draws give infinitely many alerts almost surely because the probabilities have a divergent sum. Now draw one uniform number <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>U</mi></semantics></math> from <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math> and reuse it. Alert when <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>U</mi><mo>≤</mo><mn>1</mn><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>n</mi><mo>+</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Each time has exactly the same alert probability as before.",
    "question": "If the reused number is 0.2, when do the alerts stop?",
    "answer": "The last alert is at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>=</mo><mn>4</mn></mrow></semantics></math>, since <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mn>5</mn><mo>=</mo><mn>0.2</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mn>6</mn><mo>&lt;</mo><mn>0.2</mn></mrow></semantics></math>. For every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>U</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> the threshold eventually falls below <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>U</mi></semantics></math>. The exceptional value zero has probability zero. Reusing the draw changes the dependence.",
    "read": "Sum the probabilities first. A finite sum rules out infinitely many hits almost surely, even with dependence. If the sum diverges, check independence before using the second lemma. A divergent sum alone leaves the answer open."
   }
  },
  {
   "key": "mapping",
   "intro": "Knowing two marginal laws leaves their pairing unspecified. That pairing determines the law of their sum. Continuous mapping works once the entire input to the function converges.",
   "concept": "Continuous mapping",
   "rule": "A function <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>g</mi></semantics></math> transforms the input, for example <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>x</mi><mn>2</mn></msup></mrow></semantics></math>. Assume <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>g</mi></semantics></math> is <button type=\"button\" class=\"term\" data-term=\"sigmafield\" aria-haspopup=\"dialog\">measurable</button> and continuous at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> with probability one. Then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>→</mo><mi>X</mi></mrow></semantics></math> almost surely, in probability or in distribution implies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> in the same mode. This includes vector inputs. For example, if <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Z</mi><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>Z</mi><mi>n</mi><mn>2</mn></msubsup><mover><mo>→</mo><mi>d</mi></mover><msubsup><mi>χ</mi><mn>1</mn><mn>2</mn></msubsup><mi>.</mi></mrow></semantics></math></span> Here <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>χ</mi><mn>1</mn><mn>2</mn></msubsup></semantics></math> is the <button type=\"button\" class=\"term\" data-term=\"chisq\" aria-haspopup=\"dialog\">chi-square law</button> with one degree of freedom, defined by squaring a standard normal draw. For a ratio, the limiting denominator must be nonzero almost surely for this argument. Define the statistic arbitrarily where a finite-sample denominator vanishes.",
   "lab": "Change only the pairing",
   "prompt": "A <button type=\"button\" class=\"term\" data-term=\"sign\" aria-haspopup=\"dialog\">fair sign</button> <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> takes <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>+</mo><mn>1</mn></mrow></semantics></math> or <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mn>1</mn></mrow></semantics></math> with equal probability. A separate coin makes <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Y</mi><mo>=</mo><mi>X</mi></mrow></semantics></math> with probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>p</mi></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Y</mi><mo>=</mo><mo>−</mo><mi>X</mi></mrow></semantics></math> otherwise. When the signs disagree their sum is 0. When they agree the sum is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>+</mo><mn>2</mn></mrow></semantics></math> or <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mn>2</mn></mrow></semantics></math>, each with unconditional probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>p</mi><mi>/</mi><mn>2</mn></mrow></semantics></math>. The <button type=\"button\" class=\"term\" data-term=\"joint\" aria-haspopup=\"dialog\">marginal laws</button> of the two signs stay fixed. Move <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>p</mi></semantics></math> to change their joint law.",
   "more": [
    [
     "Arithmetic by mode",
     "For almost sure limits, intersect the two probability-one sets. For probability limits, the probability either coordinate misses by more than <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ε</mi></semantics></math> is at most the sum of the two error probabilities. Both give joint convergence, hence sums and products. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>L</mi><mi>r</mi></msup></semantics></math> sums use <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>u</mi><mo>+</mo><mi>v</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>≤</mo><mo>max</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo>,</mo><msup><mn>2</mn><mrow><mi>r</mi><mo>−</mo><mn>1</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>+</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>v</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> Products need extra control. If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><msub><mi>Y</mi><mi>n</mi></msub><mo>=</mo><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>2</mn><mi>r</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></msup><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><mi>U</mi><mo>≤</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub></mrow></semantics></math> for uniform <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>U</mi></semantics></math>, each <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>r</mi></semantics></math>th moment tends to zero while the product’s stays one."
    ],
    [
     "Marginals alone",
     "Can we add two limits in law? Compare pairs with the same individual distributions but different dependence. The product rule from <a class=\"lesson-ref-link\" href=\"#lesson/characteristic-functions\">Lesson 1</a> explains where independence helps. Take <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><msub><mi>Y</mi><mi>n</mi></msub><mo>=</mo><mi>X</mi></mrow></semantics></math> a fair sign and target marginals <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>,</mo><mo>−</mo><mi>X</mi></mrow></semantics></math>. The sums are always <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mi>X</mi></mrow></semantics></math>, while the target sum is zero. If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>,</mo><msub><mi>Y</mi><mi>n</mi></msub></mrow></semantics></math> are independent within each pair and the target pair is independent, the product of the two marginal CFs converges to the CF of the target sum, proving the desired sum limit."
    ],
    [
     "Skorokhod’s representation",
     "For real-valued weak convergence, <button type=\"button\" class=\"term\" data-term=\"skorokhod\" aria-haspopup=\"dialog\">Skorokhod’s theorem</button> lets us construct copies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>V</mi><mi>n</mi></msub><mo>,</mo><mi>V</mi></mrow></semantics></math> on a new common space with the prescribed laws and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>V</mi><mi>n</mi></msub><mo>→</mo><mi>V</mi></mrow></semantics></math> almost surely. Apply continuity pathwise, then transfer the resulting distributional convergence using equality of laws. This proves continuous mapping in law. The new coupling need not preserve the original dependence."
    ]
   ],
   "proof": "Prove continuous mapping in probability by subsequences",
   "steps": [
    [
     "Extract a fast subsequence",
     "Assume <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>X</mi></mrow></semantics></math>. From any subsequence choose successively later indices <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>m</mi><mi>j</mi></msub></semantics></math> with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><msub><mi>m</mi><mi>j</mi></msub></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mn>1</mn><mi>/</mi><mi>j</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>&lt;</mo><msup><mn>2</mn><mrow><mo>−</mo><mi>j</mi></mrow></msup></mrow></semantics></math>. The first <button type=\"button\" class=\"term\" data-term=\"bc\" aria-haspopup=\"dialog\">Borel–Cantelli lemma</button> gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><msub><mi>m</mi><mi>j</mi></msub></msub><mo>→</mo><mi>X</mi></mrow></semantics></math> almost surely."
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
   "trap": "An almost surely convergent subsequence is insufficient. Every subsequence must admit a further subsequence converging almost surely to the stated target.",
   "context": {
    "goal": "Assume <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>X</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>g</mi></semantics></math> is measurable and continuous at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> with probability one. Prove that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mover><mo>→</mo><mi>P</mi></mover><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>.",
    "why": "We often need the square, logarithm or reciprocal of an estimate. Ordinary continuity acts on converging numbers, but convergence in probability alone need not give convergence along whole paths.",
    "idea": "Start with any subsequence. Extract a further one whose error probabilities are summable. On almost every path we can now apply ordinary continuity. Explain why this rules out every possible bad subsequence.",
    "connections": "<a class=\"lesson-ref-link\" href=\"#lesson/borel-cantelli\">Lesson 14</a> supplies the extraction argument. <a class=\"lesson-ref-link\" href=\"#lesson/studentization\">Lesson 17</a> applies the result to an inverse standard deviation, and <a class=\"lesson-ref-link\" href=\"#lesson/delta\">Lesson 18</a> applies it to a slope."
   },
   "start": {
    "hook": "Suppose an estimator gets close to the right input. Can you safely pass it through the next function in a pipeline?",
    "example": "Squaring <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>1.01</mn></semantics></math> gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>1.0201</mn></semantics></math>, close to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mn>1</mn><mn>2</mn></msup></semantics></math>. A threshold can behave differently. Define <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn></mrow></semantics></math> for positive <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math> and 0 otherwise. Inputs <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math> approach 0 but their outputs stay at 1, while <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>0</mn></mrow></semantics></math>.",
    "question": "Does one discontinuity always ruin the result?",
    "answer": "No. The limit must avoid the discontinuities with probability one. For this threshold, any limiting variable with zero probability of being exactly zero passes that test. A continuous normal density is one example.",
    "read": "Check where the input lands, then check continuity there. A function of two inputs needs the pair as its input. Two separate distributional limits can lose the pairing information. For almost sure convergence or convergence in probability on one space, coordinatewise convergence does give convergence of the pair."
   }
  },
  {
   "key": "slutsky",
   "intro": "The proof marked for the exam on photo 42 has three parts. First absorb a small shift. Then control a small multiplier by tightness. Finally subtract the constant coefficients and apply both results.",
   "concept": "Random coefficients with constant limits",
   "rule": "Start with a statistic <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>n</mi></msub></semantics></math> that <button type=\"button\" class=\"term\" data-term=\"weak\" aria-haspopup=\"dialog\">converges in distribution</button> to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math>. Multiply by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>A</mi><mi>n</mi></msub></semantics></math> and shift by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>B</mi><mi>n</mi></msub></semantics></math>. Assume <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>a</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>B</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>b</mi></mrow></semantics></math>, meaning these two errors relative to the fixed numbers <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>,</mo><mi>b</mi></mrow></semantics></math> vanish in probability. Then <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><msub><mi>B</mi><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>a</mi><mi>X</mi><mo>+</mo><mi>b</mi><mi>.</mi></mrow></semantics></math></span> The sequences can be dependent. Division works if the limiting denominator is nonzero, by applying continuous mapping to the reciprocal first.",
   "lab": "Watch the squeeze tighten",
   "prompt": "Start with a <button type=\"button\" class=\"term\" data-term=\"normal\" aria-haspopup=\"dialog\">standard normal</button> draw <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>n</mi></msub></semantics></math>. Independently add or subtract <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>=</mo><mn>1</mn><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math> with equal chance. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>=</mo><mn>4</mn></mrow></semantics></math> the shift is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>+</mo><mn>0.5</mn></mrow></semantics></math> or <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mn>0.5</mn></mrow></semantics></math>. Conditional on its sign the CDF at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math> is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Φ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo>−</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> or <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Φ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo>+</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. The solid curve averages the two dashed curves. A shift exactly equal in magnitude to the tolerance never exceeds it.",
   "more": [
    [
     "The threshold construction on photos 44–46",
     "To prove that a vanishing multiplier times a tight statistic goes to zero in probability, try a shrinking cutoff in the product argument from <a class=\"lesson-ref-link\" href=\"#lesson/stochastic-order\">Lesson 8</a>. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>U</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mn>0</mn></mrow></semantics></math> pick strictly increasing <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>N</mi><mi>j</mi></msub></semantics></math> with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>U</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mn>1</mn><mi>/</mi><mi>j</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mn>1</mn><mi>/</mi><mi>j</mi></mrow></semantics></math> for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>≥</mo><msub><mi>N</mi><mi>j</mi></msub></mrow></semantics></math>. Set <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>k</mi><mi>n</mi></msub><mo>=</mo><mn>1</mn><mi>/</mi><mi>j</mi></mrow></semantics></math> on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>N</mi><mi>j</mi></msub><mo>≤</mo><mi>n</mi><mo>&lt;</mo><msub><mi>N</mi><mrow><mi>j</mi><mo>+</mo><mn>1</mn></mrow></msub></mrow></semantics></math> and 1 initially. Then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>k</mi><mi>n</mi></msub><mo>↓</mo><mn>0</mn></mrow></semantics></math> and <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>U</mi><mi>n</mi></msub><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>η</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>U</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><msub><mi>k</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>η</mi><mi>/</mi><msub><mi>k</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> Tightness makes the second term vanish. Compare the moving cutoff to a large fixed one before taking the limit."
    ],
    [
     "The constant-coefficient step",
     "After removing the estimation errors, we still need the law of the rescaled and shifted limit. The rules from <a class=\"lesson-ref-link\" href=\"#lesson/characteristic-functions\">Lesson 1</a> let us handle positive, negative and zero scales at once. For every real <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mrow><mi>a</mi><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><mi>b</mi></mrow></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>b</mi></mrow></msup><msub><mi>φ</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>a</mi><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>b</mi></mrow></msup><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>a</mi><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Lévy gives the affine limit even if <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>=</mo><mn>0</mn></mrow></semantics></math>. Continuous mapping gives the same result."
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
   "trap": "You cannot replace the constant limits by arbitrary random limits using only marginal convergence. In the squeeze proof, the finite-sample error probabilities must stay until the limit in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> is taken.",
   "context": {
    "goal": "Suppose <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>X</mi></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>a</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>B</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>b</mi></mrow></semantics></math> for constants <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>,</mo><mi>b</mi></mrow></semantics></math>. Show that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><msub><mi>B</mi><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>a</mi><mi>X</mi><mo>+</mo><mi>b</mi></mrow></semantics></math> without assuming independence.",
    "why": "We usually estimate a scale or a shift from the same sample as the main statistic. This makes them dependent. We need to know when using those estimates preserves the limiting law.",
    "idea": "First deal with a small additive error. Then show that a small error in a multiplier still produces a small product. These two facts let us replace the random coefficients by their limits.",
    "connections": "Use the CDF bounds from <a class=\"lesson-ref-link\" href=\"#lesson/probability-law\">Lesson 11</a> and the tightness result from <a class=\"lesson-ref-link\" href=\"#lesson/stochastic-order\">Lesson 8</a>. <a class=\"lesson-ref-link\" href=\"#lesson/studentization\">Lesson 17</a> and <a class=\"lesson-ref-link\" href=\"#lesson/likelihood\">Lesson 21</a> both use the resulting replacement rule."
   },
   "start": {
    "hook": "You know the limiting behavior of a score, but your program also estimates a calibration multiplier and offset. When can you replace those estimates by constants?",
    "example": "Write a calibrated score as <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><msub><mi>B</mi><mi>n</mi></msub></mrow></semantics></math>. Suppose <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>A</mi><mi>n</mi></msub></semantics></math> is near 2 and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>B</mi><mi>n</mi></msub></semantics></math> near 1. For a raw score of 3, using 2.01 and 0.98 gives 7.01 instead of 7. The multiplier error contributes <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0.01</mn><mo>×</mo><mn>3</mn></mrow></semantics></math>, while the offset error contributes <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>−</mo><mn>0.02</mn></mrow></semantics></math>.",
    "question": "Why do we need to control the raw score?",
    "answer": "A multiplier error of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math> vanishes. If the raw score were <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>, their product would stay at 1. A finite limit in distribution makes the score bounded in probability, which prevents that persistent amplification.",
    "read": "Find the part with a limiting distribution and the parts that approach constants in probability. A random scale and the score may share data. Check that a limiting divisor is nonzero before taking a ratio."
   }
  },
  {
   "key": "studentization",
   "intro": "The CLT contains a population standard deviation that we usually do not know. Replacing it by a consistent estimate gives a statistic that can be calculated from the sample.",
   "concept": "Turn an unknown scale into a statistic",
   "rule": "A parameter <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math> is the fixed quantity of interest. Its <button type=\"button\" class=\"term\" data-term=\"estimator\" aria-haspopup=\"dialog\">estimator</button> <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub></semantics></math> is computed from <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> observations. Weak consistency means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>θ</mi></mrow></semantics></math>. Strong consistency means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mover><mo>→</mo><mrow><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">.</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">.</mi></mrow></mover><mi>θ</mi></mrow></semantics></math>. For i.i.d. observations with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>&lt;</mo><msup><mi>σ</mi><mn>2</mn></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math> let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>S</mi><mi>n</mi><mn>2</mn></msubsup><mo>=</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><msub><mo>∑</mo><mi>i</mi></msub><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>i</mi></msub><mo>−</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup></mrow></semantics></math>. Then <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mfrac><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow><msub><mi>S</mi><mi>n</mi></msub></mfrac><mover><mo>→</mo><mi>d</mi></mover><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> Define the ratio to be zero when <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>S</mi><mi>n</mi></msub><mo>=</mo><mn>0</mn></mrow></semantics></math>. This exception has vanishing probability.",
   "lab": "Estimate the denominator",
   "prompt": "Each of 2,000 independent samples contains <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> <button type=\"button\" class=\"term\" data-term=\"normal\" aria-haspopup=\"dialog\">standard normal</button> observations, with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>=</mo><mn>0</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>σ</mi><mo>=</mo><mn>1</mn></mrow></semantics></math>. Both curves start with the same scaled error. One divides by the true standard deviation 1, the other by the <button type=\"button\" class=\"term\" data-term=\"samplevar\" aria-haspopup=\"dialog\">sample standard deviation</button> <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>S</mi><mi>n</mi></msub></semantics></math>. If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>S</mi><mi>n</mi></msub><mo>=</mo><mn>0.5</mn></mrow></semantics></math>, this second error doubles in magnitude. Look for heavier tails at small <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>.",
   "more": [
    [
     "Strong consistency",
     "Can the variance estimate in <a class=\"lesson-ref-link\" href=\"#lesson/sample-variance\">Lesson 5</a> converge along almost every path? Apply the stronger law from <a class=\"lesson-ref-link\" href=\"#lesson/subsequences\">Lesson 20</a> to the two averages in its decomposition. For i.i.d. observations with finite second moment, the strong law applies both to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>i</mi></msub></semantics></math> and to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>X</mi><mi>i</mi><mn>2</mn></msubsup></semantics></math>. Consequently <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>S</mi><mi>n</mi><mn>2</mn></msubsup><mo>=</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><mo>∑</mo><msubsup><mi>X</mi><mi>i</mi><mn>2</mn></msubsup><mo>−</mo><msubsup><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi><mn>2</mn></msubsup><mo>→</mo><msup><mi>σ</mi><mn>2</mn></msup></mrow></semantics></math> almost surely. The fourth moment is unnecessary."
    ],
    [
     "A finite-sample distinction",
     "With normal observations and the denominator <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></semantics></math> in the variance, the usual studentized statistic has an exact <button type=\"button\" class=\"term\" data-term=\"student\" aria-haspopup=\"dialog\">Student</button> <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>t</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub></semantics></math> law. The lecture uses denominator <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>, multiplying that statistic by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mrow><mi>n</mi><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>n</mi><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></msqrt></semantics></math>. Both factors give the same asymptotic answer."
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
   "trap": "Do not assume a general sample mean and sample variance are independent. The fact that the estimated scale converges to a positive constant does the work.",
   "context": {
    "goal": "For i.i.d. data with finite positive variance, prove that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><msub><mi>S</mi><mi>n</mi></msub></mrow></semantics></math> converges in law to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, where <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>S</mi><mi>n</mi></msub></semantics></math> is the sample standard deviation.",
    "why": "The classical CLT divides by the true standard deviation. We rarely know it. Can the same observations supply both the numerator and the scale for a normal approximation?",
    "idea": "Separate the numerator from the reciprocal scale. The numerator has a limiting distribution and the reciprocal approaches a constant. Check why a sample with zero spread becomes negligible.",
    "connections": "Combine variance consistency from <a class=\"lesson-ref-link\" href=\"#lesson/sample-variance\">Lesson 5</a>, the CLT from <a class=\"lesson-ref-link\" href=\"#lesson/clt\">Lesson 6</a>, and the replacement rule from <a class=\"lesson-ref-link\" href=\"#lesson/slutsky\">Lesson 16</a>. <a class=\"lesson-ref-link\" href=\"#lesson/mapping\">Lesson 15</a> justifies taking the reciprocal square root."
   },
   "start": {
    "hook": "A standardized benchmark score uses the true variability of the system. You only have a sample. Can you estimate the variability from those same observations?",
    "example": "Suppose 100 observations have average 52 ms and sample standard deviation 10 ms. Test a proposed population mean of 50 ms. The estimated standard error is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>10</mn><mi>/</mi><msqrt><mn>100</mn></msqrt><mo>=</mo><mn>1</mn></mrow></semantics></math> ms. The observed difference is 2 ms, so the studentized score is 2.",
    "question": "Why divide by 1 ms when the sample spread is 10 ms?",
    "answer": "The 10 ms measures variation in individual observations. The 1 ms estimates the variation in a mean of 100 independent observations. A score of 2 counts standard errors of the mean.",
    "read": "Studentization means dividing an error by an estimated standard error. The CLT handles the numerator, consistency makes the sample spread approach the population spread, and Slutsky combines them. These are three distinct checks."
   }
  },
  {
   "key": "delta",
   "intro": "A transformation changes a small error by approximately its local slope. At a flat point the first-order term disappears and a different normalization may reveal the limit.",
   "concept": "Transform a root-n limit",
   "rule": "Estimate a fixed parameter <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math> with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub></semantics></math>. Suppose the <button type=\"button\" class=\"term\" data-term=\"root\" aria-haspopup=\"dialog\">scaled error</button> <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo>−</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> converges in law to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Z</mi><mo>∼</mo><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><msup><mi>τ</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, a normal variable of mean zero and variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>τ</mi><mn>2</mn></msup></semantics></math>. If the transformation <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>g</mi></semantics></math> has a derivative at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math>, its local slope <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> multiplies the limit. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mo stretchy=\"false\" form=\"prefix\">{</mo><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"false\" form=\"postfix\">}</mo><mover><mo>→</mo><mi>d</mi></mover><mi>g</mi><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>Z</mi><mi>.</mi></mrow></semantics></math></span> The <button type=\"button\" class=\"term\" data-term=\"asymptotic\" aria-haspopup=\"dialog\">limiting variance</button> is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>g</mi><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mn>2</mn></msup><msup><mi>τ</mi><mn>2</mn></msup></mrow></semantics></math>. If the derivative is zero, the first-order limit is the constant zero.",
   "lab": "Flatten the tangent",
   "prompt": "Use <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>x</mi><mn>2</mn></msup></mrow></semantics></math>. Each horizontal value <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>z</mi></semantics></math> stands for a possible scaled error, so the estimate is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>θ</mi><mo>+</mo><mi>z</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math>. Square it, subtract <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>θ</mi><mn>2</mn></msup></semantics></math> and multiply by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mi>n</mi></msqrt></semantics></math>. This gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mi>θ</mi><mi>z</mi><mo>+</mo><msup><mi>z</mi><mn>2</mn></msup><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math>. The tangent keeps only <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mi>θ</mi><mi>z</mi></mrow></semantics></math> since the slope of the square at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math> is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mi>θ</mi></mrow></semantics></math>. Try <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>θ</mi><mo>=</mo><mn>0</mn></mrow></semantics></math>.",
   "more": [
    [
     "The lecture route",
     "We want to replace a random slope by a constant using <a class=\"lesson-ref-link\" href=\"#lesson/mapping\">Lesson 15</a>. An intermediate point gives one way to find that slope. If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>g</mi></semantics></math> is differentiable in a neighborhood and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mi>′</mi></mrow></semantics></math> is continuous at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math>, the mean value theorem evaluates the slope at an intermediate point. Its distance from <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math> is bounded by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo>−</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></semantics></math>. The difference quotient proof below needs only differentiability at the target."
    ],
    [
     "When the derivative is zero",
     "A horizontal tangent makes the first-order limit collapse to zero. To find the remaining fluctuations, square the statistic from <a class=\"lesson-ref-link\" href=\"#lesson/clt\">Lesson 6</a> and use <a class=\"lesson-ref-link\" href=\"#lesson/mapping\">Lesson 15</a>. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>θ</mi><mo>=</mo><mn>0</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>x</mi><mn>2</mn></msup></mrow></semantics></math>, the identity <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><msubsup><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi><mn>2</mn></msubsup><mo>=</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msqrt><mi>n</mi></msqrt><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup></mrow></semantics></math> gives limit <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>τ</mi><mn>2</mn></msup><msubsup><mi>χ</mi><mn>1</mn><mn>2</mn></msubsup></mrow></semantics></math>. More generally, if <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>g</mi></semantics></math> is twice continuously differentiable nearby and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>0</mn></mrow></semantics></math>, Taylor’s formula yields the limit <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mfrac displaystyle=\"false\"><mn>1</mn><mn>2</mn></mfrac><mi>g</mi><mi>″</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><msup><mi>Z</mi><mn>2</mn></msup></mrow></semantics></math> at scale <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>."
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
     "The scaled change <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> equals <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>h</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><msub><mi>T</mi><mi>n</mi></msub></mrow></semantics></math>, including when the estimate equals the target. Slutsky gives the limit <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>Z</mi></mrow></semantics></math>, which is zero if the derivative vanishes."
    ]
   ],
   "trap": "Square the derivative when writing a variance. A root-n distributional limit gives weak consistency. It alone does not establish strong consistency.",
   "context": {
    "goal": "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo>−</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> has a normal limit <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Z</mi></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>g</mi></semantics></math> is differentiable at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math>, show that the scaled error after transformation has limit <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>Z</mi></mrow></semantics></math>.",
    "why": "A study may estimate a probability but report its log odds. A small error can grow or shrink under that transformation. The local slope tells us how much.",
    "idea": "Write the transformed error as the original error times a slope. Define the slope even when the estimate equals the target. This makes it continuous at the one point that matters.",
    "connections": "<a class=\"lesson-ref-link\" href=\"#lesson/stochastic-order\">Lesson 8</a> supplies consistency from the scaled limit. <a class=\"lesson-ref-link\" href=\"#lesson/mapping\">Lesson 15</a> and <a class=\"lesson-ref-link\" href=\"#lesson/slutsky\">Lesson 16</a> handle the slope and the product. The estimator in <a class=\"lesson-ref-link\" href=\"#lesson/likelihood\">Lesson 21</a> is one possible input."
   },
   "start": {
    "hook": "Suppose you estimate a quantity accurately, then report its square. How much does the transformation amplify the original error?",
    "example": "The target is 3 and the estimate is 3.01. The input error is 0.01. The output error is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mn>3.01</mn><mn>2</mn></msup><mo>−</mo><msup><mn>3</mn><mn>2</mn></msup><mo>=</mo><mn>0.0601</mn></mrow></semantics></math>. The slope of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>x</mi><mn>2</mn></msup></mrow></semantics></math> at 3 is 6, so multiplying the input error by the slope predicts <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>0.06</mn></semantics></math>. The leftover <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>0.0001</mn></semantics></math> is the squared input error.",
    "question": "What changes if the target is zero?",
    "answer": "At zero the slope is zero. An input error of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>0.01</mn></semantics></math> gives an output error of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>0.0001</mn></semantics></math>. If the original error has scale <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math>, the square has scale <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math>. We must zoom in further to see those fluctuations.",
    "read": "The derivative multiplies the limiting random variable. Its square multiplies the limiting variance. The proof checks that replacing the exact slope between the estimate and target by the derivative has negligible effect."
   }
  },
  {
   "key": "strong-law",
   "intro": "Can a single observation keep changing the average by a fixed amount? This question gives the necessary condition for the strong law and suggests how to prove sufficiency.",
   "concept": "Kolmogorov’s i.i.d. strong law",
   "rule": "For <button type=\"button\" class=\"term\" data-term=\"iid\" aria-haspopup=\"dialog\">i.i.d.</button> real observations, the average <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></semantics></math> <button type=\"button\" class=\"term\" data-term=\"as\" aria-haspopup=\"dialog\">converges almost surely</button> to some finite constant if and only if <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>. The constant is then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>=</mo><mi>𝔼</mi><msub><mi>X</mi><mn>1</mn></msub></mrow></semantics></math>. A weak law requires convergence in probability, while a strong law requires almost sure convergence. The definitions themselves do not require independence.",
   "lab": "Count the discarded observations",
   "prompt": "Each independent <button type=\"button\" class=\"term\" data-term=\"pareto\" aria-haspopup=\"dialog\">Pareto draw</button> is at least 1 and exceeds <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>≥</mo><mn>1</mn></mrow></semantics></math> with probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>x</mi><mrow><mo>−</mo><mi>a</mi></mrow></msup></semantics></math>. The exponent <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> controls how common large values are. At step <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>i</mi></semantics></math> replace the draw by zero if it exceeds <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>i</mi></semantics></math>. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>=</mo><mn>2</mn></mrow></semantics></math>, the fourth draw is discarded with probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mn>4</mn><mrow><mo>−</mo><mn>2</mn></mrow></msup><mo>=</mo><mn>1</mn><mi>/</mi><mn>16</mn></mrow></semantics></math>. Adding these probabilities gives the expected count through <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>.",
   "more": [
    [
     "Reduce to nonnegative variables",
     "To prove the strong law from a finite mean, we want increasing partial sums for the argument in <a class=\"lesson-ref-link\" href=\"#lesson/subsequences\">Lesson 20</a>. Splitting each draw by sign makes that possible. Assume integrability. Set <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>X</mi><mi>i</mi><mo>+</mo></msubsup><mo>=</mo><mo>max</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>i</mi></msub><mo>,</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>X</mi><mi>i</mi><mo>−</mo></msubsup><mo>=</mo><mo>max</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mo>−</mo><msub><mi>X</mi><mi>i</mi></msub><mo>,</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Each sequence is i.i.d. and both means are finite because <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>i</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>=</mo><msubsup><mi>X</mi><mi>i</mi><mo>+</mo></msubsup><mo>+</mo><msubsup><mi>X</mi><mi>i</mi><mo>−</mo></msubsup></mrow></semantics></math>. Prove the law separately for both parts, intersect their probability-one events and subtract. The two parts need not be independent."
    ],
    [
     "Discard only finitely many terms",
     "We need to discard unusually large observations without changing the limit. Combine the tail test in <a class=\"lesson-ref-link\" href=\"#lesson/moments-tails\">Lesson 12</a> with <a class=\"lesson-ref-link\" href=\"#lesson/borel-cantelli\">Lesson 14</a> to count the changes. Now let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>i</mi></msub><mo>≥</mo><mn>0</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>i</mi></msub><mo>=</mo><msub><mi>X</mi><mi>i</mi></msub><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><msub><mi>X</mi><mi>i</mi></msub><mo>≤</mo><mi>i</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub></mrow></semantics></math>. Then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>∑</mo><mi>i</mi></msub><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>i</mi></msub><mo>≠</mo><msub><mi>Y</mi><mi>i</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msub><mo>∑</mo><mi>i</mi></msub><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo>&gt;</mo><mi>i</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>. By the first lemma only finitely many changes occur almost surely. The pathwise sum of their differences eventually stops growing, so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><msub><mover><mi>Y</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>→</mo><mn>0</mn></mrow></semantics></math> almost surely."
    ],
    [
     "Recover the mean",
     "Before controlling the random error in <a class=\"lesson-ref-link\" href=\"#lesson/subsequences\">Lesson 20</a>, check whether discarding extreme observations has shifted the target in the long run. The <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Y</mi><mi>i</mi></msub></semantics></math> remain independent but usually have different laws. By identical distribution of the original data, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msub><mi>Y</mi><mi>i</mi></msub><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msub><mi>X</mi><mn>1</mn></msub><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><msub><mi>X</mi><mn>1</mn></msub><mo>≤</mo><mi>i</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>↑</mo><mi>μ</mi></mrow></semantics></math> by <button type=\"button\" class=\"term\" data-term=\"mct\" aria-haspopup=\"dialog\">monotone convergence</button>. <button type=\"button\" class=\"term\" data-term=\"cesaro\" aria-haspopup=\"dialog\">Cesàro averaging</button> gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msub><mover><mi>Y</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>→</mo><mi>μ</mi></mrow></semantics></math>. The next lesson handles the random fluctuations."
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
   "trap": "The first lemma is used to justify truncation. Necessity runs in the opposite direction and uses independence through the second lemma.",
   "context": {
    "goal": "Suppose i.i.d. sample means converge almost surely to a finite constant <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math>. Prove that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math> and that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>c</mi><mo>=</mo><mi>𝔼</mi><msub><mi>X</mi><mn>1</mn></msub></mrow></semantics></math>.",
    "why": "The weak law uses a finite first absolute moment. Is it really necessary? A single observation comparable in size to the entire sample can move the average by a fixed amount.",
    "idea": "Compare two consecutive averages to isolate the newest observation. A convergent path cannot keep making large jumps. Independence converts that observation into a restriction on the tail probabilities.",
    "connections": "Use <a class=\"lesson-ref-link\" href=\"#lesson/borel-cantelli\">Lesson 14</a> and the tail-sum test in <a class=\"lesson-ref-link\" href=\"#lesson/moments-tails\">Lesson 12</a> to deduce integrability. <a class=\"lesson-ref-link\" href=\"#lesson/weak-law\">Lesson 4</a> identifies the constant. <a class=\"lesson-ref-link\" href=\"#lesson/subsequences\">Lesson 20</a> proves the converse."
   },
   "start": {
    "hook": "Imagine computing a running average on a stream that never ends. Could an occasional enormous observation keep knocking the average away from its target?",
    "example": "If the first 99 values average 2 and the next value is 102, the new average is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>99</mn><mo>×</mo><mn>2</mn><mo>+</mo><mn>102</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mn>100</mn><mo>=</mo><mn>3</mn></mrow></semantics></math>. One observation 100 above the old average moved it by 1. At step <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>, an observation <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> above the previous average does exactly the same thing.",
    "question": "Could jumps of size 1 continue forever on a convergent path?",
    "answer": "No. Once all later averages are within 0.4 of the same limit, any two of them differ by at most 0.8. Repeated large jumps contradict convergence. This explains why we study observations comparable to their index.",
    "read": "The proof has two directions. For necessity, use consecutive averages to show that large jumps eventually stop. For sufficiency, truncate the data by setting extreme observations to zero, show that only finitely many were changed, then control the remaining fluctuations in <a class=\"lesson-ref-link\" href=\"#lesson/subsequences\">Lesson 20</a>."
   }
  },
  {
   "key": "subsequences",
   "intro": "The variance of a truncated observation can grow with its index. Check the averages at geometric indices first. Nonnegative partial sums then control every omitted time.",
   "concept": "The remaining half of the strong law",
   "rule": "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>i</mi></msub></semantics></math> be nonnegative <button type=\"button\" class=\"term\" data-term=\"iid\" aria-haspopup=\"dialog\">i.i.d.</button> observations of finite mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math>. The truncated observation <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>i</mi></msub><mo>=</mo><msub><mi>X</mi><mi>i</mi></msub><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><msub><mi>X</mi><mi>i</mi></msub><mo>≤</mo><mi>i</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub></mrow></semantics></math> keeps the value up to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>i</mi></semantics></math> and becomes zero above it. Pick a ratio <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>α</mi><mo>&gt;</mo><mn>1</mn></mrow></semantics></math>. The kth checkpoint <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>b</mi><mi>k</mi></msub><mo>=</mo><mo stretchy=\"false\" form=\"prefix\">⌊</mo><msup><mi>α</mi><mi>k</mi></msup><mo stretchy=\"false\" form=\"postfix\">⌋</mo></mrow></semantics></math> rounds <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>α</mi><mi>k</mi></msup></semantics></math> down to an integer. Our aim is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>→</mo><mi>μ</mi></mrow></semantics></math> almost surely. First show <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><munder><mo>∑</mo><mrow><mi>k</mi><mo>≥</mo><mn>1</mn></mrow></munder><mfrac><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msubsup><mi>X</mi><mn>1</mn><mn>2</mn></msubsup><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><msub><mi>X</mi><mn>1</mn></msub><mo>≤</mo><msub><mi>b</mi><mi>k</mi></msub><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow><msub><mi>b</mi><mi>k</mi></msub></mfrac><mo>&lt;</mo><mi>∞</mi><mi>.</mi></mrow></semantics></math></span> The series trades one power of the observation for the reciprocal of its first eligible index.",
   "lab": "Fill the gaps between checkpoints",
   "prompt": "With <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>α</mi><mo>=</mo><mn>2</mn></mrow></semantics></math> the <button type=\"button\" class=\"term\" data-term=\"floor\" aria-haspopup=\"dialog\">geometric checkpoints</button> are 2, 4, 8, 16 and so on. The example alternates 2 and 0. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>=</mo><mn>5</mn></mrow></semantics></math> the first five values add to 6, giving average <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>6</mn><mi>/</mi><mn>5</mn></mrow></semantics></math>. The sums at 4 and 8 are 4 and 8. Bounding both the sum and its divisor gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>4</mn><mi>/</mi><mn>8</mn><mo>≤</mo><mn>6</mn><mi>/</mi><mn>5</mn><mo>≤</mo><mn>8</mn><mi>/</mi><mn>4</mn></mrow></semantics></math>. Move <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>α</mi></semantics></math> toward one to narrow the bounds.",
   "more": [
    [
     "Why a subsequence alone is insufficient",
     "Can <a class=\"lesson-ref-link\" href=\"#lesson/borel-cantelli\">Lesson 14</a> turn a weak law into a strong law by checking only some sample sizes? With finite variance, Chebyshev gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>O</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>k</mi><mrow><mo>−</mo><mn>2</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> along <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>=</mo><msup><mi>k</mi><mn>2</mn></msup></mrow></semantics></math>. The first lemma then yields convergence on those indices. A sequence can behave differently between them, so a separate interpolation step is essential. The geometric argument works with just a first moment."
    ],
    [
     "Handle the floor explicitly",
     "We need integer sample sizes for <a class=\"lesson-ref-link\" href=\"#lesson/borel-cantelli\">Lesson 14</a>. Check that rounding preserves both geometric decay and the ratio between neighboring checkpoints. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>u</mi><mo>≥</mo><mn>1</mn></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>u</mi><mi>/</mi><mn>2</mn><mo>≤</mo><mo stretchy=\"false\" form=\"prefix\">⌊</mo><mi>u</mi><mo stretchy=\"false\" form=\"postfix\">⌋</mo><mo>≤</mo><mi>u</mi></mrow></semantics></math>. Thus <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msub><mi>b</mi><mi>k</mi></msub><mo>≤</mo><mn>2</mn><msup><mi>α</mi><mrow><mo>−</mo><mi>k</mi></mrow></msup></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>b</mi><mrow><mi>k</mi><mo>+</mo><mn>1</mn></mrow></msub><mi>/</mi><msub><mi>b</mi><mi>k</mi></msub><mo>→</mo><mi>α</mi></mrow></semantics></math>. Some initial checkpoints can repeat. They eventually increase strictly and repetitions do not affect convergence."
    ]
   ],
   "proof": "Prove sufficiency by geometric subsequences",
   "steps": [
    [
     "Bound the centered probability",
     "First take <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>i</mi></msub><mo>≥</mo><mn>0</mn></mrow></semantics></math> and set <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>i</mi></msub><mo>=</mo><msub><mi>X</mi><mi>i</mi></msub><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><msub><mi>X</mi><mi>i</mi></msub><mo>≤</mo><mi>i</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub></mrow></semantics></math>. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>α</mi><mo>&gt;</mo><mn>1</mn></mrow></semantics></math> use checkpoints <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>b</mi><mo>=</mo><msub><mi>b</mi><mi>k</mi></msub><mo>=</mo><mo stretchy=\"false\" form=\"prefix\">⌊</mo><msup><mi>α</mi><mi>k</mi></msup><mo stretchy=\"false\" form=\"postfix\">⌋</mo></mrow></semantics></math>. Independence and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>i</mi><mo>≤</mo><mi>b</mi></mrow></semantics></math> give <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>Var</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>Y</mi><mi>i</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msubsup><mi>X</mi><mn>1</mn><mn>2</mn></msubsup><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><msub><mi>X</mi><mn>1</mn></msub><mo>≤</mo><mi>b</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>. Therefore Chebyshev gives <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mover><mi>Y</mi><mo accent=\"true\">‾</mo></mover><mi>b</mi></msub><mo>−</mo><mi>𝔼</mi><msub><mover><mi>Y</mi><mo accent=\"true\">‾</mo></mover><mi>b</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mfrac><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msubsup><mi>X</mi><mn>1</mn><mn>2</mn></msubsup><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><msub><mi>X</mi><mn>1</mn></msub><mo>≤</mo><mi>b</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow><mrow><msup><mi>ε</mi><mn>2</mn></msup><mi>b</mi></mrow></mfrac><mi>.</mi></mrow></semantics></math></span>"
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
   "trap": "Never replace a floor by the number inside it in an exact equality. Keep the geometric bound inside the expectation until the factor <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>x</mi><mn>2</mn></msup></semantics></math> has been reduced to a constant times <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>.",
   "context": {
    "goal": "Finish the other direction of the strong law. For i.i.d. integrable observations, prove <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>→</mo><mi>μ</mi></mrow></semantics></math> almost surely for all sample sizes, even if the variance is infinite.",
    "why": "Truncation controls isolated large observations. We still have to stop the many smaller fluctuations from accumulating. Summing a separate variance bound at every sample size can fail.",
    "idea": "Check a sequence of geometrically spaced sample sizes first. For nonnegative data, the partial sums can only increase, so neighboring checkpoints bound the intervening sums. Then let the spacing ratio approach one.",
    "connections": "<a class=\"lesson-ref-link\" href=\"#lesson/strong-law\">Lesson 19</a> shows why truncating a few large observations preserves the limit. <a class=\"lesson-ref-link\" href=\"#lesson/borel-cantelli\">Lesson 14</a> controls the checkpoint errors. Compare this guarantee along almost every path with the single-time probability bound in <a class=\"lesson-ref-link\" href=\"#lesson/weak-law\">Lesson 4</a>."
   },
   "start": {
    "hook": "You check a streaming algorithm at sample sizes 4, 8, 16 and so on. Even if every checkpoint looks right, what can you say about the steps in between?",
    "example": "Suppose all inputs are nonnegative. The running total is 12 at time 4 and 20 at time 8. At time 5 the total must be between 12 and 20, so the average lies between <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>12</mn><mi>/</mi><mn>5</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>20</mn><mi>/</mi><mn>5</mn></mrow></semantics></math>. The total can only increase even though the average can go down.",
    "question": "Why bring neighboring checkpoints closer together?",
    "answer": "The bounds compare different denominators. With checkpoints that double, the ratio between them stays near 2, leaving a wide gap. We prove the result for each of a countable collection of ratios approaching 1. That makes both bounds approach the same mean.",
    "read": "Use sparse checkpoints to make the error probabilities summable. Then use increasing partial sums to fill the gaps. For signed inputs apply the argument to positive and negative parts separately. The floor symbol rounds a checkpoint down to a whole number of observations."
   }
  },
  {
   "key": "likelihood",
   "intro": "Fix the observations and vary the parameter. The strong law explains the limiting objective, while the score CLT and the curvature of that objective determine how far its maximizer moves.",
   "concept": "Likelihood, score and information",
   "rule": "Suppose the observations <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>i</mi></msub></semantics></math> are <button type=\"button\" class=\"term\" data-term=\"iid\" aria-haspopup=\"dialog\">i.i.d.</button> under an unknown true parameter <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>θ</mi><mn>0</mn></msub></semantics></math>. For a candidate <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math> in the allowed set <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Θ</mi></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>f</mi><mi>θ</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>x</mi><mi>i</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> gives the <button type=\"button\" class=\"term\" data-term=\"mass\" aria-haspopup=\"dialog\">probability mass</button> or <button type=\"button\" class=\"term\" data-term=\"density\" aria-haspopup=\"dialog\">density</button> at the observed value <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>x</mi><mi>i</mi></msub></semantics></math>. Independence lets us multiply these values to obtain the likelihood <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>L</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msub><mo>∏</mo><mi>i</mi></msub><msub><mi>f</mi><mi>θ</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>x</mi><mi>i</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Taking the natural logarithm turns the product into a sum. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>ℓ</mo><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><munder><mo>∑</mo><mi>i</mi></munder><mo>log</mo><msub><mi>f</mi><mi>θ</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>x</mi><mi>i</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> A <button type=\"button\" class=\"term\" data-term=\"mle\" aria-haspopup=\"dialog\">maximum likelihood estimate</button> (MLE) <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub></semantics></math> maximizes that sum. The <button type=\"button\" class=\"term\" data-term=\"score\" aria-haspopup=\"dialog\">score</button> <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>U</mi><mi>n</mi></msub><mo>=</mo><msub><mo>ℓ</mo><mi>n</mi></msub><mi>′</mi></mrow></semantics></math> is its slope with respect to the candidate. If the function is differentiable at an interior maximum, the slope there is zero. Check the boundary and global optimality separately.",
   "lab": "Where does the score vanish?",
   "prompt": "Each <button type=\"button\" class=\"term\" data-term=\"bernoulli\" aria-haspopup=\"dialog\">Bernoulli trial</button> contributes <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>p</mi></semantics></math> for a success and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>−</mo><mi>p</mi></mrow></semantics></math> for a failure. With 13 successes out of 20 the observed sequence has likelihood <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>p</mi><mn>13</mn></msup><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo>−</mo><mi>p</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>7</mn></msup></mrow></semantics></math>. The best fit is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>13</mn><mi>/</mi><mn>20</mn><mo>=</mo><mn>0.65</mn></mrow></semantics></math>. Subtracting the maximum log likelihood makes the peak height zero. Change the count <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> to 0 or 20 and check the boundary.",
   "more": [
    [
     "From a pointwise limit to an argmax",
     "Why should the maximizer approach the true parameter? The strong law from <a class=\"lesson-ref-link\" href=\"#lesson/subsequences\">Lesson 20</a> controls one fixed parameter at a time. We need an extra argument because the maximizer moves with the data. For fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math> with integrable log density, the strong law gives <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mfrac><mrow><msub><mo>ℓ</mo><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow><mi>n</mi></mfrac><mover><mo>→</mo><mrow><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">.</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">.</mi></mrow></mover><mi>Q</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msub><mi>𝔼</mi><msub><mi>θ</mi><mn>0</mn></msub></msub><mo>log</mo><msub><mi>f</mi><mi>θ</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> Under common support, <button type=\"button\" class=\"term\" data-term=\"jensen\" aria-haspopup=\"dialog\">Jensen’s inequality</button> gives <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Q</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><mi>Q</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>θ</mi><mn>0</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mo>log</mo><msub><mi>𝔼</mi><msub><mi>θ</mi><mn>0</mn></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mfrac><mrow><msub><mi>f</mi><mi>θ</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow><mrow><msub><mi>f</mi><msub><mi>θ</mi><mn>0</mn></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></mfrac><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>=</mo><mn>0</mn><mi>.</mi></mrow></semantics></math></span> <button type=\"button\" class=\"term\" data-term=\"identifiable\" aria-haspopup=\"dialog\">Identifiability</button> gives uniqueness. For strong consistency, assume uniform almost sure convergence and a strictly positive gap between <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Q</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>θ</mi><mn>0</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and the supremum outside each neighborhood. Once the uniform error is below one third of that gap, every maximizer lies inside the neighborhood. Use radii <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>m</mi></mrow></semantics></math>."
    ],
    [
     "Work the Bernoulli example",
     "For the coin in <a class=\"lesson-ref-link\" href=\"#lesson/characteristic-functions\">Lesson 1</a>, check how maximizing the likelihood recovers the sample proportion and when the score equation has a solution. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> successes in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> independent trials and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>&lt;</mo><mi>p</mi><mo>&lt;</mo><mn>1</mn></mrow></semantics></math>, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>ℓ</mo><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>p</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>k</mi><mo>log</mo><mi>p</mi><mo>+</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>n</mi><mo>−</mo><mi>k</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>log</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo>−</mo><mi>p</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> Differentiate to obtain <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>U</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>p</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mfrac><mrow><mi>k</mi><mo>−</mo><mi>n</mi><mi>p</mi></mrow><mrow><mi>p</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo>−</mo><mi>p</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></mfrac><mi>.</mi></mrow></semantics></math></span> For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>&lt;</mo><mi>k</mi><mo>&lt;</mo><mi>n</mi></mrow></semantics></math> the score changes from positive to negative at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mover><mi>p</mi><mo accent=\"true\">̂</mo></mover><mo>=</mo><mi>k</mi><mi>/</mi><mi>n</mi></mrow></semantics></math>. On <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math> the all-failure and all-success samples maximize at endpoints. For true <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>&lt;</mo><msub><mi>p</mi><mn>0</mn></msub><mo>&lt;</mo><mn>1</mn></mrow></semantics></math>, the strong law gives consistency and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>I</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>p</mi><mn>0</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msub><mi>p</mi><mn>0</mn></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo>−</mo><msub><mi>p</mi><mn>0</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>."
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
   "trap": "For continuous observations, likelihood uses a density. The probability of observing one exact data vector is zero. A pointwise strong law alone does not justify moving a maximizer through a limit.",
   "context": {
    "goal": "For a consistent interior solution of the score equation with finite positive information and the stated curvature control, derive the limiting normal law of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo>−</mo><msub><mi>θ</mi><mn>0</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and its variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>I</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>θ</mi><mn>0</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>.",
    "why": "Consistency says the estimate approaches the true parameter. To report uncertainty we need its typical error. A steeply curved log likelihood moves its maximizer less in response to the same random change in slope.",
    "idea": "Expand the score between the true value and its estimated zero. Solve for the error as a ratio. Check separately that the score has a normal limit after scaling and that the normalized curvature stabilizes even at a random intermediate point.",
    "connections": "<a class=\"lesson-ref-link\" href=\"#lesson/clt\">Lesson 6</a> supplies the score limit. <a class=\"lesson-ref-link\" href=\"#lesson/slutsky\">Lesson 16</a> combines it with the curvature limit. <a class=\"lesson-ref-link\" href=\"#lesson/delta\">Lesson 18</a> then lets us report a smooth transformation of the fitted parameter."
   },
   "start": {
    "hook": "Training a model by minimizing negative log likelihood is familiar in machine learning. What does that loss tell you about the true parameter and the uncertainty of the fitted value?",
    "example": "Suppose a model predicts the same success probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>p</mi></semantics></math> for every trial. In four independent trials we observe three successes and one failure. The probability of this exact sequence is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>p</mi><mn>3</mn></msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo>−</mo><mi>p</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>p</mi><mo>=</mo><mn>0.5</mn></mrow></semantics></math> it is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>0.0625</mn></semantics></math>. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>p</mi><mo>=</mo><mn>0.75</mn></mrow></semantics></math> it is about <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mn>0.1055</mn></semantics></math>. We hold the data fixed and vary the candidate <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>p</mi></semantics></math>.",
    "question": "Would setting the probability to 1 fit even better?",
    "answer": "No. The observed failure would become impossible. The likelihood is zero there. In this example the maximum occurs at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>3</mn><mi>/</mi><mn>4</mn></mrow></semantics></math>, the observed success fraction. With all successes the maximum over the closed interval would be at the boundary.",
    "read": "The score is the gradient of log likelihood, which is a derivative for one parameter. At a smooth interior maximum the score vanishes. Curvature tells us how quickly the score changes. The proof divides a random score by a stabilizing curvature to quantify estimation error."
   }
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
   "The common CF is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi></mrow></msup><mo>+</mo><msup><mi>e</mi><mrow><mo>−</mo><mi>i</mi><mi>t</mi></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mn>2</mn><mo>=</mo><mo>cos</mo><mi>t</mi></mrow></semantics></math>. Use <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>cos</mo><mi>u</mi><mo>=</mo><mn>1</mn><mo>−</mo><msup><mi>u</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>u</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mo>cos</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>n</mi></msup><mo>→</mo><mn>1</mn></mrow></semantics></math></span> <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mo>cos</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>/</mi><msqrt><mi>n</mi></msqrt><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>n</mi></msup><mo>→</mo><msup><mi>e</mi><mrow><mo>−</mo><msup><mi>t</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></msup></mrow></semantics></math></span> In the first case the total quadratic contribution is order <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math>. In the second it survives. Lévy gives a constant zero and a standard normal respectively.",
   null,
   {
    "goal": "For independent fair signs, compare the limiting laws of the sum divided by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> and the same sum divided by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mi>n</mi></msqrt></semantics></math>.",
    "why": "Both statistics use exactly the same tosses. Why does one settle at a constant while the other retains random fluctuations?",
    "idea": "Write each CF as a power of a cosine. Track the size of the quadratic term after all <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> factors are combined.",
    "connections": "<a class=\"lesson-ref-link\" href=\"#lesson/moments\">Lesson 2</a> gives the local expansion. The two scales explain the different conclusions of <a class=\"lesson-ref-link\" href=\"#lesson/weak-law\">Lesson 4</a> and <a class=\"lesson-ref-link\" href=\"#lesson/clt\">Lesson 6</a>."
   }
  ],
  [
   0,
   "Find the missing MGF hypothesis.",
   "Suppose <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Y</mi><mo>≥</mo><mn>1</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>Y</mi><mo>&gt;</mo><mi>y</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn><mi>/</mi><mi>y</mi></mrow></semantics></math> for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>y</mi><mo>≥</mo><mn>1</mn></mrow></semantics></math>. Put <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mo>−</mo><mi>Y</mi></mrow></semantics></math>. Show that all positive MGF arguments give finite values even though the first absolute moment is infinite.",
   "Bound <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>t</mi><mi>X</mi></mrow></msup></semantics></math> for positive <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> and use the tail integral for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Y</mi></semantics></math>.",
   "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>e</mi><mrow><mi>t</mi><mi>X</mi></mrow></msup><mo>=</mo><msup><mi>e</mi><mrow><mo>−</mo><mi>t</mi><mi>Y</mi></mrow></msup><mo>≤</mo><mn>1</mn></mrow></semantics></math>. Yet <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>=</mo><mn>1</mn><mo>+</mo><msubsup><mo>∫</mo><mn>1</mn><mi>∞</mi></msubsup><msup><mi>y</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><mspace width=\"0.167em\"></mspace><mi>d</mi><mi>y</mi><mo>=</mo><mi>∞</mi></mrow></semantics></math>. A positive argument controls only the right tail. Finiteness on an open interval around zero controls both tails.",
   null,
   {
    "goal": "Construct a variable with a finite moment generating function for every positive argument but an infinite first absolute moment.",
    "why": "A decaying exponential can conceal a heavy tail. Checking the moment generating function only on one side of zero can therefore give misleading evidence about moments.",
    "idea": "Make the heavy tail point to the left. Bound its exponential for positive arguments, then calculate the absolute mean separately from its tail probabilities.",
    "connections": "Revisit the two-sided MGF assumption in <a class=\"lesson-ref-link\" href=\"#lesson/characteristic-functions\">Lesson 1</a> and the moment test of <a class=\"lesson-ref-link\" href=\"#lesson/moments-tails\">Lesson 12</a>."
   }
  ],
  [
   4,
   "Prove the tower property from the definition.",
   "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Y</mi></semantics></math> be integrable, so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Y</mi><mo>∈</mo><msup><mi>L</mi><mn>1</mn></msup></mrow></semantics></math>. The <button type=\"button\" class=\"term\" data-term=\"sigmafield\" aria-haspopup=\"dialog\">σ-algebras</button> <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>𝒢</mi></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ℋ</mi></semantics></math> represent available information. <button type=\"button\" class=\"term\" data-term=\"conditional\" aria-haspopup=\"dialog\">Conditioning</button> on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>𝒢</mi></semantics></math> means averaging using only that information. If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝒢</mi><mo>⊆</mo><mi>ℋ</mi></mrow></semantics></math>, prove <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>Y</mi><mo>∣</mo><mi>ℋ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>∣</mo><mi>𝒢</mi><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>Y</mi><mo>∣</mo><mi>𝒢</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> almost surely.",
   "Test the defining identity against any event in the smaller σ-algebra.",
   "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>U</mi><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>Y</mi><mo>∣</mo><mi>ℋ</mi><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>V</mi><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>Y</mi><mo>∣</mo><mi>𝒢</mi><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>. For every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>A</mi><mo>∈</mo><mi>𝒢</mi></mrow></semantics></math>, we also have <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>A</mi><mo>∈</mo><mi>ℋ</mi></mrow></semantics></math>. Hence <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>U</mi><msub><mn>𝟏</mn><mi>A</mi></msub><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>Y</mi><msub><mn>𝟏</mn><mi>A</mi></msub><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>V</mi><msub><mn>𝟏</mn><mi>A</mi></msub><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>.</mi></mrow></semantics></math></span> Since <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>V</mi></semantics></math> is integrable and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>𝒢</mi></semantics></math>-measurable, it satisfies the defining conditions for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>U</mi><mo>∣</mo><mi>𝒢</mi><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>. Uniqueness gives equality almost surely.",
   "conditional",
   {
    "goal": "Prove that conditioning first on finer information and then on coarser information gives the same prediction as conditioning directly on the coarser information.",
    "why": "Imagine predicting a score using a student’s class and study hours, then averaging those predictions within each class. Why should this reproduce the class-level prediction?",
    "idea": "Test the defining integral identity on each event in the smaller collection. Such an event also belongs to the larger collection, so both predictions can be compared with the same original variable.",
    "connections": "<a class=\"lesson-ref-link\" href=\"#lesson/bootstrap\">Lesson 10</a> distinguishes averaging over resamples with the data fixed from averaging over different data sets. The tower property explains how these two averages fit together."
   }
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
   "title": "Distribution or law",
   "aliases": "~ ∼ distributed as follows distribution population support",
   "body": "A distribution specifies the probabilities of the possible values or ranges of a random variable. Read <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>∼</mo><mi>D</mi></mrow></semantics></math> as “X has distribution D.” Two independent fair tosses share the same law even when they give different results. The support describes where the probability is concentrated.",
   "category": "Probability"
  },
  "indicator": {
   "title": "Indicator",
   "aliases": "1_A 1{ } 𝟙 𝐈 𝟏 characteristic of an event",
   "body": "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mn>𝟏</mn><mi>A</mi></msub></semantics></math> is 1 on the event <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>A</mi></semantics></math> and 0 otherwise. For example, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><mi>X</mi><mo>≤</mo><mn>3</mn><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub></semantics></math> records whether <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> is at most 3. Its expected value is the probability of that event.",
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
   "body": "A residual <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>i</mi></msub><mo>−</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></mrow></semantics></math> is an observation minus the sample mean. Here <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>S</mi><mi>n</mi><mn>2</mn></msubsup></semantics></math> averages the squared residuals using denominator <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>, and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>S</mi><mi>n</mi></msub></semantics></math> is its nonnegative square root. Dividing the sum of squares by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></semantics></math> instead gives the usual unbiased variance estimate for i.i.d. data when <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>&gt;</mo><mn>1</mn></mrow></semantics></math>.",
   "category": "Probability"
  },
  "iid": {
   "title": "Independent and identically distributed",
   "aliases": "iid i.i.d. independent independence draws mutually",
   "body": "“Identically distributed” means every draw has the same probability law. Independence means the probability of any finite collection of separate conditions on distinct draws factors into the product of their probabilities. Repeating a fair toss independently is i.i.d. Copying the first result each time preserves its law but creates dependence.",
   "category": "Probability"
  },
  "joint": {
   "title": "Joint law, marginals and coupling",
   "aliases": "dependent dependence pairing random vector joint convergence marginal",
   "body": "A joint law describes a pair <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo>,</mo><mi>Y</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></semantics></math> together. Its marginals describe each coordinate alone. A coupling is a choice of joint law with specified marginals. For a fair sign <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math>, both <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo>,</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo>,</mo><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></semantics></math> have fair marginals. Their sums are <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mi>X</mi></mrow></semantics></math> and 0. Joint convergence concerns the whole vector.",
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
   "body": "A discrete variable puts probabilities on individual points. Its mass function assigns <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>p</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo>=</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. A point with positive probability is an atom and causes a CDF jump of that size. A lattice law lives on evenly spaced grid points, possibly skipping some.",
   "category": "Probability"
  },
  "density": {
   "title": "Probability density",
   "aliases": "f(x) PDF continuous area histogram frequency",
   "body": "A density <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>f</mi></semantics></math> is nonnegative and integrates to 1. The probability of an interval is the area under <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>f</mi></semantics></math> over that interval. A single point has probability zero, even where the density is high. In a density histogram, the area of a bar is its fraction of observations.",
   "category": "Probability"
  },
  "cdf": {
   "title": "Cumulative distribution function",
   "aliases": "CDF F(x) F_X Fn F_n cutoff cumulative tail probability",
   "body": "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo>≤</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> is the chance of landing at or below cutoff <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>−</mo><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> is the right tail. The left limit <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo>−</mo><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> counts values strictly below <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>. For a fair coin coded 0 and 1, the CDF is 0 below 0, one half from 0 up to 1, and 1 from 1 onward.",
   "category": "Probability"
  },
  "empirical": {
   "title": "Empirical distribution",
   "aliases": "empirical CDF F_n observed frequency",
   "body": "Place weight <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math> on each observed entry. Repeated values collect multiple weights. For data <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>,</mo><mn>0</mn><mo>,</mo><mn>1</mn></mrow></semantics></math>, this gives mass <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mi>/</mi><mn>3</mn></mrow></semantics></math> at 1 and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mn>3</mn></mrow></semantics></math> at 0. The empirical CDF at a cutoff is the fraction of entries at or below it.",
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
   "aliases": "conditioning E[Y|G] G H conditional probability given P* E*",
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
   "body": "All probability is at one number <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math>. Then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mi>c</mi></mrow></semantics></math> almost surely, its variance is zero, its CDF steps from 0 to 1 at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math> and its CF is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>c</mi></mrow></msup></semantics></math>. A nondegenerate law puts probability on more than one possible value.",
   "category": "Distributions"
  },
  "uniform": {
   "title": "Uniform",
   "aliases": "U Unif(a,b) uniform measure continuous interval",
   "body": "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>&lt;</mo><mi>b</mi></mrow></semantics></math>, a uniform draw on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>a</mi><mo>,</mo><mi>b</mi><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math> has constant density <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>b</mi><mo>−</mo><mi>a</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> on the interval and zero outside. A subinterval gets its length divided by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>b</mi><mo>−</mo><mi>a</mi></mrow></semantics></math>. Thus for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>U</mi></semantics></math> uniform on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>U</mi><mo>≤</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>u</mi></mrow></semantics></math> for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>≤</mo><mi>u</mi><mo>≤</mo><mn>1</mn></mrow></semantics></math>. A uniform choice of one of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> indices gives each index probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math>.",
   "category": "Distributions"
  },
  "normal": {
   "title": "Normal or Gaussian",
   "aliases": "N(μ,σ²) N(0,1) Z standard normal Φ bell curve",
   "body": "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>μ</mi><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> is a symmetric bell curve centered at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math> with variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>σ</mi><mn>2</mn></msup><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>. The second parameter is the variance. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Z</mi><mo>∼</mo><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> the density is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>e</mi><mrow><mo>−</mo><msup><mi>z</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></msup><mi>/</mi><msqrt><mrow><mn>2</mn><mi>π</mi></mrow></msqrt></mrow></semantics></math> and the CDF is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Φ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>z</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>Z</mi><mo>≤</mo><mi>z</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. The variable <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>+</mo><mi>σ</mi><mi>Z</mi></mrow></semantics></math> has the stated general normal law.",
   "category": "Distributions"
  },
  "exponential": {
   "title": "Exponential",
   "aliases": "Exp(λ) rate waiting time skewed lambda",
   "body": "A nonnegative waiting time with rate <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>λ</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> satisfies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo>&gt;</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>e</mi><mrow><mo>−</mo><mi>λ</mi><mi>x</mi></mrow></msup></mrow></semantics></math> for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>≥</mo><mn>0</mn></mrow></semantics></math>. Its mean is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>λ</mi></mrow></semantics></math> and variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msup><mi>λ</mi><mn>2</mn></msup></mrow></semantics></math>. At rate 1 the chance of waiting longer than one unit is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup></semantics></math>, about 37%. The long right tail makes it skewed.",
   "category": "Distributions"
  },
  "chisq": {
   "title": "Chi-square",
   "aliases": "chi square chi squared χ χ² chi2 df degrees of freedom",
   "body": "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>χ</mi><mi>k</mi><mn>2</mn></msubsup></semantics></math> is the distribution of the sum of squares of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> independent standard normals. The integer <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> counts degrees of freedom here. With one normal <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Z</mi></semantics></math>, the square <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>Z</mi><mn>2</mn></msup></semantics></math> is nonnegative and has law <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>χ</mi><mn>1</mn><mn>2</mn></msubsup></semantics></math>.",
   "category": "Distributions"
  },
  "student": {
   "title": "Student’s t",
   "aliases": "t t distribution t-test t statistic degrees of freedom df ν",
   "body": "For independent <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Z</mi><mo>∼</mo><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>V</mi><mo>∼</mo><msubsup><mi>χ</mi><mi>ν</mi><mn>2</mn></msubsup></mrow></semantics></math>, the ratio <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Z</mi><mi>/</mi><msqrt><mrow><mi>V</mi><mi>/</mi><mi>ν</mi></mrow></msqrt></mrow></semantics></math> has Student’s <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>t</mi><mi>ν</mi></msub></semantics></math> law. The uncertain denominator makes its tails heavier than normal. With a normal sample and a variance estimate using <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></semantics></math>, the usual statistic has <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ν</mi><mo>=</mo><mi>n</mi><mo>−</mo><mn>1</mn></mrow></semantics></math> degrees of freedom.",
   "category": "Distributions"
  },
  "pareto": {
   "title": "Pareto",
   "aliases": "heavy tails power law tail exponent a",
   "body": "For the version here <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>≥</mo><mn>1</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo>&gt;</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>x</mi><mrow><mo>−</mo><mi>a</mi></mrow></msup></mrow></semantics></math> for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>≥</mo><mn>1</mn></mrow></semantics></math>, with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>. Doubling the cutoff multiplies the tail probability by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mn>2</mn><mrow><mo>−</mo><mi>a</mi></mrow></msup></semantics></math>. Integrating that tail gives a finite mean exactly for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>&gt;</mo><mn>1</mn></mrow></semantics></math>. With <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>=</mo><mn>1</mn></mrow></semantics></math> even the first absolute moment diverges.",
   "category": "Distributions"
  },
  "stable": {
   "title": "Stable law",
   "aliases": "stability heavy tails domain of attraction",
   "body": "A nonconstant random variable has a stable law if adding independent copies gives the same law up to a positive scale and shift for every number of copies. Normal laws are one example. A domain of attraction consists of starting laws whose suitably centered and scaled independent sums converge to the specified law.",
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
   "aliases": "CF φ ϕ phi varphi frequency Fourier transform e^itX",
   "body": "Choose a real frequency <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>. For each possible value <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math> mark the point <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>x</mi></mrow></msup></semantics></math> on the unit circle, then take the probability-weighted average. This is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>e</mi><mrow><mi>i</mi><mi>t</mi><mi>X</mi></mrow></msup><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></mrow></semantics></math>. The integral against <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>d</mi><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> means this same average using the law of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math>. All frequencies together determine that law.",
   "category": "Notation"
  },
  "bochner": {
   "title": "Bochner’s theorem",
   "aliases": "Bochner positive definite Fourier",
   "body": "A function is a characteristic function if and only if it is continuous at zero, equals 1 there, and is positive definite. The last condition tests every finite choice of frequencies and complex weights. For a genuine CF the test sum is an expected squared modulus, so it can never be negative.",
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
   "body": "Continuity at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math> means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>y</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> approaches <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> when <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>y</mi></semantics></math> approaches <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>. A CDF is continuous at a point with no atom. Uniform continuity means that for every allowed output error one input tolerance works at every starting point. In the CF proof, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>h</mi></semantics></math> is the input step and the bound works for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>.",
   "category": "Notation"
  },
  "sup": {
   "title": "Supremum and infimum",
   "aliases": "sup inf max min upper bound lower bound worst case",
   "body": "The supremum is the least upper bound, even if never attained. For example, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>sup</mo><mrow><mn>0</mn><mo>&lt;</mo><mi>x</mi><mo>&lt;</mo><mn>1</mn></mrow></msub><mi>x</mi><mo>=</mo><mn>1</mn></mrow></semantics></math> although 1 is excluded. The infimum is the greatest lower bound. For two CDFs the supremum of their absolute difference measures the largest possible vertical gap, allowing limits just before jumps.",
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
   "aliases": "⌊ ⌋ floor α alpha geometric series ratio b_k",
   "body": "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"false\" form=\"prefix\">⌊</mo><mi>x</mi><mo stretchy=\"false\" form=\"postfix\">⌋</mo></mrow></semantics></math> is the largest integer at most <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>. For example, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"false\" form=\"prefix\">⌊</mo><mn>2.9</mn><mo stretchy=\"false\" form=\"postfix\">⌋</mo><mo>=</mo><mn>2</mn></mrow></semantics></math>. A geometric sequence multiplies by a fixed ratio each step. Flooring the terms can cause repetitions. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>&lt;</mo><mi>q</mi><mo>&lt;</mo><mn>1</mn></mrow></semantics></math>, the infinite sum starting at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>q</mi><mi>K</mi></msup></semantics></math> equals <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>q</mi><mi>K</mi></msup><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo>−</mo><mi>q</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>.",
   "category": "Notation"
  },
  "order": {
   "title": "Little-o, big-O and equivalence",
   "aliases": "o O o(1) O(1) ~ ∼ asymptotic equivalent bounded ratio rate",
   "body": "For an eventually positive scale <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>a</mi><mi>n</mi></msub></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>b</mi><mi>n</mi></msub><mo>=</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>a</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>b</mi><mi>n</mi></msub><mi>/</mi><msub><mi>a</mi><mi>n</mi></msub><mo>→</mo><mn>0</mn></mrow></semantics></math>. Big-O means that ratio stays bounded in absolute value. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>b</mi><mi>n</mi></msub><mo>∼</mo><msub><mi>a</mi><mi>n</mi></msub></mrow></semantics></math> means the ratio tends to 1. For example, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msup><mi>n</mi><mn>2</mn></msup><mo>=</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Between a variable and a distribution, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mo>∼</mo></semantics></math> instead reads “has law.”",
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
   "aliases": "weak convergence in law d →d ⇒ X_n limit CDF",
   "body": "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>X</mi></mrow></semantics></math> means the CDFs approach <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> at every continuity point <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math> of that CDF. It describes distributions. Variables with matching histograms can disagree on individual outcomes. The variables can even live on different probability spaces.",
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
   "title": "Convergence in rth mean",
   "aliases": "L^r Lr Lʳ L^1 L1 L2 mean square MSE moment convergence",
   "body": "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>∈</mo><msup><mi>L</mi><mi>r</mi></msup></mrow></semantics></math> means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math> for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>. Convergence in this mode requires <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>→</mo><mn>0</mn></mrow></semantics></math>. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>1</mn></mrow></semantics></math> this measures average absolute error. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>2</mn></mrow></semantics></math> the quantity is mean squared error, or MSE. A rare large value can keep it high.",
   "category": "Limits"
  },
  "tight": {
   "title": "Tightness",
   "aliases": "tight O_p(1) Op bounded in probability tail budget η eta M",
   "body": "For each allowed tail probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>η</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, choose a finite cutoff <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>M</mi></semantics></math> so the chance of falling outside <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mo>−</mo><mi>M</mi><mo>,</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math> is below <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>η</mi></semantics></math> for every member of the family. For real sequences, it suffices to do this eventually and enlarge <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>M</mi></semantics></math> to cover the finitely many earlier laws.",
   "category": "Limits"
  },
  "op": {
   "title": "Orders in probability",
   "aliases": "stochastic little o_p big O_p op Op oₚ Oₚ scale rate",
   "body": "Divide by the proposed positive scale <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>a</mi><mi>n</mi></msub></semantics></math>. With <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>a</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> the ratio tends to zero in probability. With <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>a</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> the ratio is bounded in probability. If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Z</mi></semantics></math> is standard normal, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Z</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math> is of order <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn><mi>/</mi><mn>2</mn></mrow></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and dividing by that scale leaves <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Z</mi></semantics></math>.",
   "category": "Limits"
  },
  "uniformlimit": {
   "title": "Pointwise and uniform convergence",
   "aliases": "uniform limit error supremum sup norm pointwise",
   "body": "Pointwise convergence fixes a single input before letting <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> grow. Uniform convergence asks the worst absolute error over all inputs to vanish. A bump of height 1 sliding to the right can leave every fixed input while its maximum stays at 1. This is why maximizing requires extra care.",
   "category": "Limits"
  },
  "wlln": {
   "title": "Weak law of large numbers",
   "aliases": "WLLN LLN law of averages",
   "body": "For an i.i.d. sample with finite absolute first moment, the sample mean approaches the population mean in probability. For every fixed tolerance, the chance of missing by more than that tolerance tends to zero.",
   "category": "Limits"
  },
  "mz": {
   "title": "Marcinkiewicz–Zygmund law",
   "aliases": "MZ fractional strong law",
   "body": "For i.i.d. observations with a finite absolute moment of order <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>≤</mo><mi>r</mi><mo>&lt;</mo><mn>2</mn></mrow></semantics></math>, subtract the mean from each observation and divide their sum by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mi>r</mi></mrow></msup></semantics></math>. That ratio tends to zero almost surely. At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>1</mn></mrow></semantics></math> this is the ordinary strong law. The CF proof in the rates lesson gives convergence in probability.",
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
   "body": "For i.i.d. observations with mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math> and finite positive variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>σ</mi><mn>2</mn></msup></semantics></math>, the centered sample mean divided by its standard deviation <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>σ</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math> converges in distribution to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. The mean itself concentrates around <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math>.",
   "category": "Limits"
  },
  "levy": {
   "title": "Lévy’s continuity theorem",
   "aliases": "Levy CF pointwise limit",
   "body": "For a sequence of probability laws, convergence in distribution to a given law is equivalent to pointwise convergence of their characteristic functions to its CF. If the target is unknown, a pointwise limit continuous at zero is itself a CF and identifies the limit law.",
   "category": "Limits"
  },
  "be": {
   "title": "Berry–Esseen inequality",
   "aliases": "Berry Esseen approximation rate Dn C third moment",
   "body": "With i.i.d. data, positive variance and finite third absolute centered moment, the largest CDF gap between the standardized mean and a standard normal is at most an absolute constant times <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mn>3</mn></msup><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>σ</mi><mn>3</mn></msup><msqrt><mi>n</mi></msqrt><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. This controls the approximation at finite <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>.",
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
   "body": "A measurable transformation continuous at the limit with probability one preserves almost sure, in-probability and distributional convergence in the same mode. For several inputs, check convergence of the whole vector. Squaring a standard normal limit gives a chi-square limit with one degree of freedom.",
   "category": "Limits"
  },
  "skorokhod": {
   "title": "Skorokhod representation",
   "aliases": "copies coupling representation theorem",
   "body": "For weakly convergent real laws one may construct a new sequence and limit on one probability space, keeping the respective laws and obtaining almost sure convergence there. Applying a continuous function to those copies proves a statement about distributions back on the original spaces.",
   "category": "Limits"
  },
  "slutsky": {
   "title": "Slutsky’s theorem",
   "aliases": "affine coefficients random shift product ratio",
   "body": "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>n</mi></msub></semantics></math> converges in law to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><mo>,</mo><msub><mi>B</mi><mi>n</mi></msub></mrow></semantics></math> converge in probability to constants <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>,</mo><mi>b</mi></mrow></semantics></math>, then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><msub><mi>B</mi><mi>n</mi></msub></mrow></semantics></math> converges in law to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mi>X</mi><mo>+</mo><mi>b</mi></mrow></semantics></math>. No independence is required. For division use the reciprocal when the limiting denominator is nonzero.",
   "category": "Limits"
  },
  "delta": {
   "title": "Delta method",
   "aliases": "transformed estimates g prime derivative first order second order",
   "body": "For a differentiable <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>g</mi></semantics></math>, the first-order limit of a scaled estimation error is multiplied by the slope <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mi>′</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>θ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> after transformation. The variance multiplier is its square. If the slope vanishes, a quadratic term may determine the next scale.",
   "category": "Limits"
  },
  "maximal": {
   "title": "Kolmogorov’s maximal inequality",
   "aliases": "maximum independent partial sums maximal inequality",
   "body": "For independent mean-zero <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Z</mi><mi>i</mi></msub></semantics></math> with finite variances, let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>S</mi><mi>k</mi></msub><mo>=</mo><msubsup><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>k</mi></msubsup><msub><mi>Z</mi><mi>i</mi></msub></mrow></semantics></math>. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> the probability that any of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>S</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>,</mo><mi>…</mi><mo>,</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>S</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></mrow></semantics></math> reaches <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>a</mi></semantics></math> is at most <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></msubsup><mo>Var</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>Z</mi><mi>i</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><msup><mi>a</mi><mn>2</mn></msup></mrow></semantics></math>. A one-time variance bound on the last sum alone could miss an earlier excursion.",
   "category": "Proof tools"
  },
  "cauchy": {
   "title": "Cauchy criterion",
   "aliases": "series convergence Cauchy sequence completeness",
   "body": "A real sequence converges to a finite number exactly when, for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, there is an index <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>m</mi></semantics></math> after which any two terms differ by at most <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ε</mi></semantics></math>. For a series, apply the test to its partial sums. Their difference is the sum of just the intervening terms.",
   "category": "Proof tools"
  },
  "truncation": {
   "title": "Truncation",
   "aliases": "truncate bounded heavy tails WLLN SLLN",
   "body": "Replace draws beyond a cutoff by zero. For example <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Y</mi><mo>=</mo><mi>X</mi><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mn>10</mn><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub></mrow></semantics></math> keeps 8 and replaces 12 by 0. This makes <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Y</mi></semantics></math> bounded. You still need to account for the chance or size of what you discarded. The cutoff can grow with sample size.",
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
  "dct": {
   "title": "Dominated convergence",
   "aliases": "DCT dominator integrand expectation interchange",
   "body": "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>n</mi></msub><mo>→</mo><mi>Y</mi></mrow></semantics></math> almost surely and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>Y</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mi>H</mi></mrow></semantics></math> for a single integrable <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>H</mi></semantics></math> for all <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>, then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msub><mi>Y</mi><mi>n</mi></msub><mo>→</mo><mi>𝔼</mi><mi>Y</mi></mrow></semantics></math>. For the CF difference, both points have length 1, so the distance is bounded by the constant 2.",
   "category": "Proof tools"
  },
  "mct": {
   "title": "Monotone convergence",
   "aliases": "MCT increasing expectations ↑",
   "body": "If nonnegative variables increase pointwise to a limit, their expectations increase to its expectation, possibly infinity. For example, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><mi>X</mi><mo>≤</mo><mi>j</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub></mrow></semantics></math> increases to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> for a fixed nonnegative <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> as the cutoff <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>j</mi></semantics></math> rises.",
   "category": "Proof tools"
  },
  "tonelli": {
   "title": "Tonelli’s theorem",
   "aliases": "exchange integrals sum expectation nonnegative series",
   "body": "For a nonnegative measurable integrand, change the order of integration or summation, even before knowing whether the answer is finite. In particular, for nonnegative variables, the expected sum equals the sum of the expectations.",
   "category": "Proof tools"
  },
  "jensen": {
   "title": "Jensen’s inequality",
   "aliases": "concave log convex",
   "body": "A concave function of an average is at least the average of the function. For positive <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Y</mi></semantics></math> with the expectations defined, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mo>log</mo><mi>Y</mi><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>≤</mo><mo>log</mo><mi>𝔼</mi><mi>Y</mi></mrow></semantics></math>. Strict concavity gives equality only for an almost surely constant <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Y</mi></semantics></math>. The inequality reverses for convex functions.",
   "category": "Proof tools"
  },
  "stirling": {
   "title": "Stirling’s formula",
   "aliases": "factorial asymptotic central binomial coefficient",
   "body": "For large positive integer <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>m</mi></semantics></math>, the factorial satisfies <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>m</mi><mi>!</mi><mo>∼</mo><msqrt><mrow><mn>2</mn><mi>π</mi><mi>m</mi></mrow></msqrt><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>m</mi><mi>/</mi><mi>e</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>m</mi></msup><mi>.</mi></mrow></semantics></math></span> Applying this to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>2</mn><mi>m</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>!</mi><mi>/</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>m</mi><mi>!</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup></mrow></semantics></math> gives the approximation <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mn>4</mn><mi>m</mi></msup><mi>/</mi><msqrt><mrow><mi>π</mi><mi>m</mi></mrow></msqrt></mrow></semantics></math> used for central binomial probabilities.",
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
  "lhopital": {
   "title": "L’Hôpital’s rule",
   "aliases": "normal tails ratio derivative limit",
   "body": "For a ratio tending to the indeterminate form zero over zero, one can take the ratio of the derivatives when both functions are differentiable nearby, the denominator derivative stays nonzero and that derivative ratio has a limit. This also works for limits at infinity.",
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
   "body": "An estimator has a root-n normal limit if the error multiplied by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mi>n</mi></msqrt></semantics></math> approaches a normal law in distribution. If that law is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mi>v</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, the asymptotic variance of the scaled error is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>v</mi></semantics></math>. A large-sample normal approximation for the estimator itself uses variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>v</mi><mi>/</mi><mi>n</mi></mrow></semantics></math>. Convergence in law alone does not imply convergence of actual variances.",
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
  "bootstrap": {
   "title": "Bootstrap and resampling",
   "aliases": "* star replacement conditional replicate permutation Monte Carlo",
   "body": "Keep the data fixed. Draw <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> times independently from the observed entries, returning each entry to the pool after every draw. Recalculate the statistic. This is one bootstrap replicate. A star marks resampled quantities, and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>ℙ</mi><mo>*</mo></msup></semantics></math> gives probabilities conditional on the data. Monte Carlo means approximating a distribution by repeated random trials.",
   "category": "Statistics"
  },
  "root": {
   "title": "Root-n scaling and standard error",
   "aliases": "√n root n scaled error centered root SE normalization",
   "body": "A standard error is the standard deviation of an estimator across samples. For an i.i.d. mean it is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>σ</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math>. A centered root such as <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> magnifies an error of size <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math> into one of order 1. The bootstrap replaces the unknown center by the observed estimate.",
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
   "aliases": "MLE L ℓ log likelihood Θ maximizer objective score equation",
   "body": "Hold the observed data fixed and vary the candidate <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math> within its allowed set <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Θ</mi></semantics></math>. Likelihood assigns each candidate the joint mass or density of the data. Its logarithm is the log likelihood. The argmax gives the maximizing parameter values. Pick one as the maximum likelihood estimate. The maximum itself is the height attained.",
   "category": "Statistics"
  },
  "score": {
   "title": "Score, curvature and Fisher information",
   "aliases": "U_n ℓ' ℓ'' I(theta) information regular per observation",
   "body": "The score is the derivative of the log likelihood with respect to the parameter. Its sign shows which way the log likelihood increases locally. Curvature refers to the second derivative. In a regular scalar model the per-observation Fisher information is the variance of one observation’s score, also the expected negative curvature under the usual differentiation conditions.",
   "category": "Statistics"
  },
  "identifiable": {
   "title": "Identifiability and separation",
   "aliases": "identifiable common support parameter space uniform maximizer interior boundary",
   "body": "Identifiability means distinct parameters give distinct laws. Common support means the model assigns positive mass or density on the same region across parameters, up to null sets. A separated maximum means that outside any fixed neighborhood of the truth, the best population objective is strictly smaller. An interior point allows small moves in either direction, unlike an endpoint.",
   "category": "Statistics"
  },
  "walk": {
   "title": "Unit root and Brownian motion",
   "aliases": "W(t) random walk innovations rho OLS least squares stable laws time series",
   "body": "A random walk adds a new independent increment, called an innovation, to the previous value at each step. The coefficient on the previous value is 1, a unit root. Least squares chooses a slope minimizing squared prediction errors. Standard Brownian motion <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>W</mi></semantics></math> starts at zero, has continuous paths and independent normal increments with mean zero and variance equal to elapsed time.",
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
    "dct",
    "covariance",
    "math",
    "sum",
    "bochner"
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
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>,</mo><mi>𝔼</mi></mrow></semantics></math>",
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
     "Bochner’s test picks a finite list of frequencies and complex weights. A bar on a complex number reverses the sign of its imaginary part. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>j</mi><mo>,</mo><mi>k</mi></mrow></semantics></math> run over pairs of list positions."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>h</mi><mo>,</mo><msub><mo>sup</mo><mi>t</mi></msub></mrow></semantics></math>",
     "The proof changes frequency from <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>+</mo><mi>h</mi></mrow></semantics></math>. The supremum measures the worst change over every starting <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>."
    ]
   ]
  },
  "moments": {
   "terms": [
    "moment",
    "cf",
    "derivative",
    "sign",
    "complex",
    "modulus",
    "mean",
    "variance",
    "order",
    "power",
    "dct",
    "bernoulli",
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
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>p</mi><mo>,</mo><mi>i</mi><mo>,</mo><mi>t</mi></mrow></semantics></math>",
     "The coin gives a 1 with probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>p</mi></semantics></math> and a 0 otherwise. The imaginary unit satisfies <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>i</mi><mn>2</mn></msup><mo>=</mo><mo>−</mo><mn>1</mn></mrow></semantics></math>. The real frequency <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> determines the angle <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mi>x</mi></mrow></semantics></math> for a draw of size <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Q</mi><mi>h</mi></msub><mo>,</mo><mi>r</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Q</mi><mi>h</mi></msub></semantics></math> is the change in the CF divided by the change <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>h</mi></semantics></math> in frequency. The error of the linear approximation at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>u</mi></semantics></math> is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msub><mi>φ</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><mn>1</mn><mo>−</mo><mi>i</mi><mi>μ</mi><mi>u</mi></mrow></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></semantics></math>",
     "The sample mean adds <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> independent draws from the same distribution and divides their sum by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. The frequency in each factor of its CF is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mi>/</mi><mi>n</mi></mrow></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>k</mi><mo>,</mo><mi>j</mi><mo>,</mo><mi>j</mi><mi>!</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> is the highest derivative order being used. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>j</mi></semantics></math> runs from 0 to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> in the expansion. The factorial <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>j</mi><mi>!</mi></mrow></semantics></math> is the product from 1 through <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>j</mi></semantics></math>, with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mi>!</mi><mo>=</mo><mn>1</mn></mrow></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>φ</mi><mi>X</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>k</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></msubsup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "The kth derivative of the characteristic function with respect to frequency <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>. Each differentiation of the exponential brings down one factor <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>i</mi><mi>X</mi></mrow></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>,</mo><mi>u</mi><mo>,</mo><mi>h</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> is the number of independent terms in a sum. The lab uses the smaller frequency <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>u</mi><mo>=</mo><mi>t</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math>. The proof uses <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>h</mi></semantics></math> for a small change in frequency."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>u</mi><mi>k</mi></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>,</mo><mi>O</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>a</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "The first remainder divided by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>u</mi><mi>k</mi></msup></semantics></math> goes to zero. A big-O remainder divided by its scale <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>a</mi><mi>n</mi></msub></semantics></math> stays bounded in magnitude. The <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>z</mi></semantics></math> in the power limit is fixed and may be complex."
    ]
   ]
  },
  "levy": {
   "terms": [
    "law",
    "cdf",
    "weak",
    "cf",
    "continuous",
    "uniformlimit",
    "normal",
    "constant",
    "indicator",
    "levy"
   ],
   "symbols": [
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>,</mo><mi>X</mi><mo>,</mo><mi>x</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>n</mi></msub></semantics></math> labels the nth variable, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> a proposed limit, and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math> a real cutoff. This sequence need not consist of independent observations."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>,</mo><msub><mi>F</mi><mi>X</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "The probabilities of landing at or below the same <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math> under the two laws. A continuity point of the limit is a cutoff with no atom."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>,</mo><msub><mi>φ</mi><msub><mi>X</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "Choose a fixed real frequency <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> before taking <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> large. Pointwise convergence repeats this test separately at every frequency."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>,</mo><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "Both normal laws have mean zero. Their variances grow and shrink respectively. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><mi>t</mi><mo>=</mo><mn>0</mn><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub></semantics></math> is 1 at zero and 0 everywhere else."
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
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>W</mi><mi>n</mi></msub><mo>,</mo><mi>c</mi><mo>,</mo><msub><mi>F</mi><mi>n</mi></msub></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>W</mi><mi>n</mi></msub></semantics></math> is any sequence with a constant weak limit <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math>. Its CDF <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>F</mi><mi>n</mi></msub></semantics></math> gives the probability that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>W</mi><mi>n</mi></msub></semantics></math> is at most the input cutoff."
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
    "exponential",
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
     "The population mean, standard deviation and variance. The lab’s rate-one exponential law has <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>=</mo><mi>σ</mi><mo>=</mo><mn>1</mn></mrow></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>j</mi></msub><mo>,</mo><msub><mi>Z</mi><mi>n</mi></msub></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Y</mi><mi>j</mi></msub></semantics></math> standardizes one observation. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Z</mi><mi>n</mi></msub></semantics></math> standardizes the sample mean by subtracting <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math> and dividing by its own standard deviation <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>σ</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>,</mo><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>μ</mi><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "The first is the limiting law of the standardized error. The second approximates the distribution of the sample mean at size <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>,</mo><mi>u</mi><mo>,</mo><msub><mi>φ</mi><mi>Y</mi></msub></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> is a frequency for the standardized sum. Each standardized draw has the same characteristic function <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>φ</mi><mi>Y</mi></msub></semantics></math>, evaluated at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>u</mi><mo>=</mo><mi>t</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math>."
    ]
   ]
  },
  "rates": {
   "terms": [
    "moment",
    "sample",
    "iid",
    "prob",
    "op",
    "order",
    "cf",
    "dct",
    "sign",
    "clt",
    "normal",
    "stable",
    "walk",
    "as",
    "mz"
   ],
   "symbols": [
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>,</mo><mi>n</mi><mo>,</mo><mi>μ</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>r</mi></semantics></math> is the order of the finite absolute moment, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> the sample size, and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math> the population mean. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>=</mo><mn>3</mn><mi>/</mi><mn>2</mn></mrow></semantics></math>, the divisor of the sum is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mrow><mn>2</mn><mi>/</mi><mn>3</mn></mrow></msup></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>U</mi><mo>,</mo><msub><mi>S</mi><mi>n</mi></msub></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>U</mi><mo>=</mo><msub><mi>X</mi><mn>1</mn></msub><mo>−</mo><mi>μ</mi></mrow></semantics></math> is one centered draw. Here <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>S</mi><mi>n</mi></msub></semantics></math> adds the first <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> centered draws. The sample mean error is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>S</mi><mi>n</mi></msub><mi>/</mi><mi>n</mi></mrow></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>σ</mi><mn>2</mn></msup><mo>,</mo><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mi>r</mi></mrow></msup></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>σ</mi><mn>2</mn></msup></semantics></math> is the single-draw variance when finite. Dividing the sum by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mi>r</mi></mrow></msup></semantics></math> determines which fluctuations remain visible."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>t</mi><mo>,</mo><mi>v</mi><mo>,</mo><mi>R</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>v</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> is a fixed frequency. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>v</mi></semantics></math> denotes a real angle. The proof substitutes <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>v</mi><mo>=</mo><mi>t</mi><mi>U</mi></mrow></semantics></math> into the error <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>R</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>v</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> left after removing the constant and linear terms of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>e</mi><mrow><mi>i</mi><mi>v</mi></mrow></msup></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mover><mi>ρ</mi><mo accent=\"true\">̂</mo></mover><mo>,</mo><mi>W</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>",
     "In the separate time-series example, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mover><mi>ρ</mi><mo accent=\"true\">̂</mo></mover></semantics></math> estimates the slope on the last observation. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>W</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> is standard Brownian motion at time <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math>, and the integral adds its squared values over the unit time interval."
    ]
   ]
  },
  "stochastic-order": {
   "terms": [
    "op",
    "tight",
    "prob",
    "order",
    "weak",
    "uniform",
    "cdf",
    "clt",
    "normal",
    "root"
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
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>U</mi><mi>n</mi></msub><mo>,</mo><msub><mi>V</mi><mi>n</mi></msub></mrow></semantics></math>",
     "In the product rule <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>U</mi><mi>n</mi></msub></semantics></math> vanishes in probability and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>V</mi><mi>n</mi></msub></semantics></math> stays bounded in probability. They may use the same data."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Z</mi><mo>,</mo><msub><mi>F</mi><mi>n</mi></msub><mo>,</mo><msub><mi>F</mi><mi>Z</mi></msub></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Z</mi></semantics></math> is the real-valued limit in law. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>F</mi><mi>n</mi></msub></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>F</mi><mi>Z</mi></msub></semantics></math> are the CDFs of the ratio and its limit, evaluated at fixed cutoffs."
    ]
   ]
  },
  "berry-esseen": {
   "terms": [
    "cdf",
    "sup",
    "normal",
    "be",
    "clt",
    "iid",
    "root",
    "moment",
    "bernoulli",
    "binomial",
    "mass",
    "stirling",
    "order"
   ],
   "symbols": [
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Z</mi><mi>n</mi></msub><mo>,</mo><msub><mi>F</mi><msub><mi>Z</mi><mi>n</mi></msub></msub><mo>,</mo><mi>Φ</mi></mrow></semantics></math>",
     "Standardize the sample mean by subtracting <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math> and dividing by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>σ</mi><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math>. Compare the CDF of that statistic with the standard normal CDF at the same real cutoff <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>D</mi><mi>n</mi></msub><mo>,</mo><mi>C</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>D</mi><mi>n</mi></msub></semantics></math> is the largest absolute vertical gap across all cutoffs, including left limits. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>C</mi></semantics></math> is a universal finite bound constant, independent of sample size and the population law."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ρ</mi><mo>,</mo><mi>σ</mi></mrow></semantics></math>",
     "Rho averages the cube of the absolute distance to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math>. Sigma is the population standard deviation. The ratio <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ρ</mi><mi>/</mi><msup><mi>σ</mi><mn>3</mn></msup></mrow></semantics></math> has no units."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>p</mi><mo>,</mo><mi>q</mi><mo>,</mo><mi>K</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>p</mi></semantics></math> is success probability, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>q</mi><mo>=</mo><mn>1</mn><mo>−</mo><mi>p</mi></mrow></semantics></math> failure probability and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>K</mi></semantics></math> the number of successes. The lab plots the count centered at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mi>p</mi></mrow></semantics></math> and divided by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mrow><mi>n</mi><mi>p</mi><mi>q</mi></mrow></msqrt></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>m</mi><mo>,</mo><msub><mi>p</mi><mi>m</mi></msub></mrow></semantics></math>",
     "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mi>m</mi></mrow></semantics></math> fair tosses, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>p</mi><mi>m</mi></msub></semantics></math> is the probability of exactly <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>m</mi></semantics></math> heads. It measures the central jump, distinct from the single-toss probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>p</mi></semantics></math>."
    ]
   ]
  },
  "bootstrap": {
   "terms": [
    "empirical",
    "bootstrap",
    "sample",
    "samplevar",
    "conditional",
    "indicator",
    "bernoulli",
    "binomial",
    "root",
    "normal",
    "cdf",
    "mass",
    "be",
    "slln",
    "moment",
    "stirling",
    "op"
   ],
   "symbols": [
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>j</mi></msub><mo>,</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>,</mo><mi>μ</mi></mrow></semantics></math>",
     "The original observation, sample mean and population mean. For fair coins <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>=</mo><mn>1</mn><mi>/</mi><mn>2</mn></mrow></semantics></math>. A sample with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> heads gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>=</mo><mi>k</mi><mi>/</mi><mi>n</mi></mrow></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>n</mi></msub><mo>,</mo><msubsup><mi>S</mi><mi>n</mi><mn>2</mn></msubsup></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>F</mi><mi>n</mi></msub></semantics></math> is the observed fraction at or below cutoff <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>. The empirical variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>S</mi><mi>n</mi><mn>2</mn></msubsup></semantics></math> averages squared deviations from <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></semantics></math> with divisor <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>X</mi><mi>j</mi><mo>*</mo></msubsup><mo>,</mo><msubsup><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi><mo>*</mo></msubsup></mrow></semantics></math>",
     "A star marks a fresh draw from the observed entries or the mean of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> such draws. The starred draws are independent conditional on the original data."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>ℙ</mi><mo>*</mo></msup><mo>,</mo><msup><mi>𝔼</mi><mo>*</mo></msup><mo>,</mo><msubsup><mi>ρ</mi><mi>n</mi><mo>*</mo></msubsup></mrow></semantics></math>",
     "Compute probability, expectation and third absolute centered moment in the resampling experiment, holding the data fixed. Center at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>G</mi><mi>n</mi></msub><mo>,</mo><msubsup><mi>G</mi><mi>n</mi><mo>*</mo></msubsup><mo>,</mo><mi>Φ</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>G</mi><mi>n</mi></msub></semantics></math> is the original centered root’s CDF. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>G</mi><mi>n</mi><mo>*</mo></msubsup></semantics></math> is its conditional bootstrap counterpart. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Φ</mi></semantics></math> is the standard normal CDF. The positive variable <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>s</mi></semantics></math> in the derivative is a candidate standard deviation."
    ]
   ]
  },
  "probability-law": {
   "terms": [
    "variable",
    "prob",
    "weak",
    "cdf",
    "constant",
    "uniform",
    "sign",
    "clt",
    "normal",
    "iid",
    "cf",
    "joint",
    "squeeze"
   ],
   "symbols": [
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>,</mo><mi>X</mi><mo>,</mo><mi>x</mi></mrow></semantics></math>",
     "Compare the nth variable <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>n</mi></msub></semantics></math> with the proposed limit <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math>. Lowercase <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math> is a cutoff for the CDF. In the lab <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> is uniform on the unit interval."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>n</mi></msub><mo>,</mo><msub><mi>F</mi><mi>X</mi></msub><mo>,</mo><mi>c</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> is the probability that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>≤</mo><mi>x</mi></mrow></semantics></math>. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>F</mi><mi>X</mi></msub></semantics></math> is the limit CDF. With a constant target <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math>, the limit CDF jumps at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>,</mo><msub><mi>B</mi><mi>n</mi></msub></mrow></semantics></math>",
     "Epsilon is the allowed distance. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>B</mi><mi>n</mi></msub></semantics></math> records errors larger than that distance. Its complement <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>B</mi><mi>n</mi><mi>c</mi></msubsup></semantics></math> includes equality."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>n</mi></msub><mo>,</mo><msub><mi>T</mi><mi>n</mi></msub><mo>,</mo><mi>T</mi><msub><mi>′</mi><mi>n</mi></msub></mrow></semantics></math>",
     "In the sign example <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Y</mi><mi>n</mi></msub></semantics></math> reverses <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math>. In the CLT example <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>T</mi><mi>n</mi></msub></semantics></math> is the standardized first-block mean. The prime identifies the same statistic on the next <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> independent draws."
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
    "lhopital",
    "tonelli",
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
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Y</mi><mo>,</mo><mi>t</mi><mo>,</mo><mi>n</mi></mrow></semantics></math>",
     "For the tail test, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Y</mi><mo>=</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></mrow></semantics></math> is a nonnegative size. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> is a continuous cutoff, and integer <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> labels the interval from <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>+</mo><mn>1</mn></mrow></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Z</mi><mo>,</mo><mi>a</mi><mo>,</mo><mo>∼</mo></mrow></semantics></math>",
     "In the normal-tail example <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Z</mi></semantics></math> is a standard normal draw and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>a</mi></semantics></math> a large positive cutoff. Between two positive expressions the tilde says their ratio tends to one."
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
    "event",
    "limsup",
    "bc",
    "bound",
    "above",
    "iid",
    "uniform",
    "bernoulli",
    "moment",
    "markov",
    "as",
    "wlln",
    "slln"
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
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>U</mi></semantics></math>",
     "One uniform number shared by all nested events. When the threshold decreases, every later event is contained in each earlier one."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Z</mi><mi>i</mi></msub><mo>,</mo><msub><mi>m</mi><mn>4</mn></msub><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup></mrow></semantics></math>",
     "In the short strong-law proof, each <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Z</mi><mi>i</mi></msub></semantics></math> is centered. Its fourth moment is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>m</mi><mn>4</mn></msub><mo>=</mo><mi>𝔼</mi><msubsup><mi>Z</mi><mi>i</mi><mn>4</mn></msubsup></mrow></semantics></math> and its variance is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>σ</mi><mn>2</mn></msup></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>B</mi><mi>j</mi></msub><mo>,</mo><msub><mi>T</mi><mi>j</mi></msub><mo>,</mo><msub><mi>X</mi><mi>j</mi></msub></mrow></semantics></math>",
     "In the counterexample, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>B</mi><mi>j</mi></msub></semantics></math> is a 0 or 1 draw with success probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>j</mi></mrow></semantics></math>. Set <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>T</mi><mi>j</mi></msub><mo>=</mo><mi>j</mi><msub><mi>B</mi><mi>j</mi></msub></mrow></semantics></math> and take successive differences <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>j</mi></msub></semantics></math>. Summing those differences leaves <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>T</mi><mi>n</mi></msub></semantics></math>."
    ]
   ]
  },
  "mapping": {
   "terms": [
    "mapping",
    "joint",
    "sign",
    "iid",
    "normal",
    "chisq",
    "lr",
    "weak",
    "prob",
    "as",
    "skorokhod",
    "sequence",
    "bc",
    "sigmafield"
   ],
   "symbols": [
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>,</mo><mi>X</mi><mo>,</mo><mi>g</mi></mrow></semantics></math>",
     "A sequence, its target and a measurable function applied to each value. The function may accept several coordinates. Its discontinuities must have probability zero under the limiting law here."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>,</mo><mi>Y</mi><mo>,</mo><mi>p</mi></mrow></semantics></math>",
     "In the lab <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> is a fair sign. A separate coin makes <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Y</mi></semantics></math> agree with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> with probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>p</mi></semantics></math> and disagree with probability <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>−</mo><mi>p</mi></mrow></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Z</mi><mi>n</mi></msub><mo>,</mo><msubsup><mi>χ</mi><mn>1</mn><mn>2</mn></msubsup></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Z</mi><mi>n</mi></msub></semantics></math> has a standard normal limit. Squaring the limiting normal gives a chi-square distribution with one degree of freedom."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>u</mi><mo>,</mo><mi>v</mi><mo>,</mo><mi>r</mi><mo>,</mo><mi>U</mi></mrow></semantics></math>",
     "In the moment calculation <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>u</mi><mo>,</mo><mi>v</mi></mrow></semantics></math> are real errors and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> the power. In the product counterexample <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>U</mi></semantics></math> is one uniform draw shared by the two factors."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>V</mi><mi>n</mi></msub><mo>,</mo><mi>V</mi><mo>,</mo><msub><mi>m</mi><mi>j</mi></msub></mrow></semantics></math>",
     "The <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>V</mi></semantics></math> variables are copies on a new probability space. Separately, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>m</mi><mi>j</mi></msub></semantics></math> labels the jth selected index in the subsequence proof, with tolerance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>j</mi></mrow></semantics></math>."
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
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>n</mi></msub></semantics></math> has limit law given by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math>. The multiplier <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>A</mi><mi>n</mi></msub></semantics></math> and shift <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>B</mi><mi>n</mi></msub></semantics></math> approach fixed numbers <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>a</mi></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>b</mi></semantics></math> in probability. An affine function has the form <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>↦</mo><mi>a</mi><mi>x</mi><mo>+</mo><mi>b</mi></mrow></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>R</mi><mi>n</mi></msub><mo>,</mo><msub><mi>p</mi><mi>n</mi></msub><mo>,</mo><mi>ε</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>R</mi><mi>n</mi></msub></semantics></math> is a small additive error. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>p</mi><mi>n</mi></msub></semantics></math> is the chance that its absolute value exceeds the chosen tolerance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ε</mi></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>n</mi></msub><mo>,</mo><msub><mi>F</mi><mi>X</mi></msub><mo>,</mo><mi>x</mi></mrow></semantics></math>",
     "Compare the nth CDF and limit CDF around a cutoff <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math>. Moving the cutoff left and right accounts for any small shift."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>U</mi><mi>n</mi></msub><mo>,</mo><mi>η</mi><mo>,</mo><mi>M</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>U</mi><mi>n</mi></msub><mo>=</mo><msub><mi>A</mi><mi>n</mi></msub><mo>−</mo><mi>a</mi></mrow></semantics></math> is the multiplier error. Eta is a tolerance for the product and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>M</mi></semantics></math> cuts off large values of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></semantics></math>."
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
    "student",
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
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>T</mi><mi>n</mi></msub><mo>,</mo><mi>Z</mi></mrow></semantics></math>",
     "The numerator <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>T</mi><mi>n</mi></msub></semantics></math> is the mean error multiplied by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mi>n</mi></msqrt></semantics></math>. Its limit in law <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Z</mi></semantics></math> is normal with variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>σ</mi><mn>2</mn></msup></semantics></math>. Dividing by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>S</mi><mi>n</mi></msub></semantics></math> removes the unknown scale in the limit."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>t</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub><mo>,</mo><mi>n</mi><mo>−</mo><mn>1</mn></mrow></semantics></math>",
     "Using denominator <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></semantics></math> gives an exact Student law for normal data. There are <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></semantics></math> freely varying residuals because all <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> residuals must sum to zero."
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
    "tight",
    "consistency",
    "slutsky",
    "chisq"
   ],
   "symbols": [
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>θ</mi><mo>,</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub><mo>,</mo><msub><mi>T</mi><mi>n</mi></msub></mrow></semantics></math>",
     "Theta is the true parameter, the hat denotes its estimate and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>T</mi><mi>n</mi></msub></semantics></math> is the estimation error magnified by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mi>n</mi></msqrt></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Z</mi><mo>,</mo><msup><mi>τ</mi><mn>2</mn></msup><mo>,</mo><mi>z</mi></mrow></semantics></math>",
     "The limit variable <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Z</mi></semantics></math> is normal with variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>τ</mi><mn>2</mn></msup></semantics></math>. Lowercase <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>z</mi></semantics></math> in the graph is one possible numerical value of the scaled error, chosen along the horizontal axis."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mo>,</mo><mi>g</mi><mi>′</mi><mo>,</mo><mi>g</mi><mi>″</mi></mrow></semantics></math>",
     "Transform a value using <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>g</mi></semantics></math>. Its first derivative gives the tangent slope and its second derivative measures the change in slope. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>g</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mi>x</mi><mn>2</mn></msup></mrow></semantics></math> these are <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mi>x</mi></mrow></semantics></math> and 2."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>h</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>,</mo><msubsup><mi>χ</mi><mn>1</mn><mn>2</mn></msubsup></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>h</mi></semantics></math> is the slope between the transformed values at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math>, extended continuously at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>θ</mi></semantics></math>. The chi-square law is the distribution of a squared standard normal."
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
    "pareto",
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
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>,</mo><msub><mi>A</mi><mi>n</mi></msub></mrow></semantics></math>",
     "Lowercase <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>a</mi></semantics></math> controls the Pareto tail in the lab. Uppercase <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>A</mi><mi>n</mi></msub></semantics></math> in the necessity proof marks a jump larger than <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> in absolute value."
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
    "tonelli",
    "cesaro",
    "limsup",
    "squeeze",
    "maximal",
    "cauchy",
    "truncation"
   ],
   "symbols": [
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>i</mi></msub><mo>,</mo><msub><mi>Y</mi><mi>i</mi></msub><mo>,</mo><mi>μ</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>i</mi></msub></semantics></math> is a nonnegative observation with finite mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math>. The truncated <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Y</mi><mi>i</mi></msub></semantics></math> equals <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>i</mi></msub></semantics></math> up to cutoff <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>i</mi></semantics></math> and zero beyond it."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>α</mi><mo>,</mo><mi>k</mi><mo>,</mo><msub><mi>b</mi><mi>k</mi></msub></mrow></semantics></math>",
     "Alpha is a fixed growth factor above one. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> counts checkpoints. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>b</mi><mi>k</mi></msub></semantics></math> is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>α</mi><mi>k</mi></msup></semantics></math> rounded down. A plain <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>b</mi></semantics></math> stands for a candidate sample size."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>Y</mi><mo accent=\"true\">‾</mo></mover><mi>b</mi></msub><mo>,</mo><mi>ε</mi></mrow></semantics></math>",
     "Average the first <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>b</mi></semantics></math> truncated observations. Epsilon is the allowed distance between that average and its expectation."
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
    "identifiable",
    "consistency",
    "iid",
    "density",
    "mass",
    "bernoulli",
    "jensen",
    "uniformlimit",
    "slln",
    "derivative",
    "clt",
    "normal",
    "slutsky"
   ],
   "symbols": [
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>i</mi></msub><mo>,</mo><msub><mi>x</mi><mi>i</mi></msub><mo>,</mo><mi>x</mi></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>i</mi></msub></semantics></math> is the random observation before seeing it. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>x</mi><mi>i</mi></msub></semantics></math> is its measured value. Lowercase <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math> denotes the entire observed sample."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>θ</mi><mn>0</mn></msub><mo>,</mo><mi>θ</mi><mo>,</mo><mi>Θ</mi><mo>,</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̂</mo></mover><mi>n</mi></msub></mrow></semantics></math>",
     "The true parameter, a possible candidate, the set of allowed candidates and the maximizing estimate. For a coin, candidates belong to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>f</mi><mi>θ</mi></msub><mo>,</mo><msub><mi>L</mi><mi>n</mi></msub><mo>,</mo><msub><mo>ℓ</mo><mi>n</mi></msub></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>f</mi><mi>θ</mi></msub></semantics></math> gives one observation’s mass or density under the candidate. Multiply across independent observations for the likelihood <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>L</mi><mi>n</mi></msub></semantics></math>. Take its natural logarithm for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mo>ℓ</mo><mi>n</mi></msub></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>U</mi><mi>n</mi></msub><mo>,</mo><msub><mo>ℓ</mo><mi>n</mi></msub><mi>″</mi><mo>,</mo><mi>I</mi></mrow></semantics></math>",
     "The score is the slope of the log likelihood. The second derivative gives its curvature. <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>I</mi></semantics></math> measures information in one observation at the true value."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>k</mi><mo>,</mo><mi>p</mi><mo>,</mo><mover><mi>p</mi><mo accent=\"true\">̂</mo></mover></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> counts observed successes out of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> trials. The candidate <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>p</mi></semantics></math> is a success probability. The best fit is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mover><mi>p</mi><mo accent=\"true\">̂</mo></mover><mo>=</mo><mi>k</mi><mi>/</mi><mi>n</mi></mrow></semantics></math>."
    ],
    [
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Q</mi><mo>,</mo><msub><mi>𝔼</mi><msub><mi>θ</mi><mn>0</mn></msub></msub><mo>,</mo><msub><mover><mi>θ</mi><mo accent=\"true\">̃</mo></mover><mi>n</mi></msub></mrow></semantics></math>",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Q</mi></semantics></math> averages a candidate’s log density under the true law. The expectation subscript indicates that law. The tilde marks a point between the estimate and the truth in the Taylor step."
    ]
   ]
  }
 },
 [
  {
   "code": "1a",
   "marks": 4,
   "title": "Which cutoffs count?",
   "lessons": [
    "levy",
    "probability-law"
   ],
   "prompt": "Define convergence in distribution using cumulative distribution functions. Explain why testing at every real cutoff would be too demanding.",
   "hint": "Try a deterministic sequence just to the right of zero. What happens when you use zero itself as the cutoff?",
   "method": "A CDF counts the probability on one side of a cutoff. A tiny movement can carry a whole point mass across that cutoff.",
   "steps": [
    [
     "Write the test",
     "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>n</mi></msub><mo>≤</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>F</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo>≤</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. We write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>X</mi></mrow></semantics></math> if <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mi>F</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> at every continuity point <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math> of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>F</mi></semantics></math>."
    ],
    [
     "Show why jumps are special",
     "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mo>=</mo><mn>0</mn></mrow></semantics></math> with probability one. For fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>&lt;</mo><mn>0</mn></mrow></semantics></math>, both CDFs are zero. For fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, both eventually equal one. Thus the laws converge."
    ],
    [
     "Test the jump",
     "At <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>=</mo><mn>0</mn></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>0</mn></mrow></semantics></math> for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> while <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>F</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn></mrow></semantics></math>. Requiring this cutoff would reject even this sequence of constants approaching its target."
    ]
   ],
   "check": "Convergence at a jump can happen. The definition simply does not require it."
  },
  {
   "code": "1b",
   "marks": 4,
   "title": "Two meanings of a small error",
   "lessons": [
    "stochastic-order",
    "rates"
   ],
   "prompt": "Write the probability definitions of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Give an example that separates them.",
   "hint": "Who gets to choose the size cutoff? Keep the cutoff separate from the allowed probability of missing it.",
   "method": "Both definitions ask about the tail of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></semantics></math>. What changes is which threshold must work.",
   "steps": [
    [
     "Vanishing in probability",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> means that for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mn>0</mn></mrow></semantics></math>. Even the smallest fixed tolerance must eventually be met with high probability."
    ],
    [
     "Bounded in probability",
     "<math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> means that for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>η</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> there are a finite <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> and an index <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>N</mi></semantics></math> such that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>&lt;</mo><mi>η</mi></mrow></semantics></math> for all <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>≥</mo><mi>N</mi></mrow></semantics></math>. The cutoff may depend on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>η</mi></semantics></math>."
    ],
    [
     "Separate them",
     "A constant sequence <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><mn>1</mn></mrow></semantics></math> satisfies the second test with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi><mo>=</mo><mn>2</mn></mrow></semantics></math> but fails the first at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>=</mo><mn>1</mn><mi>/</mi><mn>2</mn></mrow></semantics></math>. Any sequence passing the first test passes the second, by taking <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>M</mi><mo>=</mo><mn>1</mn></mrow></semantics></math>."
    ]
   ],
   "check": "Do not choose a new <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>M</mi></semantics></math> at every sample size. One cutoff must work for the entire tail of the sequence."
  },
  {
   "code": "1c",
   "marks": 4,
   "title": "Small average error, recurring mistakes",
   "lessons": [
    "almost-sure",
    "moments-tails"
   ],
   "prompt": "Define almost sure convergence. Construct a sequence converging to zero in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>r</mi></semantics></math>th mean for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> but failing to converge to zero almost surely.",
   "hint": "Scan short intervals across the unit interval. Each position gets visited once per pass, even as the window gets narrower.",
   "method": "To make average error small, shrink the flagged fraction of outcomes. To defeat pathwise convergence, arrange for each outcome to be flagged repeatedly.",
   "steps": [
    [
     "State the pathwise condition",
     "Almost sure convergence means <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mo stretchy=\"false\" form=\"prefix\">{</mo><mi>ω</mi><mo>:</mo><msub><mi>X</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ω</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mi>X</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ω</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"false\" form=\"postfix\">}</mo><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn></mrow></semantics></math>. The outcome <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ω</mi></semantics></math> is held fixed along a path."
    ],
    [
     "Build the scan",
     "Draw <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>U</mi></semantics></math> uniformly on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"false\" form=\"prefix\">[</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"false\" form=\"postfix\">)</mo></mrow></semantics></math> once. In row <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>m</mi><mo>≥</mo><mn>0</mn></mrow></semantics></math>, for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>j</mi><mo>=</mo><mn>0</mn><mo>,</mo><mi>…</mi><mo>,</mo><msup><mn>2</mn><mi>m</mi></msup><mo>−</mo><mn>1</mn></mrow></semantics></math>, set <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>=</mo><msup><mn>2</mn><mi>m</mi></msup><mo>+</mo><mi>j</mi></mrow></semantics></math>. Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>n</mi></msub></semantics></math> be 1 when <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>j</mi><mi>/</mi><msup><mn>2</mn><mi>m</mi></msup><mo>≤</mo><mi>U</mi><mo>&lt;</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>j</mi><mo>+</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><msup><mn>2</mn><mi>m</mi></msup></mrow></semantics></math> and 0 otherwise. Row 1 scans two halves. Row 2 scans four quarters."
    ],
    [
     "Compute both tests",
     "Since <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>n</mi></msub></semantics></math> is zero or one, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msup><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>r</mi></msup><mo>=</mo><msup><mn>2</mn><mrow><mo>−</mo><mi>m</mi></mrow></msup><mo>→</mo><mn>0</mn></mrow></semantics></math> for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>. But each fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>U</mi></semantics></math> is hit once in every row and missed infinitely often. Its values keep switching, so no path converges."
    ]
   ],
   "check": "Use the same draw throughout. This dependence is what makes the moving-window argument work."
  },
  {
   "code": "1d",
   "marks": 4,
   "title": "How the four modes fit together",
   "lessons": [
    "probability-law",
    "moments-tails",
    "almost-sure",
    "weak-law"
   ],
   "prompt": "Relate convergence almost surely, in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>r</mi></semantics></math>th mean, in probability and in distribution. Identify special conditions under which an implication reverses.",
   "hint": "Draw two arrows entering convergence in probability and one leaving it. Think about constant targets and bounded errors.",
   "method": "Track what each test controls. Entire paths and average powered errors each control the chance of a large error. That probability can in turn control CDFs.",
   "steps": [
    [
     "Draw the implications",
     "Almost sure convergence implies convergence in probability by applying dominated convergence to the indicators of errors larger than <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ε</mi></semantics></math>. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>r</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, convergence in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>L</mi><mi>r</mi></msup></semantics></math> implies convergence in probability by Markov’s inequality. Convergence in probability implies convergence in distribution by squeezing CDFs around a continuity point."
    ],
    [
     "Reverse an arrow for constants",
     "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>c</mi></mrow></semantics></math> for a constant <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math>, then for any <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> the CDFs at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>c</mi><mo>−</mo><mi>ε</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>c</mi><mo>+</mo><mi>ε</mi></mrow></semantics></math> tend to 0 and 1 respectively. Their tail bounds give <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>c</mi></mrow></semantics></math>."
    ],
    [
     "Reverse another under a bound",
     "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mi>B</mi></mrow></semantics></math> almost surely for a fixed finite <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>B</mi></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>X</mi></mrow></semantics></math>, split the expectation at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ε</mi></semantics></math>. It is at most <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>ε</mi><mi>r</mi></msup><mo>+</mo><msup><mi>B</mi><mi>r</mi></msup><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. First send <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> to infinity, then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ε</mi></semantics></math> to zero. For variables in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>L</mi><mi>r</mi></msup></semantics></math> this gives convergence in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>L</mi><mi>r</mi></msup></semantics></math>."
    ],
    [
     "Keep the missing arrows in mind",
     "The moving window in 1(c) passes the moment test but fails the path test. Conversely, for one uniform <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>U</mi></semantics></math> on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow></semantics></math>, set <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><msup><mi>n</mi><mrow><mn>1</mn><mi>/</mi><mi>r</mi></mrow></msup><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><mi>U</mi><mo>≤</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub></mrow></semantics></math>. It tends to zero almost surely but its <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>r</mi></semantics></math>th absolute moment is always 1. Finally, if <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> is a fair sign and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><mo>−</mo><mi>X</mi></mrow></semantics></math>, the laws match but the paired error is always 2."
    ]
   ],
   "check": "A constant limit makes convergence in law and in probability equivalent. It does not automatically give almost sure convergence."
  },
  {
   "code": "1e",
   "marks": 4,
   "title": "Derive a normal limit with characteristic functions",
   "lessons": [
    "characteristic-functions",
    "moments",
    "levy",
    "clt"
   ],
   "prompt": "State Lévy’s continuity theorem. Use it to obtain the central limit theorem for independent, identically distributed observations with a finite second moment.",
   "hint": "Center the draws first. Which term in the expansion of the characteristic function survives after multiplying <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> factors?",
   "method": "A characteristic function converts the standardized sum into a power. Recognize the function obtained in the limit and use Lévy to return to distributions.",
   "steps": [
    [
     "State the theorem",
     "Convergence in law to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> is equivalent to pointwise convergence of characteristic functions to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>φ</mi><mi>X</mi></msub></semantics></math> on the real line. More generally, if the pointwise limit exists everywhere and is continuous at zero, it is a characteristic function and the laws converge to its law."
    ],
    [
     "Standardize",
     "Write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>=</mo><mi>𝔼</mi><msub><mi>X</mi><mn>1</mn></msub></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>σ</mi><mn>2</mn></msup><mo>=</mo><mo>Var</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>σ</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, set <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>j</mi></msub><mo>=</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>j</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mi>σ</mi></mrow></semantics></math>. Then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msub><mi>Y</mi><mi>j</mi></msub><mo>=</mo><mn>0</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msubsup><mi>Y</mi><mi>j</mi><mn>2</mn></msubsup><mo>=</mo><mn>1</mn></mrow></semantics></math>. The second-order expansion gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><mi>Y</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>u</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn><mo>−</mo><msup><mi>u</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>u</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> near zero."
    ],
    [
     "Multiply the factors",
     "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Z</mi><mi>n</mi></msub><mo>=</mo><msubsup><mo>∑</mo><mrow><mi>j</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></msubsup><msub><mi>Y</mi><mi>j</mi></msub><mi>/</mi><msqrt><mi>n</mi></msqrt></mrow></semantics></math>, independence gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>φ</mi><msub><mi>Z</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msub><mi>φ</mi><mi>Y</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>t</mi><mi>/</mi><msqrt><mi>n</mi></msqrt><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>n</mi></msup></mrow></semantics></math>. At fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>t</mi></semantics></math> this is <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mn>1</mn><mo>−</mo><msup><mi>t</mi><mn>2</mn></msup><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>2</mn><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mi>o</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>n</mi></msup><mo>→</mo><msup><mi>e</mi><mrow><mo>−</mo><msup><mi>t</mi><mn>2</mn></msup><mi>/</mi><mn>2</mn></mrow></msup><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Identify the law",
     "This is the characteristic function of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Lévy gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Z</mi><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, equivalently <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mover><mo>→</mo><mi>d</mi></mover><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><msup><mi>σ</mi><mn>2</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>σ</mi><mo>=</mo><mn>0</mn></mrow></semantics></math>, the centered observations are zero almost surely and the latter limit is the constant zero."
    ]
   ],
   "check": "State the positive variance condition before dividing. Finite second moment alone allows zero variance."
  },
  {
   "code": "1f",
   "marks": 5,
   "title": "Use Slutsky in a statistical example",
   "lessons": [
    "slutsky",
    "sample-variance",
    "studentization"
   ],
   "prompt": "State Slutsky’s theorem and show how to obtain a useful statistic when the population standard deviation is unknown.",
   "hint": "Take the standard central limit theorem and multiply by a ratio that approaches one.",
   "method": "One factor keeps a nontrivial distribution. A second factor approaches a constant, even if it uses the same data.",
   "steps": [
    [
     "State the rule",
     "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>T</mi><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>T</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>V</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>v</mi></mrow></semantics></math> for constant <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>v</mi></semantics></math>, then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>T</mi><mi>n</mi></msub><mo>+</mo><msub><mi>V</mi><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>T</mi><mo>+</mo><mi>v</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>T</mi><mi>n</mi></msub><msub><mi>V</mi><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>v</mi><mi>T</mi></mrow></semantics></math>. If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>v</mi><mo>≠</mo><mn>0</mn></mrow></semantics></math>, the ratio converges in law to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>T</mi><mi>/</mi><mi>v</mi></mrow></semantics></math> with any convention for zero denominators."
    ],
    [
     "Set up the sample",
     "For i.i.d. observations of mean <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>μ</mi></semantics></math> and variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>0</mn><mo>&lt;</mo><msup><mi>σ</mi><mn>2</mn></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>, let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>S</mi><mi>n</mi><mn>2</mn></msubsup><mo>=</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><msub><mo>∑</mo><mi>j</mi></msub><msup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>j</mi></msub><mo>−</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mn>2</mn></msup></mrow></semantics></math>. The weak law on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>j</mi></msub></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>X</mi><mi>j</mi><mn>2</mn></msubsup></semantics></math> gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mi>S</mi><mi>n</mi><mn>2</mn></msubsup><mover><mo>→</mo><mi>P</mi></mover><msup><mi>σ</mi><mn>2</mn></msup></mrow></semantics></math>. Continuity gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>σ</mi><mi>/</mi><msub><mi>S</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mn>1</mn></mrow></semantics></math>."
    ],
    [
     "Combine the pieces",
     "By the CLT the first factor tends in law to a standard normal. Slutsky gives <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mfrac><mrow><msqrt><mi>n</mi></msqrt><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mi>μ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow><mi>σ</mi></mfrac><mfrac><mi>σ</mi><msub><mi>S</mi><mi>n</mi></msub></mfrac><mover><mo>→</mo><mi>d</mi></mover><mi>N</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> The statistic uses <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>S</mi><mi>n</mi></msub></semantics></math> in place of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>σ</mi></semantics></math>. Assign zero when <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>S</mi><mi>n</mi></msub><mo>=</mo><mn>0</mn></mrow></semantics></math>, an event whose probability tends to zero."
    ]
   ],
   "check": "Independence between the sample mean and sample variance is unnecessary. State exactly which quantity approaches a constant."
  },
  {
   "code": "2a",
   "marks": 7,
   "title": "Multiply two pathwise limits",
   "lessons": [
    "almost-sure",
    "mapping"
   ],
   "prompt": "On one probability space suppose <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>→</mo><mi>X</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>n</mi></msub><mo>→</mo><mi>Y</mi></mrow></semantics></math> almost surely, with finite real limits. Prove almost sure convergence of their product to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>X</mi><mi>Y</mi></mrow></semantics></math>.",
   "hint": "Before doing algebra, find one set of outcomes where both ordinary numerical limits hold.",
   "method": "Fix the randomness first. On a path where both limits exist this is an ordinary calculus problem.",
   "steps": [
    [
     "Find the common paths",
     "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>A</mi></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>B</mi></semantics></math> be the events on which the first and second sequences converge to their stated targets. Both have probability one. The complement of their intersection has probability at most <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>A</mi><mi>c</mi></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>B</mi><mi>c</mi></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>0</mn></mrow></semantics></math>."
    ],
    [
     "Fix a path",
     "For any <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ω</mi><mo>∈</mo><mi>A</mi><mo>∩</mo><mi>B</mi></mrow></semantics></math>, write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>x</mi><mi>n</mi></msub><mo>=</mo><msub><mi>X</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ω</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>y</mi><mi>n</mi></msub><mo>=</mo><msub><mi>Y</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>ω</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and similarly <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>,</mo><mi>y</mi></mrow></semantics></math> for the limits. The convergent sequence <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>x</mi><mi>n</mi></msub></semantics></math> is bounded."
    ],
    [
     "Control the difference",
     "Add and subtract <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>x</mi><mi>n</mi></msub><mi>y</mi></mrow></semantics></math> to obtain <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>x</mi><mi>n</mi></msub><msub><mi>y</mi><mi>n</mi></msub><mo>−</mo><mi>x</mi><mi>y</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>x</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>y</mi><mi>n</mi></msub><mo>−</mo><mi>y</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>+</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>y</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>x</mi><mi>n</mi></msub><mo>−</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>.</mi></mrow></semantics></math></span> Both terms vanish. This proves the product limit on a probability-one event."
    ]
   ],
   "check": "The bounds on individual paths may differ. No independence or common deterministic bound is required."
  },
  {
   "code": "2b",
   "marks": 6,
   "title": "Add two estimates that converge in probability",
   "lessons": [
    "probability-law",
    "mapping"
   ],
   "prompt": "Assume <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>X</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>Y</mi></mrow></semantics></math> on one probability space. Prove <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><msub><mi>Y</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>X</mi><mo>+</mo><mi>Y</mi></mrow></semantics></math> directly.",
   "hint": "Give each estimate half the total error allowance.",
   "method": "If both errors stay within their own allowances, the sum stays within its allowance. A failure of the sum therefore implies a failure of at least one part.",
   "steps": [
    [
     "Fix a tolerance",
     "Take <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> and set <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>U</mi><mi>n</mi></msub><mo>=</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>X</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>V</mi><mi>n</mi></msub><mo>=</mo><msub><mi>Y</mi><mi>n</mi></msub><mo>−</mo><mi>Y</mi></mrow></semantics></math>. The error of the sum is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>U</mi><mi>n</mi></msub><mo>+</mo><msub><mi>V</mi><mi>n</mi></msub></mrow></semantics></math>."
    ],
    [
     "Compare the events",
     "By the triangle inequality, if <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>U</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mi>ε</mi><mi>/</mi><mn>2</mn></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>V</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mi>ε</mi><mi>/</mi><mn>2</mn></mrow></semantics></math>, then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>U</mi><mi>n</mi></msub><mo>+</mo><msub><mi>V</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mi>ε</mi></mrow></semantics></math>."
    ],
    [
     "Bound the probability",
     "Write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>p</mi><mi>n</mi></msub><mo>=</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>U</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mi>/</mi><mn>2</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>q</mi><mi>n</mi></msub><mo>=</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>V</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mi>/</mi><mn>2</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. The union bound gives <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>U</mi><mi>n</mi></msub><mo>+</mo><msub><mi>V</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><msub><mi>p</mi><mi>n</mi></msub><mo>+</mo><msub><mi>q</mi><mi>n</mi></msub><mi>.</mi></mrow></semantics></math></span> Both probabilities tend to zero by assumption. This holds for every positive tolerance."
    ]
   ],
   "check": "Add the two upper bounds. The two failure events may overlap."
  },
  {
   "code": "2c",
   "marks": 7,
   "title": "Can a sequence have two probability limits?",
   "lessons": [
    "probability-law",
    "almost-sure"
   ],
   "prompt": "Suppose the same sequence <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>n</mi></msub></semantics></math> converges in probability both to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>X</mi></semantics></math> and to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Y</mi></semantics></math>. Prove that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>X</mi><mo>=</mo><mi>Y</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn></mrow></semantics></math>.",
   "hint": "Imagine the two proposed targets separated by a gap. Insert the common estimate between them.",
   "method": "The distance between the targets is bounded by two approximation errors. Its distribution stays fixed while those errors shrink.",
   "steps": [
    [
     "Insert the same estimate",
     "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, use <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo>−</mo><mi>Y</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo>−</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>+</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>Y</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow></mrow></semantics></math>. A gap larger than <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ε</mi></semantics></math> forces at least one term above <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mi>/</mi><mn>2</mn></mrow></semantics></math>."
    ],
    [
     "Let the sample size grow",
     "The two error probabilities are <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo>−</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mi>/</mi><mn>2</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo>−</mo><mi>Y</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mi>/</mi><mn>2</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Their sum bounds <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo>−</mo><mi>Y</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> from above by the union bound. That sum tends to zero. The probability of the gap stays fixed as <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> varies, so it must be zero."
    ],
    [
     "Remove the tolerance",
     "Every positive gap exceeds <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>m</mi></mrow></semantics></math> for some positive integer <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>m</mi></semantics></math>. Thus <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><mi>X</mi><mo>≠</mo><mi>Y</mi><mo stretchy=\"false\" form=\"postfix\">}</mo><mo>=</mo><msub><mo>⋃</mo><mrow><mi>m</mi><mo>≥</mo><mn>1</mn></mrow></msub><mo stretchy=\"false\" form=\"prefix\">{</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>X</mi><mo>−</mo><mi>Y</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mn>1</mn><mi>/</mi><mi>m</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></semantics></math> is a countable union of probability-zero events. Its probability is zero."
    ]
   ],
   "check": "Conclude equality almost surely. Two versions can differ on a null event."
  },
  {
   "code": "3a",
   "marks": 6,
   "title": "From average size to a tail bound",
   "lessons": [
    "moments-tails",
    "weak-law"
   ],
   "prompt": "State and prove Markov’s inequality. Explain which assumption lets the pointwise comparison work.",
   "hint": "Replace each outcome above the threshold by the threshold itself, and the others by zero.",
   "method": "The original average pays at least the threshold for every outcome in the upper tail. An indicator lets us count those outcomes.",
   "steps": [
    [
     "State the result",
     "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Y</mi><mo>≥</mo><mn>0</mn></mrow></semantics></math> almost surely and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>Y</mi><mo>≥</mo><mi>a</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>Y</mi><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>/</mi><mi>a</mi></mrow></semantics></math>. The bound is useful when the expectation is finite."
    ],
    [
     "Check both cases",
     "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>A</mi><mo>=</mo><mo stretchy=\"false\" form=\"prefix\">{</mo><mi>Y</mi><mo>≥</mo><mi>a</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></semantics></math>. On <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>A</mi></semantics></math> we know <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Y</mi><mo>≥</mo><mi>a</mi></mrow></semantics></math>. Elsewhere <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Y</mi><mo>≥</mo><mn>0</mn></mrow></semantics></math>. Together these give <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Y</mi><mo>≥</mo><mi>a</mi><msub><mn>𝟏</mn><mi>A</mi></msub></mrow></semantics></math> almost surely."
    ],
    [
     "Take expectations",
     "Monotonicity and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msub><mn>𝟏</mn><mi>A</mi></msub><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>=</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>A</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> give <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mi>Y</mi><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>≥</mo><mi>a</mi><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>A</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Divide by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math> to finish."
    ]
   ],
   "check": "For a signed error use its absolute value or square. Applying this to the squared centered error gives Chebyshev’s inequality."
  },
  {
   "code": "3b",
   "marks": 8,
   "title": "Why small coefficient errors disappear",
   "lessons": [
    "stochastic-order",
    "slutsky"
   ],
   "prompt": "Given <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>X</mi></mrow></semantics></math> with a real limit, prove <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Then justify Slutsky’s theorem using <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>.",
   "hint": "Choose two continuity points in the tails of the limiting distribution. Split the error of a random multiplier from its constant part.",
   "method": "Most of the probability remains in a fixed interval. Inside that interval a small coefficient error can only move a value a little.",
   "steps": [
    [
     "Get a fixed cutoff",
     "Write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><mi>n</mi></msub><mo>,</mo><mi>F</mi></mrow></semantics></math> for the CDFs. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>η</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, pick <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>M</mi></semantics></math> so large that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>F</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mo>−</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mn>1</mn><mo>−</mo><mi>F</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>&lt;</mo><mi>η</mi><mi>/</mi><mn>2</mn></mrow></semantics></math>, choosing both endpoints away from the countably many jumps. The two tails give <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><msub><mi>F</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mo>−</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><mn>1</mn><mo>−</mo><msub><mi>F</mi><mi>n</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> By CDF convergence the right side is eventually below <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>η</mi></semantics></math>. This is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>O</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>."
    ],
    [
     "Control a product",
     "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>U</mi><mi>n</mi></msub><mo>=</mo><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, fix <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>. On <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mi>M</mi></mrow></semantics></math> the product can exceed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>ε</mi></semantics></math> in magnitude only when <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>U</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mi>/</mi><mi>M</mi></mrow></semantics></math>. So <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>U</mi><mi>n</mi></msub><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> is bounded by the sum of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>U</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mi>/</mi><mi>M</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Make the first term arbitrarily small by choosing <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>M</mi></semantics></math>, then send <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> to infinity with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>M</mi></semantics></math> fixed. Hence <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>U</mi><mi>n</mi></msub><msub><mi>X</mi><mi>n</mi></msub><mo>=</mo><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>."
    ],
    [
     "Separate the constants",
     "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>a</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>B</mi><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>b</mi></mrow></semantics></math>, subtract <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>W</mi><mi>n</mi></msub><mo>=</mo><mi>a</mi><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><mi>b</mi></mrow></semantics></math> from <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><msub><mi>B</mi><mi>n</mi></msub></mrow></semantics></math>. The remainder <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>R</mi><mi>n</mi></msub><mo>=</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>A</mi><mi>n</mi></msub><mo>−</mo><mi>a</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><msub><mi>X</mi><mi>n</mi></msub><mo>+</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>B</mi><mi>n</mi></msub><mo>−</mo><mi>b</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>o</mi><mi>p</mi></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> by the product bound and the sum argument in 2(b)."
    ],
    [
     "Justify the final shift",
     "By continuous mapping <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>W</mi><mi>n</mi></msub><mover><mo>→</mo><mi>d</mi></mover><mi>a</mi><mi>X</mi><mo>+</mo><mi>b</mi></mrow></semantics></math>. For any <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>δ</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, the CDF of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>W</mi><mi>n</mi></msub><mo>+</mo><msub><mi>R</mi><mi>n</mi></msub></mrow></semantics></math> at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math> lies between <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><msub><mi>W</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo>−</mo><mi>δ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>−</mo><msub><mi>p</mi><mi>n</mi></msub></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>F</mi><msub><mi>W</mi><mi>n</mi></msub></msub><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo>+</mo><mi>δ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>+</mo><msub><mi>p</mi><mi>n</mi></msub></mrow></semantics></math>, where <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>p</mi><mi>n</mi></msub><mo>=</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>R</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>δ</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>→</mo><mn>0</mn></mrow></semantics></math>. At a continuity point <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>x</mi></semantics></math> of the limit, first let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> grow, then shrink <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>δ</mi></semantics></math> through values with both endpoints continuous. Both bounds approach the required CDF."
    ]
   ],
   "check": "Avoid using Slutsky to justify its own last step. The CDF bounds supply that step independently."
  },
  {
   "code": "3c",
   "marks": 8,
   "title": "A weak law for dependent observations",
   "lessons": [
    "weak-law",
    "moments-tails"
   ],
   "prompt": "Suppose <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msub><mi>X</mi><mi>i</mi></msub><mo>=</mo><mn>0</mn></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msubsup><mi>X</mi><mi>i</mi><mn>2</mn></msubsup><mo>≤</mo><msup><mi>σ</mi><mn>2</mn></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mo>Cov</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>i</mi></msub><mo>,</mo><msub><mi>X</mi><mi>j</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mi>C</mi><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>j</mi><mo>−</mo><mi>i</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>i</mi><mo>&lt;</mo><mi>j</mi></mrow></semantics></math> and a fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>C</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>. Prove that their sample mean tends to zero in probability.",
   "hint": "Index pairs by their separation <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>h</mi><mo>=</mo><mi>j</mi><mo>−</mo><mi>i</mi></mrow></semantics></math>. In an array of length <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>, how many pairs are <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>h</mi></semantics></math> positions apart?",
   "method": "Independence would erase the covariance terms. Here we keep them and show that even their combined contribution becomes small after division by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>n</mi><mn>2</mn></msup></semantics></math>.",
   "steps": [
    [
     "Expand the variance",
     "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>S</mi><mi>n</mi></msub><mo>=</mo><msubsup><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></msubsup><msub><mi>X</mi><mi>i</mi></msub></mrow></semantics></math>, the diagonal terms sum to at most <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><msup><mi>σ</mi><mn>2</mn></msup></mrow></semantics></math>. Each off-diagonal pair appears twice. Thus <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>Var</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>S</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mi>n</mi><msup><mi>σ</mi><mn>2</mn></msup><mo>+</mo><mn>2</mn><mi>C</mi><munder><mo>∑</mo><mrow><mi>i</mi><mo>&lt;</mo><mi>j</mi><mo>≤</mo><mi>n</mi></mrow></munder><mfrac><mn>1</mn><mrow><mi>j</mi><mo>−</mo><mi>i</mi></mrow></mfrac><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Count by distance",
     "For lag <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>h</mi></semantics></math>, pairs start at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>i</mi><mo>=</mo><mn>1</mn><mo>,</mo><mi>…</mi><mo>,</mo><mi>n</mi><mo>−</mo><mi>h</mi></mrow></semantics></math>. For example, with five entries there are three pairs at distance two. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>≥</mo><mn>2</mn></mrow></semantics></math>, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><munderover><mo>∑</mo><mrow><mi>h</mi><mo>=</mo><mn>1</mn></mrow><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></munderover><mfrac><mrow><mi>n</mi><mo>−</mo><mi>h</mi></mrow><mi>h</mi></mfrac><mo>≤</mo><mi>n</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo>+</mo><mo>log</mo><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> This uses the integral bound on the harmonic sum."
    ],
    [
     "Divide by the squared sample size",
     "The variance of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>S</mi><mi>n</mi></msub><mi>/</mi><mi>n</mi></mrow></semantics></math> is at most <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><msup><mi>σ</mi><mn>2</mn></msup><mo>+</mo><mn>2</mn><mi>C</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo>+</mo><mo>log</mo><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mi>/</mi><mi>n</mi></mrow></semantics></math>, which tends to zero. Its mean is zero."
    ],
    [
     "Turn variance into probability",
     "For every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, Chebyshev gives <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>S</mi><mi>n</mi></msub><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mfrac><mrow><mo>Var</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>S</mi><mi>n</mi></msub><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow><msup><mi>ε</mi><mn>2</mn></msup></mfrac><mo>→</mo><mn>0</mn><mi>.</mi></mrow></semantics></math></span>"
    ]
   ],
   "check": "Covariance measures how centered values vary together. The bound applies to its absolute value, so it controls both positive and negative terms. Do not drop the off-diagonal terms."
  },
  {
   "code": "4a",
   "marks": 7,
   "title": "Prove both Borel–Cantelli lemmas",
   "lessons": [
    "borel-cantelli",
    "almost-sure"
   ],
   "prompt": "For events <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mn>1</mn></msub><mo>,</mo><msub><mi>A</mi><mn>2</mn></msub><mo>,</mo><mi>…</mi></mrow></semantics></math>, state and prove both Borel–Cantelli lemmas. Specify exactly where independence enters.",
   "hint": "In the finite-sum case study another hit after time <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math>. In the divergent case study no hits at all after time <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math>.",
   "method": "An infinite sequence of hits means every tail contains a hit. That lets us replace a statement about an entire path with limits of event probabilities.",
   "steps": [
    [
     "Name the event",
     "Write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>H</mi><mo>=</mo><msub><mo>⋂</mo><mrow><mi>k</mi><mo>≥</mo><mn>1</mn></mrow></msub><msub><mo>⋃</mo><mrow><mi>n</mi><mo>≥</mo><mi>k</mi></mrow></msub><msub><mi>A</mi><mi>n</mi></msub></mrow></semantics></math> for infinitely many hits. The union is a hit at some time from <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> onward. The intersection requires this for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math>."
    ],
    [
     "First lemma",
     "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>∑</mo><mi>n</mi></msub><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>A</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>, then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>H</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>0</mn></mrow></semantics></math>. Indeed, for every <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>H</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><msub><mo>∑</mo><mrow><mi>n</mi><mo>≥</mo><mi>k</mi></mrow></msub><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>A</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> by the union bound. This tail tends to zero. No independence is needed."
    ],
    [
     "Second lemma",
     "If the events are mutually independent and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>∑</mo><mi>n</mi></msub><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>A</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>∞</mi></mrow></semantics></math>, then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>H</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mn>1</mn></mrow></semantics></math>. Fix <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> and write <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>p</mi><mi>n</mi></msub><mo>=</mo><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>A</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. Independence gives the probability of no hits from <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>m</mi></semantics></math> as <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><munderover><mo>∏</mo><mrow><mi>n</mi><mo>=</mo><mi>k</mi></mrow><mi>m</mi></munderover><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mn>1</mn><mo>−</mo><msub><mi>p</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mo>exp</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mo>−</mo><munderover><mo>∑</mo><mrow><mi>n</mi><mo>=</mo><mi>k</mi></mrow><mi>m</mi></munderover><msub><mi>p</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>.</mi></mrow></semantics></math></span> Here <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>−</mo><mi>x</mi><mo>≤</mo><msup><mi>e</mi><mrow><mo>−</mo><mi>x</mi></mrow></msup></mrow></semantics></math>."
    ],
    [
     "Finish the infinite tail",
     "For fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> the exponent tends to minus infinity as <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>m</mi></semantics></math> grows. Continuity from above gives probability zero of never hitting again from <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> on. A countable union over <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>k</mi></semantics></math> is the event of finitely many hits, so it too has probability zero."
    ]
   ],
   "check": "Independence is used for the finite product. Divergence of the sum alone does not imply infinitely many hits."
  },
  {
   "code": "4b",
   "marks": 7,
   "title": "A direct fourth-moment strong law",
   "lessons": [
    "borel-cantelli",
    "strong-law",
    "moments-tails"
   ],
   "prompt": "Let the <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>i</mi></msub></semantics></math> be i.i.d. with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msubsup><mi>X</mi><mn>1</mn><mn>4</mn></msubsup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>. Prove almost sure convergence of the sample mean to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msub><mi>X</mi><mn>1</mn></msub></mrow></semantics></math> directly, without invoking the strong law.",
   "hint": "Try Markov’s inequality with a fourth power. In an expansion of a fourth power, which terms contain an index appearing just once?",
   "method": "To apply the first Borel–Cantelli lemma, make the error probabilities summable. The second moment typically gives only a <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math> bound. A fourth power gives an extra factor of <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mi>n</mi></mrow></semantics></math>.",
   "steps": [
    [
     "Center first",
     "Put <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>μ</mi><mo>=</mo><mi>𝔼</mi><msub><mi>X</mi><mn>1</mn></msub></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Z</mi><mi>i</mi></msub><mo>=</mo><msub><mi>X</mi><mi>i</mi></msub><mo>−</mo><mi>μ</mi></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>S</mi><mi>n</mi></msub><mo>=</mo><msubsup><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></msubsup><msub><mi>Z</mi><mi>i</mi></msub></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msup><mi>σ</mi><mn>2</mn></msup><mo>=</mo><mi>𝔼</mi><msubsup><mi>Z</mi><mn>1</mn><mn>2</mn></msubsup></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>m</mi><mn>4</mn></msub><mo>=</mo><mi>𝔼</mi><msubsup><mi>Z</mi><mn>1</mn><mn>4</mn></msubsup></mrow></semantics></math>. These are finite by the fourth-moment assumption. The <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Z</mi><mi>i</mi></msub></semantics></math> remain independent and have mean zero."
    ],
    [
     "Count surviving terms",
     "In <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msubsup><mi>S</mi><mi>n</mi><mn>4</mn></msubsup></semantics></math>, a term with an index appearing only once has zero expectation by independence and centering. All four indices equal gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><msub><mi>m</mi><mn>4</mn></msub></mrow></semantics></math>. Two different pairs give six arrangements per unordered pair, each of expectation <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msup><mi>σ</mi><mn>4</mn></msup></semantics></math>. Hence <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msubsup><mi>S</mi><mi>n</mi><mn>4</mn></msubsup><mo>=</mo><mi>n</mi><msub><mi>m</mi><mn>4</mn></msub><mo>+</mo><mn>3</mn><mi>n</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>n</mi><mo>−</mo><mn>1</mn><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><msup><mi>σ</mi><mn>4</mn></msup><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Sum the error bounds",
     "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, Markov gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>S</mi><mi>n</mi></msub><mi>/</mi><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mi>𝔼</mi><msubsup><mi>S</mi><mi>n</mi><mn>4</mn></msubsup><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>n</mi><mn>4</mn></msup><msup><mi>ε</mi><mn>4</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. This is bounded by <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>m</mi><mn>4</mn></msub><mo>+</mo><mn>3</mn><msup><mi>σ</mi><mn>4</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>n</mi><mn>2</mn></msup><msup><mi>ε</mi><mn>4</mn></msup><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>, summable in <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>."
    ],
    [
     "Cover every tolerance",
     "For each <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>=</mo><mn>1</mn><mi>/</mi><mi>m</mi></mrow></semantics></math> with positive integer <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>m</mi></semantics></math>, the first lemma gives only finitely many errors almost surely. Intersect these countably many probability-one events. Then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>S</mi><mi>n</mi></msub><mi>/</mi><mi>n</mi><mo>→</mo><mn>0</mn></mrow></semantics></math> almost surely, so <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>→</mo><mi>μ</mi></mrow></semantics></math> almost surely."
    ]
   ],
   "check": "A variance bound alone proves a weak law here. Its divergent upper-bound series cannot complete this particular pathwise argument."
  },
  {
   "code": "4c",
   "marks": 8,
   "title": "Control every partial sum in a tail",
   "lessons": [
    "subsequences",
    "almost-sure",
    "borel-cantelli"
   ],
   "prompt": "State Kolmogorov’s maximal inequality. For independent <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>i</mi></msub></semantics></math> of finite variance with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>∑</mo><mrow><mi>i</mi><mo>≥</mo><mn>1</mn></mrow></msub><mo>Var</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>i</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><msup><mi>i</mi><mn>2</mn></msup><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>, prove that <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msubsup><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></msubsup><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>i</mi></msub><mo>−</mo><mi>𝔼</mi><msub><mi>X</mi><mi>i</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mi>i</mi></mrow></semantics></math> converges almost surely to a finite random variable.",
   "hint": "Convergence of a series means its late partial sums get arbitrarily close to each other. Bound the maximum deviation from one fixed starting sum, then compare two arbitrary late sums.",
   "method": "A single endpoint can hide a large excursion. A <button type=\"button\" class=\"term\" data-term=\"maximal\" aria-haspopup=\"dialog\">maximal inequality</button> controls the chance of any excursion in a block. The <button type=\"button\" class=\"term\" data-term=\"cauchy\" aria-haspopup=\"dialog\">Cauchy criterion</button> then gives a finite limit without requiring its value in advance.",
   "steps": [
    [
     "State the inequality",
     "For independent centered variables <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>Z</mi><mi>i</mi></msub></semantics></math> with finite variances let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>S</mi><mi>j</mi></msub><mo>=</mo><msubsup><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>j</mi></msubsup><msub><mi>Z</mi><mi>i</mi></msub></mrow></semantics></math>. At any threshold <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>a</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><munder><mo>max</mo><mrow><mn>1</mn><mo>≤</mo><mi>j</mi><mo>≤</mo><mi>n</mi></mrow></munder><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>S</mi><mi>j</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≥</mo><mi>a</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mfrac><mrow><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><mo>Var</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>Z</mi><mi>i</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow><msup><mi>a</mi><mn>2</mn></msup></mfrac><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Apply it to a block",
     "Set <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Z</mi><mi>i</mi></msub><mo>=</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>i</mi></msub><mo>−</mo><mi>𝔼</mi><msub><mi>X</mi><mi>i</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><mi>i</mi></mrow></semantics></math>. These variables are centered and independent with variances <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>Var</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>X</mi><mi>i</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><msup><mi>i</mi><mn>2</mn></msup></mrow></semantics></math>. The remaining variance <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>v</mi><mi>m</mi></msub><mo>=</mo><msub><mo>∑</mo><mrow><mi>i</mi><mo>&gt;</mo><mi>m</mi></mrow></msub><mo>Var</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>Z</mi><mi>i</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> tends to zero. For fixed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>&gt;</mo><mi>m</mi></mrow></semantics></math> the probability that some <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>m</mi><mo>&lt;</mo><mi>k</mi><mo>≤</mo><mi>n</mi></mrow></semantics></math> has <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>S</mi><mi>k</mi></msub><mo>−</mo><msub><mi>S</mi><mi>m</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mi>/</mi><mn>2</mn></mrow></semantics></math> is at most <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>4</mn><msub><mi>v</mi><mi>m</mi></msub><mi>/</mi><msup><mi>ε</mi><mn>2</mn></msup></mrow></semantics></math>."
    ],
    [
     "Extend to the entire tail",
     "The block events increase as <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> grows. By continuity from below the probability that any <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>k</mi><mo>&gt;</mo><mi>m</mi></mrow></semantics></math> violates this bound is still at most <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>4</mn><msub><mi>v</mi><mi>m</mi></msub><mi>/</mi><msup><mi>ε</mi><mn>2</mn></msup></mrow></semantics></math>."
    ],
    [
     "Compare two late sums",
     "Let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>B</mi><mi>m</mi></msub></semantics></math> be the event that some <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>j</mi><mo>,</mo><mi>k</mi><mo>≥</mo><mi>m</mi></mrow></semantics></math> have <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>S</mi><mi>j</mi></msub><mo>−</mo><msub><mi>S</mi><mi>k</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi></mrow></semantics></math>. At least one of them must differ from <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>S</mi><mi>m</mi></msub></semantics></math> by more than <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mi>/</mi><mn>2</mn></mrow></semantics></math>. Thus <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mi>B</mi><mi>m</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mn>4</mn><msub><mi>v</mi><mi>m</mi></msub><mi>/</mi><msup><mi>ε</mi><mn>2</mn></msup><mo>→</mo><mn>0</mn></mrow></semantics></math>. The events <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>B</mi><mi>m</mi></msub></semantics></math> decrease, so their intersection has probability zero."
    ],
    [
     "Use completeness",
     "Repeat at tolerances <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mo>,</mo><mn>1</mn><mi>/</mi><mn>2</mn><mo>,</mo><mn>1</mn><mi>/</mi><mn>3</mn><mo>,</mo><mi>…</mi></mrow></semantics></math>. Outside a countable union of null events, the real partial sums are Cauchy and converge to a finite limit <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>Y</mi></semantics></math>. Define <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>Y</mi><mo>=</mo><mn>0</mn></mrow></semantics></math> on the exceptional event to get a random variable everywhere."
    ]
   ],
   "check": "The deviation events anchored at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>S</mi><mi>m</mi></msub></semantics></math> need not decrease with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>m</mi></semantics></math>. The two-index events <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>B</mi><mi>m</mi></msub></semantics></math> do decrease. This is the reason for the extra comparison."
  },
  {
   "code": "5a",
   "marks": 6,
   "title": "A weak law with no finite mean",
   "lessons": [
    "weak-law",
    "strong-law",
    "moments-tails"
   ],
   "prompt": "State the usual i.i.d. weak law. Now let independent identically distributed <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>i</mi></msub></semantics></math> have density <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>f</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>c</mi><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>x</mi><mn>2</mn></msup><mo>log</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> for <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mn>2</mn></mrow></semantics></math> and zero elsewhere, with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>c</mi></semantics></math> the positive normalizing constant. Show <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mn>0</mn></mrow></semantics></math>.",
   "hint": "Use the same cutoff <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math> for the entire batch of size <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mi>n</mi></semantics></math>. Separately control the chance that a value changes and the variance of the modified mean.",
   "method": "Symmetry makes the mean zero after <button type=\"button\" class=\"term\" data-term=\"truncation\" aria-haspopup=\"dialog\">truncation</button>. The original variable has no finite absolute mean, so the usual theorem alone cannot justify this example.",
   "steps": [
    [
     "State the usual theorem",
     "If <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msub><mi>X</mi><mi>i</mi></msub></semantics></math> are i.i.d. and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>, then <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mover><mo>→</mo><mi>P</mi></mover><mi>𝔼</mi><msub><mi>X</mi><mn>1</mn></msub></mrow></semantics></math>. In this example <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>=</mo><mn>2</mn><mi>c</mi><msubsup><mo>∫</mo><mn>2</mn><mi>∞</mi></msubsup><mi>d</mi><mi>x</mi><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo>log</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>∞</mi></mrow></semantics></math> since the antiderivative is <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>log</mo><mo>log</mo><mi>x</mi></mrow></semantics></math>."
    ],
    [
     "Truncate a row",
     "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>&gt;</mo><mn>2</mn></mrow></semantics></math> let <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>Y</mi><mrow><mi>n</mi><mo>,</mo><mi>i</mi></mrow></msub><mo>=</mo><msub><mi>X</mi><mi>i</mi></msub><msub><mn>𝟏</mn><mrow><mo stretchy=\"false\" form=\"prefix\">{</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>i</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>≤</mo><mi>n</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></msub></mrow></semantics></math> and <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mover><mi>Y</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>=</mo><msup><mi>n</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><msubsup><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></msubsup><msub><mi>Y</mi><mrow><mi>n</mi><mo>,</mo><mi>i</mi></mrow></msub></mrow></semantics></math>. These bounded variables are independent within the row and have mean zero by symmetry."
    ],
    [
     "Control changes",
     "The chance of altering at least one observation is at most <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math>. On <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>&gt;</mo><mi>n</mi></mrow></semantics></math>, use <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mo>log</mo><mi>x</mi><mo>≤</mo><mn>1</mn><mi>/</mi><mo>log</mo><mi>n</mi></mrow></semantics></math> to get <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>≤</mo><mfrac><mrow><mn>2</mn><mi>c</mi><mi>n</mi></mrow><mrow><mo>log</mo><mi>n</mi></mrow></mfrac><msubsup><mo>∫</mo><mi>n</mi><mi>∞</mi></msubsup><msup><mi>x</mi><mrow><mo>−</mo><mn>2</mn></mrow></msup><mspace width=\"0.167em\"></mspace><mi>d</mi><mi>x</mi><mo>=</mo><mfrac><mrow><mn>2</mn><mi>c</mi></mrow><mrow><mo>log</mo><mi>n</mi></mrow></mfrac><mo>→</mo><mn>0</mn><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Control the new mean",
     "Independence and zero means give <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>Var</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>Y</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mfrac><mrow><mn>2</mn><mi>c</mi></mrow><mi>n</mi></mfrac><msubsup><mo>∫</mo><mn>2</mn><mi>n</mi></msubsup><mfrac><mrow><mi>d</mi><mi>x</mi></mrow><mrow><mo>log</mo><mi>x</mi></mrow></mfrac><mi>.</mi></mrow></semantics></math></span> For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>&gt;</mo><mn>4</mn></mrow></semantics></math> split at <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><msqrt><mi>n</mi></msqrt></semantics></math>. Below it the integrand is at most <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>1</mn><mi>/</mi><mo>log</mo><mn>2</mn></mrow></semantics></math>, and above it at most <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mi>/</mi><mo>log</mo><mi>n</mi></mrow></semantics></math>. The variance is therefore bounded by <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mn>2</mn><mi>c</mi><mrow><mo stretchy=\"true\" form=\"prefix\">[</mo><mfrac><mn>1</mn><mrow><msqrt><mi>n</mi></msqrt><mo>log</mo><mn>2</mn></mrow></mfrac><mo>+</mo><mfrac><mn>2</mn><mrow><mo>log</mo><mi>n</mi></mrow></mfrac><mo stretchy=\"true\" form=\"postfix\">]</mo></mrow><mo>→</mo><mn>0</mn><mi>.</mi></mrow></semantics></math></span>"
    ],
    [
     "Recombine",
     "For each <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ε</mi><mo>&gt;</mo><mn>0</mn></mrow></semantics></math>, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>ε</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> is at most the probability of a change plus <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mo>Var</mo><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msub><mover><mi>Y</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mi>/</mi><msup><mi>ε</mi><mn>2</mn></msup></mrow></semantics></math> by Chebyshev. Both terms vanish, proving the claim."
    ]
   ],
   "check": "Symmetry of the original density does not give a mean of zero here. The positive and negative parts both have infinite expectation. Only the truncated means are zero."
  },
  {
   "code": "5b",
   "marks": 5,
   "title": "Why the strong law fails for the same density",
   "lessons": [
    "strong-law",
    "borel-cantelli",
    "moments-tails"
   ],
   "prompt": "For i.i.d. observations with density <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>c</mi><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><msup><mi>x</mi><mn>2</mn></msup><mo>log</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow></mrow></semantics></math> on <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mn>2</mn></mrow></semantics></math> and zero elsewhere, state Kolmogorov’s i.i.d. strong law and show that their average cannot converge to zero almost surely.",
   "hint": "If two consecutive averages both settle at zero, what must happen to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mi>/</mi><mi>n</mi></mrow></semantics></math>? Compare this with the tail-sum test.",
   "method": "At one fixed late time a very large observation is unlikely. Over an infinite stream, independence gives infinitely many chances for large observations to break convergence.",
   "steps": [
    [
     "State the strong law",
     "For i.i.d. observations with <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&lt;</mo><mi>∞</mi></mrow></semantics></math>, the sample mean converges almost surely to <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><msub><mi>X</mi><mn>1</mn></msub></mrow></semantics></math>. In the i.i.d. setting integrability is also necessary for a finite almost sure limit. We can show necessity here directly."
    ],
    [
     "Check the tail",
     "The density gives <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>𝔼</mi><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>=</mo><mn>2</mn><mi>c</mi><msubsup><mo>∫</mo><mn>2</mn><mi>∞</mi></msubsup><mi>d</mi><mi>x</mi><mi>/</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mi>x</mi><mo>log</mo><mi>x</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>∞</mi></mrow></semantics></math>. For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>x</mi><mo>≥</mo><mn>0</mn></mrow></semantics></math>, the tail probability decreases, so its infinite integral forces <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mo>∑</mo><mrow><mi>n</mi><mo>≥</mo><mn>1</mn></mrow></msub><mi>ℙ</mi><mrow><mo stretchy=\"true\" form=\"prefix\">(</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mn>1</mn></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>n</mi><mo stretchy=\"true\" form=\"postfix\">)</mo></mrow><mo>=</mo><mi>∞</mi></mrow></semantics></math>."
    ],
    [
     "Use independence",
     "The events <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>A</mi><mi>n</mi></msub><mo>=</mo><mo stretchy=\"false\" form=\"prefix\">{</mo><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mo>&gt;</mo><mi>n</mi><mo stretchy=\"false\" form=\"postfix\">}</mo></mrow></semantics></math> are independent and their probabilities have that divergent sum. By the second Borel–Cantelli lemma, <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mrow><mo stretchy=\"true\" form=\"prefix\">|</mo><msub><mi>X</mi><mi>n</mi></msub><mo stretchy=\"true\" form=\"postfix\">|</mo></mrow><mi>/</mi><mi>n</mi><mo>&gt;</mo><mn>1</mn></mrow></semantics></math> infinitely often almost surely."
    ],
    [
     "Test consecutive averages",
     "For <math display=\"inline\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><mi>n</mi><mo>≥</mo><mn>2</mn></mrow></semantics></math>, <span class=\"eq\"><math display=\"block\" xmlns=\"http://www.w3.org/1998/Math/MathML\"><semantics><mrow><msub><mi>X</mi><mi>n</mi></msub><mi>/</mi><mi>n</mi><mo>=</mo><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mi>n</mi></msub><mo>−</mo><mfrac displaystyle=\"false\"><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow><mi>n</mi></mfrac><msub><mover><mi>X</mi><mo accent=\"true\">‾</mo></mover><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msub><mi>.</mi></mrow></semantics></math></span> On any path where the averages have a finite limit, the right side tends to zero. This contradicts the infinitely many large jumps on a probability-one event. In particular the averages cannot converge to zero almost surely."
    ]
   ],
   "check": "Failure of a sufficient assumption alone proves nothing about the conclusion. Use the necessary direction or give the large-jump contradiction."
  }
 ]
];
