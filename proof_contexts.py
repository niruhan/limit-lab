"""Short introductions shared by the guided proofs and their worked solutions.

Each {{lesson-id}} becomes a link using the permanent ID and current lesson number.
Practice problems with their own solutions have their own introductions below.
"""


def context(goal, why, idea, connections):
    return dict(goal=goal, why=why, idea=idea, connections=connections)


contexts = {
    'characteristic-functions': context(
        r"Show that a small change $h$ in frequency moves $\varphi_X(t)$ only a little, with the same upper bound on $|h|$ working for every starting frequency $t$.",
        r"A distribution can have no mean at all. Can its characteristic function still be free of jumps? Uniform continuity gives that guarantee without requiring any moments.",
        r"Rotating a point does not change its distance from zero. Factor out the rotation that depends on $t$ and bound the remaining displacement by the diameter of the circle.",
        r"{{levy}} uses continuity at zero to reject an impossible limit. {{moments}} asks a stronger question about slopes, where the size of $X$ matters."),
    'moments': context(
        r"Assume $\mathbb E|X|<\infty$. Prove that the slope of the characteristic function at zero is $\varphi_X'(0)=i\mu$, where $\mu=\mathbb E[X]$.",
        r"Every characteristic function equals 1 at zero, whatever the mean. As $t$ increases from zero, the point for $x$ starts moving vertically at rate $x$. If we can average those rates, the vertical component of the slope tells us the mean.",
        r"Differentiating an expectation means moving a limit through an average. That exchange needs a reason. We will bound the size of the difference quotient inside the expectation by $|X|$ and use [[dct|dominated convergence]].",
        r"{{characteristic-functions}} gives the circle picture. {{weak-law}} uses the linear term near zero for the sample mean. {{clt}} centers the observations, so the quadratic term takes over."),
    'levy': context(
        r"Show that the characteristic functions of $N(0,n)$ have a limit at every frequency even though the distributions have no weak limit on the real line.",
        r"With each increase in variance, more probability escapes any fixed interval. A pointwise calculation alone could make us mistake the resulting function for a probability law.",
        r"Check $t=0$ separately from every fixed $t\ne0$. Then ask whether the limiting function is continuous at zero.",
        r"{{characteristic-functions}} supplies the continuity test. {{weak-law}} and {{clt}} use the other side of Lévy’s theorem when the limiting function really is a CF."),
    'weak-law': context(
        r"For i.i.d. draws with $\mathbb E|X_1|<\infty$, prove that the sample mean $\bar X_n$ converges in probability to $\mu=\mathbb E X_1$.",
        r"A few very large observations can make the variance infinite. Does averaging still give a reliable estimate of the mean? The usual Chebyshev bound cannot answer that case.",
        r"Independence turns the CF of the average into a power. As $t/n$ shrinks, keep the linear term and check that even $n$ copies of the error vanish.",
        r"Use the derivative from {{moments}} and Lévy’s theorem from {{levy}}. The limit is a constant, so we can conclude more than convergence in law. {{probability-law}} explains why this distinction matters."),
    'sample-variance': context(
        r"With i.i.d. observations of finite second moment, show that the sample variance approaches the population variance $\sigma^2$ in probability.",
        r"In real data we center every observation using the same estimated mean. This ties the residuals together, so we cannot simply treat their squares as independent observations.",
        r"Expand around the true mean $\mu$. This leaves an average of independent squares and a correction equal to the squared error of the sample mean.",
        r"Apply the weak law from {{weak-law}} to both averages. {{studentization}} uses this consistency to replace an unknown scale by one computed from the data."),
    'clt': context(
        r"For i.i.d. data with $0<\sigma^2<\infty$, prove that $\sqrt n(\bar X_n-\mu)/\sigma$ converges in distribution to a standard normal variable.",
        r"The weak law tells us the error shrinks. How large is it typically, and what shape do the fluctuations have? Multiplying by $\sqrt n$ keeps the variance of the rescaled error fixed.",
        r"Centering removes the linear CF term. Dividing each standardized draw by $\sqrt n$ makes its quadratic contribution of order $1/n$, just large enough to survive the product of $n$ factors.",
        r"Combine the second derivative in {{moments}} with {{levy}}. Compare the $1/n$ scaling in {{weak-law}}. {{berry-esseen}} then asks how accurate the normal approximation is."),
    'rates': context(
        r"For i.i.d. observations with $\mathbb E|X_1|^r<\infty$ and $1\le r<2$, prove $n^{1-1/r}(\bar X_n-\mu)\xrightarrow{P}0$.",
        r"The mean may exist while the variance is infinite. A moment between orders one and two can still tell us how fast the error shrinks. For $r=3/2$, even multiplying the error by $n^{1/3}$ leaves a vanishing quantity.",
        r"Subtract the constant and linear terms of the complex exponential. Bound the remaining error differently for small and large inputs, then use the available moment to justify taking a limit inside the expectation.",
        r"At $r=1$ this recovers {{weak-law}}. At $r=2$ the quadratic term can survive, exactly as in {{clt}}. {{stochastic-order}} gives shorthand for these rates."),
    'stochastic-order': context(
        r"Show that $Z_n\xrightarrow{d}Z$ for a real random variable $Z$ implies $Z_n=O_p(1)$, meaning the sequence is bounded in probability.",
        r"A normal limit has unbounded support. We still need to know that extremely large values have uniformly small probability before multiplying by an estimation error.",
        r"First choose how much tail probability you can tolerate. Find a wide interval for the limit law whose endpoints have no atoms. Only then use convergence of the CDFs at those endpoints.",
        r"{{clt}} gives an example of a sequence with a weak limit. {{slutsky}} and {{delta}} use this bound to control products involving errors that vanish in probability."),
    'berry-esseen': context(
        r"Show by example that the largest CDF error in the normal approximation need not shrink faster than $1/\sqrt n$.",
        r"Berry–Esseen gives an upper bound. Could a better universal rate be hiding behind a loose inequality? Even a fair coin, which has every moment, gives an obstruction.",
        r"With an even number of tosses, exactly half heads has positive probability. A continuous curve cannot follow both sides of the resulting jump. Estimate the jump to get a lower bound on the error.",
        r"{{clt}} establishes the limit without a rate. Compare a bounded ratio with a vanishing ratio in {{stochastic-order}}. {{bootstrap}} uses the Berry–Esseen upper bound conditionally."),
    'bootstrap': context(
        r"With i.i.d. data, positive variance and a finite third absolute moment, show that the conditional CDF of $\sqrt n(\bar X_n^*-\bar X_n)$ approaches the CDF of $\sqrt n(\bar X_n-\mu)$ uniformly, almost surely.",
        r"We usually see just one sample. If we resample from it, can the spread of the new means stand in for the uncertainty we would see across independent experiments?",
        r"Hold the observed data fixed. Compare each distribution to a normal curve, then show that the empirical and population scales agree in the limit.",
        r"{{berry-esseen}} controls both approximation errors. {{sample-variance}} explains the scale estimate. For the almost sure conclusion we use the stronger law proved in {{subsequences}}."),
    'probability-law': context(
        r"Prove that convergence in probability of $X_n$ to $X$ implies convergence in distribution, by comparing their CDFs at every continuity point of $F_X$.",
        r"The first statement compares two values on the same outcome. The second compares the proportions lying below a threshold. How can a bound on the distance between two values control those proportions?",
        r"Except on a rare event, the values differ by at most $\varepsilon$. Move the threshold left and right by that amount to obtain two bounds. Take the sample-size limit before shrinking the tolerance.",
        r"{{weak-law}} treats the special reverse implication for a constant limit. {{slutsky}} reuses this threshold argument to absorb a small random shift."),
    'moments-tails': context(
        r"For $r>0$, show that $\mathbb E|X|^r<\infty$ exactly when $\sum_{n\ge1}n^{r-1}\mathbb P(|X|>n)$ is finite.",
        r"Sometimes we know how frequently extreme observations occur but have no convenient density to integrate. This test turns that tail information into a moment condition.",
        r"Express the moment as an area under a weighted tail curve. Split the area into unit intervals. Because the tail probability decreases, its endpoint values give upper and lower sums.",
        r"When $r=1$ the weights disappear. {{borel-cantelli}} turns summable probabilities into statements about entire paths. {{strong-law}} combines the two tools to control extreme observations."),
    'almost-sure': context(
        r"Prove that almost sure convergence is equivalent to the following test. For every tolerance $\varepsilon>0$, the probability of even one error larger than $\varepsilon$ from time $k$ onward tends to zero as $k$ grows.",
        r"A measurement can be accurate at any single late time and still fail again and again along a path. Almost sure convergence asks whether the path eventually stays accurate.",
        r"Group all future errors into one event. As the cutoff advances these events shrink. Their intersection captures errors that recur forever. The tolerances $1,1/2,1/3,\ldots$ suffice to test every positive tolerance.",
        r"Compare the single-time condition in {{probability-law}}. {{borel-cantelli}} gives ways to decide whether those repeated errors occur, and {{subsequences}} applies them to averages."),
    'borel-cantelli': context(
        r"Prove that mutually independent events $A_n$ with $\sum_n\mathbb P(A_n)=\infty$ occur infinitely often with probability one.",
        r"Each event can become very unlikely while there are still enough independent chances for it to recur forever. Divergence alone cannot settle the question when the events are dependent.",
        r"Study the opposite event. If hits ever stop, some cutoff has no hits after it. For a fixed cutoff, independence lets us multiply the probabilities of missing each chance in a finite block.",
        r"{{almost-sure}} identifies infinitely many errors as the obstacle to pathwise convergence. {{strong-law}} uses the contrapositive to deduce a finite mean from stable averages."),
    'mapping': context(
        r"Assume $X_n\xrightarrow{P}X$ and $g$ is measurable and continuous at $X$ with probability one. Prove that $g(X_n)\xrightarrow{P}g(X)$.",
        r"We often need the square, logarithm or reciprocal of an estimate. Ordinary continuity acts on converging numbers, but convergence in probability alone need not give convergence along whole paths.",
        r"Start with any subsequence. Extract a further one whose error probabilities are summable. On almost every path we can now apply ordinary continuity. Explain why this rules out every possible bad subsequence.",
        r"{{borel-cantelli}} supplies the extraction argument. {{studentization}} applies the result to an inverse standard deviation, and {{delta}} applies it to a slope."),
    'slutsky': context(
        r"Suppose $X_n\xrightarrow{d}X$, $A_n\xrightarrow{P}a$ and $B_n\xrightarrow{P}b$ for constants $a,b$. Show that $A_nX_n+B_n\xrightarrow{d}aX+b$ without assuming independence.",
        r"We usually estimate a scale or a shift from the same sample as the main statistic. This makes them dependent. We need to know when using those estimates preserves the limiting law.",
        r"First deal with a small additive error. Then show that a small error in a multiplier still produces a small product. These two facts let us replace the random coefficients by their limits.",
        r"Use the CDF bounds from {{probability-law}} and the tightness result from {{stochastic-order}}. {{studentization}} and {{likelihood}} both use the resulting replacement rule."),
    'studentization': context(
        r"For i.i.d. data with finite positive variance, prove that $\sqrt n(\bar X_n-\mu)/S_n$ converges in law to $N(0,1)$, where $S_n$ is the sample standard deviation.",
        r"The classical CLT divides by the true standard deviation. We rarely know it. Can the same observations supply both the numerator and the scale for a normal approximation?",
        r"Separate the numerator from the reciprocal scale. The numerator has a limiting distribution and the reciprocal approaches a constant. Check why a sample with zero spread becomes negligible.",
        r"Combine variance consistency from {{sample-variance}}, the CLT from {{clt}}, and the replacement rule from {{slutsky}}. {{mapping}} justifies taking the reciprocal square root."),
    'delta': context(
        r"If $\sqrt n(\hat\theta_n-\theta)$ has a normal limit $Z$ and $g$ is differentiable at $\theta$, show that the scaled error after transformation has limit $g'(\theta)Z$.",
        r"A study may estimate a probability but report its log odds. A small error can grow or shrink under that transformation. The local slope tells us how much.",
        r"Write the transformed error as the original error times a slope. Define the slope even when the estimate equals the target. This makes it continuous at the one point that matters.",
        r"{{stochastic-order}} supplies consistency from the scaled limit. {{mapping}} and {{slutsky}} handle the slope and the product. The estimator in {{likelihood}} is one possible input."),
    'strong-law': context(
        r"Suppose i.i.d. sample means converge almost surely to a finite constant $c$. Prove that $\mathbb E|X_1|<\infty$ and that $c=\mathbb E X_1$.",
        r"The weak law uses a finite first absolute moment. Is it really necessary? A single observation comparable in size to the entire sample can move the average by a fixed amount.",
        r"Compare two consecutive averages to isolate the newest observation. A convergent path cannot keep making large jumps. Independence converts that observation into a restriction on the tail probabilities.",
        r"Use {{borel-cantelli}} and the tail-sum test in {{moments-tails}} to deduce integrability. {{weak-law}} identifies the constant. {{subsequences}} proves the converse."),
    'subsequences': context(
        r"Finish the other direction of the strong law. For i.i.d. integrable observations, prove $\bar X_n\to\mu$ almost surely for all sample sizes, even if the variance is infinite.",
        r"Truncation controls isolated large observations. We still have to stop the many smaller fluctuations from accumulating. Summing a separate variance bound at every sample size can fail.",
        r"Check a sequence of geometrically spaced sample sizes first. For nonnegative data, the partial sums can only increase, so neighboring checkpoints bound the intervening sums. Then let the spacing ratio approach one.",
        r"{{strong-law}} shows why truncating a few large observations preserves the limit. {{borel-cantelli}} controls the checkpoint errors. Compare this guarantee along almost every path with the single-time probability bound in {{weak-law}}."),
    'likelihood': context(
        r"For a consistent interior solution of the score equation with finite positive information and the stated curvature control, derive the limiting normal law of $\sqrt n(\hat\theta_n-\theta_0)$ and its variance $1/I(\theta_0)$.",
        r"Consistency says the estimate approaches the true parameter. To report uncertainty we need its typical error. A steeply curved log likelihood moves its maximizer less in response to the same random change in slope.",
        r"Expand the score between the true value and its estimated zero. Solve for the error as a ratio. Check separately that the score has a normal limit after scaling and that the normalized curvature stabilizes even at a random intermediate point.",
        r"{{clt}} supplies the score limit. {{slutsky}} combines it with the curvature limit. {{delta}} then lets us report a smooth transformation of the fitted parameter."),
}

# These three practice problems use their own worked solutions instead of lesson steps.
practice_contexts = {
    'normalizations': context(
        r"For independent fair signs, compare the limiting laws of the sum divided by $n$ and the same sum divided by $\sqrt n$.",
        r"Both statistics use exactly the same tosses. Why does one settle at a constant while the other retains random fluctuations?",
        r"Write each CF as a power of a cosine. Track the size of the quadratic term after all $n$ factors are combined.",
        r"{{moments}} gives the local expansion. The two scales explain the different conclusions of {{weak-law}} and {{clt}}."),
    'one-sided-mgf': context(
        r"Construct a variable with a finite moment generating function for every positive argument but an infinite first absolute moment.",
        r"A decaying exponential can conceal a heavy tail. Checking the moment generating function only on one side of zero can therefore give misleading evidence about moments.",
        r"Make the heavy tail point to the left. Bound its exponential for positive arguments, then calculate the absolute mean separately from its tail probabilities.",
        r"Revisit the two-sided MGF assumption in {{characteristic-functions}} and the moment test of {{moments-tails}}."),
    'tower': context(
        r"Prove that conditioning first on finer information and then on coarser information gives the same prediction as conditioning directly on the coarser information.",
        r"Imagine predicting a score using a student’s class and study hours, then averaging those predictions within each class. Why should this reproduce the class-level prediction?",
        r"Test the defining integral identity on each event in the smaller collection. Such an event also belongs to the larger collection, so both predictions can be compared with the same original variable.",
        r"{{bootstrap}} distinguishes averaging over resamples with the data fixed from averaging over different data sets. The tower property explains how these two averages fit together."),
}
