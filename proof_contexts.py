"""Motivation for arguments that are worked in the lecture photos."""
contexts = {
    'characteristic-functions': dict(
        goal=r"""Assuming $\mathbb E|X|<\infty$, show that a small change $h$ changes the characteristic function by a small amount uniformly over $t$.""",
        why=r"""A bound independent of the starting frequency works over the entire real line.""",
        idea=r"""Factor out $e^{itX}$ and use $|e^{iu}-1|\le|u|$ for real $u$.""",
        connections=r"""{{levy}} uses continuity at zero to recognize a limiting characteristic function.""",
    ),
    'weak-law': dict(
        goal=r"""For i.i.d. draws with $\mathbb E|X_1|<\infty$, prove that the sample mean $\bar X_n$ converges in probability to $\mu=\mathbb E X_1$.""",
        why=r"""A few very large observations can make the variance infinite. Does averaging still give a reliable estimate of the mean? The usual Chebyshev bound cannot answer that case.""",
        idea=r"""Independence turns the characteristic function of the average into a power. As $t/n$ shrinks, keep the linear term and check that even $n$ copies of the error vanish.""",
        connections=r"""Use the first-degree Taylor expansion from {{moments}} and the continuity theorem from {{levy}}. The limit is a constant, so we can conclude more than convergence in distribution. {{probability-law}} explains why this distinction matters.""",
    ),
    'sample-variance': dict(
        goal=r"""With i.i.d. observations of finite second moment, show that the sample variance approaches the population variance $\sigma^2$ in probability.""",
        why=r"""In real data we center every observation using the same estimated mean. This ties the residuals together, so we cannot simply treat their squares as independent observations.""",
        idea=r"""Expand around the true mean $\mu$. This leaves an average of independent squares and a correction equal to the squared error of the sample mean.""",
        connections=r"""Apply the weak law from {{weak-law}} to both averages. {{studentization}} uses this consistency to replace an unknown scale by one computed from the data.""",
    ),
    'clt': dict(
        goal=r"""For i.i.d. data with $0<\sigma^2<\infty$, prove that $Y_n=\sqrt n(\bar X_n-\mu)\xrightarrow{D}N(0,\sigma^2)$.""",
        why=r"""The weak law tells us the error shrinks. How large is it typically, and what shape do the fluctuations have? Multiplying by $\sqrt n$ keeps the variance of the rescaled error fixed.""",
        idea=r"""Centering removes the linear term in the Taylor expansion. Dividing each centered draw by $\sqrt n$ makes its quadratic contribution of order $1/n$, just large enough to survive the product of $n$ factors.""",
        connections=r"""Combine the quadratic expansion in {{moments}} with {{levy}}. Compare the $1/n$ scaling in {{weak-law}}. {{berry-esseen}} then asks how accurate the normal approximation is.""",
    ),
    'rates': dict(
        goal=r"""For i.i.d. observations with $\mathbb E|X_1|^r<\infty$ and $1\le r<2$, prove $n^{1-1/r}(\bar X_n-\mu)\xrightarrow{P}0$.""",
        why=r"""The mean may exist while the variance is infinite. A moment between orders one and two can still tell us how fast the error shrinks. For $r=3/2$, even multiplying the error by $n^{1/3}$ leaves a vanishing quantity.""",
        idea=r"""Start with the centered expansion on photo 12. Substitute $t/n^{1/r}$, raise to the power $n$ and recognize the constant limit.""",
        connections=r"""At $r=1$ this recovers {{weak-law}}. At $r=2$ the quadratic term can survive, exactly as in {{clt}}. {{stochastic-order}} gives shorthand for these rates.""",
    ),
    'probability-law': dict(
        goal=r"""Show that convergence in probability implies convergence in distribution. Prove the reverse implication when the target is constant.""",
        why=r"""The first statement compares two values on the same outcome. The second compares the proportions lying below a threshold. How can a bound on the distance between two values control those proportions?""",
        idea=r"""Except on a rare event, the values differ by at most $\varepsilon$. Move the threshold left and right by that amount to obtain two bounds. Take the sample-size limit before shrinking the tolerance.""",
        connections=r"""{{weak-law}} treats the special reverse implication for a constant limit. {{slutsky}} reuses this threshold argument to absorb a small random shift.""",
    ),
    'moments-tails': dict(
        goal=r"""Prove Markov’s inequality and use it to show that $L_r$ convergence implies convergence in probability.""",
        why=r"""A small expected loss puts a bound on how often a fixed error can occur.""",
        idea=r"""Multiply an event indicator by the threshold, then average both sides.""",
        connections=r"""This gives the probability bound on sample means used again in {{subsequences}}.""",
    ),
    'almost-sure': dict(
        goal=r"""Prove that almost sure convergence is equivalent to the following test. For every tolerance $\varepsilon>0$, the probability of even one error larger than $\varepsilon$ from time $k$ onward tends to zero as $k$ grows.""",
        why=r"""A measurement can be accurate at any single late time and still fail again and again along a path. Almost sure convergence asks whether the path eventually stays accurate.""",
        idea=r"""Group all future errors into one event. As the cutoff advances these events shrink. Their intersection captures errors that recur forever. The tolerances $1,1/2,1/3,\ldots$ suffice to test every positive tolerance.""",
        connections=r"""Compare the single-time condition in {{probability-law}}. {{borel-cantelli}} gives ways to decide whether those repeated errors occur, and {{subsequences}} applies them to averages.""",
    ),
    'borel-cantelli': dict(
        goal=r"""Prove the finite-sum conclusion for arbitrary events and the divergent-sum conclusion for independent events.""",
        why=r"""Each event can become very unlikely while there are still enough independent chances for it to recur forever. Divergence alone cannot settle the question when the events are dependent.""",
        idea=r"""Bound the union by its tail sum in the first case. In the second case multiply the probabilities of consecutive misses.""",
        connections=r"""{{almost-sure}} identifies infinitely many errors as the obstacle to almost sure convergence. {{strong-law}} uses the contrapositive to deduce a finite mean from stable averages.""",
    ),
    'mapping': dict(
        goal=r"""Prove $g(X_n)\xrightarrow{D}g(X)$ when $X_n\xrightarrow{D}X$ and $g$ is continuous.""",
        why=r"""The CLT gives the distribution of a standardized statistic. We may need the distribution of its square.""",
        idea=r"""Apply the given representation theorem to obtain almost sure convergence of copies, then use continuity.""",
        connections=r"""Use the implications in {{almost-sure}} and {{probability-law}} to get back to convergence in distribution.""",
    ),
    'slutsky': dict(
        goal=r"""Suppose $X_n\xrightarrow{D}X$, $A_n\xrightarrow{P}a$ and $B_n\xrightarrow{P}b$ for constants $a,b$. Show that $A_nX_n+B_n\xrightarrow{D}aX+b$ without assuming independence.""",
        why=r"""We usually estimate a scale or a shift from the same sample as the main statistic. This makes them dependent. We need to know when using those estimates preserves the limiting distribution.""",
        idea=r"""First deal with a small additive error. Then show that a small error in a multiplier still produces a small product. These two facts let us replace the random coefficients by their limits.""",
        connections=r"""Use the distribution function bounds from {{probability-law}} and boundedness in probability from {{stochastic-order}}. {{studentization}} and {{likelihood}} both use the resulting replacement rule.""",
    ),
    'studentization': dict(
        goal=r"""For i.i.d. data with finite positive variance, prove that $\sqrt n(\bar X_n-\mu)/S_n$ converges in distribution to $N(0,1)$, where $S_n$ is the sample standard deviation.""",
        why=r"""The classical CLT divides by the true standard deviation. We rarely know it. Can the same observations supply both the numerator and the scale for a normal approximation?""",
        idea=r"""Separate the scaled error and the reciprocal of the sample standard deviation. One converges in distribution and the other converges in probability to a constant.""",
        connections=r"""Combine variance consistency from {{sample-variance}}, the CLT from {{clt}}, and the replacement rule from {{slutsky}}. {{mapping}} justifies taking the reciprocal square root.""",
    ),
    'delta': dict(
        goal=r"""Assume $X_n=\sqrt n(\hat\theta_n-\theta)\xrightarrow{D}Z\sim N(0,\sigma_\theta^2)$ and $g$ is continuously differentiable near $\theta$. Find the limit of $\sqrt n[g(\hat\theta_n)-g(\theta)]$.""",
        why=r"""The slope of the transformation determines how much it changes the estimation error.""",
        idea=r"""Write the exact difference using a derivative evaluated between the estimate and the truth.""",
        connections=r"""{{slutsky}} gives consistency first and combines the slope with the scaled error at the end.""",
    ),
    'strong-law': dict(
        goal=r"""Suppose i.i.d. sample means converge almost surely to a finite constant $c$. Prove that $\mathbb E|X_1|<\infty$ and that $c=\mathbb E X_1$. For the converse, reduce to nonnegative observations and show that truncation preserves the limiting average.""",
        why=r"""If averages converge along a path, can a new observation still change the average by a fixed amount infinitely often?""",
        idea=r"""Compare two consecutive averages to isolate the newest observation. A convergent path cannot keep making large jumps. Independence converts that observation into a restriction on the tail probabilities.""",
        connections=r"""Use {{borel-cantelli}} and the tail-sum test in {{moments-tails}} to deduce integrability. {{weak-law}} identifies the constant. {{subsequences}} proves the converse.""",
    ),
    'subsequences': dict(
        goal=r"""Finish the other direction of the strong law. For i.i.d. integrable observations, prove $\bar X_n\xrightarrow{\mathrm{a.s.}}\mu$ for all sample sizes, even if the variance is infinite.""",
        why=r"""Truncation controls isolated large observations. We still have to stop the many smaller fluctuations from accumulating. Summing a separate variance bound at every sample size can fail.""",
        idea=r"""Check a sequence of geometrically spaced sample sizes first. For nonnegative data, the partial sums can only increase, so neighboring checkpoints bound the intervening sums. Then let the spacing ratio approach one.""",
        connections=r"""{{strong-law}} shows why truncating a few large observations preserves the limit. {{borel-cantelli}} controls the checkpoint errors. Compare this guarantee along almost every path with the single-time probability bound in {{weak-law}}.""",
    ),
}

tower_context = dict(
        goal=r"""Prove that conditioning first on finer information and then on coarser information gives the same prediction as conditioning directly on the coarser information.""",
        why=r"""The smaller information set is contained in the larger one. An event in the smaller set can be used in both defining identities.""",
        idea=r"""Test the defining integral identity on each event in the smaller collection. Such an event also belongs to the larger collection, so both predictions can be compared with the same original variable.""",
        connections=r"""This is the conditional expectation review on photo 3. Both steps require an integrable variable.""",
    )
