from pathlib import Path
import json,re,subprocess
from proof_contexts import contexts, practice_contexts
from first_steps import starts
from exam_review import paper
# Short notes, mathematical statements, laboratory prompts and guided proof steps.
notes=[
dict(intro=r"""A [[variable|random variable]] turns an outcome into a number. A characteristic function (CF) turns that number into a point on a circle, then averages the points using their probabilities.""",
 concept="A distribution on a circle", rule=r"""Let $X$ be a real-valued observation. Choose a real frequency $t$ and write $i$ for the imaginary unit, so $i^2=-1$. The symbol $\mathbb E$ means [[mean|expectation]], a probability-weighted average. The [[cf|characteristic function]] is
$$\varphi_X(t)=\mathbb E[e^{itX}].$$
For an observed value $x$, [[complex|Euler’s identity]] gives $e^{itx}=\cos(tx)+i\sin(tx)$. Plot the cosine horizontally and the sine vertically. The angle is $tx$ in radians. Every point has distance 1 from the origin, so the average exists even if $X$ has no finite mean. Two random variables have the same distribution exactly when their CFs agree for every $t$.""",
 lab="Why are there two points?", prompt=r"""Read $X\sim\mathrm{Bernoulli}(p)$ as “$X$ is one [[bernoulli|Bernoulli trial]] with success probability $p$.” A success gives $X=1$ with probability $p$. A failure gives $X=0$ with probability $1-p$. Substitute each value into $e^{itX}$ to see where it lands.""",
 outcomes=[(r"$X=0$", r"$1-p$", r"$e^{it\cdot 0}=e^0=1$"), (r"$X=1$", r"$p$", r"$e^{it\cdot 1}=e^{it}$")],
 combine=r"""The first point stays at 1. The second rotates as $t$ changes. When $t$ is a multiple of $2\pi$, the two points coincide. For $p=0$ or $p=1$, only one row has positive probability. Multiply each point by its probability, then add.
$$\varphi_X(t)=(1-p)\cdot1+p\,e^{it}.$$
Try $t=\pi$. The second point becomes $-1$. What value of $p$ makes the two contributions cancel?""",
 cf=dict(
 title="Three facts about every characteristic function",
 intro=r"""Think of $\varphi_X(t)$ as a single point, the probability-weighted average of the points $e^{itx}$. Each of those points is on the unit circle. Where can their average be?These checks will help us recognize impossible candidates in {{levy}} and locate the starting point for the slope in {{moments}}. """,
 facts=[
 ("At zero frequency, every point lands at 1",r"""Set $t=0$ and let $X$ take any value $x$. The angle $tx$ is always zero, so $e^{i\cdot 0\cdot x}=e^0=1$. Averaging a collection of ones gives one.
$$\varphi_X(0)=\mathbb E[1]=1.$$
The zero in $\varphi_X(0)$ is the frequency. We have made no assumption that $X=0$."""),
 ("The average stays inside or on the circle",r"""The vertical bars give the [[modulus|modulus]], meaning distance from the origin. A complex number $z=a+ib$ is the point $(a,b)$, so Pythagoras gives $|z|=\sqrt{a^2+b^2}$.
Every $e^{itx}$ has distance 1. When points pull in different directions, their average can be closer to zero. The triangle inequality says the distance of the average is at most the average of the distances.
$$|\varphi_X(t)|\leq\mathbb E[|e^{itX}|]=1.$$
For example, the midpoint of $1$ and $-1$ is $0$. Both points have distance 1, but their average has distance 0."""),
 ("Changing the sign of t reflects the average",r"""An overbar means [[modulus|complex conjugate]]. Keep the horizontal coordinate and flip the vertical one, so $\overline{a+ib}=a-ib$. This reflects the point across the real axis.
$$e^{-itx}=\cos(tx)-i\sin(tx).$$
Compared with $e^{itx}$, the cosine stays the same and the sine changes sign. Every point reflects. Its probability stays the same, so the weighted average reflects too.
$$\varphi_X(-t)=\mathbb E[e^{-itX}]=\overline{\varphi_X(t)}.$$
The reflected point has the same distance from zero. Only its imaginary part changes sign.""")],
 example=r"""Take $X\sim\mathrm{Bernoulli}(1/2)$. The outcomes 0 and 1 are equally likely, so $\varphi_X(t)$ is the midpoint of $1$ and $e^{it}$. Switch between $\pi/2$ and $-\pi/2$ to see the reflection.""",
 turns=[
 (0,"0",r"""Both outcomes land at $1$. Their midpoint is also $1$.
$$\varphi_X(0)=\frac{1+1}{2}=1.$$
The distance from zero is exactly 1."""),
 (1,"π/2",r"""A quarter turn takes $1$ to $i$. The midpoint is halfway right and halfway up.
$$\varphi_X(\pi/2)=\frac{1+i}{2}.$$
Its distance is $\sqrt{(1/2)^2+(1/2)^2}=1/\sqrt{2}$, about $0.707$."""),
 (-1,"−π/2",r"""A clockwise quarter turn gives $-i$. The midpoint is halfway right and halfway down.
$$\varphi_X(-\pi/2)=\frac{1-i}{2}.$$
This is the conjugate of $(1+i)/2$. The distance is still $1/\sqrt{2}$, about $0.707$."""),
 (2,"π",r"""A half turn gives $-1$. The two points have equal weights and cancel.
$$\varphi_X(\pi)=\frac{1+(-1)}{2}=0.$$
The midpoint is the origin. This is why the bound allows distances strictly below 1.""")]),
 more=[
 ("The rules for sums",r"""We need the CF of a whole average in {{weak-law}}. First see what happens to a single draw when we shift, scale or add it to an independent draw. Adding a fixed number $a$ rotates the average by angle $at$. Multiplying $X$ by a fixed number $b$ replaces $t$ by $bt$. For a second variable $Y$, [[iid|independence]] lets us multiply the two CFs.
$$\varphi_{a+bX}(t)=e^{iat}\varphi_X(bt)$$
$$\varphi_{X+Y}(t)=\varphi_X(t)\varphi_Y(t)$$
For independent variables the expectation of the product factors. If the variables also have the same law, every factor is identical. This is why $n$ observations lead to an $n$th power."""),
 ("Recognize the limit",r"""Write $F_X(x)=\mathbb P(X\le x)$ for the [[cdf|cumulative distribution function]] (CDF). The integral $\int_{\mathbb R}e^{itx}\,dF_X(x)$ averages the same points over the whole law of $X$. This is its Fourier transform. For a constant $c$, “a.s.” means $X=c$ with probability one.
$$X=c\text{ a.s.}\quad\Rightarrow\quad \varphi_X(t)=e^{ict}$$
For a [[normal|normal distribution]], $\mu$ is the mean and $\sigma^2$ is the variance.
$$X\sim N(\mu,\sigma^2)\quad\Rightarrow\quad \varphi_X(t)=e^{i\mu t-\sigma^2t^2/2}$$"""),
 ("Three conditions from Bochner’s theorem",r"""[[bochner|Bochner’s theorem]] says a function on the real line is a CF exactly when it equals 1 at zero, is continuous at zero and is positive definite. In fact, every CF is uniformly continuous. Positive definiteness means that for every finite choice of real $t_j$ and complex $z_j$,
$$\sum_{j,k} z_j\overline{z_k}\varphi(t_j-t_k)\ge0.$$
To see why, insert the expectation and collect the conjugates. The sum becomes $\mathbb E|\sum_j z_je^{it_jX}|^2$, which is nonnegative."""),
 ("When an MGF is enough",r"""The [[mgf|moment generating function]] (MGF) is $M_X(t)=\mathbb E[e^{tX}]$. If finite in an open interval around zero, it determines the law and gives $M_X^{(k)}(0)=\mathbb E[X^k]$. Independence also gives $M_{X+Y}=M_X M_Y$ where finite. A [[student|Student t]] variable has a CF but its MGF diverges for every nonzero real argument.""")],
 proof="Prove uniform continuity",steps=[
 ("Factor the difference",r"""Let $h$ be a small change in frequency. [[continuous|Uniform continuity]] asks whether the resulting change in the CF is small for every starting $t$ at once. Subtract the averages, then use $e^{i(t+h)X}=e^{itX}e^{ihX}$.
$$\varphi_X(t+h)-\varphi_X(t)=\mathbb E[e^{itX}(e^{ihX}-1)].$$"""),
 ("Remove the dependence on t",r"""The distance of an average from zero is at most the average distance. Apply $|\mathbb E Z|\leq\mathbb E|Z|$ to the expression inside the expectation and use $|e^{itX}|=1$. The [[sup|supremum]] takes the worst case over $t$.
$$\sup_t|\varphi_X(t+h)-\varphi_X(t)|\leq\mathbb E|e^{ihX}-1|.$$"""),
 ("Apply dominated convergence",r"""The integrand tends to zero for each value of $X$ as $h\to0$, and its magnitude is at most 2. [[dct|Dominated convergence]] sends the bound to zero for all $t$ at once. No moment assumption is needed.""")],
 trap=r"""For real $u$, $|e^{iu}-1|\le |u|$. The version $|e^z-1|\le|z|$ fails for general complex $z$. Try $z=1$."""),
dict(intro="For a normalized sum, the characteristic function is evaluated closer and closer to zero. The first two derivatives tell you which terms survive.",
 concept="Read off the moments", rule=r"""The kth [[moment|absolute moment]] averages $|X|^k$. For an integer $k\ge1$, a finite absolute moment lets us take $k$ derivatives of the CF with respect to frequency $t$ inside the expectation. Each derivative of $e^{itX}$ contributes one factor $iX$.
$$\varphi_X^{(k)}(t)=\mathbb E[(iX)^k e^{itX}].$$
At zero the exponential becomes 1. The table assumes the corresponding absolute moment is finite for each derivative. Here $\mu=\mathbb E[X]$ and $i^2=-1$.""",
 momentRows=[
 (r"$\varphi_X(0)=1$", "Total probability"),
 (r"$\varphi_X'(0)=i\mu$", "Mean times the imaginary unit"),
 (r"$\varphi_X''(0)=-\mathbb E[X^2]$", "Negative of the raw second moment"),
 (r"$\varphi_X^{(k)}(0)=i^k\mathbb E[X^k]$", r"The $k$th raw moment times $i^k$")],
 lab="Zoom in near the origin",prompt=r"""A [[sign|fair sign]] $X$ is $-1$ or $1$, each with probability $1/2$. At frequency $u$ these outcomes give opposite imaginary parts. Their average is real.
$$\tfrac12 e^{-iu}+\tfrac12 e^{iu}=\cos u.$$
For a sum of $n$ such draws divided by $\sqrt n$, each draw sees frequency $u=t/\sqrt n$. At $t=3$ and $n=9$, $u=1$. Increase $n$ to see why the [[derivative|Taylor approximation]] $1-u^2/2$ improves.""",
 more=[
 ("Two Taylor expansions",r"""If $\mathbb E|X|^k<\infty$, the expansion about zero is
$$\varphi_X(u)=\sum_{j=0}^k\frac{(iu)^j}{j!}\mathbb E[X^j]+o(u^k).$$
For the weak law use the linear term. For the CLT, center and standardize first, so the linear term vanishes.
$$\varphi_X(u)=1+i\mu u+o(u)$$
$$\varphi_X(u)=1+i\mu u-\tfrac12\mathbb E[X^2]u^2+o(u^2)$$
For mean zero and variance one, the second expression simplifies to $1-u^2/2+o(u^2)$."""),
 ("How much does a derivative guarantee?",r"""The converse depends on parity. A finite derivative of order $k$ at zero guarantees a finite absolute moment of order $k$ when $k$ is even. For odd $k$ you can safely conclude finiteness through order $k-1$. A first derivative alone need not give integrability."""),
 ("Why the remainder matters",r"""For a scale $a_n$ that is eventually nonzero, $b_n=o(a_n)$ means $|b_n/a_n|\to0$. With $b_n=O(a_n)$ the ratio need only stay bounded. For example, $1/n^2=o(1/n)$, while $2/n=O(1/n)$ and has ratio 2.
$$\left[1+z/n+o(1/n)\right]^n\longrightarrow e^z.$$
A term $2/n$ inside the brackets would change the answer to $e^{z+2}$.""")],
 proof="Justify the first derivative",
 warmup=("Start with a coin toss",r"""Let $X$ be [[bernoulli|Bernoulli]] with success probability $p$. A failure gives $X=0$ with probability $1-p$, so the point $e^{itX}$ stays at 1. A success gives $X=1$ with probability $p$, so its point is $e^{it}$. The mean is $0\cdot(1-p)+1\cdot p=p$.
$$\varphi_X(t)=(1-p)+pe^{it}.$$
Differentiate the two terms with respect to $t$. The constant vanishes and the rotating point contributes $ie^{it}$ with weight $p$.
$$\varphi_X'(t)=ipe^{it},\qquad\varphi_X'(0)=ip.$$
So the mean is the initial slope divided by $i$. For a general distribution the average may involve infinitely many terms or an integral. Can we still differentiate inside it?"""),
 steps=[
 ("Start from the definition of a derivative",r"""Fix a real frequency $t$. Change it by a nonzero real amount $h$. The derivative is the limit as $h\to0$ of the change in the CF per unit of frequency.
$$Q_h=\frac{\varphi_X(t+h)-\varphi_X(t)}{h}.$$
Our task is to find that limit using only $\mathbb E|X|<\infty$."""),
 ("Put both terms inside one average",r"""Substitute $\varphi_X(t)=\mathbb E[e^{itX}]$ and use linearity of expectation.
$$Q_h=\mathbb E\!\left[\frac{e^{i(t+h)X}-e^{itX}}h\right].$$
Since $e^{i(t+h)X}=e^{itX}e^{ihX}$, both terms contain $e^{itX}$. Factoring it out of the numerator gives
$$Q_h=\mathbb E\!\left[e^{itX}\frac{e^{ihX}-1}{h}\right].$$
So far we have only rearranged an average at a fixed $h$."""),
 ("Find the limit for one possible observation",r"""Hold $X=x$ fixed. The fraction below is the difference quotient of $s\mapsto e^{isx}$ at $s=0$. The chain rule gives its limit $ix$.
$$e^{itx}\frac{e^{ihx}-1}{h}\longrightarrow ixe^{itx}.$$
This tells us what happens for each $x$. We still need to show that the averages converge too."""),
 ("Control even the largest observations",r"""For a real angle $u$, $|e^{iu}-1|$ is the straight distance between two points on the unit circle. The arc you travel has length $|u|$, so the straight distance is at most $|u|$. Take $u=hX$ and use $|e^{itX}|=1$.
$$\left|e^{itX}\frac{e^{ihX}-1}{h}\right|\le\frac{|hX|}{|h|}=|X|.$$
The same bound works for every $h\ne0$. This is exactly where we need $\mathbb E|X|<\infty$."""),
 ("Take the limit inside the expectation",r"""We have a limit for each observation and one integrable bound. [[dct|Dominated convergence]] now allows us to average those limits.
$$\varphi_X'(t)=\lim_{h\to0}Q_h=i\mathbb E[Xe^{itX}].$$
At $t=0$ every exponential is 1. We recover the mean just as we did for the coin.
$$\varphi_X'(0)=i\mathbb E[X]=i\mu.$$"""),
 ("Turn the slope into a local approximation",r"""The CF starts at 1 with slope $i\mu$. Call the error in its linear approximation $r(u)$. By the definition of the derivative,
$$\frac{r(u)}u=\frac{\varphi_X(u)-1}u-i\mu\longrightarrow0.$$
That is what $r(u)=o(u)$ means. We have proved
$$\varphi_X(u)=1+i\mu u+o(u).$$"""),
 ("Use the result for a sample mean",r"""For [[iid|independent, identically distributed]] copies $X_1,\ldots,X_n$ of $X$, let $\bar X_n=(X_1+\cdots+X_n)/n$. Each observation is divided by $n$, so its frequency is $t/n$. Independence multiplies the $n$ factors.
$$\varphi_{\bar X_n}(t)=[\varphi_X(t/n)]^n.$$
For fixed $t$, $n\,r(t/n)\to0$. The error vanishes even after combining all $n$ contributions, while the linear term survives.
$$[1+i\mu t/n+o(1/n)]^n\longrightarrow e^{i\mu t}.$$
This is the CF of the constant $\mu$. [[levy|Lévy’s theorem]] from {{levy}} gives convergence in distribution. Since the limit is constant, we also have convergence in probability. That is the [[wlln|weak law]] in {{weak-law}}. In {{clt}}, centering removes the linear term, so the second derivative determines the limit instead.""")],
 trap=r"""The second derivative contains the raw second moment $\mathbb E[X^2]=\sigma^2+\mu^2$. You may replace it by the variance only after centering."""),
dict(intro="A sequence of characteristic functions can converge at every frequency and still fail to describe a probability law. The decisive check is continuity of the limit at zero.",
 concept="Two ways to show convergence in law",rule=r"""Here $X_n$ is the nth variable in a sequence and $X$ is a proposed limit. For any variable $Y$, the [[cdf|CDF]] $F_Y(x)=\mathbb P(Y\le x)$ measures probability up to a cutoff $x$. We say $X_n$ [[weak|converges in distribution]] to $X$, written $X_n\xrightarrow{d}X$, when $F_{X_n}(x)\to F_X(x)$ at every continuity point of $F_X$. Lévy’s continuity theorem gives an equivalent test for a specified target.
$$X_n\xrightarrow{d}X\iff \varphi_{X_n}(t)\to\varphi_X(t)\quad\forall t\in\mathbb R.$$
If all you know is a pointwise limit $\varphi$, verify that it is continuous at zero. Then it is a CF, and the laws converge to the law it identifies.""",
 lab="One sequence converges, the other escapes",prompt=r"""A [[normal|normal variable]] with mean zero and variance $v$ has CF $e^{-vt^2/2}$. The switch chooses $v=n$ or $v=1/n$. At $t=0$ both give 1. At $t=1$ and $n=4$, compare $e^{-2}$ with $e^{-1/8}$. Move $n$ to see which limit stays continuous at zero.""",
 more=[
 ("A CDF can fail at a jump",r"""Let $X_n=1/n$ and $X=0$ be constants. For every fixed $x<0$ both CDFs equal zero. For fixed $x>0$ both eventually equal one. At $x=0$ the CDFs disagree for every $n$, since $F_{X_n}(0)=0$ and $F_X(0)=1$. This is allowed because the limit jumps at zero."""),
 ("Why the forward direction works",r"""If the laws converge, why must the circle averages from {{characteristic-functions}} follow them? Check the two coordinates separately. Convergence in distribution gives convergence of expectations against bounded continuous test functions. For fixed $t$, apply this to $\cos(tx)$ and $\sin(tx)$ and combine their limits. There is no requirement that the $X_n$ be independent.""")],
 proof="Find a pointwise limit that fails",steps=[
 ("Write down the CF",r"""Take $X_n\sim N(0,n)$ with variance $n$. The normal formula gives $\varphi_{X_n}(t)=e^{-nt^2/2}$."""),
 ("Split zero from nonzero frequencies",r"""At $t=0$, the value is always 1. For every fixed $t\ne0$, the exponent tends to $-\infty$. The pointwise limit is the [[indicator|indicator]] $\mathbf 1_{\{t=0\}}$, equal to 1 only at zero."""),
 ("Rule out a limiting law",r"""The limit jumps at zero. Every characteristic function is continuous there. If a weak limit existed, Lévy’s theorem would identify this discontinuous function as its CF, a contradiction.""")],
 trap=r"""For CDFs, inspect continuity points of the limiting CDF. For CFs, check convergence at every real $t$. The continuity condition at zero concerns the limiting CF."""),
dict(intro="The average of independent observations with a common integrable law concentrates around the population mean. The characteristic function proof still works with infinite variance.",
 concept="What the weak law promises",rule=r"""The weak law of large numbers (WLLN) concerns the average of $n$ draws. Write [[iid|i.i.d.]] for independent and identically distributed. Each draw has the same law, and learning the other draws gives no information about this one. Assume $\mathbb E|X_1|<\infty$ and let $\mu=\mathbb E[X_1]$ be the population mean. The [[sample|sample mean]] satisfies
$$\bar X_n=\frac1n\sum_{j=1}^n X_j\xrightarrow{P}\mu.$$
This means $\mathbb P(|\bar X_n-\mu|>\varepsilon)\to0$ for every fixed $\varepsilon>0$.""",
 lab="How often does the mean miss?",prompt=r"""Code a fair toss as a [[bernoulli|Bernoulli]] draw with $p=1/2$. Heads gives 1 and tails gives 0, so the sum counts heads and the mean is their fraction. For heads, tails, heads, the running means are $1,1/2,2/3$. The lines show five runs from 500 independent experiments. The shaded band is the interval within $\varepsilon$ of 0.5. Increase $n$ and check how many of all 500 final means fall outside.""",
 more=[
 ("Why inspect the CF near zero?",r"""Lévy requires every fixed $t$, but the argument of each factor is $t/n$. As $n$ grows, that argument approaches zero for any fixed frequency. The linear Taylor expansion is enough because there are $n$ factors."""),
 ("Constant limits are special",r"""{{levy}} gives convergence in law. To finish the weak law we need a small probability of being far from the mean. A constant target lets us bridge the gap that appears in {{probability-law}}. If $W_n\xrightarrow{d}c$ for a constant $c$, evaluate the CDFs at $c-\varepsilon$ and $c+\varepsilon$. Both are continuity points of the limiting CDF.
$$\mathbb P(|W_n-c|>\varepsilon)\le F_n(c-\varepsilon)+1-F_n(c+\varepsilon)\to0.$$
This is the step that upgrades convergence in distribution to convergence in probability."""),
 ("A shorter proof when variance is finite",r"""With the extra moment used in {{clt}}, we can prove the weak law by bounding the chance of an error directly. If $\operatorname{Var}(X_1)=\sigma^2<\infty$, independence gives $\operatorname{Var}(\bar X_n)=\sigma^2/n$. Chebyshev’s inequality bounds the probability of missing by $\sigma^2/(n\varepsilon^2)$. Infinite variance makes this particular bound useless.""")],
 proof="Prove the WLLN by characteristic functions",steps=[
 ("Separate the factors",r"""Fix a real $t$. Linearity of the exponent and independence give
$$\varphi_{\bar X_n}(t)=\prod_{j=1}^n\varphi_{X_j}(t/n).$$
Identical laws make this $[\varphi_{X_1}(t/n)]^n$."""),
 ("Expand at zero",r"""The finite first absolute moment yields $\varphi_{X_1}(u)=1+i\mu u+o(u)$. Substitute $u=t/n$.
$$\varphi_{\bar X_n}(t)=\left[1+\frac{i\mu t}{n}+o(1/n)\right]^n.$$"""),
 ("Account for all n remainders",r"""Write the remainder as $r_n$ with $nr_n\to0$. The power is $[1+(i\mu t+nr_n)/n]^n$, which tends to $e^{i\mu t}$."""),
 ("Recognize the law",r"""The limiting function $e^{i\mu t}$ is the CF of a constant equal to $\mu$. By Lévy’s theorem $\bar X_n\xrightarrow{d}\mu$."""),
 ("Upgrade to convergence in probability",r"""For every $\varepsilon>0$, both $\mu-\varepsilon$ and $\mu+\varepsilon$ are continuity points of the limiting CDF. Write $F_n$ for the CDF of $\bar X_n$. Then
$$\mathbb P(|\bar X_n-\mu|>\varepsilon)\le F_n(\mu-\varepsilon)+1-F_n(\mu+\varepsilon)\to0.$$
This proves $\bar X_n\xrightarrow{P}\mu$ for any integrable i.i.d. population.""")],
 trap=r"""A single running mean can move farther away on the next toss. The WLLN concerns the probability of a fixed-size error at sample size $n$. It does not require monotone improvement."""),
dict(intro="The observations are independent, but every squared residual contains the same sample mean. Rewriting the estimator around the population mean restores an i.i.d. average.",
 concept="Separate the average from the error", rule=r"""Let $X_j$ be [[iid|i.i.d.]] observations with finite second moment. The population [[variance|variance]] $\sigma^2$ is the average squared distance to the true mean $\mu$. Estimate it by averaging the squared residuals $X_j-\bar X_n$ around the observed mean. The hat on $\widehat\sigma_n^2$ marks the estimate. Using divisor $n$ gives
$$\widehat\sigma_n^2=\frac1n\sum_{j=1}^n(X_j-\bar X_n)^2$$
$$=\frac1n\sum_{j=1}^n(X_j-\mu)^2-(\bar X_n-\mu)^2.$$
The first term is an average of i.i.d. variables. The second is the cost of estimating the center.""",
 lab="Change the center of the residuals",prompt=r"""For data 1 and 3 with population mean 0, the observed mean is 2. The average squared distance to 0 is $(1+9)/2=5$. Around 2 it is $(1+1)/2=1$. The drop is $2^2=4$. Now switch centers on a simulated [[normal|standard normal]] sample, whose population mean is 0 and variance is 1.""",
 more=[
 ("A useful estimator pattern",r"""Can we reuse {{weak-law}} for an estimator that is only approximately an average? Separate out a vanishing error, as in {{slutsky}}. Suppose $\widehat\theta_n=n^{-1}\sum_{j=1}^n g(X_j)+R_n$ for a fixed measurable $g$. If $\mathbb E|g(X_1)|<\infty$, $\mathbb E g(X_1)=\theta$ and $R_n\xrightarrow{P}0$, then $\widehat\theta_n\xrightarrow{P}\theta$. The remainder can depend on the data."""),
 ("Connect to the influence function notation",r"""The [[influence|influence function]] measures one observation’s contribution to the centered error. For variance, the centered form uses $\mathrm{IF}(x)=(x-\mu)^2-\sigma^2$. Then
$$\widehat\sigma_n^2-\sigma^2=\frac1n\sum_j\mathrm{IF}(X_j)-(\bar X_n-\mu)^2.$$
Here $\mathbb E[\mathrm{IF}(X_1)]=0$. The parameter belongs on the left when the summand is centered. A useful small remainder must be established for the estimator in question.""")],
 proof="Prove consistency of the sample variance",steps=[
 ("Expand the square exactly",r"""Put $d=\bar X_n-\mu$. The residual is $(X_j-\mu)-d$. Average its square over $j$. The cross term is $-2d(\bar X_n-\mu)=-2d^2$, and adding $d^2$ leaves $-d^2$."""),
 ("Apply the weak law",r"""Define $Y_j=(X_j-\mu)^2$. These are i.i.d. because the same measurable function acts on each observation separately. Their common mean is $\sigma^2<\infty$, so $\bar Y_n\xrightarrow{P}\sigma^2$."""),
 ("Control the remainder",r"""The WLLN gives $\bar X_n\xrightarrow{P}\mu$. Continuity of $x\mapsto(x-\mu)^2$ implies $(\bar X_n-\mu)^2\xrightarrow{P}0$."""),
 ("Combine the terms",r"""By Slutsky’s theorem $\widehat\sigma_n^2\xrightarrow{P}\sigma^2-0=\sigma^2$. The same conclusion holds with denominator $n-1$ since $n/(n-1)\to1$.""")],
 trap=r"""The WLLN needs only $\mathbb E|Y_1|<\infty$. Requiring $Y_1$ to have finite variance would introduce an unnecessary fourth moment condition on $X_1$."""),
dict(intro="How can the sample mean approach a constant and still look normal? Magnifying the error by the square root of the sample size reveals the fluctuations that survive.",
 concept="Center and scale the error",rule=r"""For $n$ [[iid|i.i.d.]] observations with mean $\mu$ and finite positive variance $\sigma^2$, let $\bar X_n$ be their sample mean. Subtract $\mu$ to measure its error. Divide by the [[root|standard error]] $\sigma/\sqrt n$ to measure that error in units of its usual spread. The central limit theorem (CLT) gives
$$Z_n=\frac{\sqrt n(\bar X_n-\mu)}{\sigma}\xrightarrow{d}N(0,1).$$
The arrow means [[weak|convergence in distribution]]. $N(0,1)$ is the standard normal law with mean zero and variance one. The unscaled mean approaches $\mu$. Its standard deviation is $\sigma/\sqrt n$, so dividing the error by that quantity keeps its variance at one.""",
 lab="Make a normal curve from skewed data",prompt=r"""Each draw is a nonnegative waiting time from the rate-one [[exponential|exponential distribution]]. Its mean and variance are both 1, and $\mathbb P(X>x)=e^{-x}$ for $x\ge0$. Each of 4,000 samples contributes one mean. At $n=4$, a mean of 1.5 becomes the standardized error $2(1.5-1)=1$. Switch views to see how the bars change. A bar’s area gives its sample fraction.""",
 more=[
 ("Why a square root?",r"""In {{weak-law}}, dividing the sum by $n$ makes the fluctuations disappear. To see them we need a scale that keeps their variance fixed. With $Y_j=(X_j-\mu)/\sigma$, the mean of $Y_j$ is zero and its variance is one. The variance of the sum is $n$. Dividing by $\sqrt n$ gives variance one. The same scale makes the quadratic Taylor term of size $1/n$, just large enough to survive the $n$th power."""),
 ("What can be approximated?",r"""For large $n$, the CLT suggests $\bar X_n$ is approximately $N(\mu,\sigma^2/n)$. For normal observations this formula is exact for every $n$. With a skewed population, the finite-sample distribution can still have a visible tail.""")],
 proof="Derive the normal limit",steps=[
 ("Work with standardized observations",r"""Set $Y_j=(X_j-\mu)/\sigma$. Then $Z_n=n^{-1/2}\sum_jY_j$. Independence and identical laws give
$$\varphi_{Z_n}(t)=\big[\varphi_Y(t/\sqrt n)\big]^n.$$"""),
 ("Use the quadratic term",r"""The linear term vanishes because $\mathbb E Y_j=0$. Since $\mathbb E Y_j^2=1$,
$$\varphi_Y(u)=1-u^2/2+o(u^2).$$"""),
 ("Take the nth power",r"""For fixed $t$ substitute $u=t/\sqrt n$ and use $n\,o(1/n)\to0$.
$$\varphi_{Z_n}(t)=\left[1-\frac{t^2}{2n}+o(1/n)\right]^n\to e^{-t^2/2}.$$"""),
 ("Apply Lévy’s theorem",r"""The limit is the standard normal CF for every real $t$. Therefore $Z_n\xrightarrow{d}N(0,1)$.""")],
 trap=r"""The limit of $\bar X_n$ is a point mass. A fixed nondegenerate normal law appears after centering and scaling. Existence of the MGF near zero is unnecessary.""")
]
# Within each group the correct answer is stored first, then shuffled on display.
checks=[
[
(r"Why does the CF exist even when $X$ has no finite mean?",[r"$|e^{itX}|=1$ for real $t$",r"$e^{itX}$ is always real",r"Every $X$ has a density"],r"The integrand has constant modulus one. Both its real and imaginary parts are bounded and integrable."),
(r"For $Y=3-2X$, what is $\varphi_Y(t)$?",[r"$e^{3it}\varphi_X(-2t)$",r"$3-2\varphi_X(t)$",r"$e^{-2it}\varphi_X(3t)$"],r"Factor $e^{it(3-2X)}$ into $e^{3it}$ times $e^{-2itX}$. The constant shifts the phase, while the multiplier changes the frequency."),
(r"Which assumption justifies factoring $\mathbb E[e^{itX}e^{itY}]$ into two expectations for every $t$?",["Independence","Equal marginal distributions","Zero covariance alone"],"Measurable functions of independent variables are independent. Zero covariance controls a particular product of the original variables, not all such transformations.")],
[
(r"If $\mathbb EX=3$ and $\operatorname{Var}(X)=4$, what is $\varphi_X''(0)$?",["−13","−4","13"],r"$\mathbb E[X^2]=4+3^2=13$. Differentiating twice contributes $i^2=-1$."),
(r"Which sequence is $o(1/n)$?",[r"$1/n^2$",r"$2/n$",r"$1/\sqrt n$"],r"Multiply each choice by $n$. Only $1/n^2$ gives a ratio that tends to zero."),
(r"If $\varphi_X^{(3)}(0)$ exists, which absolute moment does this guarantee among these choices?",["Second","Third","Fourth"],"The largest even order up to three is two. Existence of the odd derivative alone does not guarantee the matching absolute moment.")],
[
(r"If CFs converge pointwise to a function $f$ for every real frequency, what additional check guarantees a weak limit?",["Continuity of f at zero","The value f(0) = 1","Differentiability of every term at zero"],r"Pointwise convergence already gives $f(0)=1$. Continuity of the limit at zero is the extra hypothesis in Lévy’s theorem."),
(r"For $X_n=1/n$, why is $F_{X_n}(0)=0$ compatible with $X_n\xrightarrow{d}0$?",["The limiting CDF jumps at zero.","Every CDF is continuous at zero.","The CDFs must agree only at zero."],"The definition tests all continuity points of the limiting CDF. To the left of zero the CDFs vanish, and to the right they eventually equal one."),
(r"Let $X_n\sim N(0,n)$ with variance $n$. Which CF limit do you get?",[r"$\mathbf1_{\{t=0\}}$",r"$0$ everywhere",r"$e^{-t^2/2}$"],r"At $t=0$ all CFs equal one. For fixed nonzero $t$, $e^{-nt^2/2}\to0$. This discontinuous limit cannot be a CF.")],
[
(r"The $X_j$ are i.i.d. with finite absolute mean and infinite variance. Which argument proves the WLLN directly?",["A first-order CF expansion","Chebyshev applied directly to the untruncated mean","A second-order expansion using finite variance"],r"The first absolute moment gives $1+i\mu t+o(t)$. A variance bound for the untruncated mean would be infinite."),
(r"Which CF describes an i.i.d. sample mean?",[r"$[\varphi_X(t/n)]^n$",r"$\varphi_X(t)^n/n$",r"$[\varphi_X(t/\sqrt n)]^n$"],"Each observation is divided by n before the sum is taken. Independence multiplies the n common factors."),
(r"Why does $\bar X_n\xrightarrow{d}\mu$ imply $\bar X_n\xrightarrow{P}\mu$ in the WLLN?",["The limiting law is a point mass.","Convergence in law always implies convergence in probability.","The sample mean must have finite variance."],r"The CDFs at $\mu-\varepsilon$ and $\mu+\varepsilon$ bound the error probability by a quantity tending to zero.")],
[
(r"Why avoid applying the i.i.d. WLLN directly to $(X_i-\bar X_n)^2$?",["Every term shares the random sample mean.","Squaring always destroys integrability.","The squared residuals have different laws in an i.i.d. sample."],"The common sample mean generally makes the terms dependent. Squared distances to the fixed population mean preserve independence."),
(r"For an i.i.d. sample, what moment assumption suffices to prove consistency of the sample variance by the WLLN?",[r"$\mathbb E[X^2]<\infty$",r"$\mathbb E|X|<\infty$ alone","No moments at all"],r"The transformed variable $(X-\mu)^2$ needs a finite mean. That mean is the population variance."),
(r"Which correction transforms the average squared distance from $\mu$ into that from $\bar X_n$?",[r"$-(\bar X_n-\mu)^2$",r"$+(\bar X_n-\mu)^2$",r"$-2(\bar X_n-\mu)^2$"],"Expanding gives a cross term of minus twice the squared error and a positive squared error. Combining them leaves one negative squared error.")],
[
(r"For i.i.d. observations with finite positive variance, which quantity tends in distribution to a standard normal?",[r"$\sqrt n(\bar X_n-\mu)/\sigma$",r"$\bar X_n$",r"$(\bar X_n-\mu)/\sigma$"],r"The standard deviation of the mean is $\sigma/\sqrt n$. Dividing the centered mean by it keeps the variance at one."),
(r"Why does the linear term of the CF of $Y=(X-\mu)/\sigma$ vanish?",["The mean of Y is zero.","The variance of Y is one.","Y must be symmetric."],r"The coefficient is $i\mathbb E[Y]$. Centering sets it to zero even for an asymmetric distribution."),
(r"What is the limit of $[1-t^2/(2n)+o(1/n)]^n$ for fixed $t$?",[r"$e^{-t^2/2}$",r"$e^{t^2/2}$",r"$1$"],r"Apply the exponential limit with $z=-t^2/2$. The negative sign comes from $i^2$.")]
]
recalls=[
(3,"Prove the weak law without using variance.",r"Assume i.i.d. observations with $\mathbb E|X_1|<\infty$. Find the CF of the sample mean and finish the argument in probability.","Which argument goes into each of the n factors?",None),
(4,"Derive consistency of sample variance.",r"Starting with $n^{-1}\sum_j(X_j-\bar X_n)^2$, explain why the squared residuals pose a problem. Derive an exact decomposition and state the weakest moment used in this proof.",r"Subtract and add the population mean before you square.",None),
(2,"Disprove convergence in distribution.",r"Take $X_n\sim N(0,n)$ with variance $n$. Show that its CF has a pointwise limit but the laws do not converge on the real line.","Compare zero with one fixed nonzero frequency.",None),
(0,"Prove uniform continuity of any CF.",r"Prove uniform continuity on $\mathbb R$ without assuming any moments.",r"Factor out $e^{itX}$, take absolute values and look for a constant bound.",None),
(5,"Prove the i.i.d. CLT with CFs.",r"Assume $0<\operatorname{Var}(X_1)<\infty$. Find a normalization that has a nondegenerate limit and identify its distribution.",r"Standardize the summands. Which Taylor term survives?",None),
(1,"Compare two normalizations.",r"Let $X_j$ independently take $\pm1$ with equal probability. Prove the distributional limits of $\sum_j X_j/n$ and $\sum_j X_j/\sqrt n$ directly from the CF.",r"The CF is the average of two complex conjugates.",r"""The common CF is $(e^{it}+e^{-it})/2=\cos t$. Use $\cos u=1-u^2/2+o(u^2)$.
$$[\cos(t/n)]^n\to1$$
$$[\cos(t/\sqrt n)]^n\to e^{-t^2/2}$$
In the first case the total quadratic contribution is order $1/n$. In the second it survives. Lévy gives a constant zero and a standard normal respectively.""",None,practice_contexts['normalizations']),
(0,"Find the missing MGF hypothesis.",r"Suppose $Y\ge1$ and $\mathbb P(Y>y)=1/y$ for $y\ge1$. Put $X=-Y$. Show that all positive MGF arguments give finite values even though the first absolute moment is infinite.",r"Bound $e^{tX}$ for positive $t$ and use the tail integral for $Y$.",r"""For $t>0$, $e^{tX}=e^{-tY}\le1$. Yet $\mathbb E|X|=1+\int_1^\infty y^{-1}\,dy=\infty$. A positive argument controls only the right tail. Finiteness on an open interval around zero controls both tails.""",None,practice_contexts['one-sided-mgf']),
(4,"Prove the tower property from the definition.",r"Let $Y$ be integrable, so $Y\in L^1$. The [[sigmafield|σ-algebras]] $\mathcal G$ and $\mathcal H$ represent available information. [[conditional|Conditioning]] on $\mathcal G$ means averaging using only that information. If $\mathcal G\subseteq\mathcal H$, prove $\mathbb E[\mathbb E(Y\mid\mathcal H)\mid\mathcal G]=\mathbb E(Y\mid\mathcal G)$ almost surely.",r"Test the defining identity against any event in the smaller σ-algebra.",r"""Let $U=\mathbb E[Y\mid\mathcal H]$ and $V=\mathbb E[Y\mid\mathcal G]$. For every $A\in\mathcal G$, we also have $A\in\mathcal H$. Hence
$$\mathbb E[U\mathbf1_A]=\mathbb E[Y\mathbf1_A]=\mathbb E[V\mathbf1_A].$$
Since $V$ is integrable and $\mathcal G$-measurable, it satisfies the defining conditions for $\mathbb E[U\mid\mathcal G]$. Uniqueness gives equality almost surely.""","conditional",practice_contexts['tower'])]
# Convert the curated TeX expressions into self-contained native MathML.
from continuation import extend
from corrections import corrections
from definitions import terms, guides
extend(notes,checks,recalls)
numbers={key:i for i,key in enumerate(guides,1)}
assert set(contexts)==set(starts)==set(guides) and len(guides)==len(notes)
for key,note in zip(guides,notes):
 assert note.get('key',key)==key
 note['context']=contexts[key]
 note['start']=starts[key]
data=[notes,checks,recalls,corrections,terms,guides,paper]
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
Path('dist/content.js').write_text(Path('topics.js').read_text()+'\nconst [notes,checks,recalls,corrections,terms,guides,paper]='+json.dumps(compiled,ensure_ascii=False,indent=1)+';\n')
print(len(all_m),'expressions')
