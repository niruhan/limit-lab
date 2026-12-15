"""Lecture notes and quizzes in study order. Correct choice first in each quiz."""
notes, checks = [], []


def lesson(key, *, quiz, **note):
    notes.append(dict(key=key, **note))
    checks.append([(q, [answer, b, c], explanation) for q, answer, b, c, explanation in quiz])


lesson('characteristic-functions',
    intro=r"""A [[variable|random variable]] turns an outcome into a number. A characteristic function (c.f.) turns that number into a point on a circle, then averages the points using their probabilities.""",
    concept=r"""A distribution on a circle""",
    rule=r"""Let $X$ be a real-valued observation. Choose a real frequency $t$ and write $i$ for the imaginary unit, so $i^2=-1$. The symbol $\mathbb E$ means [[mean|expectation]], a probability-weighted average. The [[cf|characteristic function]] is
$$\phi_X(t)=\mathbb E[e^{itX}].$$
For an observed value $x$, [[complex|Euler’s identity]] gives $e^{itx}=\cos(tx)+i\sin(tx)$. Plot the cosine horizontally and the sine vertically. The angle is $tx$ in radians. Every point has distance 1 from the origin, so the average exists even if $X$ has no finite mean. At $t=0$ every point is 1, so $\phi_X(0)=1$.""",
    lab=r"""Why are there two points?""",
    prompt=r"""Read $X\sim\mathrm{Bernoulli}(p)$ as “$X$ is one [[bernoulli|Bernoulli trial]] with success probability $p$.” A success gives $X=1$ with probability $p$. A failure gives $X=0$ with probability $1-p$. Substitute each value into $e^{itX}$ to see where it lands.""",
    tryIt=r"""At $t=\pi$ the points are opposite. Set $p=1/2$, then change just $p$. Watch where the weighted average lands.""",
    takeaway=r"""The average lies on the segment between the two points, so its distance from zero is at most 1. This is the bound $|\phi_X(t)|\le1$. Equal weights on opposite points give zero. At $t=0$ the points coincide at 1 for every $p$.""",
    outcomes=[('$X=0$', '$1-p$', '$e^{it\\cdot 0}=e^0=1$'), ('$X=1$', '$p$', '$e^{it\\cdot 1}=e^{it}$')],
    combine=r"""The first point stays at 1. The second rotates as $t$ changes. When $t$ is a multiple of $2\pi$, the two points coincide. For $p=0$ or $p=1$, only one row has positive probability. Multiply each point by its probability, then add.
$$\phi_X(t)=(1-p)\cdot1+p\,e^{it}.$$""",
    more=[
        ('The rules for sums', r"""We need the characteristic function of a whole average in {{weak-law}}. First see what happens to a single draw when we shift, scale or add it to an independent draw. Adding a fixed number $a$ rotates the average by angle $at$. Multiplying $X$ by a fixed number $b$ replaces $t$ by $bt$. For a second variable $Y$, [[iid|independence]] lets us multiply the two characteristic functions.
$$\phi_{a+bX}(t)=e^{iat}\phi_X(bt)$$
$$\phi_{X+Y}(t)=\phi_X(t)\phi_Y(t)$$
For independent variables the expectation of the product factors. If the variables also have the same distribution, every factor is identical. This is why $n$ observations lead to an $n$th power. The distribution of the independent sum is the convolution of the two distributions."""),
        ('Recognize the limit', r"""Write $F_X(x)=\mathbb P(X\le x)$ for the [[cdf|distribution function]] (d.f.). The integral $\int_{\mathbb R}e^{itx}\,dF_X(x)$ averages the same points over the whole distribution of $X$. This is its Fourier transform. For a constant $c$, “a.s.” means $X=c$ with probability one.
$$X=c\text{ a.s.}\quad\Rightarrow\quad \phi_X(t)=e^{ict}$$
For a [[normal|normal distribution]], $\mu$ is the mean and $\sigma^2$ is the variance.
$$X\sim N(\mu,\sigma^2)\quad\Rightarrow\quad \phi_X(t)=e^{i\mu t-\sigma^2t^2/2}$$"""),
        ('Three characteristic function properties · Photos 6–7', r"""The class states that a complex function is a characteristic function exactly when it equals 1 at zero, is uniformly continuous, and satisfies the following nonnegativity condition. Choose finitely many real frequencies $t_j$ and complex weights $z_j$. The bar changes the sign of the imaginary part. Pairing a complex number with its conjugate gives its squared length, which cannot be negative.
$$\sum_{j,k}z_j\overline{z_k}\,\phi_X(t_j-t_k)\ge0.$$"""),
        ('When an MGF is enough', r"""The [[mgf|moment generating function]] (MGF) is $M_X(t)=\mathbb E[e^{tX}]$. If finite in an open interval around zero, it determines the distribution and gives $M_X^{(k)}(0)=\mathbb E[X^k]$. Independence also gives $M_{X+Y}=M_X M_Y$ where finite. A [[student|Student t]] variable has a characteristic function but its MGF diverges for every nonzero real argument."""),
    ],
    proofPages=r"""6""",
    proof=r"""Uniform continuity with a finite first moment""",
    steps=[
        ('Compare two frequencies', r"""Assume $\mathbb E|X|<\infty$. For real $t,h$, factor out the common exponential. $$\phi_X(t+h)-\phi_X(t)=\mathbb E[e^{itX}(e^{ihX}-1)].$$"""),
        ('Take the length', r"""The length of the average is at most the average length. Since $|e^{itX}|=1$, $$|\phi_X(t+h)-\phi_X(t)|\le\mathbb E|e^{ihX}-1|.$$"""),
        ('Use the same bound at every frequency', r"""For real $u$, $|e^{iu}-1|\le|u|$. Substitute $u=hX$ to get the bound $|h|\mathbb E|X|$. It goes to zero with $h$ independently of $t$, which is uniform continuity."""),
    ],
    trap=r"""Every characteristic function is uniformly continuous. The short argument on photo 6 assumes $\mathbb E|X|<\infty$. Keep this assumption when writing that proof.""",
    quiz=[
        (r"""Why does the characteristic function exist even when $X$ has no finite mean?""", r"""$|e^{itX}|=1$ for real $t$""", r"""$e^{itX}$ is always real""", r"""Every $X$ has a density""", r"""The integrand has constant modulus one. Both its real and imaginary parts are bounded and integrable."""),
        (r"""For $Y=3-2X$, what is $\phi_Y(t)$?""", r"""$e^{3it}\phi_X(-2t)$""", r"""$3-2\phi_X(t)$""", r"""$e^{-2it}\phi_X(3t)$""", r"""Factor $e^{it(3-2X)}$ into $e^{3it}$ times $e^{-2itX}$. The constant shifts the phase, while the multiplier changes the frequency."""),
        (r"""Which assumption justifies factoring $\mathbb E[e^{itX}e^{itY}]$ into two expectations for every $t$?""", r"""Independence""", r"""Equal marginal distributions""", r"""Zero covariance alone""", r"""Measurable functions of independent variables are independent. Zero covariance controls a particular product of the original variables, not all such transformations."""),
    ],
)

lesson('moments',
    intro=r"""For a normalized sum, the characteristic function is evaluated closer and closer to zero. The first two derivatives tell you which terms survive.""",
    concept=r"""Read off the moments""",
    rule=r"""The kth [[moment|absolute moment]] averages $|X|^k$. For an integer $k\ge1$, a finite absolute moment lets us take $k$ derivatives of the characteristic function with respect to frequency $t$ inside the expectation. Each derivative of $e^{itX}$ contributes one factor $iX$.
$$\phi_X^{(k)}(t)=\mathbb E[(iX)^k e^{itX}].$$
At zero the exponential becomes 1. The table assumes the corresponding absolute moment is finite for each derivative. Here $\mu=\mathbb E[X]$ and $i^2=-1$.""",
    momentRows=[
        ('$\\phi_X(0)=1$', r"""Total probability"""),
        ("$\\phi_X'(0)=i\\mu$", r"""Mean times the imaginary unit"""),
        ("$\\phi_X''(0)=-\\mathbb E[X^2]$", r"""Negative of the raw second moment"""),
        ('$\\phi_X^{(k)}(0)=i^k\\mathbb E[X^k]$', r"""The $k$th raw moment times $i^k$"""),
    ],
    lab=r"""Why does the quadratic approximation work?""",
    prompt=r"""For $X\sim N(0,1)$ the solid curve is $\phi_X(u)=e^{-u^2/2}$. The dashed curve keeps just $1-u^2/2$ from the Taylor expansion. The dots compare the two heights at $u=t/\sqrt n$.""",
    tryIt=r"""Keep $t=3$ and change $n$ from 4 to 100. The dots move toward $u=0$. What happens to their vertical separation?""",
    takeaway=r"""Near zero the gap is $o(u^2)$. For fixed $t$ and $u=t/\sqrt n$, that error is $o(1/n)$. This is why the quadratic term survives in the CLT proof in {{clt}} while the remainder vanishes after taking the $n$th power.""",
    more=[
        ('Two Taylor expansions', r"""If $\mathbb E|X|^k<\infty$, the expansion about zero is
$$\phi_X(u)=\sum_{j=0}^k\frac{(iu)^j}{j!}\mathbb E[X^j]+o(u^k).$$
For the weak law use the linear term with $\mathbb E|X|<\infty$. For the quadratic expansion assume $\mathbb E[X^2]<\infty$. For the CLT, center first, so the linear term vanishes.
$$\phi_X(u)=1+i\mu u+o(u)$$
$$\phi_X(u)=1+i\mu u-\tfrac12\mathbb E[X^2]u^2+o(u^2)$$
For mean zero and variance one, the second expression simplifies to $1-u^2/2+o(u^2)$."""),
        ('How much does a derivative guarantee?', r"""The converse depends on parity. A finite derivative of order $k$ at zero guarantees a finite absolute moment of order $k$ when $k$ is even. For odd $k$ you can safely conclude finiteness through order $k-1$. A first derivative alone need not give integrability."""),
        ('Read the remainder', r"""For a scale $a_n$ that is eventually nonzero, $b_n=o(a_n)$ means $|b_n/a_n|\to0$. With $b_n=O(a_n)$ the ratio need only stay bounded. In the weak law the key check is $n\,o(1/n)\to0$."""),
    ],
    proofPages=r"""5–8""",
    proof=r"""Apply the derivative formula and Taylor expansion""",
    focus=r"""The notes give the derivative formula. For $\mathbb E|X|<\infty$, substitute $\phi_X(0)=1$ and $\phi_X'(0)=i\mu$ into the first-degree Taylor expansion.
$$\phi_X(u)=1+i\mu u+o(u).$$
Use $u=t/n$ in {{weak-law}}. In {{clt}}, centering removes the linear term, so keep the quadratic term at $u=t/\sqrt n$.""",
    steps=[],
    trap=r"""The second derivative contains the raw second moment $\mathbb E[X^2]=\sigma^2+\mu^2$. You may replace it by the variance only after centering.""",
    quiz=[
        (r"""If $\mathbb EX=3$ and $\operatorname{Var}(X)=4$, what is $\phi_X''(0)$?""", r"""−13""", r"""−4""", r"""13""", r"""$\mathbb E[X^2]=4+3^2=13$. Differentiating twice contributes $i^2=-1$."""),
        (r"""Which sequence is $o(1/n)$?""", r"""$1/n^2$""", r"""$2/n$""", r"""$1/\sqrt n$""", r"""Multiply each choice by $n$. Only $1/n^2$ gives a ratio that tends to zero."""),
        (r"""If $\phi_X^{(3)}(0)$ exists, which absolute moment does this guarantee among these choices?""", r"""Second""", r"""Third""", r"""Fourth""", r"""The largest even order up to three is two. Existence of the odd derivative alone does not guarantee the matching absolute moment."""),
    ],
)

lesson('levy',
    intro=r"""A sequence of characteristic functions can converge at every frequency and still fail to describe a probability distribution. The decisive check is continuity of the limit at zero.""",
    concept=r"""Two ways to show convergence in distribution""",
    rule=r"""Read $X_n\xrightarrow{D}X$ as “$X_n$ [[weak|converges in distribution]] to $X$.” Compare the probabilities of falling at or below a cutoff $x$. Write $F_X(x)=\mathbb P(X\le x)$ for the [[cdf|distribution function]] (d.f.) of $X$. On photo 9, $C_X$ is the set of points where $F_X$ is continuous.
$$X_n\xrightarrow{D}X\iff F_{X_n}(x)\to F_X(x)\quad\text{for every }x\in C_X.$$
The continuity theorem gives another way to check this using characteristic functions.
$$X_n\xrightarrow{D}X\iff \phi_{X_n}(t)\to\phi_X(t)\quad\text{for every }t\in\mathbb R.$$
If you only know that $\phi_{X_n}(t)\to\phi(t)$ for every $t$, check that $\phi$ is continuous at zero. Then there is a random variable $X$ with characteristic function $\phi$ and $X_n\xrightarrow{D}X$.""",
    lab=r"""Why does a curve approaching 1 mean a limit of 0?""",
    prompt=r"""Average $n$ independent $N(0,1)$ draws. Their mean $\bar X_n$ has distribution $N(0,1/n)$. Both graphs describe this same random variable. The first shows $\phi_{\bar X_n}(t)=e^{-t^2/(2n)}$ at each frequency $t$. The second shows $\mathbb P(\bar X_n\le x)$ at each cutoff $x$. The dashed curves describe a variable that always equals zero.""",
    tryIt=r"""Leave $t=1$ fixed. Compare $n=1$ and $n=93$. The dot rises toward 1 while the probabilities change more sharply around $x=0$. Choose another $t$ and repeat.""",
    takeaway=r"""<p>Recall the circle in {{characteristic-functions}}. For fixed $t$, as the means cluster near zero, the angles $t\bar X_n$ get small. Most arrows point close to 1, so their average approaches 1.</p>

The continuity theorem lets us reason back from the curve to the distribution. For every fixed real $t$, the exponent $-t^2/(2n)$ tends to zero. The limit $e^0=1$ is continuous at $t=0$. It is the characteristic function of the constant zero because $e^{it\cdot0}=1$ for every $t$.
$$\phi_{\bar X_n}(t)\to1=\phi_0(t)\quad\Longrightarrow\quad\bar X_n\xrightarrow{D}0.$$
One dot illustrates a single frequency. The formula establishes the limit for every fixed $t$. In {{weak-law}} the same argument identifies the constant $\mu$.""",
    more=[
        ('Why the forward direction works', r"""If $X_n\xrightarrow{D}X$, why must $\phi_{X_n}(t)\to\phi_X(t)$ for every fixed $t$? Recall the circle averages in {{characteristic-functions}}. Check the two coordinates separately. Convergence in distribution gives convergence of expectations against bounded continuous test functions. Apply this to $\cos(tx)$ and $\sin(tx)$ and combine their limits. There is no requirement that the $X_n$ be independent."""),
    ],
    proofPages=r"""9–11""",
    proof=r"""Identify the limit with the continuity theorem""",
    focus=r"""The continuity theorem turns a limit of characteristic functions into convergence in distribution. In {{weak-law}}, $e^{i\mu t}$ identifies a constant. In {{clt}}, $e^{-\sigma^2t^2/2}$ identifies $N(0,\sigma^2)$. In each case check the limit for every fixed real $t$.""",
    steps=[],
    trap=r"""For distribution functions, inspect continuity points of the limiting distribution function. For characteristic functions, check convergence at every real $t$. The continuity condition at zero concerns the limiting characteristic function.""",
    quiz=[
        (r"""If characteristic functions converge pointwise to a function $f$ for every real frequency, what additional check guarantees convergence in distribution?""", r"""Continuity of $f$ at zero""", r"""The value $f(0)=1$""", r"""Differentiability of every term at zero""", r"""Pointwise convergence already gives $f(0)=1$. Continuity of the limit at zero is the extra hypothesis in the continuity theorem."""),
        (r"""For $X_n\xrightarrow{D}X$, at which points must $F_{X_n}$ converge to $F_X$?""", r"""At every $x\in C_X$""", r"""Only at zero""", r"""Only at jumps""", r"""A jump of the limiting distribution function is excluded from the test."""),
        (r"""Which distribution has characteristic function $e^{i\mu t}$?""", r"""A constant $\mu$""", r"""A standard normal""", r"""A constant zero for every mean""", r"""The exponential is fixed when $X=\mu$ almost surely."""),
    ],
)

lesson('weak-law',
    intro=r"""Averaging independent draws from the same population helps us estimate its mean. The characteristic function proof still works with infinite variance.""",
    concept=r"""What the weak law promises""",
    rule=r"""The weak law of large numbers (WLLN) concerns the average of $n$ draws. Write [[iid|i.i.d.]] for independent and identically distributed. Each draw has the same distribution, and learning the other draws gives no information about this one. Assume $\mathbb E|X_1|<\infty$ and let $\mu=\mathbb E[X_1]$ be the population mean. The [[sample|sample mean]] satisfies
$$\bar X_n=\frac1n\sum_{j=1}^n X_j\xrightarrow{P}\mu.$$
This means $\mathbb P(|\bar X_n-\mu|>\varepsilon)\to0$ for every fixed $\varepsilon>0$.""",
    lab=r"""How often does the mean miss?""",
    prompt=r"""For a fair toss, record heads as 1 and tails as 0. The running mean is the fraction of heads. Five lines show five of 500 simulated runs. The shaded band contains means within $\varepsilon$ of the true mean $1/2$.""",
    tryIt=r"""Keep $\varepsilon=0.1$. Compare 20 and 500 tosses. The count below the graph uses all 500 runs. Only the endpoint at the selected $n$ matters, even if a line left the band earlier.""",
    takeaway=r"""The fraction outside estimates $\mathbb P(|\bar X_n-1/2|>\varepsilon)$. The weak law says this probability tends to zero for each fixed $\varepsilon>0$. It can fluctuate at finite $n$. Following one entire path asks a different question, studied in {{almost-sure}}.""",
    more=[
        ('Why inspect the characteristic function near zero?', r"""The continuity theorem tests each fixed $t$, but the argument of each factor is $t/n$. As $n$ grows, that argument approaches zero for any fixed frequency. The linear Taylor expansion is enough because there are $n$ factors."""),
        ('Constant limits are special', r"""{{levy}} gives convergence in distribution. To finish the weak law we need a small probability of being far from the mean. A constant target lets us bridge the gap that appears in {{probability-law}}. If $X_n\xrightarrow{D}c$ for a constant $c$, evaluate the distribution functions at $c-\varepsilon$ and $c+\varepsilon$. Both are continuity points of the limiting distribution function.
$$\mathbb P(|X_n-c|>\varepsilon)\le F_{X_n}(c-\varepsilon)+1-F_{X_n}(c+\varepsilon)\to0.$$
This is the step that upgrades convergence in distribution to convergence in probability."""),
        ('Finite variance bound · Photo 25', r"""When $\operatorname{Var}(X_1)=\sigma^2<\infty$, the mean squared error is $\mathbb E|\bar X_n-\mu|^2=\sigma^2/n\to0$. Photo 25 writes this as $\bar X_n\xrightarrow{L_2}\mu$. The inequality in {{moments-tails}} bounds the error probability by $\sigma^2/(n\varepsilon^2)$."""),
    ],
    proofPages=r"""10–11, 22–23""",
    proof=r"""Prove the WLLN by characteristic functions""",
    steps=[
        ('Separate the factors', r"""Fix a real $t$. Linearity of the exponent and independence give
$$\phi_{\bar X_n}(t)=\prod_{j=1}^n\phi_{X_j}(t/n).$$
Identical distributions make this $[\phi_{X_1}(t/n)]^n$."""),
        ('Expand at zero', r"""The finite first absolute moment yields $\phi_{X_1}(u)=1+i\mu u+o(u)$. Substitute $u=t/n$.
$$\phi_{\bar X_n}(t)=\left[1+\frac{i\mu t}{n}+o(1/n)\right]^n.$$"""),
        ('Account for all n remainders', r"""Write the remainder as $r_n$ with $nr_n\to0$. The power is $[1+(i\mu t+nr_n)/n]^n$, which tends to $e^{i\mu t}$."""),
        ('Recognize the distribution', r"""The limiting function $e^{i\mu t}$ is the characteristic function of a constant equal to $\mu$. By the continuity theorem $\bar X_n\xrightarrow{D}\mu$."""),
        ('Upgrade to convergence in probability', r"""For every $\varepsilon>0$, both $\mu-\varepsilon$ and $\mu+\varepsilon$ are continuity points of the limiting distribution function. Then
$$\mathbb P(|\bar X_n-\mu|>\varepsilon)\le F_{\bar X_n}(\mu-\varepsilon)+1-F_{\bar X_n}(\mu+\varepsilon)\to0.$$
This proves $\bar X_n\xrightarrow{P}\mu$ for any integrable i.i.d. population."""),
    ],
    trap=r"""A single running mean can move farther away on the next toss. The WLLN concerns the probability of a fixed-size error at sample size $n$. It does not require monotone improvement.""",
    quiz=[
        (r"""The $X_j$ are i.i.d. with finite absolute mean and infinite variance. Which argument proves the WLLN directly?""", r"""A first-order characteristic function expansion""", r"""Chebyshev applied directly to the untruncated mean""", r"""A second-order expansion using finite variance""", r"""The first absolute moment gives $1+i\mu t+o(t)$. A variance bound for the untruncated mean would be infinite."""),
        (r"""Which characteristic function describes an i.i.d. sample mean?""", r"""$[\phi_X(t/n)]^n$""", r"""$\phi_X(t)^n/n$""", r"""$[\phi_X(t/\sqrt n)]^n$""", r"""Each observation is divided by n before the sum is taken. Independence multiplies the n common factors."""),
        (r"""Why does $\bar X_n\xrightarrow{D}\mu$ imply $\bar X_n\xrightarrow{P}\mu$ in the WLLN?""", r"""The limiting distribution is a point mass.""", r"""Convergence in distribution always implies convergence in probability.""", r"""The sample mean must have finite variance.""", r"""The distribution functions at $\mu-\varepsilon$ and $\mu+\varepsilon$ bound the error probability by a quantity tending to zero."""),
    ],
)

lesson('sample-variance',
    intro=r"""The observations are independent, but every squared residual contains the same sample mean. Rewriting the estimator around the population mean restores an i.i.d. average.""",
    concept=r"""Separate the average from the error""",
    rule=r"""Let $X_j$ be [[iid|i.i.d.]] observations with finite second moment. The population [[variance|variance]] $\sigma^2$ is the average squared distance to the true mean $\mu$. Estimate it by averaging the squared residuals $X_j-\bar X_n$ around the observed mean. The hat on $\hat\sigma_n^2$ marks the estimate. Photo 4 writes $\hat\sigma_n^2$ and photo 38 writes $S_n^2$ for the same sample variance. With divisor $n$ we have
$$S_n^2=\hat\sigma_n^2=\frac1n\sum_{j=1}^n(X_j-\bar X_n)^2$$
$$=\frac1n\sum_{j=1}^n(X_j-\mu)^2-(\bar X_n-\mu)^2.$$
The first term is an average of i.i.d. variables. The second is the cost of estimating the center.""",
    lab=r"""What changes when we estimate the center?""",
    prompt=r"""The dots are a [[normal|standard normal]] sample with true mean $\mu=0$. Each vertical segment measures the distance from a draw to the dashed center. Square these lengths and average to get the value below.""",
    tryIt=r"""Switch between the two centers on the same data. For a tiny example, the values 1 and 3 give average squared distances 5 about 0 and 1 about their mean 2.""",
    takeaway=r"""Using $\bar X_n$ reduces the average squared distance by exactly $(\bar X_n-\mu)^2$. In the example the drop is $2^2=4$. The weak law makes that correction vanish in probability, which explains the subtraction in the proof of variance consistency.""",
    more=[
        ('A useful estimator pattern', r"""Can we reuse {{weak-law}} for an estimator that is only approximately an average? Separate out a vanishing error, as in {{slutsky}}. Suppose $\hat\theta_n=n^{-1}\sum_{j=1}^n g(X_j)+R_n$ for a fixed measurable $g$. If $\mathbb E|g(X_1)|<\infty$, $\mathbb E g(X_1)=\theta$ and $R_n\xrightarrow{P}0$, then $\hat\theta_n\xrightarrow{P}\theta$. The remainder can depend on the data."""),
        ('Connect to the influence function notation', r"""The [[influence|influence function]] measures one observation’s contribution to the centered error. For variance, the centered form uses $\mathrm{IF}(x)=(x-\mu)^2-\sigma^2$. Then
$$\hat\sigma_n^2-\sigma^2=\frac1n\sum_j\mathrm{IF}(X_j)-(\bar X_n-\mu)^2.$$
Here $\mathbb E[\mathrm{IF}(X_1)]=0$. The parameter belongs on the left when the summand is centered. A useful small remainder must be established for the estimator in question."""),
    ],
    proofPages=r"""4, 38""",
    proof=r"""Prove consistency of the sample variance""",
    steps=[
        ('Expand the square exactly', r"""Put $d=\bar X_n-\mu$. The residual is $(X_j-\mu)-d$. Average its square over $j$. The cross term is $-2d(\bar X_n-\mu)=-2d^2$, and adding $d^2$ leaves $-d^2$."""),
        ('Apply the weak law', r"""Define $Y_j=(X_j-\mu)^2$. These are i.i.d. because the same measurable function acts on each observation separately. Their common mean is $\sigma^2<\infty$, so $\bar Y_n\xrightarrow{P}\sigma^2$."""),
        ('Control the remainder', r"""The WLLN gives $\bar X_n\xrightarrow{P}\mu$. Continuity of $x\mapsto(x-\mu)^2$ implies $(\bar X_n-\mu)^2\xrightarrow{P}0$."""),
        ('Combine the terms', r"""Subtract the vanishing squared error from the first average to obtain $\hat\sigma_n^2\xrightarrow{P}\sigma^2$."""),
    ],
    trap=r"""The WLLN needs only $\mathbb E|Y_1|<\infty$. Requiring $Y_1$ to have finite variance would introduce an unnecessary fourth moment condition on $X_1$.""",
    quiz=[
        (r"""Why avoid applying the i.i.d. WLLN directly to $(X_i-\bar X_n)^2$?""", r"""Every term shares the random sample mean.""", r"""Squaring always destroys integrability.""", r"""The squared residuals have different distributions in an i.i.d. sample.""", r"""The common sample mean generally makes the terms dependent. Squared distances to the fixed population mean preserve independence."""),
        (r"""For an i.i.d. sample, what moment assumption suffices to prove consistency of the sample variance by the WLLN?""", r"""$\mathbb E[X^2]<\infty$""", r"""$\mathbb E|X|<\infty$ alone""", r"""No moments at all""", r"""The transformed variable $(X-\mu)^2$ needs a finite mean. That mean is the population variance."""),
        (r"""Which correction transforms the average squared distance from $\mu$ into that from $\bar X_n$?""", r"""$-(\bar X_n-\mu)^2$""", r"""$+(\bar X_n-\mu)^2$""", r"""$-2(\bar X_n-\mu)^2$""", r"""Expanding gives a cross term of minus twice the squared error and a positive squared error. Combining them leaves one negative squared error."""),
    ],
)

lesson('clt',
    intro=r"""How can the sample mean approach a constant and still look normal? Magnifying the error by the square root of the sample size reveals the fluctuations that survive.""",
    concept=r"""Center and scale the error""",
    rule=r"""Let $X_1,\ldots,X_n$ be [[iid|i.i.d.]] with mean $\mu$ and variance $0<\sigma^2<\infty$. Write $\bar X_n$ for the sample mean. On photos 12–14 the central limit theorem (CLT) is written for $Y_n$, the centered sum divided by $\sqrt n$.
$$Y_n=\frac{\sum_{j=1}^n(X_j-\mu)}{\sqrt n}=\sqrt n(\bar X_n-\mu).$$
$$Y_n\xrightarrow{D}N(0,\sigma^2).$$
Read the arrow as [[weak|convergence in distribution]]. The limiting normal distribution has mean zero and variance $\sigma^2$. Dividing $Y_n$ by $\sigma$ gives the standardized version used on photo 38.
$$\frac{\sqrt n(\bar X_n-\mu)}{\sigma}\xrightarrow{D}N(0,1).$$""",
    lab=r"""What does multiplying by the square root of n reveal?""",
    prompt=r"""Each draw is equally likely to be $-1$ or $1$, so $\mu=0$ and $\sigma=1$. Each of 4,000 runs produces a sample mean. The area of a bar is the fraction of runs in that bin. The dashed curve shows the normal approximation.""",
    tryIt=r"""In Sample means, compare $n=4$ and $n=64$. Then choose Standardized errors and repeat. Watch the horizontal spread within each view.""",
    takeaway=r"""The weak law explains why $\bar X_n$ concentrates at 0. The CLT magnifies the error by $\sqrt n$, keeping its standard deviation at 1. The result $\sqrt n\,\bar X_n\xrightarrow{D}N(0,1)$ describes the limiting shape. Finite samples of signs still give discrete values.""",
    more=[
        ('Why a square root?', r"""By independence the variance of the centered sum is $n\sigma^2$. Dividing the sum by $\sqrt n$ divides this variance by $n$, so $\operatorname{Var}(Y_n)=\sigma^2$. Equivalently, the [[root|standard error]] of $\bar X_n$ is $\sigma/\sqrt n$. If $\sigma=0$, each observation equals $\mu$ almost surely, so $Y_n=0$ and standardization by $\sigma$ is impossible."""),
        ('Interpret the approximation', r"""For large $n$, the CLT suggests $\bar X_n$ is approximately $N(\mu,\sigma^2/n)$. For normal observations this is exact for each $n$. The third absolute moment enters the approximation bound in {{berry-esseen}}."""),
    ],
    proofPages=r"""12–14""",
    proof=r"""Prove the central limit theorem""",
    steps=[
        ('Center the observations', r"""Each $X_j-\mu$ has mean zero and second moment $\sigma^2$. Independence and identical distributions give
$$\phi_{Y_n}(t)=\left[\phi_{X_1-\mu}(t/\sqrt n)\right]^n.$$"""),
        ('Keep the quadratic term', r"""The linear term is zero because $\mathbb E(X_1-\mu)=0$. Use the Taylor expansion from {{moments}}.
$$\phi_{X_1-\mu}(u)=1-\frac{\sigma^2 u^2}{2}+o(u^2).$$"""),
        ('Take the nth power', r"""For fixed $t$, substitute $u=t/\sqrt n$ and use $n\,o(1/n)\to0$.
$$\phi_{Y_n}(t)=\left[1-\frac{\sigma^2 t^2}{2n}+o(1/n)\right]^n\to e^{-\sigma^2t^2/2}.$$"""),
        ('Apply the continuity theorem', r"""The limit is the characteristic function of $N(0,\sigma^2)$ for every real $t$. By {{levy}}, $Y_n\xrightarrow{D}N(0,\sigma^2)$."""),
    ],
    trap=r"""The limit of $\bar X_n$ is a point mass. A nondegenerate normal distribution appears after centering and scaling. Existence of the MGF near zero is unnecessary.""",
    quiz=[
        (r"""For i.i.d. observations with finite positive variance, which quantity tends in distribution to a standard normal?""", r"""$\sqrt n(\bar X_n-\mu)/\sigma$""", r"""$\bar X_n$""", r"""$(\bar X_n-\mu)/\sigma$""", r"""The standard deviation of the mean is $\sigma/\sqrt n$. Dividing the centered mean by it keeps the variance at one."""),
        (r"""Why does the linear term of $\phi_{X_1-\mu}$ vanish?""", r"""$\mathbb E(X_1-\mu)=0$""", r"""$\sigma^2=1$""", r"""The distribution must be symmetric.""", r"""The coefficient is $i\mathbb E(X_1-\mu)$. Centering makes it zero."""),
        (r"""What is the limit of $[1-\sigma^2t^2/(2n)+o(1/n)]^n$ for fixed $t$?""", r"""$e^{-\sigma^2t^2/2}$""", r"""$e^{\sigma^2t^2/2}$""", r"""$1$""", r"""The limit is the characteristic function of $N(0,\sigma^2)$. The negative sign comes from $i^2$."""),
    ],
)

lesson('rates',
    intro=r"""A law of large numbers says the error vanishes. How much can you magnify that error before it becomes visible again? The answer depends on the moment you can afford.""",
    concept=r"""Between the weak law and the CLT""",
    rule=r"""Take $n$ [[iid|i.i.d.]] draws with mean $\mu$. Choose $1\le r<2$ with finite [[moment|absolute moment]] $\mathbb E|X_1|^r$. As on photos 11–12, write $Y_n$ for the centered sum divided by $n^{1/r}$.
$$Y_n=\frac{\sum_{j=1}^n(X_j-\mu)}{n^{1/r}}=n^{1-1/r}(\bar X_n-\mu).$$
$$Y_n\xrightarrow{D}0\quad\Longleftrightarrow\quad Y_n\xrightarrow{P}0.$$
The two conclusions are equivalent because the limit is a constant.
In [[op|little-o notation]], $\bar X_n-\mu=o_p(n^{1/r-1})$ says the error divided by this scale vanishes in probability. The endpoint $r=1$ gives the WLLN. At $r=2$ with finite positive variance, the CLT gives a nondegenerate limit instead.""",
    lab=r"""Which divisor makes the fluctuations disappear?""",
    prompt=r"""For this example each independent draw has variance 1. The centered sum has standard deviation $\sqrt n$. After division by $n^{1/r}$, its spread is $n^{1/2-1/r}$. The dashed line shows the CLT spread of 1. Each step right multiplies $n$ by ten.""",
    tryIt=r"""Choose $r=1.5$ and move $n$ toward 1,000. Then switch to $r=2$. The curves now coincide.""",
    takeaway=r"""When $r<2$, the divisor grows faster than $\sqrt n$, so the spread shrinks. At $r=2$ the CLT fluctuations remain. This picture uses finite variance to show the scales. The class proof only needs $\mathbb E|X_1|^r<\infty$ for the fractional rate.""",
    more=[
        ('The starting point on photo 12', r"""The notes use the centered expansion $\phi_{X_1-\mu}(v)=1+o(|v|^r)$ for $1\le r<2$ when $\mathbb E|X_1|^r<\infty$. At $r=1$, the mean-zero linear term vanishes in {{moments}}. The fractional expansion is stated in class."""),
    ],
    proofPages=r"""11–12""",
    proof=r"""Derive the fractional rate by characteristic functions""",
    steps=[
        ('Center each observation', r"""Subtract $\mu$ from each $X_j$. The variables $X_j-\mu$ are still i.i.d. and have mean zero."""),
        ('Substitute the fractional scale', r"""Fix $t$. Put $v=t/n^{1/r}$ so $|v|^r=|t|^r/n$. Apply the expansion from photo 12 to each independent factor. $$\phi_{Y_n}(t)=[\phi_{X_1-\mu}(v)]^n=[1+o(1/n)]^n.$$"""),
        ('Recognize the limit', r"""The power tends to $1$, the characteristic function of the constant zero. The continuity theorem gives convergence in distribution to zero. Since the target is constant this is also convergence in probability."""),
    ],
    trap=r"""For $r=2$ the quadratic remainder generally survives. For $r<2$ the rate can be slow when $r$ is close to one.""",
    quiz=[
        (r"""At $r=3/2$, what multiplies the mean error?""", r"""$n^{1/3}$""", r"""$n^{2/3}$""", r"""$\sqrt n$""", r"""The exponent is $1-1/r=1/3$."""),
        (r"""Why is the linear term absent?""", r"""The summands were centered.""", r"""The variance is zero.""", r"""The distribution is symmetric.""", r"""The derivative at zero equals $i\mathbb E(X_1-\mu)=0$."""),
        (r"""What does this characteristic function proof establish for $1\le r<2$?""", r"""Convergence in probability to zero""", r"""Almost sure convergence by the continuity theorem alone""", r"""A nondegenerate stable limit""", r"""The characteristic function limit identifies a constant. Almost sure convergence requires a separate argument."""),
    ],
)

lesson('stochastic-order',
    intro=r"""How do we describe the size of a random error? Divide it by the proposed scale and check whether the ratio vanishes or stays bounded in probability.""",
    concept=r"""Two different quantifiers""",
    rule=r"""Let $X_n$ be a random quantity at size $n$. Choose a positive, nonrandom scale $a_n$ and take the ratio $Z_n=X_n/a_n$. Then $X_n=o_p(a_n)$ means $\mathbb P(|Z_n|>\varepsilon)\to0$ for every $\varepsilon>0$. $X_n=O_p(a_n)$ means $Z_n$ is [[tight|bounded in probability]]. This means that for every $\eta>0$ there exist $M<\infty$ and $N$ such that
$$\mathbb P(|Z_n|>M)<\eta\quad(n\ge N).$$
For deterministic sequences the [[op|orders in probability]] reduce to little-o and big-O. On photo 17 a Bernoulli variable is bounded by 1, and a [[binomial|binomial count]] in a fixed number of trials is bounded by that number. A fixed threshold tests vanishing. For $O_p(1)$ the cutoff can depend on the allowed tail probability.""",
    lab=r"""What makes an error small relative to a scale?""",
    prompt=r"""Imagine a sample mean with standard error $1/\sqrt n$. The curves show two choices of the divisor $a_n$ used to judge the error $\bar X_n-\mu$. The dot marks the shrinking divisor at the selected sample size.""",
    tryIt=r"""At $n=100$ the standard error is 0.1. Divide an error of 0.1 first by 1, then by 0.1. The same error looks small on one scale and ordinary on the other.""",
    takeaway=r"""The weak law gives $\bar X_n-\mu=o_p(1)$. Dividing by $1/\sqrt n$ leaves the CLT fluctuation, bounded in probability with a nondegenerate normal limit when $0<\sigma^2<\infty$. Thus the error is $O_p(n^{-1/2})$ but not $o_p(n^{-1/2})$.""",
    more=[
        ('Read a rate from the CLT', r"""To distinguish a typical fluctuation from a negligible one, ask what remains after the scaling in {{clt}}. If $\sqrt n(\bar X_n-\mu)$ converges in distribution to a normal variable with positive variance, then $\bar X_n-\mu=O_p(n^{-1/2})$. It cannot be $o_p(n^{-1/2})$ since that would force a degenerate limit. A sequence bounded in probability times a vanishing deterministic sequence is $o_p(1)$."""),
        ('The product rule on photo 46', r"""If $A_n=o_p(1)$ and $X_n=O_p(1)$, then $A_n X_n=o_p(1)$. In {{slutsky}} this is the step that removes the small error in a multiplier."""),
    ],
    proofPages=r"""14, 17, 46""",
    proof=r"""Read the order before using it""",
    focus=r"""Convergence in distribution to a real random variable implies $O_p(1)$. Convergence in probability to zero means $o_p(1)$. In {{slutsky}} the class gives the detailed argument for the small product.""",
    steps=[],
    trap=r"""A single deterministic bound holding almost surely is stronger than $O_p(1)$. The cutoff may depend on the tail budget, but must work for all sufficiently large indices.""",
    quiz=[
        (r"""Which implies the other?""", r"""$o_p(1)$ implies $O_p(1)$""", r"""$O_p(1)$ implies $o_p(1)$""", r"""They are equivalent.""", r"""A vanishing sequence has small tail probability even at cutoff 1."""),
        (r"""If $\sqrt n(\bar X_n-\mu)$ has a nondegenerate normal limit, which rate follows?""", r"""$O_p(n^{-1/2})$""", r"""$o_p(n^{-1/2})$""", r"""$o_p(n^{-1})$""", r"""The scaled error converges in distribution, so it is bounded in probability. The limit is not concentrated at zero."""),
        (r"""If $A_n=o_p(1)$ and $X_n=O_p(1)$, what follows?""", r"""$A_nX_n=o_p(1)$""", r"""$X_n=o_p(1)$""", r"""Independence is required.""", r"""The multiplier vanishes in probability and the other factor is bounded in probability. This is the product rule on photo 46."""),
    ],
)

lesson('berry-esseen',
    intro=r"""The CLT gives the limiting shape. Berry–Esseen controls the largest vertical discrepancy between the finite-sample distribution function and the normal distribution function, including near a jump.""",
    concept=r"""A uniform error bound""",
    rule=r"""For [[iid|i.i.d.]] observations with mean $\mu$, variance $0<\sigma^2<\infty$ and $\mathbb E|X_1-\mu|^3<\infty$, set $Y_n=\sqrt n(\bar X_n-\mu)$. Compare its [[cdf|distribution function]] with that of $Z\sim N(0,\sigma^2)$. The [[sup|supremum]] measures the largest vertical gap over all cutoffs $x$.
$$D_n=\sup_x|\mathbb P(Y_n\le x)-\mathbb P(Z\le x)|=O(1/\sqrt n).$$
For a fixed population this means $D_n\le C/\sqrt n$ for some finite constant $C$ and all sufficiently large $n$.""",
    lab=r"""How much more data halves the error bound?""",
    prompt=r"""The CLT gives a limiting distribution. Berry–Esseen bounds $D_n$, the largest vertical gap between two distribution functions. Here the solid curve is the sample size factor $1/\sqrt n$ in the upper bound $C/\sqrt n$. The dashed line marks its value at $n=25$.""",
    tryIt=r"""Compare 25, 100 and 400 observations. Each step multiplies $n$ by four. Watch the height of the dot halve.""",
    takeaway=r"""For a fixed population the same constant $C$ applies throughout. With the stated third moment and variance conditions, the bound falls from $0.2C$ to $0.1C$ to $0.05C$. The actual gap can be smaller, even zero for a normal population.""",
    more=[],
    proofPages=r"""15, 18""",
    proof=r"""Use the normal approximation bound""",
    focus=r"""The notes state Berry–Esseen. Check the third absolute moment and positive variance, then read off the rate $O(1/\sqrt n)$. This controls the approximation error in {{clt}} uniformly over cutoffs.""",
    steps=[],
    trap=r"""A third absolute moment permits an $O(n^{-1/2})$ upper bound. It does not imply little-o. For a normal population the discrepancy is exactly zero for every sample size.""",
    quiz=[
        (r"""What does the supremum measure?""", r"""Largest absolute distribution function gap""", r"""Largest density difference""", r"""Variance of a single sample""", r"""The comparison tests all real cutoffs at once."""),
        (r"""What does the usual i.i.d. Berry–Esseen bound need beyond finite positive variance?""", r"""A finite third absolute centered moment""", r"""A finite MGF""", r"""A continuous distribution function""", r"""Discrete populations such as Bernoulli are allowed."""),
        (r"""For a normal population with positive variance, how large is the distribution function error for the scaled, centered mean?""", r"""Zero for every sample size""", r"""Exactly $1/\sqrt n$""", r"""Always positive""", r"""The centered and scaled normal mean has exactly the target normal distribution."""),
    ],
)

lesson('probability-law',
    intro=r"""Convergence in probability compares $X_n$ and $X$ on the same outcome. Convergence in distribution compares their distribution functions. The example $X_n=-X$ shows why these are different questions.""",
    concept=r"""Read the arrows on photo 19""",
    rule=r"""For variables on the same probability space, $X_n\xrightarrow{P}X$ means $\mathbb P(|X_n-X|>\varepsilon)\to0$ for every $\varepsilon>0$. This implies [[weak|convergence in distribution]].
$$X_n\xrightarrow{P}X\quad\Longrightarrow\quad X_n\xrightarrow{D}X.$$
The second arrow means that the [[cdf|distribution functions]] satisfy $F_{X_n}(x)\to F_X(x)$ for all $x\in C_X$. Here $C_X$ is the set of continuity points of $F_X$.
For a constant $c$ the implication works in both directions.
$$X_n\xrightarrow{P}c\quad\Longleftrightarrow\quad X_n\xrightarrow{D}c.$$
The distribution function of the constant $c$ jumps only at $c$, so $C_c=\mathbb R\setminus\{c\}$. Both $c-\varepsilon$ and $c+\varepsilon$ are in $C_c$, with values 0 and 1 respectively.""",
    lab=r"""Can the distributions agree while the values disagree?""",
    prompt=r"""Let $X$ be a fair sign, either $-1$ or $1$. Set $X_n=-X$ for every $n$. The two distribution functions lie exactly on top of one another. At a jump, the filled dot gives the value at the cutoff. The open circle shows the value just before it.""",
    tryIt=r"""If $X=1$ then $X_n=-1$, and vice versa. Compare the distance 2 with tolerances 1, 2 and 3. Watch the error probability below the graph.""",
    takeaway=r"""The matching distribution functions give $X_n\xrightarrow{D}X$. Yet for $\varepsilon=1$ the error probability is 1 at every $n$. This one tolerance disproves convergence in probability. The distinction is between comparing distributions and comparing values on the same outcome.""",
    more=[
        ('Reverse the signs', r"""Let $X$ equal $-1$ or $1$ with probability $1/2$ each. Put $X_n=-X$ for every $n$. Flipping the sign swaps two equally likely values. Write $X_n\overset{D}{=}X$ for equality in distribution at each $n$. Their distribution functions agree everywhere, so $X_n\xrightarrow{D}X$. Yet $|X_n-X|=2$ almost surely. This rules out convergence in probability."""),
        ('Why the CLT arrow matters', r"""The conclusion in {{clt}} compares distributions. It gives no general right to subtract a random limit and claim the difference tends to zero in probability. The constant limit in {{weak-law}} allows exactly that step."""),
    ],
    proofPages=r"""19–23""",
    proof=r"""Compare convergence in probability and in distribution""",
    steps=[
        ('Isolate the bad event', r"""Fix $x\in C_X$ and $\varepsilon>0$. Write $B_n=\{|X_n-X|>\varepsilon\}$. Its probability tends to zero."""),
        ('Upper bound', r"""On $B_n^c$, $X_n\le x$ implies $X\le x+\varepsilon$. Thus $F_{X_n}(x)\le F_X(x+\varepsilon)+\mathbb P(B_n)$."""),
        ('Lower bound', r"""On $B_n^c$, $X\le x-\varepsilon$ implies $X_n\le x$. Thus $F_{X_n}(x)\ge F_X(x-\varepsilon)-\mathbb P(B_n)$."""),
        ('Take the limits in order', r"""First take liminf and limsup in $n$. Both lie in $[F_X(x-\varepsilon),F_X(x+\varepsilon)]$. Now let $\varepsilon\downarrow0$ and use continuity at $x$."""),
        ('Reverse the implication for a constant', r"""If $X_n\xrightarrow{D}c$, the distribution function of the constant $c$ is continuous at $c-\varepsilon$ and $c+\varepsilon$. Thus $$\mathbb P(|X_n-c|>\varepsilon)\le F_{X_n}(c-\varepsilon)+1-F_{X_n}(c+\varepsilon)\to0.$$"""),
    ],
    trap=r"""The event $B_n$ uses the absolute difference $|X_n-X|$. For the reverse implication with a point mass, never test the distribution function at the jump itself.""",
    quiz=[
        (r"""For $X_n\xrightarrow{D}c$ with $c$ constant, which conclusion follows?""", r"""$X_n\xrightarrow{P}c$""", r"""Always $L_2$ convergence""", r"""Always almost sure convergence""", r"""At cutoffs on either side of the constant the limiting distribution function is continuous."""),
        (r"""For a fair sign $X$ and $X_n=-X$, what is $\mathbb P(|X_n-X|>1)$?""", r"""1""", r"""0""", r"""1/2""", r"""Both possible outcomes give a distance of 2."""),
        (r"""Which points do we test for $X_n\xrightarrow{D}X$?""", r"""The points $x\in C_X$""", r"""Every atom of the limit""", r"""Only the origin""", r"""Values at jumps need not converge."""),
    ],
)

lesson('moments-tails',
    intro=r"""A rare event can disappear in probability and still carry most of the expected loss. To decide which mode of convergence holds, track both the size of a mistake and how often it occurs.""",
    concept=r"""Markov turns size into probability""",
    rule=r"""For $r>0$, $X\in L_r$ means $\mathbb E|X|^r<\infty$. For variables in this class, [[lr|convergence in the rth mean]] means the average of the absolute error raised to $r$ goes to zero.
$$X_n\xrightarrow{L_r}X\iff\mathbb E|X_n-X|^r\to0.$$
Here $I(A)$ equals 1 if event $A$ occurs and 0 otherwise. For $Z=X_n-X$ we have $\varepsilon^r I(|Z|>\varepsilon)\le |Z|^r$. Taking expectations gives
$$\mathbb P(|X_n-X|>\varepsilon)\le\frac{\mathbb E|X_n-X|^r}{\varepsilon^r}.$$
Thus $X_n\xrightarrow{L_r}X$ implies $X_n\xrightarrow{P}X$. For $r=2$ this is mean square convergence. An i.i.d. sample mean with finite variance has mean squared error (MSE) $\sigma^2/n$ about $\mu$.""",
    lab=r"""Can a rare spike keep the average error large?""",
    prompt=r"""Draw $U$ uniformly on $[0,1]$ once. The variable $X_n=n\,I(U\le1/n)$ equals $n$ on an interval of width $1/n$ and zero elsewhere. The graph shows $|X_n|^r$. Its shaded area is the expectation because $U$ has density 1.""",
    tryIt=r"""Keep $r=1$ and increase $n$. The width shrinks as the height grows. Compare the numerical area for $r=1/2$, 1 and 2. The vertical axis rescales.""",
    takeaway=r"""The hit probability $1/n$ goes to zero, so $X_n\xrightarrow{P}0$. But $\mathbb E|X_n|^r=n^{r-1}$ tends to zero only for $0<r<1$. At $r=1$ the area stays 1, giving a counterexample to the reverse of the Markov implication.""",
    more=[
        ('One counterexample, three regimes', r"""To see whether almost sure convergence from {{almost-sure}} controls moments, compare the shrinking probability of a spike with its growing size. Every fixed $U>0$ eventually lies outside the spike, so $X_n\xrightarrow{\mathrm{a.s.}}0$. For $0<\varepsilon<1$, the error probability is $1/n$. But $\mathbb E|X_n|^r=n^{r-1}$. It vanishes for $r<1$, stays one at $r=1$, and diverges for $r>1$."""),
        ('Tail tests · stated on photo 25', r"""For any $r>0$, the criterion is $$\mathbb E|X|^r<\infty\iff\sum_{n=1}^\infty n^{r-1}\mathbb P(|X|>n)<\infty.$$ For $r=1$ this is exactly the series needed to truncate observations in the strong law."""),
        ('Normal tails', r"""For standard normal $Z$, the two-sided tail satisfies $\mathbb P(|Z|>a)\sim\sqrt{2/\pi}\,e^{-a^2/2}/a$ as $a\to\infty$. Here $\sim$ means the ratio tends to one. Keep the factor $1/a$."""),
    ],
    proofPages=r"""25–26""",
    proof=r"""Markov’s inequality and convergence in probability""",
    steps=[
        ('Bound the indicator', r"""For a nonnegative random variable $Y$ and cutoff $a>0$, $$a\,I(Y>a)\le Y.$$ On the event, $Y$ exceeds $a$. Off it the left side is zero."""),
        ('Take expectations', r"""The expectation of an indicator is the probability of its event. Divide by $a$ to get $$\mathbb P(Y>a)\le\mathbb E[Y]/a.$$"""),
        ('Apply it to the error', r"""Choose $Y=|X_n-X|^r$ and $a=\varepsilon^r$ for fixed $\varepsilon>0$. The probability of an error larger than $\varepsilon$ is at most $\mathbb E|X_n-X|^r/\varepsilon^r$. Under $L_r$ convergence this tends to zero."""),
    ],
    trap=r"""The shrinking spike has height $n$ and probability $1/n$. Their product is always 1. A small probability of error alone does not ensure a small expected absolute error.""",
    quiz=[
        (r"""For the shrinking spike at $r=1$, what is the expected absolute value?""", r"""1""", r"""$1/n$""", r"""$n$""", r"""Multiply height by width."""),
        (r"""What is needed to use Markov on $|Z|^r$?""", r"""A positive cutoff and $r>0$""", r"""Independence of two copies""", r"""A density""", r"""Take expectations in the indicator inequality. A finite moment makes the bound informative."""),
        (r"""Which series tests a finite second moment?""", r"""$\sum n\mathbb P(|X|>n)$""", r"""$\sum\mathbb P(|X|>n)$ alone""", r"""$\sum n^{-1}\mathbb P(|X|>n)$ alone""", r"""The weight is $n^{r-1}$."""),
    ],
)

lesson('almost-sure',
    intro=r"""A different small set can be exceptional at each time. Almost sure convergence asks whether one outcome keeps returning to those sets, however late you start watching.""",
    concept=r"""One path, all sufficiently late times""",
    rule=r"""An outcome $\omega$ fixes an entire path of values $X_1(\omega),X_2(\omega),\ldots$. Write $A_n(\varepsilon)=\{|X_n-X|>\varepsilon\}$ for the event of missing tolerance $\varepsilon$ at time $n$. Read the arrow with “a.s.” as [[as|almost sure convergence]].
$$X_n\xrightarrow{\mathrm{a.s.}}X\iff \mathbb P(\{\omega:X_n(\omega)\to X(\omega)\})=1.$$
Equivalently, for every $\varepsilon>0$,
$$\lim_{k\to\infty}\mathbb P\left(\bigcup_{n\ge k}A_n(\varepsilon)\right)=0.$$
The union means at least one failure at or after $k$. Its probability bounds $\mathbb P(A_k(\varepsilon))$, proving almost sure convergence implies convergence in probability.""",
    lab=r"""How can rare errors return forever?""",
    prompt=r"""Each row $m$ splits $[0,1)$ into $2^m$ equal intervals. Time scans each row from left to right, then moves up. The active interval is where $X_n=1$. Elsewhere it is zero. The dashed line follows the same outcome $u$ through every row.""",
    tryIt=r"""Fix $u=0.41$. Compare times 5, 6 and 11. The active interval hits this outcome, moves away, then hits again in a narrower row.""",
    takeaway=r"""The chance of a hit at a given time falls to zero because the interval width is $2^{-m}$. But every fixed $u$ gets hit once per row forever. Thus $X_n\xrightarrow{P}0$ while almost sure convergence to 0 fails. See the same pattern in {{probability-law}}.""",
    more=[
        ('Why the converse fails', r"""We want an example that passes the single-time test in {{probability-law}} but keeps failing on every path. Revisit the moving intervals in the lab. For $0\le j<2^m$, use $[j/2^m,(j+1)/2^m)$. Exactly one interval per row contains any given outcome. Under uniform measure, $\mathbb E|X_n|^r=2^{-m}\to0$ for every $r>0$. Yet each path hits 1 once in every row and 0 infinitely often."""),
        ('Keep the arrows straight', r"""Almost sure convergence and $L_r$ convergence both imply convergence in probability, which implies convergence in distribution. Neither of the first two implies the other in general. Compare the typewriter with $n\,I(U\le1/n)$ at $r=1$."""),
    ],
    proofPages=r"""28–30""",
    proof=r"""Prove the tail-union characterization""",
    steps=[
        ('Describe failure of almost sure convergence', r"""A path fails to converge to $X$ exactly when it exceeds some positive tolerance infinitely often. Shrinking a tolerance handles the difference between strict and weak inequalities."""),
        ('Use countably many thresholds', r"""For the error event $A_n(\varepsilon)=\{|X_n-X|>\varepsilon\}$, write $B_\varepsilon=\bigcap_{k\ge1}\bigcup_{n\ge k} A_n(\varepsilon)$. The failure event equals $\bigcup_{m\ge1}B_{1/m}$. Its probability is zero exactly when every $B_{1/m}$ has probability zero. By inclusion this then holds for every positive tolerance."""),
        ('Use continuity from above', r"""For fixed $\varepsilon$, the tail unions decrease to $B_\varepsilon$. Their probabilities therefore tend to $\mathbb P(B_\varepsilon)$, proving the equivalence."""),
    ],
    trap=r"""The index after which a path stays close may depend on the outcome and the tolerance. A pointwise argument on one probability-one set must cover all tolerances.""",
    quiz=[
        (r"""What does infinitely often mean for events $A_n$?""", r"""$\bigcap_k\bigcup_{n\ge k} A_n$""", r"""$\bigcup_k\bigcap_{n\ge k} A_n$""", r"""$\bigcap_n A_n$""", r"""Every tail must contain a hit."""),
        (r"""For the typewriter, how often does a fixed outcome get hit?""", r"""Once in every row""", r"""Only finitely many times""", r"""Never after the second row""", r"""Each row partitions the whole interval."""),
        (r"""Which implication is valid without extra assumptions?""", r"""Almost sure implies convergence in probability""", r"""Probability implies almost sure convergence""", r"""Mean square implies almost sure convergence""", r"""One late event is contained in the union of all late events."""),
    ],
)

lesson('borel-cantelli',
    intro=r"""If the event probabilities have a finite sum, almost every outcome sees only finitely many hits. If the budget is infinite, dependence determines whether that reasoning can be reversed.""",
    concept=r"""Two lemmas for repeated events""",
    rule=r"""$A_n$ is an event at step $n$. Let $A=\{A_n\text{ i.o.}\}=\limsup_n A_n$ mean that there is another hit however late you start looking. This is “infinitely often,” abbreviated i.o. If the probabilities are [[bound|summable]], their infinite sum is finite. For arbitrary events,
$$\sum_n\mathbb P(A_n)<\infty\ \Longrightarrow\ \mathbb P(A)=0.$$
For mutually independent events,
$$\sum_n\mathbb P(A_n)=\infty\ \Longrightarrow\ \mathbb P(A)=1.$$
For the first result, bound the probability of each tail union by its tail sum and let the starting index tend to infinity.""",
    lab=r"""Why does the fourth moment help?""",
    prompt=r"""Each height adds the first $N$ terms of a possible probability bound. The solid curve adds $1/n$. The dashed curve adds $1/n^2$. The two dots compare their totals for the same $N$.""",
    tryIt=r"""Increase $N$ from 10 to 300. Both individual terms shrink, but only the dashed total approaches a finite number.""",
    takeaway=r"""In the fourth moment argument, the error probabilities are bounded by a constant times $1/n^2$. Their sum is finite, so the first Borel–Cantelli lemma rules out infinitely many misses almost surely. A divergent upper bound like $1/n$ alone gives no conclusion about the actual sum.""",
    more=[
        ('Fourth moment argument · Photo 33', r"""For i.i.d. observations of mean $\mu$ and finite fourth moment, use the estimate $\mathbb E|\bar X_n-\mu|^4=O(n^{-2})$ from the notes. Markov’s inequality gives $$\mathbb P(|\bar X_n-\mu|>\varepsilon)\le\frac{\mathbb E|\bar X_n-\mu|^4}{\varepsilon^4}=O(n^{-2}).$$ The series converges. By the first lemma the error exceeds $1/m$ only finitely often almost surely for each integer $m\ge1$. Taking their countable intersection proves the strong law in this case."""),
    ],
    proofPages=r"""29–30, 48–49""",
    proof=r"""Prove both Borel–Cantelli lemmas""",
    steps=[
        ('First lemma · Use the union bound', r"""Write $p_j=\mathbb P(A_j)$. For every $k$ the event of infinitely many hits is contained in the union of all events from $k$ onward. $$\mathbb P(A)\le\mathbb P\left(\bigcup_{j\ge k}A_j\right)\le\sum_{j\ge k}p_j.$$ If the series is finite its tail tends to zero. Independence is unnecessary."""),
        ('Second lemma · Complement the event', r"""Now assume independence and $\sum_jp_j=\infty$. The complement of infinitely many hits is the union over $k$ of $D_k=\bigcap_{j\ge k}A_j^c$, meaning no hits after the cutoff."""),
        ('Use finite independence first', r"""For $m\ge k$ independence of the complements gives $$\mathbb P\left(\bigcap_{j=k}^m A_j^c\right)=\prod_{j=k}^m(1-p_j)\le e^{-\sum_{j=k}^m p_j},$$ where $p_j=\mathbb P(A_j)$ and $1-x\le e^{-x}$."""),
        ('Take the two limits', r"""Every tail sum diverges, so for each fixed $k$ the bound vanishes as $m\to\infty$. Continuity from above gives $\mathbb P(D_k)=0$. A countable union of null events is null."""),
    ],
    trap=r"""Use the contrapositive of the second lemma only after verifying independence. The first lemma does not have a converse for general events.""",
    quiz=[
        (r"""Which hypothesis is needed by the first lemma?""", r"""Summable event probabilities""", r"""Mutual independence""", r"""Identical distributions""", r"""A union bound suffices."""),
        (r"""For independent events, $\mathbb P(A_n\text{ i.o.})<1$ implies what?""", r"""The sum of probabilities is finite.""", r"""The sum diverges.""", r"""Every event is null.""", r"""This is the contrapositive of the second lemma."""),
        (r"""Why use a fourth moment in the elementary strong-law proof?""", r"""It gives a summable tail bound.""", r"""It guarantees independence.""", r"""It is necessary for any strong law.""", r"""The fourth moment of the centered average is of order at most $n^{-2}$."""),
    ],
)

lesson('mapping',
    intro=r"""If an estimator converges, what happens when we transform it? The class starts with a continuous function of one variable, then asks which arithmetic operations preserve convergence.""",
    concept=r"""Continuous mapping""",
    rule=r"""Let $g$ be a continuous real function. If $X_n$ converges to $X$ almost surely, in probability or in distribution, then $g(X_n)$ converges to $g(X)$ in the same mode. Write $Z_n=\sqrt n(\bar X_n-\mu)/\sigma$ for the standardized mean in {{clt}}, take $g(x)=x^2$.
$$Z_n\xrightarrow{D}N(0,1)\ \Longrightarrow\ Z_n^2=\frac{n(\bar X_n-\mu)^2}{\sigma^2}\xrightarrow{D}\chi_1^2.$$
The [[chisq|chi-square distribution]] with one degree of freedom is the distribution of a squared standard normal.""",
    lab=r"""What happens to the CLT when we square the statistic?""",
    prompt=r"""The horizontal coordinate $z$ is a possible value of the standardized mean $Z_n$. The solid curve sends it to height $g(z)=z^2$. The dashed guide connects the input to its output.""",
    tryIt=r"""Try $-1.5$ and $1.5$. Both give 2.25. Now nudge the input slightly and see how the output changes without a jump.""",
    takeaway=r"""Squaring is continuous. The continuous mapping theorem lets us square the limiting variable too. If $Z_n\xrightarrow{D}Z$ with $Z\sim N(0,1)$, then $Z_n^2\xrightarrow{D}Z^2$. A squared standard normal has distribution $\chi_1^2$.""",
    more=[
        ('Arithmetic on photos 34–36', r"""Addition and subtraction preserve almost sure, probability and $L_r$ convergence of the two inputs. Products work almost surely and in probability. For the almost sure case, intersect the two events of probability one and use ordinary arithmetic on each path. For $L_r$ products, the individual moment assumptions alone are insufficient."""),
        ('Independent sums in distribution', r"""If $X_n$ and $Y_n$ are independent for each $n$, with limits in distribution $X,Y$ taken independent, $$\phi_{X_n+Y_n}(t)=\phi_{X_n}(t)\phi_{Y_n}(t)\to\phi_X(t)\phi_Y(t).$$ By {{levy}} the sum converges in distribution to $X+Y$. Separate limits in distribution alone leave the dependence unspecified."""),
        ('Subsequence criterion · Outline on photo 37', r"""Convergence in probability is equivalent to every subsequence having a further subsequence converging almost surely to the same target. The class outline applies continuity along that further subsequence and then uses the criterion again."""),
    ],
    proofPages=r"""35""",
    proof=r"""Continuous mapping in distribution""",
    steps=[
        ('Use the representation theorem', r"""By [[skorokhod|Skorokhod’s representation theorem]], take copies $Y_n,Y$ on a common space with the same individual distributions as $X_n,X$ respectively and with almost sure convergence.
$$X_n\overset{D}{=}Y_n,\qquad X\overset{D}{=}Y,\qquad Y_n\xrightarrow{\mathrm{a.s.}}Y.$$
The $D$ over an equals sign means equal distributions. The arrow describes a limit."""),
        ('Apply continuity on each path', r"""Whenever $Y_n(\omega)\to Y(\omega)$, continuity gives $g(Y_n(\omega))\to g(Y(\omega))$. This holds with probability one."""),
        ('Return to distributions', r"""Almost sure convergence implies convergence in probability and hence in distribution. Since $g(Y_n)$ has the distribution of $g(X_n)$ and $g(Y)$ has the distribution of $g(X)$, this proves $g(X_n)\xrightarrow{D}g(X)$."""),
    ],
    trap=r"""Skorokhod’s representation is given in the notes. Use the representation to prove continuous mapping. The copies can live on a new probability space.""",
    quiz=[
        (r"""When do separate limits in distribution suffice for a sum by the characteristic function product argument?""", r"""The summands are independent at each index and the target pair is independent.""", r"""The two marginal distributions match.""", r"""Both variables have mean zero.""", r"""Both factorizations must describe the sum being studied."""),
        (r"""What follows if $Z_n$ converges in distribution to a standard normal?""", r"""$Z_n^2$ converges in distribution to $\chi_1^2$.""", r"""$Z_n^2$ converges in probability to 1.""", r"""$Z_n^2$ must be normal.""", r"""Squaring is continuous on the real line."""),
        (r"""What does the Skorokhod construction preserve here?""", r"""The distribution of each individual variable""", r"""Every original joint relationship""", r"""The original sample space""", r"""The copies may use a different coupling."""),
    ],
)

lesson('slutsky',
    intro=r"""Photo 42 marks this as a possible exam proof. First control a small shift, then a small multiplier. The last case combines them to replace both estimated coefficients.""",
    concept=r"""Random coefficients with constant limits""",
    rule=r"""Start with a statistic $X_n$ that [[weak|converges in distribution]] to $X$. Multiply by $A_n$ and shift by $B_n$. Assume $A_n\xrightarrow{P}a$ and $B_n\xrightarrow{P}b$, meaning these two errors relative to the fixed numbers $a,b$ vanish in probability. Then
$$A_nX_n+B_n\xrightarrow{D}aX+b.$$
The sequences can be dependent. Division works if the limiting denominator is nonzero, by applying continuous mapping to the reciprocal first.""",
    lab=r"""How do two bounds trap a shifted distribution?""",
    prompt=r"""For case 1 take $X\sim N(0,1)$ with distribution function $\Phi$. Shift every value right by $\varepsilon/2$. The solid curve gives $\mathbb P(X+\varepsilon/2\le x)=\Phi(x-\varepsilon/2)$. The dashed curves allow any shift of size at most $\varepsilon$.""",
    tryIt=r"""Keep the cutoff $x=0$ and shrink $\varepsilon$ from 1 to 0.01. The vertical segment between the bounds shrinks around the solid dot.""",
    takeaway=r"""Both bounds approach $\Phi(x)$ by continuity. Here the shift always lies within the tolerance. In the proof, a random shift $B_n$ can exceed it, so we also account for $p_n=\mathbb P(|B_n|>\varepsilon)$. Let $n$ grow first so $p_n$ vanishes, then shrink $\varepsilon$.""",
    more=[],
    proofPages=r"""42–47""",
    proof=r"""Prove all three cases of Slutsky’s theorem""",
    steps=[
        ('Case 1 · Bound a small shift', r"""Set $A_n=1$. Let $B_n\xrightarrow{P}0$ and $p_n=\mathbb P(|B_n|>\varepsilon)$. When $|B_n|\le\varepsilon$, $X_n\le x-\varepsilon$ implies $X_n+B_n\le x$, which in turn implies $X_n\le x+\varepsilon$. Hence $$F_{X_n}(x-\varepsilon)-p_n\le F_{X_n+B_n}(x)\le F_{X_n}(x+\varepsilon)+p_n.$$"""),
        ('Choose continuity points', r"""Fix $x\in C_X$. Choose $\varepsilon_j\downarrow0$ so both $x\pm\varepsilon_j$ are continuity points, avoiding countably many jumps. First take liminf and limsup in $n$ for each $j$. Let $j\to\infty$. Both bounds approach $F_X(x)$."""),
        ('Case 2 · Build the shrinking cutoff', r"""Set $B_n=0$. Let $A_n\xrightarrow{P}0$. For each integer $j\ge1$, choose increasing integers $N_j$ so $\mathbb P(|A_n|>1/j)<1/j$ for all $n\ge N_j$. Take $k_n=1$ before $N_1$ and $k_n=1/j$ on $N_j\le n<N_{j+1}$. Then $k_n\downarrow0$ and $\mathbb P(|A_n|>k_n)\to0$."""),
        ('Split the product event', r"""Fix $\eta>0$. If $|A_n|\le k_n$ and $|X_n|\le\eta/k_n$, the product has size at most $\eta$. Therefore $$\mathbb P(|A_nX_n|>\eta)\le\mathbb P(|A_n|>k_n)+\mathbb P(|X_n|>\eta/k_n).$$"""),
        ('Compare to a fixed cutoff', r"""Choose $M>0$ so $\pm M\in C_X$. Eventually $\eta/k_n>M$. Bound the second term using $$\mathbb P(|X_n|>M)\le F_{X_n}(-M)+1-F_{X_n}(M).$$ Take the upper limit in $n$ to get at most $F_X(-M)+1-F_X(M)$. Let $M$ grow through such points. Both tails vanish, so $A_nX_n\xrightarrow{P}0$."""),
        ('Case 3 · Separate the constants', r"""Apply case 2 to the multiplier $A_n-a$. Write $A_nX_n+B_n=aX_n+b+R_n$, where $R_n=(A_n-a)X_n+(B_n-b)$. Both terms in $R_n$ tend to zero in probability, so their sum does too."""),
        ('Use the affine characteristic function and case 1', r"""By the characteristic function rule for fixed constants, $$\phi_{aX_n+b}(t)=e^{itb}\phi_{X_n}(at)\to e^{itb}\phi_X(at).$$ The continuity theorem gives $aX_n+b\xrightarrow{D}aX+b$. By case 1, adding $R_n$ preserves that limit."""),
    ],
    trap=r"""You cannot replace the constant limits by arbitrary random limits using only marginal convergence. In the squeeze proof, the finite-sample error probabilities must stay until the limit in $n$ is taken.""",
    quiz=[
        (r"""Which condition is unnecessary in Slutsky’s theorem?""", r"""Independence between the statistic and its estimated scale""", r"""Convergence of the statistic in distribution in the stated theorem""", r"""Constant coefficient limits in the stated theorem""", r"""The event bounds use no independence."""),
        (r"""Why choose special $\varepsilon_j$ in case 1?""", r"""Both shifted points must be continuity points.""", r"""The random shifts must be positive.""", r"""The limiting distribution function must have a density.""", r"""Convergence in distribution only controls the distribution function at continuity points."""),
        (r"""Which term is the vanishing remainder?""", r"""$(A_n-a)X_n+B_n-b$""", r"""$aX_n+b$""", r"""$A_nX_n$ in all cases""", r"""Subtract $aX_n+b$ and apply case 2 to the product."""),
    ],
)

lesson('studentization',
    intro=r"""The CLT contains a population standard deviation that we usually do not know. Replacing it by a consistent estimate gives a statistic that can be calculated from the sample.""",
    concept=r"""Turn an unknown scale into a statistic""",
    rule=r"""A parameter $\theta$ is the fixed quantity of interest. Its [[estimator|estimator]] $\hat\theta_n$ is computed from $n$ observations. Weak consistency means $\hat\theta_n\xrightarrow{P}\theta$. Strong consistency means $\hat\theta_n\xrightarrow{\mathrm{a.s.}}\theta$. For i.i.d. observations with $0<\sigma^2<\infty$ let $S_n^2=n^{-1}\sum_i(X_i-\bar X_n)^2$. Then
$$\frac{\sqrt n(\bar X_n-\mu)}{S_n}\xrightarrow{D}N(0,1).$$
Define the ratio to be zero when $S_n=0$. This exception has vanishing probability.""",
    lab=r"""Can we replace the unknown standard deviation?""",
    prompt=r"""Each of 2,000 samples contains $n$ independent [[normal|standard normal]] draws. Compare the fraction of runs at or below each cutoff. The dashed curve divides $\sqrt n\,\bar X_n$ by the true $\sigma=1$. The solid curve divides by the [[samplevar|sample standard deviation]] $S_n$.""",
    tryIt=r"""Compare $n=5$ with $n=80$. Check the percentages outside $[-2,2]$. A small estimate such as $S_n=0.5$ doubles the error and can send it into a tail.""",
    takeaway=r"""As $n$ increases, $S_n\xrightarrow{P}1$. Slutsky’s theorem in {{slutsky}} explains why both statistics have the same $N(0,1)$ limit even though $S_n$ and the mean use the same data. Simulation noise can leave a small gap.""",
    more=[],
    proofPages=r"""38–39""",
    proof=r"""Prove the studentized CLT""",
    steps=[
        ('Identify the numerator', r"""The classical CLT gives $X_n=\sqrt n(\bar X_n-\mu)\xrightarrow{D}N(0,\sigma^2)$ under the stated assumptions."""),
        ('Prove variance consistency', r"""Expand about the population mean. $$S_n^2=n^{-1}\sum_i(X_i-\mu)^2-(\bar X_n-\mu)^2.$$ By the WLLN the first term converges in probability to $\sigma^2$, and the second to zero by continuity."""),
        ('Take the reciprocal', r"""At $\sigma^2>0$, the function $s\mapsto1/\sqrt{s}$ is continuous. Thus $A_n=1/S_n\xrightarrow{P}1/\sigma$, taking the reciprocal to be zero when $S_n=0$."""),
        ('Multiply by Slutsky', r"""The scaled statistic $A_n X_n$ converges in distribution to $Z/\sigma$ with $Z\sim N(0,\sigma^2)$. This is standard normal, even though both factors use the same data."""),
    ],
    trap=r"""Do not assume a general sample mean and sample variance are independent. The fact that the estimated scale converges to a positive constant does the work.""",
    quiz=[
        (r"""Which moment condition suffices here for i.i.d. data?""", r"""Finite positive variance""", r"""A finite mean alone""", r"""Zero variance""", r"""Applying the weak law to squared deviations needs only the second moment."""),
        (r"""What estimates the scale in the denominator?""", r"""$S_n$""", r"""$S_n^2$""", r"""$1/S_n$""", r"""Divide by an estimate of the standard deviation."""),
        (r"""Which theorem combines the two dependent factors?""", r"""Slutsky’s theorem""", r"""The second Borel–Cantelli lemma""", r"""The first Borel–Cantelli lemma""", r"""The reciprocal scale has a constant limit in probability."""),
    ],
)

lesson('delta',
    intro=r"""We know the limiting distribution of an estimator’s error. How does a smooth transformation change that error? The mean value theorem gives the multiplier.""",
    concept=r"""Transform a root-n limit""",
    rule=r"""Estimate a fixed parameter $\theta$ with $\hat\theta_n$. Suppose the [[root|scaled error]] $\sqrt n(\hat\theta_n-\theta)$ converges in distribution to $Z\sim N(0,\sigma_\theta^2)$, a normal variable of mean zero and variance $\sigma_\theta^2$. If the transformation $g$ is differentiable near $\theta$ with $g'$ continuous at $\theta$, its local slope $g'(\theta)$ multiplies the limit.
$$\sqrt n\{g(\hat\theta_n)-g(\theta)\}\xrightarrow{D}g'(\theta)Z.$$
The [[asymptotic|limiting variance]] is $[g'(\theta)]^2\sigma_\theta^2$. If the derivative is zero, the first-order limit is the constant zero.""",
    lab=r"""Why is the slope squared in the variance?""",
    prompt=r"""Let the scaled estimation error have limit $Z\sim N(0,1)$. The horizontal axis is the slope $m=g^\prime(\theta)$. The straight line gives the multiplier on $Z$, and the parabola gives the multiplier on its variance.""",
    tryIt=r"""Compare $m=-1.5$ with $m=1.5$. The sign of the multiplier flips but the variance stays 2.25. Then try zero.""",
    takeaway=r"""The mean value theorem turns the transformed error into a slope times the original error. Slutsky gives the limit $mZ$. Since $\operatorname{Var}(mZ)=m^2\operatorname{Var}(Z)$, the variance multiplier is $m^2$. A zero slope makes the first-order limit constant.""",
    more=[],
    proofPages=r"""39–41""",
    proof=r"""First-order delta method by the mean value theorem""",
    steps=[
        ('Recover consistency', r"""Put $X_n=\sqrt n(\hat\theta_n-\theta)$. Since $X_n\xrightarrow{D}Z$ and $1/\sqrt n\to0$, Slutsky gives $X_n/\sqrt n\xrightarrow{D}0$. The limit is constant, so $\hat\theta_n\xrightarrow{P}\theta$."""),
        ('Find the intermediate slope', r"""With probability tending to one, the estimate is in the differentiability neighborhood. The mean value theorem gives a point $\theta_n^*$ between $\theta$ and $\hat\theta_n$ such that $$g(\hat\theta_n)-g(\theta)=g'(\theta_n^*)(\hat\theta_n-\theta).$$"""),
        ('Let the slope settle', r"""Since $|\theta_n^*-\theta|\le|\hat\theta_n-\theta|$, the intermediate point tends to $\theta$ in probability. Continuity of $g'$ gives $A_n=g'(\theta_n^*)\xrightarrow{P}g'(\theta)$."""),
        ('Apply Slutsky again', r"""Multiply the identity by $\sqrt n$. The right side is $A_n X_n\xrightarrow{D}g'(\theta)Z$. If $Z\sim N(0,\sigma_\theta^2)$, its scaled version has variance $[g'(\theta)]^2\sigma_\theta^2$."""),
    ],
    trap=r"""Square the derivative when writing a variance. If $\sqrt n(\hat\theta_n-\theta)$ converges in distribution, then $\hat\theta_n$ is weakly consistent. Strong consistency needs a separate argument.""",
    quiz=[
        (r"""What multiplies the variance $\sigma_\theta^2$ in the delta method?""", r"""$[g'(\theta)]^2$""", r"""$g'(\theta)$""", r"""$g(\theta)$""", r"""Variance scales with the square of the multiplier."""),
        (r"""What happens at a zero derivative under the first-order delta method?""", r"""A point mass at zero""", r"""The original variance is preserved.""", r"""A standard normal always appears.""", r"""The multiplier of the limiting variable vanishes."""),
        (r"""If $\sqrt n(\hat\theta_n-\theta)$ converges in distribution, what follows?""", r"""Weak consistency""", r"""Strong consistency in every model""", r"""Neither""", r"""Since the scaled error is bounded in probability, divide it by $\sqrt n$."""),
    ],
)

lesson('strong-law',
    intro=r"""Can a single observation keep changing the average by a fixed amount? This question gives the necessary condition for the strong law and suggests how to prove sufficiency.""",
    concept=r"""Kolmogorov’s i.i.d. strong law""",
    rule=r"""For [[iid|i.i.d.]] real observations, the average $\bar X_n$ [[as|converges almost surely]] to some finite constant if and only if $\mathbb E|X_1|<\infty$. Then $\bar X_n\xrightarrow{\mathrm{a.s.}}\mu$ where $\mu=\mathbb E X_1$. The weak law uses convergence in probability. The strong law uses almost sure convergence. The definitions themselves do not require independence.""",
    lab=r"""Which observations does truncation change?""",
    prompt=r"""In the nonnegative part of the strong law proof, the cutoff is the observation index $i$. The horizontal coordinate $x$ is one possible value of $X_i$. The height is $Y_i=X_i\,I(X_i\le i)$, the value kept in the sum.""",
    tryIt=r"""Use $x=12$. At $i=8$ the output is zero. Move the cutoff to 12. The filled dot at equality tells you to keep the whole observation.""",
    takeaway=r"""For nonnegative i.i.d. draws of finite mean, the tail sum $\sum_i\mathbb P(X_i>i)$ is finite. By {{borel-cantelli}}, only finitely many observations are changed almost surely. Their total contribution divided by $n$ tends to zero, so the two averages share the same limit.""",
    more=[],
    proofPages=r"""50–54""",
    proof=r"""Strong law · Necessity and truncation""",
    steps=[
        ('Recover a single observation', r"""Suppose $\bar X_n\xrightarrow{\mathrm{a.s.}} c$ with $c$ finite. For $n\ge2$, $$\frac{X_n}{n}=\bar X_n-\frac{n-1}{n}\bar X_{n-1}\xrightarrow{\mathrm{a.s.}}0$$"""),
        ('Use independent large jumps', r"""The events $A_n=\{|X_n|>n\}$ are independent. They occur only finitely often almost surely by the preceding limit. The contrapositive of the second Borel–Cantelli lemma gives $\sum_n\mathbb P(A_n)<\infty$."""),
        ('Use identical distributions', r"""The series equals $\sum_n\mathbb P(|X_1|>n)$. The tail-sum test yields $\mathbb E|X_1|<\infty$. Now the WLLN and uniqueness of limits in probability imply $c=\mathbb E X_1$."""),
        ('Reduce to nonnegative variables', r"""To prove the strong law from a finite mean, we want increasing partial sums for the argument in {{subsequences}}. Splitting each draw by sign makes that possible. Assume integrability. Set $X_i^+=\max(X_i,0)$ and $X_i^-=\max(-X_i,0)$. Each sequence is i.i.d. and both means are finite because $|X_i|=X_i^++X_i^-$. Prove the strong law separately for both parts, intersect their probability-one events and subtract. The two parts need not be independent."""),
        ('Discard only finitely many terms', r"""We need to discard unusually large observations without changing the limit. Combine the tail test in {{moments-tails}} with {{borel-cantelli}} to count the changes. Now let $X_i\ge0$ and $Y_i=X_i\,I(X_i\le i)$. Then $\sum_i\mathbb P(X_i\ne Y_i)=\sum_i\mathbb P(X_1>i)<\infty$. By the first lemma only finitely many changes occur almost surely. On almost every path, the sum of their differences eventually stops growing, so $\bar X_n-\bar Y_n\xrightarrow{\mathrm{a.s.}}0$."""),
        ('Recover the mean', r"""Before controlling the random error in {{subsequences}}, check whether discarding extreme observations has shifted the target in the long run. The $Y_i$ remain independent but usually have different distributions. By identical distribution of the original data, $\mathbb E Y_i=\mathbb E[X_1\,I(X_1\le i)]\uparrow\mu$ by [[mct|monotone convergence]]. [[cesaro|Cesàro averaging]] gives $\mathbb E\bar Y_n\to\mu$. The next lesson handles the random fluctuations."""),
    ],
    trap=r"""The first lemma is used to justify truncation. Necessity runs in the opposite direction and uses independence through the second lemma.""",
    quiz=[
        (r"""Which assumptions identify the finite strong-law limit for i.i.d. observations?""", r"""A finite first absolute moment suffices.""", r"""A fourth moment is necessary.""", r"""A zero mean is necessary.""", r"""The finite limit equals the expectation."""),
        (r"""Why are the truncated variables generally not identically distributed?""", r"""Their thresholds change with the index.""", r"""Truncation always introduces dependence.""", r"""They all have zero means.""", r"""Each observation is transformed separately with its own threshold."""),
        (r"""If $X_i=Y_i$ eventually almost surely, what follows for their averages?""", r"""Their difference tends to zero almost surely.""", r"""The averages become exactly equal eventually.""", r"""Every earlier difference is zero.""", r"""On almost every path the sum eventually stays fixed. Dividing by $n$ makes it tend to zero."""),
    ],
)

lesson('subsequences',
    intro=r"""The variance of a truncated observation can grow with its index. Check the averages at geometric indices first. Nonnegative partial sums then control every omitted time.""",
    concept=r"""The remaining half of the strong law""",
    rule=r"""Let $X_i$ be nonnegative [[iid|i.i.d.]] observations of finite mean $\mu$. The truncated observation $Y_i=X_i\,I(X_i\le i)$ keeps the value up to $i$ and becomes zero above it. Pick a ratio $\alpha>1$. The kth checkpoint $\beta_k=\lfloor\alpha^k\rfloor$ rounds $\alpha^k$ down to an integer. Our aim is $\bar X_n\xrightarrow{\mathrm{a.s.}}\mu$. First show
$$\sum_{k\ge1}\frac{\mathbb E[X_1^2\,I(X_1\le \beta_k)]}{\beta_k}<\infty.$$
The series trades one power of the observation for the reciprocal of its first eligible index.""",
    lab=r"""How do checkpoints control the averages in between?""",
    prompt=r"""The data alternate 2 and 0. The line is their running mean. Dots mark [[floor|checkpoints]] $\beta_k=\lfloor\alpha^k\rfloor$. The shaded band uses the sums at neighboring checkpoints to bound every mean between them.""",
    tryIt=r"""Choose $\alpha=2$ and $n=5$. The sums at 4 and 8 are 4 and 8. The fifth mean is trapped between $4/8$ and $8/4$. Move $\alpha$ toward 1 to bring the checkpoints closer.""",
    takeaway=r"""Nonnegative observations make the partial sums nondecreasing even when the averages fall. Once the checkpoint averages converge to $\mu$, the limiting bounds are $\mu/\alpha$ and $\alpha\mu$. Letting $\alpha$ decrease to 1 squeezes the full sequence to $\mu$.""",
    more=[
        ('Why a subsequence alone is insufficient', r"""Can {{borel-cantelli}} turn a weak law into a strong law by checking only some sample sizes? With finite variance, Chebyshev gives $O(k^{-2})$ along $n=k^2$. The first lemma then yields convergence on those indices. A sequence can behave differently between them, so a separate interpolation step is essential. The geometric argument works with just a first moment."""),
        ('Handle the floor explicitly', r"""We need integer sample sizes for {{borel-cantelli}}. Check that rounding preserves both geometric decay and the ratio between neighboring checkpoints. For $u\ge1$, $u/2\le\lfloor u\rfloor\le u$. Thus $1/\beta_k\le2\alpha^{-k}$ and $\beta_{k+1}/\beta_k\to\alpha$. Some initial checkpoints can repeat. They eventually increase strictly and repetitions do not affect convergence."""),
    ],
    proofPages=r"""55–58""",
    proof=r"""Prove sufficiency by geometric subsequences""",
    steps=[
        ('Bound the centered probability', r"""First take $X_i\ge0$ and set $Y_i=X_i\,I(X_i\le i)$. For $\alpha>1$ use checkpoints $\beta_k=\lfloor\alpha^k\rfloor$. Independence and $i\le \beta_k$ give $\operatorname{Var}(Y_i)\le\mathbb E[X_1^2\,I(X_1\le \beta_k)]$. Therefore Chebyshev gives $$\mathbb P(|\bar Y_{\beta_k}-\mathbb E\bar Y_{\beta_k}|>\varepsilon)\le\frac{\mathbb E[X_1^2\,I(X_1\le \beta_k)]}{\varepsilon^2 \beta_k}.$$"""),
        ('Sum at a fixed observation', r"""For $x>0$ let $K=\min\{k\ge1:\beta_k\ge x\}$. Since $\alpha^K\ge \beta_K\ge x$, $$x^2\sum_{k\ge K}\frac1{\beta_k}\le\frac{2x^2\alpha^{-K}}{1-\alpha^{-1}}\le\frac{2x}{1-\alpha^{-1}}.$$ For $x=0$ the weighted sum is zero."""),
        ('Sum the nonnegative terms and apply Borel–Cantelli', r"""Substitute $x=X_1$ and take expectations. Monotone convergence allows the nonnegative sum to pass through expectation. The bound is integrable. The first lemma at tolerances $1/m$ gives $\bar Y_{\beta_k}-\mathbb E\bar Y_{\beta_k}\xrightarrow{\mathrm{a.s.}}0$. By the previous lesson the expectations tend to $\mu$ and $\bar X_{\beta_k}-\bar Y_{\beta_k}\xrightarrow{\mathrm{a.s.}}0$."""),
        ('Interpolate by positivity', r"""When $\beta_k\le n<\beta_{k+1}$ the partial sums are nondecreasing. Dividing and bounding the denominators gives $$\frac{\beta_k}{\beta_{k+1}}\bar X_{\beta_k}\le\bar X_n\le\frac{\beta_{k+1}}{\beta_k}\bar X_{\beta_{k+1}}.$$ Hence the liminf is at least $\mu/\alpha$ and the limsup at most $\alpha\mu$."""),
        ('Take a countable intersection', r"""Work simultaneously with $\alpha_j=1+1/j$ for positive integers $j$. The intersection of their probability-one events still has probability one. Send $j\to\infty$ to squeeze the full sequence to $\mu$. Apply to positive and negative parts and subtract to conclude the signed case."""),
    ],
    trap=r"""Never replace a floor by the number inside it in an exact equality. Keep the geometric bound inside the expectation until the factor $x^2$ has been reduced to a constant times $x$.""",
    quiz=[
        (r"""Why can we move the expectation through the geometric sum?""", r"""All summands are nonnegative.""", r"""All observations are bounded by one.""", r"""The series is finite by definition.""", r"""Monotone convergence applies to the increasing partial sums."""),
        (r"""What allows interpolation between geometric indices?""", r"""Nondecreasing partial sums""", r"""Nondecreasing averages""", r"""Identical truncated distributions""", r"""Nonnegative observations make partial sums monotone."""),
        (r"""Why let $\alpha$ approach one along a sequence?""", r"""Countable intersections preserve probability one.""", r"""All floors then disappear.""", r"""The indices must be independent.""", r"""Uncountable intersections of full-measure sets can fail to have full measure."""),
    ],
)

lesson('likelihood',
    intro=r"""Fix the observations and vary the parameter. Which candidate gives these data the largest likelihood? The class uses the strong law to describe the average log likelihood.""",
    concept=r"""Likelihood, log likelihood and score""",
    rule=r"""Let $X_1,\ldots,X_n$ be [[iid|i.i.d.]] observations under the true parameter $\theta_0$. Fix the observed data $x=(x_1,\ldots,x_n)$. For each candidate $\theta\in\Theta$, $f(x_i,\theta)$ is the [[mass|probability mass]] or [[density|density]] at $x_i$. Independence lets us multiply these values. Photos 59–61 use a script $\mathcal L$ for the likelihood and a plain $L$ for its natural logarithm.
$$\mathcal L(\theta\mid x)=\prod_{i=1}^n f(x_i,\theta).$$
$$L(\theta\mid x)=\log\mathcal L(\theta\mid x)=\sum_{i=1}^n\log f(x_i,\theta).$$
A [[mle|maximum likelihood estimate]] $\hat\theta_n$ maximizes the likelihood. Taking logs preserves the maximizer. In a differentiable scalar model the [[score|score]] $L_1$ is the derivative of $L$ with respect to $\theta$. At an interior maximum with positive likelihood,
$$L_1(\hat\theta_n\mid x)=\left.\frac{d}{d\theta}L(\theta\mid x)\right|_{\theta=\hat\theta_n}=0.$$
Check the boundary and global optimality separately.""",
    lab=r"""Why does taking logs preserve the best parameter?""",
    prompt=r"""For two independent observations, write $f_1$ and $f_2$ for their positive masses or densities at a candidate parameter. The solid curve shows their product. The dashed curve shows its logarithm. The dots use the selected $f_1$ on the horizontal axis.""",
    tryIt=r"""Hold $f_2=0.5$ fixed. Increase $f_1$ from 0.2 to 0.8. The product rises from 0.1 to 0.4. The log values are negative but rise in the same order.""",
    takeaway=r"""The logarithm is strictly increasing, so the candidate with the greatest likelihood also maximizes the sum of the logs. In a fitted model the data stay fixed and changing $\theta$ can change both factors. Here you vary them separately to see the arithmetic.""",
    more=[
        ('What the strong law gives · Photos 59 and 61', r"""Now treat the data $X=(X_1,\ldots,X_n)$ as random. For each fixed candidate $\theta$, assume $\mathbb E_{\theta_0}|\log f(X_1,\theta)|<\infty$. The log likelihood is a sum of i.i.d. terms under the true distribution. By {{subsequences}}, $$\frac{L(\theta\mid X)}n\xrightarrow{\mathrm{a.s.}}\mathbb E_{\theta_0}[\log f(X_1,\theta)].$$ This controls the value at a fixed candidate. Consistency of the maximizing parameter needs additional assumptions."""),
        ('Large-sample statement · Photo 59', r"""In a regular one-parameter model with positive finite Fisher information $I_{\theta_0}$ per observation, the notes state $$\sqrt n(\hat\theta_n-\theta_0)\xrightarrow{D}N(0,1/I_{\theta_0}).$$ The notes name Taylor expansion and {{slutsky}} as the tools and stop there."""),
    ],
    proofPages=r"""59–61""",
    proof=r"""Set up the likelihood and state the limits""",
    focus=r"""Hold the data fixed. Multiply the masses or densities, take logs, and maximize over $\Theta$. For a differentiable interior maximum the score is zero. The strong law is applied at a fixed parameter. The asymptotic normality result is stated without a full proof.""",
    steps=[],
    trap=r"""For continuous observations, likelihood uses a density. The probability of observing one exact data vector is zero. A pointwise strong law alone does not justify moving a maximizer through a limit.""",
    quiz=[
        (r"""When maximizing the likelihood, what do you vary?""", r"""The candidate parameter""", r"""The observed data""", r"""The sample size""", r"""The data are fixed while we compare possible parameter values."""),
        (r"""What does the strong law on photo 61 establish directly?""", r"""The limit of the average log likelihood at each fixed parameter""", r"""That every score root is the MLE""", r"""That the maximum is always unique""", r"""Apply the strong law to the integrable log density or log mass for the fixed candidate."""),
        (r"""Which limiting variance is stated on photo 59 for a regular scalar MLE with information $I_{\theta_0}>0$ per observation?""", r"""$1/I_{\theta_0}$""", r"""$I_{\theta_0}$""", r"""$1/\sqrt{I_{\theta_0}}$""", r"""The variance of the limiting distribution of the scaled error is the reciprocal of the information."""),
    ],
)
