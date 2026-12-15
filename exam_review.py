"""Original study prompts and worked explanations aligned to the 2018 SS 9657 final.

The question numbers and marks refer to that paper. The prompts are paraphrased.
No source PDF is needed for the build or included in the site.
"""


def part(code, marks, title, lessons, prompt, hint, method, steps, check):
    return dict(code=code, marks=marks, title=title, lessons=lessons.split(),
                prompt=prompt, hint=hint, method=method,
                steps=[line.split(' :: ', 1) for line in steps.strip().splitlines()],
                check=check)


paper = [
    part('1a', 4, 'Which cutoffs count?', 'levy probability-law',
         r"Define convergence in distribution using cumulative distribution functions. Explain why testing at every real cutoff would be too demanding.",
         r"Try a deterministic sequence just to the right of zero. What happens when you use zero itself as the cutoff?",
         r"A CDF counts the probability on one side of a cutoff. A tiny movement can carry a whole point mass across that cutoff.",
         r"""
Write the test :: Let $F_n(x)=\mathbb P(X_n\le x)$ and $F(x)=\mathbb P(X\le x)$. We write $X_n\xrightarrow{d}X$ if $F_n(x)\to F(x)$ at every continuity point $x$ of $F$.
Show why jumps are special :: Let $X_n=1/n$ and $X=0$ with probability one. For fixed $x<0$, both CDFs are zero. For fixed $x>0$, both eventually equal one. Thus the laws converge.
Test the jump :: At $x=0$, $F_n(0)=0$ for every $n$ while $F(0)=1$. Requiring this cutoff would reject even this sequence of constants approaching its target.
""", r"Convergence at a jump can happen. The definition simply does not require it."),
    part('1b', 4, 'Two meanings of a small error', 'stochastic-order rates',
         r"Write the probability definitions of $X_n=o_p(1)$ and $X_n=O_p(1)$. Give an example that separates them.",
         r"Who gets to choose the size cutoff? Keep the cutoff separate from the allowed probability of missing it.",
         r"Both definitions ask about the tail of $|X_n|$. What changes is which threshold must work.",
         r"""
Vanishing in probability :: $X_n=o_p(1)$ means that for every $\varepsilon>0$, $\mathbb P(|X_n|>\varepsilon)\to0$. Even the smallest fixed tolerance must eventually be met with high probability.
Bounded in probability :: $X_n=O_p(1)$ means that for every $\eta>0$ there are a finite $M>0$ and an index $N$ such that $\mathbb P(|X_n|>M)<\eta$ for all $n\ge N$. The cutoff may depend on $\eta$.
Separate them :: A constant sequence $X_n=1$ satisfies the second test with $M=2$ but fails the first at $\varepsilon=1/2$. Any sequence passing the first test passes the second, by taking $M=1$.
""", r"Do not choose a new $M$ at every sample size. One cutoff must work for the entire tail of the sequence."),
    part('1c', 4, 'Small average error, recurring mistakes', 'almost-sure moments-tails',
         r"Define almost sure convergence. Construct a sequence converging to zero in $r$th mean for $r>0$ but failing to converge to zero almost surely.",
         r"Scan short intervals across the unit interval. Each position gets visited once per pass, even as the window gets narrower.",
         r"To make average error small, shrink the flagged fraction of outcomes. To defeat pathwise convergence, arrange for each outcome to be flagged repeatedly.",
         r"""
State the pathwise condition :: Almost sure convergence means $\mathbb P(\{\omega:X_n(\omega)\to X(\omega)\})=1$. The outcome $\omega$ is held fixed along a path.
Build the scan :: Draw $U$ uniformly on $[0,1)$ once. In row $m\ge0$, for $j=0,\ldots,2^m-1$, set $n=2^m+j$. Let $X_n$ be 1 when $j/2^m\le U<(j+1)/2^m$ and 0 otherwise. Row 1 scans two halves. Row 2 scans four quarters.
Compute both tests :: Since $X_n$ is zero or one, $\mathbb E|X_n|^r=2^{-m}\to0$ for every $r>0$. But each fixed $U$ is hit once in every row and missed infinitely often. Its values keep switching, so no path converges.
""", r"Use the same draw throughout. This dependence is what makes the moving-window argument work."),
    part('1d', 4, 'How the four modes fit together', 'probability-law moments-tails almost-sure weak-law',
         r"Relate convergence almost surely, in $r$th mean, in probability and in distribution. Identify special conditions under which an implication reverses.",
         r"Draw two arrows entering convergence in probability and one leaving it. Think about constant targets and bounded errors.",
         r"Track what each test controls. Entire paths and average powered errors each control the chance of a large error. That probability can in turn control CDFs.",
         r"""
Draw the implications :: Almost sure convergence implies convergence in probability by applying dominated convergence to the indicators of errors larger than $\varepsilon$. For $r>0$, convergence in $L^r$ implies convergence in probability by Markov’s inequality. Convergence in probability implies convergence in distribution by squeezing CDFs around a continuity point.
Reverse an arrow for constants :: If $X_n\xrightarrow{d}c$ for a constant $c$, then for any $\varepsilon>0$ the CDFs at $c-\varepsilon$ and $c+\varepsilon$ tend to 0 and 1 respectively. Their tail bounds give $X_n\xrightarrow{P}c$.
Reverse another under a bound :: If $|X_n-X|\le B$ almost surely for a fixed finite $B$ and $X_n\xrightarrow{P}X$, split the expectation at $\varepsilon$. It is at most $\varepsilon^r+B^r\mathbb P(|X_n-X|>\varepsilon)$. First send $n$ to infinity, then $\varepsilon$ to zero. For variables in $L^r$ this gives convergence in $L^r$.
Keep the missing arrows in mind :: The moving window in 1(c) passes the moment test but fails the path test. Conversely, for one uniform $U$ on $[0,1]$, set $X_n=n^{1/r}\mathbf1_{\{U\le1/n\}}$. It tends to zero almost surely but its $r$th absolute moment is always 1. Finally, if $X$ is a fair sign and $X_n=-X$, the laws match but the paired error is always 2.
""", r"A constant limit makes convergence in law and in probability equivalent. It does not automatically give almost sure convergence."),
    part('1e', 4, 'Derive a normal limit with characteristic functions', 'characteristic-functions moments levy clt',
         r"State Lévy’s continuity theorem. Use it to obtain the central limit theorem for independent, identically distributed observations with a finite second moment.",
         r"Center the draws first. Which term in the expansion of the characteristic function survives after multiplying $n$ factors?",
         r"A characteristic function converts the standardized sum into a power. Recognize the function obtained in the limit and use Lévy to return to distributions.",
         r"""
State the theorem :: Convergence in law to $X$ is equivalent to pointwise convergence of characteristic functions to $\varphi_X$ on the real line. More generally, if the pointwise limit exists everywhere and is continuous at zero, it is a characteristic function and the laws converge to its law.
Standardize :: Write $\mu=\mathbb E X_1$ and $\sigma^2=\operatorname{Var}(X_1)$. For $\sigma>0$, set $Y_j=(X_j-\mu)/\sigma$. Then $\mathbb E Y_j=0$ and $\mathbb E Y_j^2=1$. The second-order expansion gives $\varphi_Y(u)=1-u^2/2+o(u^2)$ near zero.
Multiply the factors :: For $Z_n=\sum_{j=1}^n Y_j/\sqrt n$, independence gives $\varphi_{Z_n}(t)=[\varphi_Y(t/\sqrt n)]^n$. At fixed $t$ this is $$[1-t^2/(2n)+o(1/n)]^n\to e^{-t^2/2}.$$
Identify the law :: This is the characteristic function of $N(0,1)$. Lévy gives $Z_n\xrightarrow{d}N(0,1)$, equivalently $\sqrt n(\bar X_n-\mu)\xrightarrow{d}N(0,\sigma^2)$. If $\sigma=0$, the centered observations are zero almost surely and the latter limit is the constant zero.
""", r"State the positive variance condition before dividing. Finite second moment alone allows zero variance."),
    part('1f', 5, 'Use Slutsky in a statistical example', 'slutsky sample-variance studentization',
         r"State Slutsky’s theorem and show how to obtain a useful statistic when the population standard deviation is unknown.",
         r"Take the standard central limit theorem and multiply by a ratio that approaches one.",
         r"One factor keeps a nontrivial distribution. A second factor approaches a constant, even if it uses the same data.",
         r"""
State the rule :: If $T_n\xrightarrow{d}T$ and $V_n\xrightarrow{P}v$ for constant $v$, then $T_n+V_n\xrightarrow{d}T+v$ and $T_nV_n\xrightarrow{d}vT$. If $v\ne0$, the ratio converges in law to $T/v$ with any convention for zero denominators.
Set up the sample :: For i.i.d. observations of mean $\mu$ and variance $0<\sigma^2<\infty$, let $S_n^2=n^{-1}\sum_j(X_j-\bar X_n)^2$. The weak law on $X_j$ and $X_j^2$ gives $S_n^2\xrightarrow{P}\sigma^2$. Continuity gives $\sigma/S_n\xrightarrow{P}1$.
Combine the pieces :: By the CLT the first factor tends in law to a standard normal. Slutsky gives $$\frac{\sqrt n(\bar X_n-\mu)}{\sigma}\frac{\sigma}{S_n}\xrightarrow{d}N(0,1).$$ The statistic uses $S_n$ in place of $\sigma$. Assign zero when $S_n=0$, an event whose probability tends to zero.
""", r"Independence between the sample mean and sample variance is unnecessary. State exactly which quantity approaches a constant."),
    part('2a', 7, 'Multiply two pathwise limits', 'almost-sure mapping',
         r"On one probability space suppose $X_n\to X$ and $Y_n\to Y$ almost surely, with finite real limits. Prove almost sure convergence of their product to $XY$.",
         r"Before doing algebra, find one set of outcomes where both ordinary numerical limits hold.",
         r"Fix the randomness first. On a path where both limits exist this is an ordinary calculus problem.",
         r"""
Find the common paths :: Let $A$ and $B$ be the events on which the first and second sequences converge to their stated targets. Both have probability one. The complement of their intersection has probability at most $\mathbb P(A^c)+\mathbb P(B^c)=0$.
Fix a path :: For any $\omega\in A\cap B$, write $x_n=X_n(\omega)$, $y_n=Y_n(\omega)$ and similarly $x,y$ for the limits. The convergent sequence $x_n$ is bounded.
Control the difference :: Add and subtract $x_ny$ to obtain $$|x_ny_n-xy|\le |x_n||y_n-y|+|y||x_n-x|.$$ Both terms vanish. This proves the product limit on a probability-one event.
""", r"The bounds on individual paths may differ. No independence or common deterministic bound is required."),
    part('2b', 6, 'Add two estimates that converge in probability', 'probability-law mapping',
         r"Assume $X_n\xrightarrow{P}X$ and $Y_n\xrightarrow{P}Y$ on one probability space. Prove $X_n+Y_n\xrightarrow{P}X+Y$ directly.",
         r"Give each estimate half the total error allowance.",
         r"If both errors stay within their own allowances, the sum stays within its allowance. A failure of the sum therefore implies a failure of at least one part.",
         r"""
Fix a tolerance :: Take $\varepsilon>0$ and set $U_n=X_n-X$ and $V_n=Y_n-Y$. The error of the sum is $U_n+V_n$.
Compare the events :: By the triangle inequality, if $|U_n|\le\varepsilon/2$ and $|V_n|\le\varepsilon/2$, then $|U_n+V_n|\le\varepsilon$.
Bound the probability :: Write $p_n=\mathbb P(|U_n|>\varepsilon/2)$ and $q_n=\mathbb P(|V_n|>\varepsilon/2)$. The union bound gives $$\mathbb P(|U_n+V_n|>\varepsilon)\le p_n+q_n.$$ Both probabilities tend to zero by assumption. This holds for every positive tolerance.
""", r"Add the two upper bounds. The two failure events may overlap."),
    part('2c', 7, 'Can a sequence have two probability limits?', 'probability-law almost-sure',
         r"Suppose the same sequence $X_n$ converges in probability both to $X$ and to $Y$. Prove that $\mathbb P(X=Y)=1$.",
         r"Imagine the two proposed targets separated by a gap. Insert the common estimate between them.",
         r"The distance between the targets is bounded by two approximation errors. Its distribution stays fixed while those errors shrink.",
         r"""
Insert the same estimate :: For $\varepsilon>0$, use $|X-Y|\le |X-X_n|+|X_n-Y|$. A gap larger than $\varepsilon$ forces at least one term above $\varepsilon/2$.
Let the sample size grow :: The two error probabilities are $\mathbb P(|X-X_n|>\varepsilon/2)$ and $\mathbb P(|X_n-Y|>\varepsilon/2)$. Their sum bounds $\mathbb P(|X-Y|>\varepsilon)$ from above by the union bound. That sum tends to zero. The probability of the gap stays fixed as $n$ varies, so it must be zero.
Remove the tolerance :: Every positive gap exceeds $1/m$ for some positive integer $m$. Thus $\{X\ne Y\}=\bigcup_{m\ge1}\{|X-Y|>1/m\}$ is a countable union of probability-zero events. Its probability is zero.
""", r"Conclude equality almost surely. Two versions can differ on a null event."),
    part('3a', 6, 'From average size to a tail bound', 'moments-tails weak-law',
         r"State and prove Markov’s inequality. Explain which assumption lets the pointwise comparison work.",
         r"Replace each outcome above the threshold by the threshold itself, and the others by zero.",
         r"The original average pays at least the threshold for every outcome in the upper tail. An indicator lets us count those outcomes.",
         r"""
State the result :: If $Y\ge0$ almost surely and $a>0$, then $\mathbb P(Y\ge a)\le \mathbb E[Y]/a$. The bound is useful when the expectation is finite.
Check both cases :: Let $A=\{Y\ge a\}$. On $A$ we know $Y\ge a$. Elsewhere $Y\ge0$. Together these give $Y\ge a\mathbf1_A$ almost surely.
Take expectations :: Monotonicity and $\mathbb E[\mathbf1_A]=\mathbb P(A)$ give $\mathbb E[Y]\ge a\mathbb P(A)$. Divide by $a>0$ to finish.
""", r"For a signed error use its absolute value or square. Applying this to the squared centered error gives Chebyshev’s inequality."),
    part('3b', 8, 'Why small coefficient errors disappear', 'stochastic-order slutsky',
         r"Given $X_n\xrightarrow{d}X$ with a real limit, prove $X_n=O_p(1)$. Then justify Slutsky’s theorem using $o_p(1)$ and $O_p(1)$.",
         r"Choose two continuity points in the tails of the limiting distribution. Split the error of a random multiplier from its constant part.",
         r"Most of the probability remains in a fixed interval. Inside that interval a small coefficient error can only move a value a little.",
         r"""
Get a fixed cutoff :: Write $F_n,F$ for the CDFs. For $\eta>0$, pick $M$ so large that $F(-M)+1-F(M)<\eta/2$, choosing both endpoints away from the countably many jumps. The two tails give $$\mathbb P(|X_n|>M)\le F_n(-M)+1-F_n(M).$$ By CDF convergence the right side is eventually below $\eta$. This is $O_p(1)$.
Control a product :: If $U_n=o_p(1)$, fix $\varepsilon>0$. On $|X_n|\le M$ the product can exceed $\varepsilon$ in magnitude only when $|U_n|>\varepsilon/M$. So $\mathbb P(|U_nX_n|>\varepsilon)$ is bounded by the sum of $\mathbb P(|X_n|>M)$ and $\mathbb P(|U_n|>\varepsilon/M)$. Make the first term arbitrarily small by choosing $M$, then send $n$ to infinity with $M$ fixed. Hence $U_nX_n=o_p(1)$.
Separate the constants :: For $A_n\xrightarrow{P}a$ and $B_n\xrightarrow{P}b$, subtract $W_n=aX_n+b$ from $A_nX_n+B_n$. The remainder $R_n=(A_n-a)X_n+(B_n-b)$ is $o_p(1)$ by the product bound and the sum argument in 2(b).
Justify the final shift :: By continuous mapping $W_n\xrightarrow{d}aX+b$. For any $\delta>0$, the CDF of $W_n+R_n$ at $x$ lies between $F_{W_n}(x-\delta)-p_n$ and $F_{W_n}(x+\delta)+p_n$, where $p_n=\mathbb P(|R_n|>\delta)\to0$. At a continuity point $x$ of the limit, first let $n$ grow, then shrink $\delta$ through values with both endpoints continuous. Both bounds approach the required CDF.
""", r"Avoid using Slutsky to justify its own last step. The CDF bounds supply that step independently."),
    part('3c', 8, 'A weak law for dependent observations', 'weak-law moments-tails',
         r"Suppose $\mathbb E X_i=0$, $\mathbb E X_i^2\le\sigma^2<\infty$ and $|\operatorname{Cov}(X_i,X_j)|\le C/(j-i)$ for $i<j$ and a fixed $C>0$. Prove that their sample mean tends to zero in probability.",
         r"Index pairs by their separation $h=j-i$. In an array of length $n$, how many pairs are $h$ positions apart?",
         r"Independence would erase the covariance terms. Here we keep them and show that even their combined contribution becomes small after division by $n^2$.",
         r"""
Expand the variance :: For $S_n=\sum_{i=1}^n X_i$, the diagonal terms sum to at most $n\sigma^2$. Each off-diagonal pair appears twice. Thus $$\operatorname{Var}(S_n)\le n\sigma^2+2C\sum_{i<j\le n}\frac1{j-i}.$$
Count by distance :: For lag $h$, pairs start at $i=1,\ldots,n-h$. For example, with five entries there are three pairs at distance two. For $n\ge2$, $$\sum_{h=1}^{n-1}\frac{n-h}{h}\le n(1+\log n).$$ This uses the integral bound on the harmonic sum.
Divide by the squared sample size :: The variance of $S_n/n$ is at most $[\sigma^2+2C(1+\log n)]/n$, which tends to zero. Its mean is zero.
Turn variance into probability :: For every $\varepsilon>0$, Chebyshev gives $$\mathbb P(|S_n/n|>\varepsilon)\le\frac{\operatorname{Var}(S_n/n)}{\varepsilon^2}\to0.$$
""", r"Covariance measures how centered values vary together. The bound applies to its absolute value, so it controls both positive and negative terms. Do not drop the off-diagonal terms."),
    part('4a', 7, 'Prove both Borel–Cantelli lemmas', 'borel-cantelli almost-sure',
         r"For events $A_1,A_2,\ldots$, state and prove both Borel–Cantelli lemmas. Specify exactly where independence enters.",
         r"In the finite-sum case study another hit after time $k$. In the divergent case study no hits at all after time $k$.",
         r"An infinite sequence of hits means every tail contains a hit. That lets us replace a statement about an entire path with limits of event probabilities.",
         r"""
Name the event :: Write $H=\bigcap_{k\ge1}\bigcup_{n\ge k}A_n$ for infinitely many hits. The union is a hit at some time from $k$ onward. The intersection requires this for every $k$.
First lemma :: If $\sum_n\mathbb P(A_n)<\infty$, then $\mathbb P(H)=0$. Indeed, for every $k$, $\mathbb P(H)\le\sum_{n\ge k}\mathbb P(A_n)$ by the union bound. This tail tends to zero. No independence is needed.
Second lemma :: If the events are mutually independent and $\sum_n\mathbb P(A_n)=\infty$, then $\mathbb P(H)=1$. Fix $k$ and write $p_n=\mathbb P(A_n)$. Independence gives the probability of no hits from $k$ to $m$ as $$\prod_{n=k}^m(1-p_n)\le\exp\left(-\sum_{n=k}^m p_n\right).$$ Here $1-x\le e^{-x}$.
Finish the infinite tail :: For fixed $k$ the exponent tends to minus infinity as $m$ grows. Continuity from above gives probability zero of never hitting again from $k$ on. A countable union over $k$ is the event of finitely many hits, so it too has probability zero.
""", r"Independence is used for the finite product. Divergence of the sum alone does not imply infinitely many hits."),
    part('4b', 7, 'A direct fourth-moment strong law', 'borel-cantelli strong-law moments-tails',
         r"Let the $X_i$ be i.i.d. with $\mathbb E X_1^4<\infty$. Prove almost sure convergence of the sample mean to $\mathbb E X_1$ directly, without invoking the strong law.",
         r"Try Markov’s inequality with a fourth power. In an expansion of a fourth power, which terms contain an index appearing just once?",
         r"To apply the first Borel–Cantelli lemma, make the error probabilities summable. The second moment typically gives only a $1/n$ bound. A fourth power gives an extra factor of $1/n$.",
         r"""
Center first :: Put $\mu=\mathbb E X_1$, $Z_i=X_i-\mu$, $S_n=\sum_{i=1}^n Z_i$, $\sigma^2=\mathbb E Z_1^2$ and $m_4=\mathbb E Z_1^4$. These are finite by the fourth-moment assumption. The $Z_i$ remain independent and have mean zero.
Count surviving terms :: In $S_n^4$, a term with an index appearing only once has zero expectation by independence and centering. All four indices equal gives $nm_4$. Two different pairs give six arrangements per unordered pair, each of expectation $\sigma^4$. Hence $$\mathbb E S_n^4=nm_4+3n(n-1)\sigma^4.$$
Sum the error bounds :: For $\varepsilon>0$, Markov gives $\mathbb P(|S_n/n|>\varepsilon)\le\mathbb E S_n^4/(n^4\varepsilon^4)$. This is bounded by $(m_4+3\sigma^4)/(n^2\varepsilon^4)$, summable in $n$.
Cover every tolerance :: For each $\varepsilon=1/m$ with positive integer $m$, the first lemma gives only finitely many errors almost surely. Intersect these countably many probability-one events. Then $S_n/n\to0$ almost surely, so $\bar X_n\to\mu$ almost surely.
""", r"A variance bound alone proves a weak law here. Its divergent upper-bound series cannot complete this particular pathwise argument."),
    part('4c', 8, 'Control every partial sum in a tail', 'subsequences almost-sure borel-cantelli',
         r"State Kolmogorov’s maximal inequality. For independent $X_i$ of finite variance with $\sum_{i\ge1}\operatorname{Var}(X_i)/i^2<\infty$, prove that $\sum_{i=1}^n(X_i-\mathbb E X_i)/i$ converges almost surely to a finite random variable.",
         r"Convergence of a series means its late partial sums get arbitrarily close to each other. Bound the maximum deviation from one fixed starting sum, then compare two arbitrary late sums.",
         r"A single endpoint can hide a large excursion. A [[maximal|maximal inequality]] controls the chance of any excursion in a block. The [[cauchy|Cauchy criterion]] then gives a finite limit without requiring its value in advance.",
         r"""
State the inequality :: For independent centered variables $Z_i$ with finite variances let $S_j=\sum_{i=1}^j Z_i$. At any threshold $a>0$, $$\mathbb P\left(\max_{1\le j\le n}|S_j|\ge a\right)\le\frac{\sum_{i=1}^n\operatorname{Var}(Z_i)}{a^2}.$$
Apply it to a block :: Set $Z_i=(X_i-\mathbb E X_i)/i$. These variables are centered and independent with variances $\operatorname{Var}(X_i)/i^2$. The remaining variance $v_m=\sum_{i>m}\operatorname{Var}(Z_i)$ tends to zero. For fixed $n>m$ the probability that some $m<k\le n$ has $|S_k-S_m|>\varepsilon/2$ is at most $4v_m/\varepsilon^2$.
Extend to the entire tail :: The block events increase as $n$ grows. By continuity from below the probability that any $k>m$ violates this bound is still at most $4v_m/\varepsilon^2$.
Compare two late sums :: Let $B_m$ be the event that some $j,k\ge m$ have $|S_j-S_k|>\varepsilon$. At least one of them must differ from $S_m$ by more than $\varepsilon/2$. Thus $\mathbb P(B_m)\le4v_m/\varepsilon^2\to0$. The events $B_m$ decrease, so their intersection has probability zero.
Use completeness :: Repeat at tolerances $1,1/2,1/3,\ldots$. Outside a countable union of null events, the real partial sums are Cauchy and converge to a finite limit $Y$. Define $Y=0$ on the exceptional event to get a random variable everywhere.
""", r"The deviation events anchored at $S_m$ need not decrease with $m$. The two-index events $B_m$ do decrease. This is the reason for the extra comparison."),
    part('5a', 6, 'A weak law with no finite mean', 'weak-law strong-law moments-tails',
         r"State the usual i.i.d. weak law. Now let independent identically distributed $X_i$ have density $f(x)=c/(x^2\log|x|)$ for $|x|>2$ and zero elsewhere, with $c$ the positive normalizing constant. Show $\bar X_n\xrightarrow{P}0$.",
         r"Use the same cutoff $n$ for the entire batch of size $n$. Separately control the chance that a value changes and the variance of the modified mean.",
         r"Symmetry makes the mean zero after [[truncation|truncation]]. The original variable has no finite absolute mean, so the usual theorem alone cannot justify this example.",
         r"""
State the usual theorem :: If $X_i$ are i.i.d. and $\mathbb E|X_1|<\infty$, then $\bar X_n\xrightarrow{P}\mathbb E X_1$. In this example $\mathbb E|X_1|=2c\int_2^\infty dx/(x\log x)=\infty$ since the antiderivative is $\log\log x$.
Truncate a row :: For $n>2$ let $Y_{n,i}=X_i\mathbf1_{\{|X_i|\le n\}}$ and $\bar Y_n=n^{-1}\sum_{i=1}^nY_{n,i}$. These bounded variables are independent within the row and have mean zero by symmetry.
Control changes :: The chance of altering at least one observation is at most $n\mathbb P(|X_1|>n)$. On $x>n$, use $1/\log x\le1/\log n$ to get $$n\mathbb P(|X_1|>n)\le\frac{2cn}{\log n}\int_n^\infty x^{-2}\,dx=\frac{2c}{\log n}\to0.$$
Control the new mean :: Independence and zero means give $$\operatorname{Var}(\bar Y_n)=\frac{2c}{n}\int_2^n\frac{dx}{\log x}.$$ For $n>4$ split at $\sqrt n$. Below it the integrand is at most $1/\log 2$, and above it at most $2/\log n$. The variance is therefore bounded by $$2c\left[\frac{1}{\sqrt n\log 2}+\frac{2}{\log n}\right]\to0.$$
Recombine :: For each $\varepsilon>0$, $\mathbb P(|\bar X_n|>\varepsilon)$ is at most the probability of a change plus $\operatorname{Var}(\bar Y_n)/\varepsilon^2$ by Chebyshev. Both terms vanish, proving the claim.
""", r"Symmetry of the original density does not give a mean of zero here. The positive and negative parts both have infinite expectation. Only the truncated means are zero."),
    part('5b', 5, 'Why the strong law fails for the same density', 'strong-law borel-cantelli moments-tails',
         r"For i.i.d. observations with density $c/(x^2\log|x|)$ on $|x|>2$ and zero elsewhere, state Kolmogorov’s i.i.d. strong law and show that their average cannot converge to zero almost surely.",
         r"If two consecutive averages both settle at zero, what must happen to $X_n/n$? Compare this with the tail-sum test.",
         r"At one fixed late time a very large observation is unlikely. Over an infinite stream, independence gives infinitely many chances for large observations to break convergence.",
         r"""
State the strong law :: For i.i.d. observations with $\mathbb E|X_1|<\infty$, the sample mean converges almost surely to $\mathbb E X_1$. In the i.i.d. setting integrability is also necessary for a finite almost sure limit. We can show necessity here directly.
Check the tail :: The density gives $\mathbb E|X_1|=2c\int_2^\infty dx/(x\log x)=\infty$. For $x\ge0$, the tail probability decreases, so its infinite integral forces $\sum_{n\ge1}\mathbb P(|X_1|>n)=\infty$.
Use independence :: The events $A_n=\{|X_n|>n\}$ are independent and their probabilities have that divergent sum. By the second Borel–Cantelli lemma, $|X_n|/n>1$ infinitely often almost surely.
Test consecutive averages :: For $n\ge2$, $$X_n/n=\bar X_n-\tfrac{n-1}{n}\bar X_{n-1}.$$ On any path where the averages have a finite limit, the right side tends to zero. This contradicts the infinitely many large jumps on a probability-one event. In particular the averages cannot converge to zero almost surely.
""", r"Failure of a sufficient assumption alone proves nothing about the conclusion. Use the necessary direction or give the large-jump contradiction."),
]
