"""Lecture continuation. Each quiz row gives its correct choice first."""
def extend(notes,checks,recalls):
    notes[5]['more'].append(('The version with units',r"""Multiplying the standardized limit by $\sigma$ gives the form in photos 12–13.
$$\sqrt n(\bar X_n-\mu)\xrightarrow{d}N(0,\sigma^2).$$
Its CF limit is $e^{-\sigma^2t^2/2}$. At zero variance every observation equals the mean almost surely. The centered sum is then zero and standardization is undefined. A third moment enters a bound on accuracy, not this limit."""))
    def lesson(key,body):
        intro,concept,lab,more,proof,trap,quiz,recall=body.strip().split('\n---\n')
        pairs=lambda s:[tuple(row.split(' :: ',1)) for row in s.splitlines()]
        concept,rule=concept.split('\n',1)
        lab,prompt=lab.split('\n',1)
        proof,steps=proof.split('\n',1)
        notes.append(dict(key=key,intro=intro,concept=concept,rule=rule,lab=lab,prompt=prompt,
                          more=pairs(more),proof=proof,steps=pairs(steps),trap=trap))
        checks.append([(q,[yes,a,b],why) for q,yes,a,b,why in (s.split(' :: ') for s in quiz.splitlines())])
        title,task,hint=recall.split('\n')
        recalls.append((len(notes)-1,title,task,hint,None))

    lesson('rates',r"""
A law of large numbers says the error vanishes. How much can you magnify that error before it becomes visible again? The answer depends on the moment you can afford.
---
Between the weak law and the CLT
Take $n$ [[iid|i.i.d.]] draws with mean $\mu$. Choose $1\le r<2$ with finite [[moment|absolute moment]] $\mathbb E|X_1|^r$. Here $S_n=\sum_{j=1}^n(X_j-\mu)$ is the sum of the centered draws. Since $S_n=n(\bar X_n-\mu)$, dividing by $n^{1/r}$ gives
$$\frac{S_n}{n^{1/r}}=n^{1-1/r}(\bar X_n-\mu)\xrightarrow{P}0.$$
In [[op|little-o notation]], $\bar X_n-\mu=o_p(n^{1/r-1})$ says the error divided by this scale vanishes in probability. The endpoint $r=1$ gives the WLLN. At $r=2$ with finite positive variance, the CLT gives a nondegenerate limit instead.
---
Find the critical scale
Each [[sign|fair sign]] is $+1$ or $-1$ with equal chance. It has mean 0 and variance 1. Independence makes the sum’s variance $n$, so its standard deviation is $\sqrt n$. After division by $n^{1/r}$ the spread is $n^{1/2-1/r}$. At $n=100$ and $r=1$ this is $0.1$. Move $r$ towards 2 to compare with the CLT spread of 1.
---
A fractional remainder :: We want the linear approximation in {{moments}} to give a rate even without a second moment. First check that centering preserves the available moment. With $U=X_1-\mu$, the inequality $|U|^r\le 2^{r-1}(|X_1|^r+|\mu|^r)$ gives integrability of $|U|^r$. A fractional moment controls the remainder even though there is no fractional derivative in this argument.
What the rate leaves open :: This proves convergence in probability. The stronger [[mz|Marcinkiewicz–Zygmund law]] gives the almost sure conclusion under these i.i.d. assumptions. The CF calculation alone establishes only the weaker result.
Other normalizations on photo 18 :: A finite fractional moment alone does not identify a stable limit. A non-Gaussian [[stable|stable limit]] requires suitable tail and normalization hypotheses. The [[walk|unit-root example]] concerns dependence. In a driftless random walk started at zero with standard normal innovations, the no-intercept least-squares slope has $n(\hat\rho-1)$ converging in law to $(W(1)^2-1)/(2\int_0^1 W(t)^2\,dt)$ for standard Brownian motion $W$. This is a separate model.
---
Derive the fractional rate by CFs
Bound the exponential remainder :: Center one draw as $U=X_1-\mu$ and write $S_n=\sum_{j=1}^n(X_j-\mu)$. Put $R(v)=e^{iv}-1-iv$. Integrating $i(e^{is}-1)$ gives $|R(v)|\le v^2/2$. For $|v|>1$, $|R(v)|\le 2+|v|\le 3|v|^r$. Thus $|R(v)|\le 3|v|^r$ everywhere.
Use the strict inequality :: For fixed $U$, $R(tU)/|t|^r\to0$ as $t\to0$ since $2-r>0$. The integrable bound $3|U|^r$ gives $\mathbb E R(tU)=o(|t|^r)$ by dominated convergence.
Center before taking powers :: Since $\mathbb E U=0$, $\varphi_U(t)=1+o(|t|^r)$. At every fixed $t$, independence gives $$\varphi_{S_n/n^{1/r}}(t)=[\varphi_U(t/n^{1/r})]^n=[1+o(1/n)]^n\to1.$$
Identify the limit :: The constant CF 1 is the law concentrated at zero. Lévy gives convergence in law, and a constant limit upgrades it to convergence in probability.
---
For $r=2$ the quadratic remainder generally survives. For $r<2$ the rate can be slow when $r$ is close to one.
---
At $r=3/2$, what multiplies the mean error? :: $n^{1/3}$ :: $n^{2/3}$ :: $\sqrt n$ :: The exponent is $1-1/r=1/3$.
Why is the linear term absent? :: The summands were centered. :: The variance is zero. :: The distribution is symmetric. :: The derivative at zero equals $i\mathbb E U=0$.
What does this CF proof establish for $1\le r<2$? :: Convergence in probability to zero :: Almost sure convergence by Lévy alone :: A nondegenerate stable limit :: The CF limit identifies a constant. Pathwise convergence requires a separate argument.
---
Recover the fractional-moment rate.
For i.i.d. integrable observations with a finite absolute moment of order $1\le r<2$, prove $n^{1-1/r}(\bar X_n-\mu)\to0$ in probability without assuming a variance.
Bound the centered exponential remainder separately inside and outside the unit interval.
""")

    lesson('stochastic-order',r"""
A normal random variable is unbounded, yet one large interval captures almost all its mass. Boundedness in probability asks for an interval that works for the entire late part of a sequence.
---
Two different quantifiers
Let $X_n$ be a random quantity at size $n$. Choose a positive, nonrandom scale $a_n$ and take the ratio $Z_n=X_n/a_n$. Then $X_n=o_p(a_n)$ means $\mathbb P(|Z_n|>\varepsilon)\to0$ for every $\varepsilon>0$. In contrast, $X_n=O_p(a_n)$ means that for every $\eta>0$ there exist $M<\infty$ and $N$ such that
$$\mathbb P(|Z_n|>M)<\eta\quad(n\ge N).$$
With deterministic sequences these reduce to little-o and big-O. A fixed threshold tests vanishing. An adjustable threshold tests tightness.
---
How wide must the band be?
A [[uniform|uniform draw]] gives equal probability to intervals of equal length within its range. Compare a fixed range $[-1,1]$ with $[-1/\sqrt n,1/\sqrt n]$. The chance of landing outside $[-M,M]$ equals the fraction of length outside. At $n=16$ and $M=0.2$, the fixed range leaves 80% outside while the smaller one leaves 20%.
---
Read a rate from the CLT :: To distinguish a typical fluctuation from a negligible one, ask what remains after the scaling in {{clt}}. If $\sqrt n(\bar X_n-\mu)$ converges to a nondegenerate normal law, then $\bar X_n-\mu=O_p(n^{-1/2})$. It cannot be $o_p(n^{-1/2})$ since that would force a degenerate limit. A bounded sequence in probability times a vanishing deterministic sequence is $o_p(1)$.
The product rule :: Will multiplying a small error by a random statistic spoil the approximation? This is the step needed to replace a coefficient in {{slutsky}}. If $U_n=o_p(1)$ and $V_n=O_p(1)$, fix $\varepsilon,\eta>0$. Choose $M>0$ so $\mathbb P(|V_n|>M)<\eta/2$ eventually. Then $$\mathbb P(|U_nV_n|>\varepsilon)\le\mathbb P(|V_n|>M)+\mathbb P(|U_n|>\varepsilon/M).$$ The second term is eventually below $\eta/2$. No independence was used.
---
Prove weak convergence implies tightness
Choose the tail budget :: [[tight|Tightness]] means a sufficiently wide fixed interval captures as much probability as requested, uniformly over the sequence. Suppose $Z_n\xrightarrow{d}Z$ with $Z$ real. For $\eta>0$, choose $M>0$ large enough that $F_Z(-M)+1-F_Z(M)<\eta/2$.
Avoid atoms :: Choose both $-M$ and $M$ to be continuity points of $F_Z$. This is possible because the set of jumps is countable and enlarging $M$ only improves the bound.
Pass to a fixed threshold :: Use the two CDF tails. $$\mathbb P(|Z_n|>M)\le F_n(-M)+1-F_n(M).$$ The right side converges to a number below $\eta/2$. It is eventually below $\eta$. This proves $O_p(1)$. To cover every index, enlarge $M$ once more to control the finitely many earlier distributions. Each has vanishing tails.
---
A single deterministic bound holding almost surely is stronger than $O_p(1)$. The cutoff may depend on the tail budget, but must work for all sufficiently large indices.
---
Which implies the other? :: $o_p(1)$ implies $O_p(1)$ :: $O_p(1)$ implies $o_p(1)$ :: They are equivalent. :: A vanishing sequence has small tail probability even at cutoff 1.
Let $Z_n=Z$ with $Z$ standard normal. Which is true? :: Tight but not vanishing :: Vanishing in probability :: Bounded by 10 almost surely :: The fixed law has nonzero tails at every finite cutoff.
If $U_n=o_p(1)$ and $V_n=O_p(1)$, what follows? :: $U_nV_n=o_p(1)$ :: $V_n=o_p(1)$ :: Independence is required. :: Split the product event at a large fixed cutoff for the tight factor.
---
Turn a weak limit into a tail bound.
Prove that convergence in distribution to a real random variable implies $O_p(1)$. Address possible atoms.
Choose a large symmetric interval whose two endpoints are continuity points.
""")

    lesson('berry-esseen',r"""
The CLT gives the limiting shape. Berry–Esseen controls the largest vertical discrepancy between the finite-sample CDF and the normal CDF, including near a jump.
---
A uniform error bound
For [[iid|i.i.d.]] draws with mean $\mu$ and finite positive standard deviation $\sigma$, standardize the mean as $Z_n=\sqrt n(\bar X_n-\mu)/\sigma$. Assume the average cubed absolute deviation $\rho=\mathbb E|X_1-\mu|^3$ is finite. Compare the [[cdf|CDF]] of $Z_n$ with the standard normal CDF $\Phi$ at each cutoff $x$. The [[sup|supremum]] takes the largest gap. For a universal constant $C$,
$$D_n=\sup_x|F_{Z_n}(x)-\Phi(x)|\le\frac{C\rho}{\sigma^3\sqrt n}.$$
Rescaling the horizontal cutoff for both distributions by the same positive standard deviation gives the version for the unstandardized error in the notes.
---
Look on both sides of a jump
Each independent [[bernoulli|Bernoulli trial]] gives 1 with chance $p$ and 0 otherwise. The count $K$ of successes has the [[binomial|binomial distribution]] with mean $np$ and variance $np(1-p)$. The plot uses $(K-np)/\sqrt{np(1-p)}$. Each possible count produces a step. The highlighted segment measures the largest gap, including the height just before a jump.
---
Check the units :: For Bernoulli probability $p$, put $q=1-p$. The variance is $pq$ and $\rho=pq(p^2+q^2)$. The moment ratio $(p^2+q^2)/\sqrt{pq}$ grows near the endpoints. A very rare outcome can make a normal approximation poor.
What the theorem supplies :: Use the inequality as the lecture theorem. The following proof shows why its order cannot generally be improved. An interval probability computed as a difference of two CDFs incurs at most $2D_n$ error.
---
Show that the order can be sharp
Use a fair coin :: Let $K\sim\mathrm{Binomial}(2m,1/2)$. Its standardized version has an atom at zero with mass $p_m=\binom{2m}{m}4^{-m}$.
Compare both limits :: At zero the CDF jumps by $p_m$. Any continuous approximating CDF has the same value on both sides in the limit. The triangle inequality forces a supremum error of at least $p_m/2$.
Evaluate the mass :: [[stirling|Stirling’s formula]] gives $p_m\sim1/\sqrt{\pi m}$. Thus $\sqrt{2m}\,D_{2m}$ stays bounded away from zero even though every moment exists.
---
A third absolute moment permits an $O(n^{-1/2})$ upper bound. It does not imply little-o. For a normal population the discrepancy is exactly zero for every sample size.
---
What does the supremum measure? :: Largest absolute CDF gap :: Largest density difference :: Variance of a single sample :: The comparison tests all real cutoffs at once.
What does the usual i.i.d. Berry–Esseen bound need beyond finite positive variance? :: A finite third absolute centered moment :: A finite MGF :: A continuous CDF :: Discrete populations such as Bernoulli are allowed.
A CDF jumps by $a$ at one point. How small can the uniform error against a continuous CDF be? :: At least $a/2$ :: Always zero :: Exactly $a^2$ :: The two one-sided values are distance $a$ apart.
---
Disprove a universal little-o normal approximation.
For an even number of fair coin tosses, use the central atom to show that the uniform CLT error need not be $o(n^{-1/2})$.
Compare a left limit with the value at the jump, then use Stirling’s formula.
""")

    lesson('bootstrap',r"""
In the original experiment the population is unknown. In the bootstrap experiment the observed data are fixed and become the population. Their respective means are $\mu$ and $\bar X_n$.
---
Condition on the observations
In a [[bootstrap|bootstrap]] sample, draw one of the $n$ observed entries at random, put it back, and repeat until you have $n$ independent draws. Given the original data, each draw has the [[empirical|empirical distribution]]. Its CDF at $x$ is the fraction of entries at most $x$. Each [[indicator|indicator]] contributes 1 for a match and 0 otherwise.
$$F_n(x)=\frac1n\sum_{j=1}^n\mathbf1_{\{X_j\le x\}}.$$
A star marks a resampled quantity. $\mathbb P^*$ and $\mathbb E^*$ mean probability and expectation holding the original data fixed. $S_n^2$ is the sample variance. Then $\mathbb E^*X_1^*=\bar X_n$ and $\operatorname{Var}^*(X_1^*)=S_n^2$ with denominator $n$. Use $\sqrt n(\bar X_n^*-\bar X_n)$ to approximate the law of $\sqrt n(\bar X_n-\mu)$.
---
Replace the coin by the data
A fair coin has probability $1/2$ of heads. If 2 of 3 observed entries are heads, a fresh pick from them has probability $2/3$ of heads. In general $k$ heads give $k/n$. The count in $n$ new draws has a [[binomial|binomial law]] with probability $1/2$ for the real coin or $k/n$ for the bootstrap. Each graph subtracts its own expected count and divides by $\sqrt n$. Try all heads.
---
Replacement matters :: There are $n^n$ ordered index samples with replacement, versus $n!$ permutations. Each permutation leaves the mean unchanged. Repeated values can yield fewer distinct data sequences. To estimate a variance estimator’s sampling variance, recompute that estimator on each resample and take the sample variance of the replicates.
Check the claimed refinement :: Can resampling always improve the rate in {{berry-esseen}}? Look for a jump in one distribution that the other misses. For odd $n$ with fair coins, the true centered count lies on half-integers while the bootstrap centered count lies on integers, before division by $\sqrt n$. At a central true jump the bootstrap CDF is continuous. The jump mass is of order $n^{-1/2}$ by Stirling, so the uniform gap cannot be $o_p(n^{-1/2})$. Studentization and further regularity matter for higher-order results.
---
Prove conditional consistency with a third moment
Specify the target :: Assume $\mathbb E|X_1|^3<\infty$ and $\sigma^2>0$. Write $G_n^*$ for the conditional CDF of the centered bootstrap root and $G_n$ for the original root’s CDF.
Control the empirical moments :: The strong law gives $\bar X_n\to\mu$ and $S_n^2\to\sigma^2$ almost surely. Also $\rho_n^*=n^{-1}\sum_j|X_j-\bar X_n|^3$ is eventually bounded almost surely, since $|a-b|^3\le4(|a|^3+|b|^3)$.
Apply Berry–Esseen conditionally :: On each such path $S_n>0$ eventually. The conditional draws are i.i.d., so $$\sup_x|G_n^*(x)-\Phi(x/S_n)|\le\frac{C\rho_n^*}{S_n^3\sqrt n}\to0.$$
Compare with the real experiment :: The normal CDFs with scales $S_n$ converge uniformly to the one with scale $\sigma$. Indeed the scale derivative has magnitude at most $\sup_z |z|\Phi'(z)/s$ at scale $s$, bounded near $\sigma>0$. Apply Berry–Esseen to $G_n$ and the triangle inequality. The uniform gap between $G_n^*$ and $G_n$ tends to zero almost surely.
---
The empirical scale is random. Convergence to the same limit does not specify how fast the two distributions approach each other.
---
What is the conditional mean of one bootstrap draw? :: The observed sample mean :: The unknown population mean :: Always zero :: Each observed index has mass $1/n$.
How many ordered resamples of $n$ indices are possible with replacement? :: $n^n$ :: $n!$ for every $n$ :: Only one :: Each of the $n$ slots allows all $n$ indices.
What happens if the observations are only permuted? :: The mean stays fixed. :: The mean has positive conditional variance. :: The mean equals the population mean. :: Reordering cannot change a sum.
---
Compare the two centered sample means.
Assume i.i.d. data with positive variance and finite third absolute moment. Prove uniform consistency of the conditional bootstrap CDF for the centered root.
Insert two normal CDFs, one with the empirical scale and one with the population scale.
""")

    lesson('probability-law',r"""
Two variables can have identical histograms and be far apart on every outcome. Probability convergence compares paired values on one space. Distributional convergence sees only the marginal laws.
---
Compare the events
On a common probability space, $X_n\xrightarrow{P}X$ means $\mathbb P(|X_n-X|>\varepsilon)\to0$ for every $\varepsilon>0$. This implies [[weak|convergence in distribution]] $X_n\xrightarrow{d}X$, which compares the [[cdf|CDFs]] $F_n(x)=\mathbb P(X_n\le x)$ and $F_X(x)$ at continuity points of the latter. If the target is a constant $c$, both directions hold.
$$\mathbb P(|X_n-c|>\varepsilon)\le F_n(c-\varepsilon)+1-F_n(c+\varepsilon).$$
Under weak convergence to $c$, these cutoffs are continuity points with limiting CDF values 0 and 1.
---
Move a CDF inside the bounds
Let $X$ be [[uniform|uniform]] on $[0,1]$. Inside this interval $\mathbb P(X\le x)=x$ because the interval up to $x$ has length $x$. Use the same draw for $X_n=X+1/n$. Then $X_n\le x$ exactly when $X\le x-1/n$. At $n=4$ the distance is always $0.25$, so every draw misses tolerance $0.2$. Compare the shifted CDF with the dashed tolerance bounds.
---
Reverse the signs :: To disprove the reverse implication for random limits, keep the fair-sign distribution from {{moments}} fixed while moving every outcome. Let $X$ be equally likely to be $-1$ or $1$ and take $Y_n=-X$ for every $n$. Then $Y_n$ has exactly the law of $X$, but $|Y_n-X|=2$ almost surely. Matching laws cannot force closeness on this space.
Why you cannot subtract a CLT limit :: Does the normal limit in {{clt}} mean that the standardized values get close to one random variable on the same path? If so, values at two late times must get close to each other. For a single i.i.d. sequence with finite positive variance write $T_n=\sqrt n(\bar X_n-\mu)/\sigma$. For the next independent block define $T'_n$ in the same way. Then $T_{2n}-T_n=(1/\sqrt2-1)T_n+T'_n/\sqrt2$. Independence factors the CF, so the CLT gives a normal limit of variance $2-\sqrt2>0$. Convergence in probability to any variable would force that difference to vanish.
---
Prove the CDF sandwich
Isolate the bad event :: Fix a continuity point $x$ of $F_X$ and $\varepsilon>0$. Write $B_n=\{|X_n-X|>\varepsilon\}$. Its probability tends to zero.
Upper bound :: On $B_n^c$, $X_n\le x$ implies $X\le x+\varepsilon$. Thus $F_n(x)\le F_X(x+\varepsilon)+\mathbb P(B_n)$.
Lower bound :: On $B_n^c$, $X\le x-\varepsilon$ implies $X_n\le x$. Thus $F_n(x)\ge F_X(x-\varepsilon)-\mathbb P(B_n)$.
Take the limits in order :: First take liminf and limsup in $n$. Both lie in $[F_X(x-\varepsilon),F_X(x+\varepsilon)]$. Now let $\varepsilon\downarrow0$ and use continuity at $x$.
---
The bad event is an absolute difference. For the reverse implication with a point mass, never test the CDF at the jump itself.
---
For $X_n\xrightarrow{d}c$ with $c$ constant, which conclusion follows? :: $X_n\xrightarrow{P}c$ :: Always $L^2$ convergence :: Always almost sure convergence :: At cutoffs on either side of the constant the limiting CDF is continuous.
For a fair sign $X$ and $Y_n=-X$, what is $\mathbb P(|Y_n-X|>1)$? :: 1 :: 0 :: 1/2 :: Both possible outcomes give a distance of 2.
Which CDF points are tested in convergence in law? :: Continuity points of the limit :: Every atom of the limit :: Only the origin :: Values at jumps need not converge.
---
Prove that probability convergence implies weak convergence.
Starting from the probability of an error larger than $\varepsilon$, bound both sides of the CDF at a continuity point.
On the good event move the cutoff in opposite directions for the two inclusions.
""")

    lesson('moments-tails',r"""
A rare event can disappear in probability and still carry most of the expected loss. To decide which mode of convergence holds, track both the size of a mistake and how often it occurs.
---
Markov turns size into probability
For $r>0$, membership in the [[lr|moment class]] $L^r$ means the average of the absolute value raised to $r$ is finite. For variables in this class, convergence in $r$th mean means $\mathbb E|X_n-X|^r\to0$. Since $\varepsilon^r\mathbf1_{\{|Z|>\varepsilon\}}\le |Z|^r$, taking expectations yields
$$\mathbb P(|X_n-X|>\varepsilon)\le\frac{\mathbb E|X_n-X|^r}{\varepsilon^r}.$$
Thus $L^r$ implies probability convergence. For $r=2$ this is mean square convergence. An i.i.d. mean with finite variance has mean squared error (MSE) $\sigma^2/n$ about $\mu$.
---
Follow a shrinking spike
Draw one [[uniform|uniform]] number $U$ on $[0,1]$ and keep it for every $n$. The [[indicator|indicator]] in $X_n=n\mathbf1_{\{U\le 1/n\}}$ equals 1 when $U\le1/n$ and 0 otherwise. At $n=4$, the value is 4 with probability $1/4$ and 0 otherwise. The shaded area is height $n^r$ times width $1/n$, the expected powered size.
---
One counterexample, three regimes :: To see whether pathwise convergence from {{almost-sure}} controls moments, compare the shrinking probability of a spike with its growing size. Every fixed $U>0$ eventually lies outside the spike, so $X_n\to0$ almost surely. For $0<\varepsilon<1$, the error probability is $1/n$. But $\mathbb E|X_n|^r=n^{r-1}$. It vanishes for $r<1$, stays one at $r=1$, and diverges for $r>1$.
Test a moment by tails :: For any $r>0$, the criterion is $$\mathbb E|X|^r<\infty\iff\sum_{n=1}^\infty n^{r-1}\mathbb P(|X|>n)<\infty.$$ For $r=1$ this is exactly the series needed to truncate observations in the strong law.
Normal tails :: For the limiting law in {{clt}}, how rare are extreme observations? Compare the tail integral to an explicit function to see why the exponential alone misses a factor. For a standard normal $Z$, $\mathbb P(|Z|>a)\sim\sqrt{2/\pi}\,e^{-a^2/2}/a$ as $a\to\infty$. This follows by l’Hôpital’s rule applied to the tail integral and $e^{-a^2/2}/a$. The missing factor matters for equivalence.
---
Prove the tail-sum criterion
Write the area :: Let $Y=|X|$. For $r>0$, $Y^r=\int_0^\infty rt^{r-1}\mathbf1_{\{Y>t\}}\,dt$. [[tonelli|Tonelli’s theorem]] allows expectation inside because the integrand is nonnegative.
Separate the origin :: The integral of $rt^{r-1}\mathbb P(Y>t)$ on $[0,1]$ is at most one. For each $n\ge1$ the integral on $[n,n+1]$ lies between the two endpoint tails times $(n+1)^r-n^r$.
Compare positive series :: By the mean value theorem $(n+1)^r-n^r$ lies between positive constant multiples of $n^{r-1}$. Shifting the index of the lower bound by one preserves convergence because consecutive weights have bounded ratios. This proves both directions.
---
A finite $r$th moment implies $t^r\mathbb P(|X|>t)\to0$ by bounding it by the truncated tail expectation. The converse can fail, for example with a tail proportional to $1/(t^r\log t)$ for large $t$.
---
For the shrinking spike at $r=1$, what is the expected absolute value? :: 1 :: $1/n$ :: $n$ :: Multiply height by width.
What is needed to use Markov on $|Z|^r$? :: A positive cutoff and $r>0$ :: Independence of two copies :: A density :: Take expectations in the indicator inequality. A finite moment makes the bound informative.
Which series tests a finite second moment? :: $\sum n\mathbb P(|X|>n)$ :: $\sum\mathbb P(|X|>n)$ alone :: $\sum n^{-1}\mathbb P(|X|>n)$ alone :: The weight is $n^{r-1}$.
---
Prove the weighted tail-sum test.
For $r>0$, show that finiteness of $\mathbb E|X|^r$ is equivalent to summability of $n^{r-1}\mathbb P(|X|>n)$.
Use Tonelli and partition the integral into unit intervals.
""")

    lesson('almost-sure',r"""
A different small set can be exceptional at each time. Almost sure convergence asks whether one outcome keeps returning to those sets, however late you start watching.
---
One path, all sufficiently late times
An outcome $\omega$ fixes an entire path of values $X_1(\omega),X_2(\omega),\ldots$. Write $A_n(\varepsilon)=\{|X_n-X|>\varepsilon\}$ for the event of missing tolerance $\varepsilon$ at time $n$. [[as|Almost sure convergence]] means $\mathbb P(\{\omega:X_n(\omega)\to X(\omega)\})=1$. Equivalently, for every $\varepsilon>0$,
$$\lim_{k\to\infty}\mathbb P\left(\bigcup_{n\ge k}A_n(\varepsilon)\right)=0.$$
The union means at least one failure at or after $k$. Its probability bounds $\mathbb P(A_k(\varepsilon))$, proving almost sure convergence implies convergence in probability.
---
Run the typewriter sequence
Row $m$ splits $[0,1)$ into $2^m$ equal intervals. Scan left to right. At time $n=2^m+j$, the [[indicator|indicator]] $X_n(u)$ is 1 inside interval $j$ and 0 outside, counting from $j=0$. At $n=5=4+1$ the active interval is $[1/4,1/2)$. A fixed outcome $u=0.41$ is hit. Find its next hit.
---
Why the converse fails :: We want an example that passes the single-time test in {{probability-law}} but keeps failing on every path. Revisit the moving intervals in the lab. For $0\le j<2^m$, use $[j/2^m,(j+1)/2^m)$. Exactly one interval per row contains any given outcome. Under uniform measure, $\mathbb E|X_n|^r=2^{-m}\to0$ for every $r>0$. Yet each path hits 1 once in every row and 0 infinitely often.
Keep the arrows straight :: Almost sure convergence and $L^r$ convergence both imply probability convergence, which implies convergence in law. Neither of the first two implies the other in general. Compare the typewriter with $n\mathbf1_{\{U\le1/n\}}$ at $r=1$. For general $r>0$ replace the height by $n^{1/r}$.
---
Prove the tail-union characterization
Negate the pathwise definition :: A path fails to converge to $X$ exactly when it exceeds some positive tolerance infinitely often. Shrinking a tolerance handles the difference between strict and weak inequalities.
Use countably many thresholds :: For the error event $A_n(\varepsilon)=\{|X_n-X|>\varepsilon\}$, write $B_\varepsilon=\bigcap_{k\ge1}\bigcup_{n\ge k} A_n(\varepsilon)$. The failure event equals $\bigcup_{m\ge1}B_{1/m}$. Its probability is zero exactly when every $B_{1/m}$ has probability zero. By inclusion this then holds for every positive tolerance.
Use continuity from above :: For fixed $\varepsilon$, the tail unions decrease to $B_\varepsilon$. Their probabilities therefore tend to $\mathbb P(B_\varepsilon)$, proving the equivalence.
---
The index after which a path stays close may depend on the outcome and the tolerance. A pointwise argument on one probability-one set must cover all tolerances.
---
What does infinitely often mean for events $A_n$? :: $\bigcap_k\bigcup_{n\ge k} A_n$ :: $\bigcup_k\bigcap_{n\ge k} A_n$ :: $\bigcap_n A_n$ :: Every tail must contain a hit.
For the typewriter, how often does a fixed outcome get hit? :: Once in every row :: Only finitely many times :: Never after the second row :: Each row partitions the whole interval.
Which implication is valid without extra assumptions? :: Almost sure implies probability convergence :: Probability implies almost sure convergence :: Mean square implies almost sure convergence :: One late event is contained in the union of all late events.
---
Characterize almost sure convergence via tail unions.
Show that almost sure convergence is equivalent to the probability of any error above a fixed tolerance after time $k$ tending to zero, for every tolerance.
Write failure as a countable union using tolerances $1/m$.
""")

    lesson('borel-cantelli',r"""
If the event probabilities have a finite sum, almost every outcome sees only finitely many hits. If the budget is infinite, dependence determines whether that reasoning can be reversed.
---
Two lemmas for repeated events
$A_n$ is an event at step $n$. Let $A=\limsup_n A_n$ mean that there is another hit however late you start looking. This is “infinitely often,” abbreviated i.o. If the probabilities are [[bound|summable]], their infinite sum is finite. For arbitrary events,
$$\sum_n\mathbb P(A_n)<\infty\ \Longrightarrow\ \mathbb P(A)=0.$$
For mutually independent events,
$$\sum_n\mathbb P(A_n)=\infty\ \Longrightarrow\ \mathbb P(A)=1.$$
For the first result, bound the probability of each tail union by its tail sum and let the starting index tend to infinity.
---
Same probabilities, different outcomes
At trial $j$ the chance of a hit is $1/(j+1)$. For independent hits draw a fresh [[uniform|uniform]] number on $[0,1]$ each time. For nested hits reuse one number $U$. A hit means the number is at most $1/(j+1)$. At trials 1 and 2 the thresholds are $1/2$ and $1/3$. Reusing $U$ means every second-trial hit was already a first-trial hit. Compare the chance of at least one hit in the chosen window.
---
Why divergence is inconclusive alone :: To see why independence matters, apply the future-error test from {{almost-sure}} to the two arrangements in the lab. For nested events, the tail union is the first event in the tail and has probability $1/(k+1)\to0$ despite the divergent series. For independent events the probability of at least one hit from $k$ through $m$ is $1-k/(m+1)$. First fix $k$ and send $m$ to infinity.
Prove a strong law with four moments :: The goal is almost sure convergence of the average to zero. Unlike the variance bound in {{weak-law}}, a fourth-moment bound can make the error probabilities summable. {{subsequences}} later removes this extra assumption. For i.i.d. centered $Z_i$ with fourth moment $m_4$ and variance $\sigma^2$, independence kills all terms with a singleton index. Four equal indices and two pairs remain. $$\mathbb E\left(\sum_{i=1}^n Z_i\right)^4=nm_4+3n(n-1)\sigma^4.$$ Divide by $n^4$. Markov gives a summable $O(n^{-2})$ bound for each fixed tolerance. The first lemma and countably many thresholds give the strong law. A second-moment bound of order $1/n$ alone cannot finish this proof.
A weak law without a strong law :: Can the distinction in {{almost-sure}} persist even for averages? Choose increments whose sum collapses to a single rare spike. Let $B_j$ be independent Bernoulli variables of mean $1/j$, put $T_j=jB_j$, $T_0=0$, and $X_j=T_j-T_{j-1}$. The averages equal $B_n$, hence converge in probability to zero. The second lemma forces infinitely many ones. These $X_j$ are not i.i.d.
---
Prove the second Borel–Cantelli lemma
Complement the event :: The complement of infinitely many hits is the union over $k$ of $D_k=\bigcap_{j\ge k}A_j^c$, meaning no hits after the cutoff.
Use finite independence first :: For $m\ge k$ independence of the complements gives $$\mathbb P\left(\bigcap_{j=k}^m A_j^c\right)=\prod_{j=k}^m(1-p_j)\le e^{-\sum_{j=k}^m p_j},$$ where $p_j=\mathbb P(A_j)$ and $1-x\le e^{-x}$.
Take the two limits :: Every tail sum diverges, so for each fixed $k$ the bound vanishes as $m\to\infty$. Continuity from above gives $\mathbb P(D_k)=0$. A countable union of null events is null.
---
Use the contrapositive of the second lemma only after verifying independence. The first lemma does not have a converse for general events.
---
Which hypothesis is needed by the first lemma? :: Summable event probabilities :: Mutual independence :: Identical distributions :: A union bound suffices.
For independent events, $\mathbb P(A_n\text{ i.o.})<1$ implies what? :: The sum of probabilities is finite. :: The sum diverges. :: Every event is null. :: This is the contrapositive of the second lemma.
Why use a fourth moment in the elementary strong-law proof? :: It gives a summable tail bound. :: It guarantees independence. :: It is necessary for any strong law. :: The fourth moment of the centered average is of order at most $n^{-2}$.
---
Prove the divergent half of Borel–Cantelli.
Given mutually independent events with a divergent sum of probabilities, prove that infinitely many occur almost surely.
Fix the starting index and bound the probability of avoiding all events through a finite endpoint.
""")

    lesson('mapping',r"""
Knowing two marginal laws leaves their pairing unspecified. That pairing determines the law of their sum. Continuous mapping works once the entire input to the function converges.
---
Continuous mapping
A function $g$ transforms the input, for example $g(x)=x^2$. Assume $g$ is [[sigmafield|measurable]] and continuous at $X$ with probability one. Then $X_n\to X$ almost surely, in probability or in distribution implies $g(X_n)\to g(X)$ in the same mode. This includes vector inputs. For example, if $Z_n\xrightarrow{d}N(0,1)$,
$$Z_n^2\xrightarrow{d}\chi_1^2.$$
Here $\chi_1^2$ is the [[chisq|chi-square law]] with one degree of freedom, defined by squaring a standard normal draw. For a ratio, the limiting denominator must be nonzero almost surely for this argument. Define the statistic arbitrarily where a finite-sample denominator vanishes.
---
Change only the pairing
A [[sign|fair sign]] $X$ takes $+1$ or $-1$ with equal probability. A separate coin makes $Y=X$ with probability $p$ and $Y=-X$ otherwise. When the signs disagree their sum is 0. When they agree the sum is $+2$ or $-2$, each with unconditional probability $p/2$. The [[joint|marginal laws]] of the two signs stay fixed. Move $p$ to change their joint law.
---
Arithmetic by mode :: For almost sure limits, intersect the two probability-one sets. For probability limits, the probability either coordinate misses by more than $\varepsilon$ is at most the sum of the two error probabilities. Both give joint convergence, hence sums and products. For $L^r$ sums use $$|u+v|^r\le\max(1,2^{r-1})(|u|^r+|v|^r).$$ Products need extra control. If $X_n=Y_n=n^{1/(2r)}\mathbf1_{\{U\le1/n\}}$ for uniform $U$, each $r$th moment tends to zero while the product’s stays one.
Marginals alone :: Can we add two limits in law? Compare pairs with the same individual distributions but different dependence. The product rule from {{characteristic-functions}} explains where independence helps. Take $X_n=Y_n=X$ a fair sign and target marginals $X,-X$. The sums are always $2X$, while the target sum is zero. If $X_n,Y_n$ are independent within each pair and the target pair is independent, the product of the two marginal CFs converges to the CF of the target sum, proving the desired sum limit.
Skorokhod’s representation :: For real-valued weak convergence, [[skorokhod|Skorokhod’s theorem]] lets us construct copies $V_n,V$ on a new common space with the prescribed laws and $V_n\to V$ almost surely. Apply continuity pathwise, then transfer the resulting distributional convergence using equality of laws. This proves continuous mapping in law. The new coupling need not preserve the original dependence.
---
Prove continuous mapping in probability by subsequences
Extract a fast subsequence :: Assume $X_n\xrightarrow{P}X$. From any subsequence choose successively later indices $m_j$ with $\mathbb P(|X_{m_j}-X|>1/j)<2^{-j}$. The first [[bc|Borel–Cantelli lemma]] gives $X_{m_j}\to X$ almost surely.
Map each converging path :: On the probability-one intersection with the event that $g$ is continuous at $X$, $g(X_{m_j})\to g(X)$. Hence this subsubsequence also converges in probability.
Prove the converse criterion :: If the full mapped sequence failed to converge in probability, some fixed tolerance and positive lower bound on the error probability would persist along a subsequence. No further subsequence could then converge in probability. This contradicts the extraction above.
---
An almost surely convergent subsequence is insufficient. Every subsequence must admit a further subsequence converging almost surely to the stated target.
---
When do separate weak limits suffice for a sum by the CF product argument? :: The summands are independent at each index and the target pair is independent. :: The two marginal laws match. :: Both variables have mean zero. :: Both factorizations must describe the sum being studied.
What follows if $Z_n$ converges in law to a standard normal? :: $Z_n^2$ converges in law to $\chi_1^2$. :: $Z_n^2$ converges in probability to 1. :: $Z_n^2$ must be normal. :: Squaring is continuous on the real line.
What does the Skorokhod construction preserve here? :: The law of each individual variable :: Every original joint relationship :: The original sample space :: The copies may use a different coupling.
---
Use the subsequence criterion for continuous mapping.
Suppose $X_n\xrightarrow{P}X$ and $g$ is continuous at $X$ almost surely. Prove $g(X_n)\xrightarrow{P}g(X)$.
Extract a subsubsequence with summable probabilities at shrinking thresholds.
""")

    lesson('slutsky',r"""
The proof marked for the exam on photo 42 has three parts. First absorb a small shift. Then control a small multiplier by tightness. Finally subtract the constant coefficients and apply both results.
---
Random coefficients with constant limits
Start with a statistic $X_n$ that [[weak|converges in distribution]] to $X$. Multiply by $A_n$ and shift by $B_n$. Assume $A_n\xrightarrow{P}a$ and $B_n\xrightarrow{P}b$, meaning these two errors relative to the fixed numbers $a,b$ vanish in probability. Then
$$A_nX_n+B_n\xrightarrow{d}aX+b.$$
The sequences can be dependent. Division works if the limiting denominator is nonzero, by applying continuous mapping to the reciprocal first.
---
Watch the squeeze tighten
Start with a [[normal|standard normal]] draw $X_n$. Independently add or subtract $\varepsilon=1/\sqrt n$ with equal chance. At $n=4$ the shift is $+0.5$ or $-0.5$. Conditional on its sign the CDF at $x$ is $\Phi(x-\varepsilon)$ or $\Phi(x+\varepsilon)$. The solid curve averages the two dashed curves. A shift exactly equal in magnitude to the tolerance never exceeds it.
---
The threshold construction on photos 44–46 :: To prove that a vanishing multiplier times a tight statistic goes to zero in probability, try a shrinking cutoff in the product argument from {{stochastic-order}}. For $U_n\xrightarrow{P}0$ pick strictly increasing $N_j$ with $\mathbb P(|U_n|>1/j)\le1/j$ for every $n\ge N_j$. Set $k_n=1/j$ on $N_j\le n<N_{j+1}$ and 1 initially. Then $k_n\downarrow0$ and $$\mathbb P(|U_n X_n|>\eta)\le\mathbb P(|U_n|>k_n)+\mathbb P(|X_n|>\eta/k_n).$$ Tightness makes the second term vanish. Compare the moving cutoff to a large fixed one before taking the limit.
The constant-coefficient step :: After removing the estimation errors, we still need the law of the rescaled and shifted limit. The rules from {{characteristic-functions}} let us handle positive, negative and zero scales at once. For every real $t$, $\varphi_{aX_n+b}(t)=e^{itb}\varphi_{X_n}(at)\to e^{itb}\varphi_X(at)$. Lévy gives the affine limit even if $a=0$. Continuous mapping gives the same result.
---
Prove all three cases of Slutsky’s theorem
Case 1 · Bound a small shift :: Let $R_n\xrightarrow{P}0$ and $p_n=\mathbb P(|R_n|>\varepsilon)$. On the good event, $X_n\le x-\varepsilon$ implies $X_n+R_n\le x$, which in turn implies $X_n\le x+\varepsilon$. Hence $$F_n(x-\varepsilon)-p_n\le F_{X_n+R_n}(x)\le F_n(x+\varepsilon)+p_n.$$
Choose continuity points :: Fix a continuity point $x$ of $F_X$. Choose $\varepsilon_j\downarrow0$ so both $x\pm\varepsilon_j$ are continuity points, avoiding countably many jumps. First take liminf and limsup in $n$ for each $j$. Let $j\to\infty$. Both bounds approach $F_X(x)$.
Case 2 · Bound a small product :: Let $U_n=A_n-a$. Weak convergence gives $X_n=O_p(1)$. For $\eta>0$ and $M>0$, $$\mathbb P(|U_nX_n|>\eta)\le\mathbb P(|X_n|>M)+\mathbb P(|U_n|>\eta/M).$$ First choose $M$ so the first probability is eventually arbitrarily small, then send $n$ to infinity. The product tends to zero in probability.
Case 3 · Separate the constants :: Write $A_nX_n+B_n=aX_n+b+R_n$ with $R_n=(A_n-a)X_n+(B_n-b)$. Case 2 and addition in probability give $R_n\xrightarrow{P}0$.
Finish by case 1 :: The affine part converges in law to $aX+b$. Adding the vanishing remainder preserves that law by case 1.
---
You cannot replace the constant limits by arbitrary random limits using only marginal convergence. In the squeeze proof, the finite-sample error probabilities must stay until the limit in $n$ is taken.
---
Which condition is unnecessary in Slutsky’s theorem? :: Independence between the statistic and its estimated scale :: Convergence of the statistic in law in the stated theorem :: Constant coefficient limits in the stated theorem :: The event bounds use no independence.
Why choose special $\varepsilon_j$ in case 1? :: Both shifted points must be continuity points. :: The random shifts must be positive. :: The limiting CDF must have a density. :: Weak convergence only controls the CDF at continuity points.
Which term is the vanishing remainder? :: $(A_n-a)X_n+B_n-b$ :: $aX_n+b$ :: $A_nX_n$ in all cases :: Subtract the constant-coefficient part and use tightness.
---
Prove Slutsky’s theorem in the lecture order.
Given $X_n\xrightarrow{d}X$, $A_n\xrightarrow{P}a$ and $B_n\xrightarrow{P}b$ for constants $a,b$, derive the affine weak limit without assuming independence.
Start with the shift squeeze, control the small product and then decompose the general expression.
""")

    lesson('studentization',r"""
The CLT contains a population standard deviation that we usually do not know. Replacing it by a consistent estimate gives a statistic that can be calculated from the sample.
---
Turn an unknown scale into a statistic
A parameter $\theta$ is the fixed quantity of interest. Its [[estimator|estimator]] $\hat\theta_n$ is computed from $n$ observations. Weak consistency means $\hat\theta_n\xrightarrow{P}\theta$. Strong consistency means $\hat\theta_n\xrightarrow{\mathrm{a.s.}}\theta$. For i.i.d. observations with $0<\sigma^2<\infty$ let $S_n^2=n^{-1}\sum_i(X_i-\bar X_n)^2$. Then
$$\frac{\sqrt n(\bar X_n-\mu)}{S_n}\xrightarrow{d}N(0,1).$$
Define the ratio to be zero when $S_n=0$. This exception has vanishing probability.
---
Estimate the denominator
Each of 2,000 independent samples contains $n$ [[normal|standard normal]] observations, with $\mu=0$ and $\sigma=1$. Both curves start with the same scaled error. One divides by the true standard deviation 1, the other by the [[samplevar|sample standard deviation]] $S_n$. If $S_n=0.5$, this second error doubles in magnitude. Look for heavier tails at small $n$.
---
Strong consistency :: Can the variance estimate in {{sample-variance}} converge along almost every path? Apply the stronger law from {{subsequences}} to the two averages in its decomposition. For i.i.d. observations with finite second moment, the strong law applies both to $X_i$ and to $X_i^2$. Consequently $S_n^2=n^{-1}\sum X_i^2-\bar X_n^2\to\sigma^2$ almost surely. The fourth moment is unnecessary.
A finite-sample distinction :: With normal observations and the denominator $n-1$ in the variance, the usual studentized statistic has an exact [[student|Student]] $t_{n-1}$ law. The lecture uses denominator $n$, multiplying that statistic by $\sqrt{n/(n-1)}$. Both factors give the same asymptotic answer.
---
Prove the studentized CLT
Identify the numerator :: The classical CLT gives $T_n=\sqrt n(\bar X_n-\mu)\xrightarrow{d}N(0,\sigma^2)$ under the stated assumptions.
Prove variance consistency :: Expand about the population mean. $$S_n^2=n^{-1}\sum_i(X_i-\mu)^2-(\bar X_n-\mu)^2.$$ By the WLLN the first term converges in probability to $\sigma^2$, and the second to zero by continuity.
Take the reciprocal :: The map $s\mapsto1/\sqrt s$ is continuous at $\sigma^2>0$ when extended arbitrarily at zero. Thus the reciprocal scale converges in probability to $1/\sigma$. The zero-denominator event has probability $$\mathbb P(S_n=0)\le\mathbb P(|S_n-\sigma|>\sigma/2)\to0.$$
Multiply by Slutsky :: The scaled statistic converges in law to $Z/\sigma$ with $Z\sim N(0,\sigma^2)$. This is standard normal, even though both factors use the same data.
---
Do not assume a general sample mean and sample variance are independent. The fact that the estimated scale converges to a positive constant does the work.
---
Which moment condition suffices here for i.i.d. data? :: Finite positive variance :: A finite mean alone :: Zero variance :: Applying the weak law to squared deviations needs only the second moment.
What estimates the scale in the denominator? :: $S_n$ :: $S_n^2$ :: $1/S_n$ :: Divide by an estimate of the standard deviation.
Which theorem combines the two dependent factors? :: Slutsky’s theorem :: The second Borel–Cantelli lemma :: Bochner’s theorem :: The reciprocal scale has a constant limit in probability.
---
Studentize a mean with an unknown scale.
Derive the studentized limit for i.i.d. data with finite positive variance using the denominator $n$ convention. Handle the event $S_n=0$.
Separate the root-n numerator and the estimated reciprocal scale.
""")

    lesson('delta',r"""
A transformation changes a small error by approximately its local slope. At a flat point the first-order term disappears and a different normalization may reveal the limit.
---
Transform a root-n limit
Estimate a fixed parameter $\theta$ with $\hat\theta_n$. Suppose the [[root|scaled error]] $\sqrt n(\hat\theta_n-\theta)$ converges in law to $Z\sim N(0,\tau^2)$, a normal variable of mean zero and variance $\tau^2$. If the transformation $g$ has a derivative at $\theta$, its local slope $g'(\theta)$ multiplies the limit.
$$\sqrt n\{g(\hat\theta_n)-g(\theta)\}\xrightarrow{d}g'(\theta)Z.$$
The [[asymptotic|limiting variance]] is $[g'(\theta)]^2\tau^2$. If the derivative is zero, the first-order limit is the constant zero.
---
Flatten the tangent
Use $g(x)=x^2$. Each horizontal value $z$ stands for a possible scaled error, so the estimate is $\theta+z/\sqrt n$. Square it, subtract $\theta^2$ and multiply by $\sqrt n$. This gives $2\theta z+z^2/\sqrt n$. The tangent keeps only $2\theta z$ since the slope of the square at $\theta$ is $2\theta$. Try $\theta=0$.
---
The lecture route :: We want to replace a random slope by a constant using {{mapping}}. An intermediate point gives one way to find that slope. If $g$ is differentiable in a neighborhood and $g'$ is continuous at $\theta$, the mean value theorem evaluates the slope at an intermediate point. Its distance from $\theta$ is bounded by $|\hat\theta_n-\theta|$. The difference quotient proof below needs only differentiability at the target.
When the derivative is zero :: A horizontal tangent makes the first-order limit collapse to zero. To find the remaining fluctuations, square the statistic from {{clt}} and use {{mapping}}. At $\theta=0$ and $g(x)=x^2$, the identity $n\hat\theta_n^2=(\sqrt n\hat\theta_n)^2$ gives limit $\tau^2\chi_1^2$. More generally, if $g$ is twice continuously differentiable nearby and $g'(\theta)=0$, Taylor’s formula yields the limit $\tfrac12 g''(\theta)Z^2$ at scale $n$.
---
Prove the first-order delta method
Recover consistency :: Put $T_n=\sqrt n(\hat\theta_n-\theta)$. Its weak limit implies tightness. Thus $\hat\theta_n-\theta=T_n/\sqrt n\xrightarrow{P}0$, and continuity gives consistency of $g(\hat\theta_n)$.
Extend the slope :: For $x\ne\theta$ set $$h(x)=\frac{g(x)-g(\theta)}{x-\theta}.$$ At the remaining point set $h(\theta)=g'(\theta)$. Differentiability makes $h$ continuous at $\theta$, so $h(\hat\theta_n)\xrightarrow{P}g'(\theta)$.
Factor exactly :: The scaled change $\sqrt n(g(\hat\theta_n)-g(\theta))$ equals $h(\hat\theta_n)T_n$, including when the estimate equals the target. Slutsky gives the limit $g'(\theta)Z$, which is zero if the derivative vanishes.
---
Square the derivative when writing a variance. A root-n distributional limit gives weak consistency. It alone does not establish strong consistency.
---
For $g(x)=x^2$ at $\theta=3$, what multiplies the asymptotic variance? :: 36 :: 6 :: 9 :: The derivative is 6, so its square is 36.
What happens at a zero derivative under the first-order delta method? :: A point mass at zero :: The original variance is preserved. :: A standard normal always appears. :: The multiplier of the limiting variable vanishes.
A root-n weak limit immediately implies which consistency? :: Weak consistency :: Strong consistency in every model :: Neither :: Divide the tight sequence by $\sqrt n$.
---
Prove the delta method without an intermediate random point.
Assume a root-n normal limit and differentiability at the parameter. Identify the transformed limit and handle a zero derivative.
Extend the difference quotient by its limit at the parameter, then use Slutsky.
""")

    lesson('strong-law',r"""
Can a single observation keep changing the average by a fixed amount? This question gives the necessary condition for the strong law and suggests how to prove sufficiency.
---
Kolmogorov’s i.i.d. strong law
For [[iid|i.i.d.]] real observations, the average $\bar X_n$ [[as|converges almost surely]] to some finite constant if and only if $\mathbb E|X_1|<\infty$. The constant is then $\mu=\mathbb E X_1$. A weak law requires convergence in probability, while a strong law requires almost sure convergence. The definitions themselves do not require independence.
---
Count the discarded observations
Each independent [[pareto|Pareto draw]] is at least 1 and exceeds $x\ge1$ with probability $x^{-a}$. The exponent $a>0$ controls how common large values are. At step $i$ replace the draw by zero if it exceeds $i$. For $a=2$, the fourth draw is discarded with probability $4^{-2}=1/16$. Adding these probabilities gives the expected count through $n$.
---
Reduce to nonnegative variables :: To prove the strong law from a finite mean, we want increasing partial sums for the argument in {{subsequences}}. Splitting each draw by sign makes that possible. Assume integrability. Set $X_i^+=\max(X_i,0)$ and $X_i^-=\max(-X_i,0)$. Each sequence is i.i.d. and both means are finite because $|X_i|=X_i^++X_i^-$. Prove the law separately for both parts, intersect their probability-one events and subtract. The two parts need not be independent.
Discard only finitely many terms :: We need to discard unusually large observations without changing the limit. Combine the tail test in {{moments-tails}} with {{borel-cantelli}} to count the changes. Now let $X_i\ge0$ and $Y_i=X_i\mathbf1_{\{X_i\le i\}}$. Then $\sum_i\mathbb P(X_i\ne Y_i)=\sum_i\mathbb P(X_1>i)<\infty$. By the first lemma only finitely many changes occur almost surely. The pathwise sum of their differences eventually stops growing, so $\bar X_n-\bar Y_n\to0$ almost surely.
Recover the mean :: Before controlling the random error in {{subsequences}}, check whether discarding extreme observations has shifted the target in the long run. The $Y_i$ remain independent but usually have different laws. By identical distribution of the original data, $\mathbb E Y_i=\mathbb E[X_1\mathbf1_{\{X_1\le i\}}]\uparrow\mu$ by [[mct|monotone convergence]]. [[cesaro|Cesàro averaging]] gives $\mathbb E\bar Y_n\to\mu$. The next lesson handles the random fluctuations.
---
Prove the necessity of integrability
Recover a single observation :: Suppose $\bar X_n\to c$ almost surely with $c$ finite. For $n\ge2$, $$\frac{X_n}{n}=\bar X_n-\frac{n-1}{n}\bar X_{n-1}\to0\quad\text{a.s.}$$
Use independent large jumps :: The events $A_n=\{|X_n|>n\}$ are independent. They occur only finitely often almost surely by the preceding limit. The contrapositive of the second Borel–Cantelli lemma gives $\sum_n\mathbb P(A_n)<\infty$.
Use identical distributions :: The series equals $\sum_n\mathbb P(|X_1|>n)$. The tail-sum test yields $\mathbb E|X_1|<\infty$. Now the WLLN and uniqueness of limits in probability imply $c=\mathbb E X_1$.
---
The first lemma is used to justify truncation. Necessity runs in the opposite direction and uses independence through the second lemma.
---
Which assumptions identify the finite strong-law limit for i.i.d. observations? :: A finite first absolute moment suffices. :: A fourth moment is necessary. :: A zero mean is necessary. :: The finite limit equals the expectation.
Why are the truncated variables generally not identically distributed? :: Their thresholds change with the index. :: Truncation always introduces dependence. :: They all have zero means. :: Each observation is transformed separately with its own threshold.
If $X_i=Y_i$ eventually almost surely, what follows for their averages? :: Their difference tends to zero almost surely. :: The averages become exactly equal eventually. :: Every earlier difference is zero. :: A finite pathwise sum divided by $n$ vanishes.
---
Prove the necessary half of the i.i.d. strong law.
Assume the sample averages have a finite almost sure constant limit. Deduce integrability and identify the limit.
Express $X_n/n$ via two adjacent averages and invoke the second Borel–Cantelli lemma by contraposition.
""")

    lesson('subsequences',r"""
The variance of a truncated observation can grow with its index. Check the averages at geometric indices first. Nonnegative partial sums then control every omitted time.
---
The remaining half of the strong law
Let $X_i$ be nonnegative [[iid|i.i.d.]] observations of finite mean $\mu$. The truncated observation $Y_i=X_i\mathbf1_{\{X_i\le i\}}$ keeps the value up to $i$ and becomes zero above it. Pick a ratio $\alpha>1$. The kth checkpoint $b_k=\lfloor\alpha^k\rfloor$ rounds $\alpha^k$ down to an integer. Our aim is $\bar X_n\to\mu$ almost surely. First show
$$\sum_{k\ge1}\frac{\mathbb E[X_1^2\mathbf1_{\{X_1\le b_k\}}]}{b_k}<\infty.$$
The series trades one power of the observation for the reciprocal of its first eligible index.
---
Fill the gaps between checkpoints
With $\alpha=2$ the [[floor|geometric checkpoints]] are 2, 4, 8, 16 and so on. The example alternates 2 and 0. At $n=5$ the first five values add to 6, giving average $6/5$. The sums at 4 and 8 are 4 and 8. Bounding both the sum and its divisor gives $4/8\le6/5\le8/4$. Move $\alpha$ toward one to narrow the bounds.
---
Why a subsequence alone is insufficient :: Can {{borel-cantelli}} turn a weak law into a strong law by checking only some sample sizes? With finite variance, Chebyshev gives $O(k^{-2})$ along $n=k^2$. The first lemma then yields convergence on those indices. A sequence can behave differently between them, so a separate interpolation step is essential. The geometric argument works with just a first moment.
Handle the floor explicitly :: We need integer sample sizes for {{borel-cantelli}}. Check that rounding preserves both geometric decay and the ratio between neighboring checkpoints. For $u\ge1$, $u/2\le\lfloor u\rfloor\le u$. Thus $1/b_k\le2\alpha^{-k}$ and $b_{k+1}/b_k\to\alpha$. Some initial checkpoints can repeat. They eventually increase strictly and repetitions do not affect convergence.
---
Prove sufficiency by geometric subsequences
Bound the centered probability :: First take $X_i\ge0$ and set $Y_i=X_i\mathbf1_{\{X_i\le i\}}$. For $\alpha>1$ use checkpoints $b=b_k=\lfloor\alpha^k\rfloor$. Independence and $i\le b$ give $\operatorname{Var}(Y_i)\le\mathbb E[X_1^2\mathbf1_{\{X_1\le b\}}]$. Therefore Chebyshev gives $$\mathbb P(|\bar Y_b-\mathbb E\bar Y_b|>\varepsilon)\le\frac{\mathbb E[X_1^2\mathbf1_{\{X_1\le b\}}]}{\varepsilon^2 b}.$$
Sum at a fixed observation :: For $x>0$ let $K=\min\{k\ge1:b_k\ge x\}$. Since $\alpha^K\ge b_K\ge x$, $$x^2\sum_{k\ge K}\frac1{b_k}\le\frac{2x^2\alpha^{-K}}{1-\alpha^{-1}}\le\frac{2x}{1-\alpha^{-1}}.$$ For $x=0$ the weighted sum is zero.
Apply Tonelli and Borel–Cantelli :: Substitute $x=X_1$ and take expectations. Tonelli interchanges the nonnegative sum and expectation. The bound is integrable. The first lemma at tolerances $1/m$ gives $\bar Y_{b_k}-\mathbb E\bar Y_{b_k}\to0$ almost surely. By the previous lesson the expectations tend to $\mu$ and $\bar X_{b_k}-\bar Y_{b_k}\to0$ almost surely.
Interpolate by positivity :: When $b_k\le n<b_{k+1}$ the partial sums are nondecreasing. Dividing and bounding the denominators gives $$\frac{b_k}{b_{k+1}}\bar X_{b_k}\le\bar X_n\le\frac{b_{k+1}}{b_k}\bar X_{b_{k+1}}.$$ Hence the liminf is at least $\mu/\alpha$ and the limsup at most $\alpha\mu$.
Take a countable intersection :: Work simultaneously with $\alpha_j=1+1/j$ for positive integers $j$. The intersection of their probability-one events still has probability one. Send $j\to\infty$ to squeeze the full sequence to $\mu$. Apply to positive and negative parts and subtract to conclude the signed case.
---
Never replace a floor by the number inside it in an exact equality. Keep the geometric bound inside the expectation until the factor $x^2$ has been reduced to a constant times $x$.
---
Why is Tonelli available in the geometric sum? :: All summands are nonnegative. :: The original second moment is finite. :: Every summand is independent. :: Finiteness of the resulting sum is what we are proving.
What allows interpolation between geometric indices? :: Nondecreasing partial sums :: Nondecreasing averages :: Identical truncated laws :: Nonnegative observations make partial sums monotone.
Why let $\alpha$ approach one along a sequence? :: Countable intersections preserve probability one. :: All floors then disappear. :: The indices must be independent. :: Uncountable intersections of full-measure sets can fail to have full measure.
---
Complete the strong law under one absolute moment.
Starting from truncation and convergence of the averaged expectations, prove the centered geometric estimate and interpolate to every index.
Freeze $X_1=x$ and sum the geometric tail beginning at the first $b_k$ that reaches $x$.
""")

    lesson('likelihood',r"""
Fix the observations and vary the parameter. The strong law explains the limiting objective, while the score CLT and the curvature of that objective determine how far its maximizer moves.
---
Likelihood, score and information
Suppose the observations $X_i$ are [[iid|i.i.d.]] under an unknown true parameter $\theta_0$. For a candidate $\theta$ in the allowed set $\Theta$, $f_\theta(x_i)$ gives the [[mass|probability mass]] or [[density|density]] at the observed value $x_i$. Independence lets us multiply these values to obtain the likelihood $L_n(\theta)=\prod_i f_\theta(x_i)$. Taking the natural logarithm turns the product into a sum.
$$\ell_n(\theta)=\sum_i\log f_\theta(x_i).$$
A [[mle|maximum likelihood estimate]] (MLE) $\hat\theta_n$ maximizes that sum. The [[score|score]] $U_n=\ell_n'$ is its slope with respect to the candidate. If the function is differentiable at an interior maximum, the slope there is zero. Check the boundary and global optimality separately.
---
Where does the score vanish?
Each [[bernoulli|Bernoulli trial]] contributes $p$ for a success and $1-p$ for a failure. With 13 successes out of 20 the observed sequence has likelihood $p^{13}(1-p)^7$. The best fit is $13/20=0.65$. Subtracting the maximum log likelihood makes the peak height zero. Change the count $k$ to 0 or 20 and check the boundary.
---
From a pointwise limit to an argmax :: Why should the maximizer approach the true parameter? The strong law from {{subsequences}} controls one fixed parameter at a time. We need an extra argument because the maximizer moves with the data. For fixed $\theta$ with integrable log density, the strong law gives $$\frac{\ell_n(\theta)}n\xrightarrow{\mathrm{a.s.}}Q(\theta)=\mathbb E_{\theta_0}\log f_\theta(X).$$ Under common support, [[jensen|Jensen’s inequality]] gives $$Q(\theta)-Q(\theta_0)\le\log\mathbb E_{\theta_0}\left[\frac{f_\theta(X)}{f_{\theta_0}(X)}\right]=0.$$ [[identifiable|Identifiability]] gives uniqueness. For strong consistency, assume uniform almost sure convergence and a strictly positive gap between $Q(\theta_0)$ and the supremum outside each neighborhood. Once the uniform error is below one third of that gap, every maximizer lies inside the neighborhood. Use radii $1/m$.
Work the Bernoulli example :: For the coin in {{characteristic-functions}}, check how maximizing the likelihood recovers the sample proportion and when the score equation has a solution. For $k$ successes in $n$ independent trials and $0<p<1$, $$\ell_n(p)=k\log p+(n-k)\log(1-p).$$ Differentiate to obtain $$U_n(p)=\frac{k-np}{p(1-p)}.$$ For $0<k<n$ the score changes from positive to negative at $\hat p=k/n$. On $[0,1]$ the all-failure and all-success samples maximize at endpoints. For true $0<p_0<1$, the strong law gives consistency and $I(p_0)=1/[p_0(1-p_0)]$.
A regular scalar model :: Assume an interior true value and a consistent MLE that solves the score equation with probability tending to one. Assume twice differentiable log likelihood nearby, mean-zero individual score with finite variance $I(\theta_0)>0$, and local convergence of $-\ell_n''/n$ to a deterministic function continuous at $\theta_0$ with value $I(\theta_0)$, uniformly in probability. These are sufficient conditions for the proof below.
---
Derive the regular MLE limit
Apply the score CLT :: At the true parameter the score sums i.i.d. mean-zero terms of variance $I=I(\theta_0)$. Hence $U_n(\theta_0)/\sqrt n\xrightarrow{d}N(0,I)$.
Expand at the true value :: On the event of an interior solution in the neighborhood, Taylor’s theorem gives $$0=U_n(\theta_0)+\ell_n''(\tilde\theta_n)(\hat\theta_n-\theta_0)$$ for an intermediate point. Uniform curvature control applies throughout the segment, which shrinks to $\theta_0$ in probability by consistency.
Solve for the root :: Rearranging yields $$\sqrt n(\hat\theta_n-\theta_0)=\frac{U_n(\theta_0)/\sqrt n}{-\ell_n''(\tilde\theta_n)/n}.$$ The denominator converges in probability to $I>0$, so is nonzero with probability tending to one.
Use Slutsky :: The limiting law is $N(0,I)/I$, that is, $N(0,1/I)$. Here $I$ is information per observation. Events excluded during the expansion have probability tending to zero and do not change the weak limit.
---
For continuous observations, likelihood uses a density. The probability of observing one exact data vector is zero. A pointwise strong law alone does not justify moving a maximizer through a limit.
---
For zero successes in 20 Bernoulli trials on $[0,1]$, where is the MLE? :: 0 :: 1/2 :: No maximum exists. :: The likelihood $(1-p)^{20}$ decreases to the right.
What closes the gap between a pointwise SLLN and MLE consistency here? :: Uniform convergence and a separated maximum :: Independence of candidate parameters :: A zero score at every parameter :: A data-dependent maximizer can move with $n$.
With per-observation information $I>0$ in the regular scalar model, what is the limiting variance of the root-n MLE error? :: $1/I$ :: $I$ :: $1/I^2$ :: Dividing a normal variable of variance $I$ by $I$ divides its variance by $I^2$.
---
Prove asymptotic normality of a regular scalar MLE.
Assume a consistent interior score root, a centered score with variance $I>0$ per observation and normalized negative curvature converging to $I$ along the shrinking segment. Derive the root-n limit.
Expand the score, normalize the numerator and denominator separately and apply Slutsky.
""")
