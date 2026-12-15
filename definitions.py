"""Shared definitions and lesson-specific notation. Math is compiled by content.py."""
terms = {}
guides = {}


def section(category, text):
    for line in text.strip().splitlines():
        key, title, aliases, body = line.split(' :: ')
        assert key not in terms, key
        terms[key] = dict(title=title, aliases=aliases, body=body, category=category)


section('Probability', r"""
variable :: Random variable and outcome :: X x ω omega Ω sample space random variables realization :: An outcome $\omega$ is one possible result of an experiment. The sample space $\Omega$ contains all outcomes. A real random variable $X$ is a measurable rule assigning a number $X(\omega)$ to each outcome. A lowercase $x$ often denotes an observed value. For a coin, heads can give $X=1$ and tails $X=0$.
event :: Event and probability :: P ℙ A B probability space union ∪ intersection ∩ complement subset ∈ ⊆ :: An event $A$ is a set of outcomes that we can assign a probability $\mathbb P(A)$ between 0 and 1. $A^c$ means “A fails,” $A\cup B$ means “at least one,” and $A\cap B$ means “both.” If $A\subseteq B$, every outcome in $A$ also belongs to $B$, so $\mathbb P(A)\le\mathbb P(B)$.
law :: Distribution or law :: ~ ∼ distributed as follows distribution population support :: A distribution specifies the probabilities of the possible values or ranges of a random variable. Read $X\sim D$ as “X has distribution D.” Two independent fair tosses share the same law even when they give different results. The support describes where the probability is concentrated.
indicator :: Indicator :: 1_A 1{ } 𝟙 𝐈 𝟏 characteristic of an event :: $\mathbf1_A$ is 1 on the event $A$ and 0 otherwise. For example, $\mathbf1_{\{X\le 3\}}$ records whether $X$ is at most 3. Its expected value is the probability of that event.
mean :: Expectation and population mean :: E EX 𝔼 μ mu expected value population average :: $\mathbb E[g(X)]$ averages the transformed values using their probabilities. For discrete $X$ sum $g(x)\mathbb P(X=x)$ over all possible $x$. For a density $f$ integrate $g(x)f(x)$ over the real line. Choosing $g(x)=x$ gives the population mean $\mu$. For complex values average real and imaginary parts separately.
variance :: Variance and standard deviation :: Var σ σ² sigma SD std deviation stddev spread scale centering centring :: Center by subtracting the population mean $\mu$. Variance is the average squared distance from it, $\sigma^2=\mathbb E[(X-\mu)^2]$. The standard deviation $\sigma=\sqrt{\sigma^2}$ measures spread in the original units. When $\sigma>0$, standardizing gives $(X-\mu)/\sigma$, with mean 0 and variance 1.
sample :: Sample, index and sample mean :: n i j Xi X_i Xj X_j Xn X_n Xbar X̄ bar X observations summation ∑ :: A sample $X_1,\ldots,X_n$ contains $n$ observations. The subscript $j$ labels one. The sample mean is $\bar X_n=(X_1+\cdots+X_n)/n$. It changes across samples. For data $1,0,1$ it is $2/3$. Elsewhere $X_n$ may simply label the nth variable of a sequence.
samplevar :: Sample variance and residual :: Sn S_n² S^2 sigma hat estimated scale degrees of freedom :: A residual $X_i-\bar X_n$ is an observation minus the sample mean. Here $S_n^2$ averages the squared residuals using denominator $n$, and $S_n$ is its nonnegative square root. Dividing the sum of squares by $n-1$ instead gives the usual unbiased variance estimate for i.i.d. data when $n>1$.
iid :: Independent and identically distributed :: iid i.i.d. independent independence draws mutually :: “Identically distributed” means every draw has the same probability law. Independence means the probability of any finite collection of separate conditions on distinct draws factors into the product of their probabilities. Repeating a fair toss independently is i.i.d. Copying the first result each time preserves its law but creates dependence.
joint :: Joint law, marginals and coupling :: dependent dependence pairing random vector joint convergence marginal :: A joint law describes a pair $(X,Y)$ together. Its marginals describe each coordinate alone. A coupling is a choice of joint law with specified marginals. For a fair sign $X$, both $(X,X)$ and $(X,-X)$ have fair marginals. Their sums are $2X$ and 0. Joint convergence concerns the whole vector.
covariance :: Covariance :: uncorrelated Cov :: With finite second moments, covariance is the expectation of $(X-\mathbb EX)(Y-\mathbb EY)$. It measures linear association. Independence gives zero covariance. The converse can fail, as for $X$ uniform on $[-1,1]$ and $Y=X^2$.
mass :: Probability mass and atom :: PMF discrete P(X=x) support point jump lattice :: A discrete variable puts probabilities on individual points. Its mass function assigns $p(x)=\mathbb P(X=x)$. A point with positive probability is an atom and causes a CDF jump of that size. A lattice law lives on evenly spaced grid points, possibly skipping some.
density :: Probability density :: f(x) PDF continuous area histogram frequency :: A density $f$ is nonnegative and integrates to 1. The probability of an interval is the area under $f$ over that interval. A single point has probability zero, even where the density is high. In a density histogram, the area of a bar is its fraction of observations.
cdf :: Cumulative distribution function :: CDF F(x) F_X Fn F_n cutoff cumulative tail probability :: $F_X(x)=\mathbb P(X\le x)$ is the chance of landing at or below cutoff $x$. $1-F_X(x)$ is the right tail. The left limit $F_X(x-)$ counts values strictly below $x$. For a fair coin coded 0 and 1, the CDF is 0 below 0, one half from 0 up to 1, and 1 from 1 onward.
empirical :: Empirical distribution :: empirical CDF F_n observed frequency :: Place weight $1/n$ on each observed entry. Repeated values collect multiple weights. For data $1,0,1$, this gives mass $2/3$ at 1 and $1/3$ at 0. The empirical CDF at a cutoff is the fraction of entries at or below it.
moment :: Moments and integrability :: kth absolute moment central centered raw fractional L1 integrable rho ρ :: A raw moment of integer order $k$ is $\mathbb E[X^k]$ when defined. An absolute moment is $\mathbb E|X|^r$ for $r>0$. Centered moments use $X-\mu$. Integrability means $\mathbb E|X|<\infty$. A finite second moment gives variance $\mathbb E[X^2]-\mu^2$.
sigmafield :: Sigma-algebra and measurability :: σ-algebra sigma field measurable G H ℱ ℋ 𝒢 information :: A σ-algebra is a collection of events containing the whole space and closed under complements and countable unions. It describes available information. A real variable is measurable with respect to it if every event $\{X\le x\}$ belongs to it. The σ-algebra generated by $X$ is the smallest one making this true.
conditional :: Conditional expectation and tower property :: conditioning E[Y|G] G H conditional probability given P* E* :: Given an event of positive probability, $\mathbb P(A\mid B)$ is the fraction of the probability of $B$ also in $A$. For integrable $Y$, $\mathbb E[Y\mid\mathcal G]$ is a prediction using information $\mathcal G$. It is measurable with that information and has the same integral as $Y$ on each event in $\mathcal G$. The tower property says averaging a finer prediction using coarser information gives the coarser prediction.
""")

section('Distributions', r"""
bernoulli :: Bernoulli :: Bernoulli(p) p binary success failure coin toss 0 1 :: One trial with two numerical outcomes. For $0\le p\le1$, $X=1$ with probability $p$ and $X=0$ with probability $1-p$. Thus $\mathbb EX=p$ and $\operatorname{Var}(X)=p(1-p)$. For $p=0.7$ you get 1 about 70% of the time over many independent trials.
binomial :: Binomial :: Bin(n,p) Binomial(n,p) K k count heads choose combinations factorial :: $K$ counts successes in $n$ independent Bernoulli trials with the same probability $p$. For an integer $0\le k\le n$, $$\mathbb P(K=k)=\binom nk p^k(1-p)^{n-k}.$$ The coefficient counts placements of the $k$ successes. The mean is $np$ and variance $np(1-p)$. For three fair tosses, exactly two heads has probability $3/8$.
sign :: Fair sign or Rademacher :: Rademacher symmetric signs ±1 plus minus :: A fair sign $R$ equals $-1$ or $+1$, each with probability $1/2$. It has mean 0 and variance 1. If $B$ is a fair Bernoulli draw, $R=2B-1$ recodes the two outcomes. Its characteristic function is $\cos t$.
constant :: Point mass :: degenerate constant delta Dirac nondegenerate :: All probability is at one number $c$. Then $X=c$ almost surely, its variance is zero, its CDF steps from 0 to 1 at $c$ and its CF is $e^{itc}$. A nondegenerate law puts probability on more than one possible value.
uniform :: Uniform :: U Unif(a,b) uniform measure continuous interval :: For $a<b$, a uniform draw on $[a,b]$ has constant density $1/(b-a)$ on the interval and zero outside. A subinterval gets its length divided by $b-a$. Thus for $U$ uniform on $[0,1]$, $\mathbb P(U\le u)=u$ for $0\le u\le1$. A uniform choice of one of $n$ indices gives each index probability $1/n$.
normal :: Normal or Gaussian :: N(μ,σ²) N(0,1) Z standard normal Φ bell curve :: $N(\mu,\sigma^2)$ is a symmetric bell curve centered at $\mu$ with variance $\sigma^2>0$. The second parameter is the variance. For $Z\sim N(0,1)$ the density is $e^{-z^2/2}/\sqrt{2\pi}$ and the CDF is $\Phi(z)=\mathbb P(Z\le z)$. The variable $\mu+\sigma Z$ has the stated general normal law.
exponential :: Exponential :: Exp(λ) rate waiting time skewed lambda :: A nonnegative waiting time with rate $\lambda>0$ satisfies $\mathbb P(X>x)=e^{-\lambda x}$ for $x\ge0$. Its mean is $1/\lambda$ and variance $1/\lambda^2$. At rate 1 the chance of waiting longer than one unit is $e^{-1}$, about 37%. The long right tail makes it skewed.
chisq :: Chi-square :: chi square chi squared χ χ² chi2 df degrees of freedom :: $\chi_k^2$ is the distribution of the sum of squares of $k$ independent standard normals. The integer $k$ counts degrees of freedom here. With one normal $Z$, the square $Z^2$ is nonnegative and has law $\chi_1^2$.
student :: Student’s t :: t t distribution t-test t statistic degrees of freedom df ν :: For independent $Z\sim N(0,1)$ and $V\sim\chi_\nu^2$, the ratio $Z/\sqrt{V/\nu}$ has Student’s $t_\nu$ law. The uncertain denominator makes its tails heavier than normal. With a normal sample and a variance estimate using $n-1$, the usual statistic has $\nu=n-1$ degrees of freedom.
pareto :: Pareto :: heavy tails power law tail exponent a :: For the version here $X\ge1$ and $\mathbb P(X>x)=x^{-a}$ for $x\ge1$, with $a>0$. Doubling the cutoff multiplies the tail probability by $2^{-a}$. Integrating that tail gives a finite mean exactly for $a>1$. With $a=1$ even the first absolute moment diverges.
stable :: Stable law :: stability heavy tails domain of attraction :: A nonconstant random variable has a stable law if adding independent copies gives the same law up to a positive scale and shift for every number of copies. Normal laws are one example. A domain of attraction consists of starting laws whose suitably centered and scaled independent sums converge to the specified law.
""")

section('Notation', r"""
math :: Numbers, indices and quantifiers :: ℝ real ∀ ∃ ≥ ≤ ∞ ⇒ ⇔ ∈ := ≈ ∼ ∝ arrows :: $\mathbb R$ is the real line. $\forall$ means “for every” and $\exists$ means “there is.” $\Rightarrow$ means “implies” and $\iff$ means “if and only if.” $\le$ and $\ge$ allow equality. $n\to\infty$ means we consider larger and larger indices. $\varepsilon\downarrow0$ means positive tolerances decreasing to zero.
sum :: Sums and products :: Σ ∑ ∏ Π sum product j k n factorial ! binomial coefficient :: $\sum_{j=1}^n a_j$ adds all terms from the first through the nth. $\prod_{j=1}^n a_j$ multiplies them. For $a_j=j$ and $n=3$ this gives $1+2+3$ and $1\cdot2\cdot3$. The factorial $n!$ multiplies the first $n$ positive integers, with $0!=1$. $\binom nk=n!/[k!(n-k)!]$ counts choices of $k$ out of $n$.
power :: Powers, roots and logarithms :: √n n^-1 n^(-1/2) log exp e ln logarithmic scale :: $n^{-1}=1/n$ and $n^{1/2}=\sqrt n$. Thus $n^{-1/2}=1/\sqrt n$, equal to $0.1$ at $n=100$. The natural logarithm $\log x$ undoes the exponential $\exp(x)=e^x$. It turns products of positive numbers into sums. On a base-10 log axis, increasing by one multiplies the original value by ten.
complex :: Complex exponential and Euler’s identity :: i e^it e^{itX} eit t imaginary real part Re Im radians circle π pi phase cosine sine :: The imaginary unit satisfies $i^2=-1$. Think of $a+ib$ as the point $(a,b)$ with real part $a$ and imaginary part $b$. Euler’s identity $e^{iu}=\cos u+i\sin u$ puts it on the unit circle at angle $u$ in radians. Angles $0,\pi/2,\pi,2\pi$ give $1,i,-1,1$ respectively.
modulus :: Absolute value, modulus and conjugate :: |x| |z| distance norm bar conjugate triangle inequality :: For a real number $|x|$ is distance from 0. For $z=a+ib$ its modulus is $\sqrt{a^2+b^2}$ and its conjugate is $\bar z=a-ib$. Then $z\bar z=|z|^2$. The triangle inequality $|u+v|\le |u|+|v|$ also gives $|\mathbb EZ|\le\mathbb E|Z|$ for integrable $Z$.
cf :: Characteristic function :: CF φ ϕ phi varphi frequency Fourier transform e^itX :: Choose a real frequency $t$. For each possible value $x$ mark the point $e^{itx}$ on the unit circle, then take the probability-weighted average. This is $\varphi_X(t)=\mathbb E[e^{itX}]$. The integral against $dF_X(x)$ means this same average using the law of $X$. All frequencies together determine that law.
bochner :: Bochner’s theorem :: Bochner positive definite Fourier :: A function is a characteristic function if and only if it is continuous at zero, equals 1 there, and is positive definite. The last condition tests every finite choice of frequencies and complex weights. For a genuine CF the test sum is an expected squared modulus, so it can never be negative.
mgf :: Moment generating function :: MGF M_X(t) MX Laplace :: $M_X(t)=\mathbb E[e^{tX}]$ uses a real exponential. It can be infinite. When it is finite on an open interval around 0, its kth derivative at zero gives $\mathbb E[X^k]$. Positive arguments emphasize large positive values and negative arguments probe the left tail.
derivative :: Derivative and Taylor expansion :: g' g'' slope tangent kth derivative differentiable h remainder expansion MVT mean value theorem :: $g'(x)$ is the limiting ratio of output change to input change as the input step shrinks to zero. $g''(x)$ measures how the slope changes. The superscript $(k)$ means differentiate $k$ times. Taylor expansion approximates $g$ using its local value and derivatives, leaving a remainder. The mean value theorem equates an interval’s average slope with a derivative somewhere inside under continuity and interior differentiability.
continuous :: Continuity and uniform continuity :: continuous at zero δ delta epsilon ε continuity point jump :: Continuity at $x$ means $g(y)$ approaches $g(x)$ when $y$ approaches $x$. A CDF is continuous at a point with no atom. Uniform continuity means that for every allowed output error one input tolerance works at every starting point. In the CF proof, $h$ is the input step and the bound works for every $t$.
sup :: Supremum and infimum :: sup inf max min upper bound lower bound worst case :: The supremum is the least upper bound, even if never attained. For example, $\sup_{0<x<1}x=1$ although 1 is excluded. The infimum is the greatest lower bound. For two CDFs the supremum of their absolute difference measures the largest possible vertical gap, allowing limits just before jumps.
limsup :: Limsup and liminf :: lim sup lim inf subsequential limits infinitely often i.o. :: For numbers, take the supremum or infimum over each remaining tail, then take its limit as the tail starts later. The alternating sequence $0,1,0,1,\ldots$ has liminf 0 and limsup 1. For events, $\limsup_n A_n$ means membership in infinitely many of them, written “i.o.”
floor :: Floor and geometric sequence :: ⌊ ⌋ floor α alpha geometric series ratio b_k :: $\lfloor x\rfloor$ is the largest integer at most $x$. For example, $\lfloor 2.9\rfloor=2$. A geometric sequence multiplies by a fixed ratio each step. Flooring the terms can cause repetitions. For $0<q<1$, the infinite sum starting at $q^K$ equals $q^K/(1-q)$.
order :: Little-o, big-O and equivalence :: o O o(1) O(1) ~ ∼ asymptotic equivalent bounded ratio rate :: For an eventually positive scale $a_n$, $b_n=o(a_n)$ means $b_n/a_n\to0$. Big-O means that ratio stays bounded in absolute value. $b_n\sim a_n$ means the ratio tends to 1. For example, $1/n^2=o(1/n)$. Between a variable and a distribution, $\sim$ instead reads “has law.”
""")

section('Limits', r"""
sequence :: Sequence and subsequence :: Xn X_n n_k m_j extraction subsubsequence :: A sequence lists variables in order. A subsequence keeps infinitely many in the original order using strictly increasing indices, for example $X_2,X_4,X_6,\ldots$. A further subsequence selects again. Any limit of the full sequence must persist along every subsequence in the same mode.
weak :: Convergence in distribution :: weak convergence in law d →d ⇒ X_n limit CDF :: $X_n\xrightarrow{d}X$ means the CDFs approach $F_X(x)$ at every continuity point $x$ of that CDF. It describes distributions. Variables with matching histograms can disagree on individual outcomes. The variables can even live on different probability spaces.
prob :: Convergence in probability :: →P P probability limit ε epsilon tolerance error :: $X_n\xrightarrow{P}X$ means that for every fixed $\varepsilon>0$, the probability of $|X_n-X|>\varepsilon$ tends to zero. Compare paired values on the same space. The index needed for a small error probability may depend on the tolerance.
as :: Almost sure convergence :: a.s. as almost surely pathwise ω null event probability one :: An event holds almost surely if its probability is 1. A path fixes one outcome $\omega$ and follows $X_n(\omega)$ through all indices. $X_n\xrightarrow{\mathrm{a.s.}}X$ means these paths converge to $X(\omega)$ except on an event of probability zero. Each path can have its own settling time.
lr :: Convergence in rth mean :: L^r Lr Lʳ L^1 L1 L2 mean square MSE moment convergence :: $X\in L^r$ means $\mathbb E|X|^r<\infty$ for $r>0$. Convergence in this mode requires $\mathbb E|X_n-X|^r\to0$. At $r=1$ this measures average absolute error. At $r=2$ the quantity is mean squared error, or MSE. A rare large value can keep it high.
tight :: Tightness :: tight O_p(1) Op bounded in probability tail budget η eta M :: For each allowed tail probability $\eta>0$, choose a finite cutoff $M$ so the chance of falling outside $[-M,M]$ is below $\eta$ for every member of the family. For real sequences, it suffices to do this eventually and enlarge $M$ to cover the finitely many earlier laws.
op :: Orders in probability :: stochastic little o_p big O_p op Op oₚ Oₚ scale rate :: Divide by the proposed positive scale $a_n$. With $o_p(a_n)$ the ratio tends to zero in probability. With $O_p(a_n)$ the ratio is bounded in probability. If $Z$ is standard normal, $Z/\sqrt n$ is of order $O_p(n^{-1/2})$ and dividing by that scale leaves $Z$.
uniformlimit :: Pointwise and uniform convergence :: uniform limit error supremum sup norm pointwise :: Pointwise convergence fixes a single input before letting $n$ grow. Uniform convergence asks the worst absolute error over all inputs to vanish. A bump of height 1 sliding to the right can leave every fixed input while its maximum stays at 1. This is why maximizing requires extra care.
wlln :: Weak law of large numbers :: WLLN LLN law of averages :: For an i.i.d. sample with finite absolute first moment, the sample mean approaches the population mean in probability. For every fixed tolerance, the chance of missing by more than that tolerance tends to zero.
mz :: Marcinkiewicz–Zygmund law :: MZ fractional strong law :: For i.i.d. observations with a finite absolute moment of order $1\le r<2$, subtract the mean from each observation and divide their sum by $n^{1/r}$. That ratio tends to zero almost surely. At $r=1$ this is the ordinary strong law. The CF proof in the rates lesson gives convergence in probability.
slln :: Strong law of large numbers :: SLLN LLN Kolmogorov integrability :: For an i.i.d. sample with finite absolute first moment, almost every sequence of running sample means approaches $\mu=\mathbb EX_1$. On such a path, after some path-dependent time all later means stay inside any prescribed positive tolerance.
clt :: Central limit theorem :: CLT standardized sum root n normal approximation :: For i.i.d. observations with mean $\mu$ and finite positive variance $\sigma^2$, the centered sample mean divided by its standard deviation $\sigma/\sqrt n$ converges in distribution to $N(0,1)$. The mean itself concentrates around $\mu$.
levy :: Lévy’s continuity theorem :: Levy CF pointwise limit :: For a sequence of probability laws, convergence in distribution to a given law is equivalent to pointwise convergence of their characteristic functions to its CF. If the target is unknown, a pointwise limit continuous at zero is itself a CF and identifies the limit law.
be :: Berry–Esseen inequality :: Berry Esseen approximation rate Dn C third moment :: With i.i.d. data, positive variance and finite third absolute centered moment, the largest CDF gap between the standardized mean and a standard normal is at most an absolute constant times $\mathbb E|X-\mu|^3/(\sigma^3\sqrt n)$. This controls the approximation at finite $n$.
bc :: Borel–Cantelli lemmas :: BC1 BC2 limsup infinitely often i.o. summable :: If the sum of event probabilities is finite, almost surely only finitely many of the events happen. If the events are mutually independent and the sum diverges, infinitely many happen almost surely. Nested events show why dependence matters.
mapping :: Continuous mapping theorem :: CMT g(X) transformation :: A measurable transformation continuous at the limit with probability one preserves almost sure, in-probability and distributional convergence in the same mode. For several inputs, check convergence of the whole vector. Squaring a standard normal limit gives a chi-square limit with one degree of freedom.
skorokhod :: Skorokhod representation :: copies coupling representation theorem :: For weakly convergent real laws one may construct a new sequence and limit on one probability space, keeping the respective laws and obtaining almost sure convergence there. Applying a continuous function to those copies proves a statement about distributions back on the original spaces.
slutsky :: Slutsky’s theorem :: affine coefficients random shift product ratio :: If $X_n$ converges in law to $X$ and $A_n,B_n$ converge in probability to constants $a,b$, then $A_nX_n+B_n$ converges in law to $aX+b$. No independence is required. For division use the reciprocal when the limiting denominator is nonzero.
delta :: Delta method :: transformed estimates g prime derivative first order second order :: For a differentiable $g$, the first-order limit of a scaled estimation error is multiplied by the slope $g'(\theta)$ after transformation. The variance multiplier is its square. If the slope vanishes, a quadratic term may determine the next scale.
""")

section('Proof tools', r"""
maximal :: Kolmogorov’s maximal inequality :: maximum independent partial sums maximal inequality :: For independent mean-zero $Z_i$ with finite variances, let $S_k=\sum_{i=1}^k Z_i$. For $a>0$ the probability that any of $|S_1|,\ldots,|S_n|$ reaches $a$ is at most $\sum_{i=1}^n\operatorname{Var}(Z_i)/a^2$. A one-time variance bound on the last sum alone could miss an earlier excursion.
cauchy :: Cauchy criterion :: series convergence Cauchy sequence completeness :: A real sequence converges to a finite number exactly when, for every $\varepsilon>0$, there is an index $m$ after which any two terms differ by at most $\varepsilon$. For a series, apply the test to its partial sums. Their difference is the sum of just the intervening terms.
truncation :: Truncation :: truncate bounded heavy tails WLLN SLLN :: Replace draws beyond a cutoff by zero. For example $Y=X\mathbf1_{\{|X|\le 10\}}$ keeps 8 and replaces 12 by 0. This makes $Y$ bounded. You still need to account for the chance or size of what you discarded. The cutoff can grow with sample size.
bound :: Union bound and summability :: Boole subadditivity sum series tail union countable :: The chance of at least one event occurring is at most the sum of their probabilities. Overlap can make the sum too large. A nonnegative series is summable if its sum is finite. Then the sum of terms beyond a moving starting index tends to zero.
above :: Continuity from above :: decreasing events increasing below intersection tail unions :: If events shrink, $B_{k+1}\subseteq B_k$, then $\mathbb P(B_k)$ tends to the probability of their intersection. For growing events the limit is the probability of their union. The latter is continuity from below.
markov :: Markov and Chebyshev inequalities :: probability bound nonnegative deviations variance :: For $Y\ge0$ and $a>0$, $\mathbb P(Y\ge a)\le\mathbb EY/a$ since $Y$ is at least $a$ on that event. Applying this to $Y=(X-\mu)^2$ at $a=\varepsilon^2$ gives Chebyshev’s bound $\sigma^2/\varepsilon^2$ for deviations of at least $\varepsilon$.
dct :: Dominated convergence :: DCT dominator integrand expectation interchange :: If $Y_n\to Y$ almost surely and $|Y_n|\le H$ for a single integrable $H$ for all $n$, then $\mathbb EY_n\to\mathbb EY$. For the CF difference, both points have length 1, so the distance is bounded by the constant 2.
mct :: Monotone convergence :: MCT increasing expectations ↑ :: If nonnegative variables increase pointwise to a limit, their expectations increase to its expectation, possibly infinity. For example, $X\mathbf1_{\{X\le j\}}$ increases to $X$ for a fixed nonnegative $X$ as the cutoff $j$ rises.
tonelli :: Tonelli’s theorem :: exchange integrals sum expectation nonnegative series :: For a nonnegative measurable integrand, change the order of integration or summation, even before knowing whether the answer is finite. In particular, for nonnegative variables, the expected sum equals the sum of the expectations.
jensen :: Jensen’s inequality :: concave log convex :: A concave function of an average is at least the average of the function. For positive $Y$ with the expectations defined, $\mathbb E[\log Y]\le\log\mathbb EY$. Strict concavity gives equality only for an almost surely constant $Y$. The inequality reverses for convex functions.
stirling :: Stirling’s formula :: factorial asymptotic central binomial coefficient :: For large positive integer $m$, the factorial satisfies $$m!\sim\sqrt{2\pi m}(m/e)^m.$$ Applying this to $(2m)!/(m!)^2$ gives the approximation $4^m/\sqrt{\pi m}$ used for central binomial probabilities.
cesaro :: Cesàro averaging :: Cesaro arithmetic average averages convergent sequence :: If $a_j\to a$, then $(a_1+\cdots+a_n)/n\to a$. A fixed initial part contributes less and less to the average, while the remaining terms are all close to $a$. In the strong law the numbers being averaged are expectations.
squeeze :: Squeeze argument :: sandwich upper and lower bounds limsup liminf :: If a sequence lies between two bounds and both bounds approach the same number, the sequence must approach it too. In the strong law, first bound the liminf and limsup for fixed $\alpha$, then let $\alpha$ decrease to one.
lhopital :: L’Hôpital’s rule :: normal tails ratio derivative limit :: For a ratio tending to the indeterminate form zero over zero, one can take the ratio of the derivatives when both functions are differentiable nearby, the denominator derivative stays nonzero and that derivative ratio has a limit. This also works for limits at infinity.
""")

section('Statistics', r"""
estimator :: Parameter, statistic and estimator :: θ theta θ0 hat estimate unknown population sampling distribution estimated value :: A parameter $\theta$ is a fixed number describing the population. A statistic is a function of the sample. An estimator $\hat\theta_n$ is a statistic used to estimate the parameter. The estimate is its observed value. Its sampling distribution describes how the estimator varies over repeated samples of size $n$.
asymptotic :: Asymptotic normality :: asymptotic variance asymptotically normal limiting distribution :: An estimator has a root-n normal limit if the error multiplied by $\sqrt n$ approaches a normal law in distribution. If that law is $N(0,v)$, the asymptotic variance of the scaled error is $v$. A large-sample normal approximation for the estimator itself uses variance $v/n$. Convergence in law alone does not imply convergence of actual variances.
consistency :: Consistency :: weak strong consistent convergence estimator theta hat :: An estimator is weakly consistent when it converges in probability to the true parameter and strongly consistent when it converges almost surely. These describe increasing sample size. Unbiasedness instead means the estimator’s expectation equals the target at a given size.
influence :: Influence function :: IF influence remainder asymptotically linear :: In an asymptotically linear expansion, the estimation error is an average of centered contributions plus a remainder negligible on the root-n scale. The influence function gives the contribution from one observation. For the population variance it is $(x-\mu)^2-\sigma^2$.
bootstrap :: Bootstrap and resampling :: * star replacement conditional replicate permutation Monte Carlo :: Keep the data fixed. Draw $n$ times independently from the observed entries, returning each entry to the pool after every draw. Recalculate the statistic. This is one bootstrap replicate. A star marks resampled quantities, and $\mathbb P^*$ gives probabilities conditional on the data. Monte Carlo means approximating a distribution by repeated random trials.
root :: Root-n scaling and standard error :: √n root n scaled error centered root SE normalization :: A standard error is the standard deviation of an estimator across samples. For an i.i.d. mean it is $\sigma/\sqrt n$. A centered root such as $\sqrt n(\bar X_n-\mu)$ magnifies an error of size $1/\sqrt n$ into one of order 1. The bootstrap replaces the unknown center by the observed estimate.
studentize :: Studentization :: studentized standardize unknown denominator estimated standard error :: Divide a centered estimator by an estimate of its standard error. For the sample mean this is $(\bar X_n-\mu)/(S_n/\sqrt n)$. Using the true $\sigma$ instead of $S_n$ gives the known-scale standardized statistic.
mle :: Maximum likelihood and argmax :: MLE L ℓ log likelihood Θ maximizer objective score equation :: Hold the observed data fixed and vary the candidate $\theta$ within its allowed set $\Theta$. Likelihood assigns each candidate the joint mass or density of the data. Its logarithm is the log likelihood. The argmax gives the maximizing parameter values. Pick one as the maximum likelihood estimate. The maximum itself is the height attained.
score :: Score, curvature and Fisher information :: U_n ℓ' ℓ'' I(theta) information regular per observation :: The score is the derivative of the log likelihood with respect to the parameter. Its sign shows which way the log likelihood increases locally. Curvature refers to the second derivative. In a regular scalar model the per-observation Fisher information is the variance of one observation’s score, also the expected negative curvature under the usual differentiation conditions.
identifiable :: Identifiability and separation :: identifiable common support parameter space uniform maximizer interior boundary :: Identifiability means distinct parameters give distinct laws. Common support means the model assigns positive mass or density on the same region across parameters, up to null sets. A separated maximum means that outside any fixed neighborhood of the truth, the best population objective is strictly smaller. An interior point allows small moves in either direction, unlike an endpoint.
walk :: Unit root and Brownian motion :: W(t) random walk innovations rho OLS least squares stable laws time series :: A random walk adds a new independent increment, called an innovation, to the previous value at each step. The coefficient on the previous value is 1, a unit root. Least squares chooses a slope minimizing squared prediction errors. Standard Brownian motion $W$ starts at zero, has continuous paths and independent normal increments with mean zero and variance equal to elapsed time.
""")

def guide(key, related, text):
    ids = related.split()
    assert key not in guides and len(ids) == len(set(ids)) and set(ids) <= terms.keys(), key
    rows = [line.split(' :: ') for line in text.strip().splitlines()]
    assert all(len(row) == 2 for row in rows), key
    guides[key] = dict(terms=ids, symbols=rows)


guide('characteristic-functions', 'variable law bernoulli complex mean cf modulus normal constant cdf iid mgf student continuous sup dct covariance math sum bochner', r"""
$X,x,p$ :: $X$ is the random observation and $x$ one possible value. In this lab $p$ is the chance of a 1. The chance of a 0 is $1-p$.
$i,t,e^{itx}$ :: $i^2=-1$. Choose an angle per unit $t$ in radians. A value $x$ rotates the point 1 by $tx$. The real and imaginary axes give its horizontal and vertical coordinates.
$\varphi_X(t),\mathbb E$ :: Read “phi of X at t.” The expectation averages those points with the probabilities of their inputs. The average can be inside the circle.
$z,|z|,\bar z$ :: Write a complex point as $z=a+ib$ with horizontal coordinate $a$ and vertical coordinate $b$. The bars give a distance, $|z|=\sqrt{a^2+b^2}$. The overbar gives a reflected point, $\bar z=a-ib$. For example, $|3+4i|=5$ and $\overline{3+4i}=3-4i$.
$a,b,c,Y$ :: In the rules for sums, $a$ is a fixed shift, $b$ a multiplier, $c$ a fixed value and $Y$ another random variable.
$F_X,\mu,\sigma^2$ :: $F_X(x)$ counts probability up to $x$. The normal example has mean $\mu$ and variance $\sigma^2$. “a.s.” means with probability one.
$t_j,z_j,\bar z_j$ :: Bochner’s test picks a finite list of frequencies and complex weights. A bar on a complex number reverses the sign of its imaginary part. $j,k$ run over pairs of list positions.
$h,\sup_t$ :: The proof changes frequency from $t$ to $t+h$. The supremum measures the worst change over every starting $t$.
""")
guide('moments', 'moment cf derivative sign complex modulus mean variance order power dct bernoulli iid sample levy wlln clt', r"""
$X,\mu,\sigma^2$ :: $X$ is a draw, $\mu$ its mean and $\sigma^2$ its variance. $\mathbb E[X^2]$ averages the squares before centering.
$p,i,t$ :: The coin gives a 1 with probability $p$ and a 0 otherwise. The imaginary unit satisfies $i^2=-1$. The real frequency $t$ determines the angle $tx$ for a draw of size $x$.
$Q_h,r(u)$ :: $Q_h$ is the change in the CF divided by the change $h$ in frequency. The error of the linear approximation at $u$ is $r(u)=\varphi_X(u)-1-i\mu u$.
$\bar X_n$ :: The sample mean adds $n$ independent draws from the same distribution and divides their sum by $n$. The frequency in each factor of its CF is $t/n$.
$k,j,j!$ :: $k$ is the highest derivative order being used. $j$ runs from 0 to $k$ in the expansion. The factorial $j!$ is the product from 1 through $j$, with $0!=1$.
$\varphi_X^{(k)}(t)$ :: The kth derivative of the characteristic function with respect to frequency $t$. Each differentiation of the exponential brings down one factor $iX$.
$n,u,h$ :: $n$ is the number of independent terms in a sum. The lab uses the smaller frequency $u=t/\sqrt n$. The proof uses $h$ for a small change in frequency.
$o(u^k),O(a_n)$ :: The first remainder divided by $u^k$ goes to zero. A big-O remainder divided by its scale $a_n$ stays bounded in magnitude. The $z$ in the power limit is fixed and may be complex.
""")
guide('levy', 'law cdf weak cf continuous uniformlimit normal constant indicator levy', r"""
$X_n,X,x$ :: $X_n$ labels the nth variable, $X$ a proposed limit, and $x$ a real cutoff. This sequence need not consist of independent observations.
$F_{X_n}(x),F_X(x)$ :: The probabilities of landing at or below the same $x$ under the two laws. A continuity point of the limit is a cutoff with no atom.
$t,\varphi_{X_n}(t)$ :: Choose a fixed real frequency $t$ before taking $n$ large. Pointwise convergence repeats this test separately at every frequency.
$N(0,n),N(0,1/n)$ :: Both normal laws have mean zero. Their variances grow and shrink respectively. $\mathbf1_{\{t=0\}}$ is 1 at zero and 0 everywhere else.
""")
guide('weak-law', 'iid sample mean moment wlln prob bernoulli cf levy constant cdf markov variance sigmafield', r"""
$X_j,n,\bar X_n$ :: $X_j$ is draw number $j$. The bar means add the first $n$ draws and divide by $n$. For a coin coded heads 1 and tails 0, this is the fraction of heads.
$\mu,\sigma^2$ :: $\mu$ is the mean of a single draw. The shorter proof also assumes a finite single-draw variance $\sigma^2$.
$\varepsilon,\mathbb P$ :: Epsilon is the allowed error. The lab estimates the chance of leaving the band by counting misses across 500 repetitions.
$t,u,r_n$ :: The proof fixes frequency $t$ and uses $u=t/n$ for each observation. $r_n$ collects the error left by the linear expansion.
$W_n,c,F_n$ :: $W_n$ is any sequence with a constant weak limit $c$. Its CDF $F_n$ gives the probability that $W_n$ is at most the input cutoff.
""")
guide('sample-variance', 'sample variance samplevar normal estimator consistency moment iid wlln influence conditional sigmafield', r"""
$X_j,\mu,\bar X_n$ :: Observation $j$, the fixed population mean, and the average of the $n$ observed values. In this lab the population is standard normal, so $\mu=0$.
$\sigma^2,\hat\sigma_n^2$ :: The true variance and the sample-based estimate. Here the hat means “estimated” and the denominator is $n$.
$d,Y_j$ :: $d$ is the error $\bar X_n-\mu$. $Y_j$ squares the distance from observation $j$ to the true mean. These distances use a fixed center.
$\theta,\hat\theta_n,g,R_n$ :: In the general pattern, $\theta$ is the target and $\hat\theta_n$ estimates it. Apply $g$ to each observation, average, then add the remaining error $R_n$.
$\mathrm{IF}(x)$ :: The centered contribution of one value $x$ to the estimation error. For variance, subtract $\sigma^2$ from its squared distance to $\mu$.
""")
guide('clt', 'iid sample mean variance root normal exponential density clt weak moment cf order levy', r"""
$n,X_j,\bar X_n$ :: A sample has $n$ independent draws. $X_j$ denotes one, and $\bar X_n$ their average. Each bar in the lab collects results from many separate samples.
$\mu,\sigma,\sigma^2$ :: The population mean, standard deviation and variance. The lab’s rate-one exponential law has $\mu=\sigma=1$.
$Y_j,Z_n$ :: $Y_j$ standardizes one observation. $Z_n$ standardizes the sample mean by subtracting $\mu$ and dividing by its own standard deviation $\sigma/\sqrt n$.
$N(0,1),N(\mu,\sigma^2/n)$ :: The first is the limiting law of the standardized error. The second approximates the distribution of the sample mean at size $n$.
$t,u,\varphi_Y$ :: $t$ is a frequency for the standardized sum. Each standardized draw has the same characteristic function $\varphi_Y$, evaluated at $u=t/\sqrt n$.
""")

guide('rates', 'moment sample iid prob op order cf dct sign clt normal stable walk as mz', r"""
$r,n,\mu$ :: $r$ is the order of the finite absolute moment, $n$ the sample size, and $\mu$ the population mean. For $r=3/2$, the divisor of the sum is $n^{2/3}$.
$U,S_n$ :: $U=X_1-\mu$ is one centered draw. Here $S_n$ adds the first $n$ centered draws. The sample mean error is $S_n/n$.
$\sigma^2,n^{1/r}$ :: $\sigma^2$ is the single-draw variance when finite. Dividing the sum by $n^{1/r}$ determines which fluctuations remain visible.
$t,v,R(v)$ :: $t$ is a fixed frequency. $v$ denotes a real angle. The proof substitutes $v=tU$ into the error $R(v)$ left after removing the constant and linear terms of $e^{iv}$.
$\hat\rho,W(t)$ :: In the separate time-series example, $\hat\rho$ estimates the slope on the last observation. $W(t)$ is standard Brownian motion at time $t$, and the integral adds its squared values over the unit time interval.
""")
guide('stochastic-order', 'op tight prob order weak uniform cdf clt normal root', r"""
$X_n,a_n,Z_n$ :: Compare the random quantity $X_n$ with a fixed positive scale $a_n$ by taking their ratio $Z_n=X_n/a_n$. For a mean error the usual CLT scale is $1/\sqrt n$.
$\varepsilon,\eta$ :: Epsilon sets a size of error. Eta sets how much probability of exceeding a cutoff you will tolerate. Keeping these roles separate matters.
$M,N,n$ :: $M$ is the cutoff you choose, $N$ the first index from which the guarantee holds and $n$ any index from then on.
$U_n,V_n$ :: In the product rule $U_n$ vanishes in probability and $V_n$ stays bounded in probability. They may use the same data.
$Z,F_n,F_Z$ :: $Z$ is the real-valued limit in law. $F_n$ and $F_Z$ are the CDFs of the ratio and its limit, evaluated at fixed cutoffs.
""")
guide('berry-esseen', 'cdf sup normal be clt iid root moment bernoulli binomial mass stirling order', r"""
$Z_n,F_{Z_n},\Phi$ :: Standardize the sample mean by subtracting $\mu$ and dividing by $\sigma/\sqrt n$. Compare the CDF of that statistic with the standard normal CDF at the same real cutoff $x$.
$D_n,C$ :: $D_n$ is the largest absolute vertical gap across all cutoffs, including left limits. $C$ is a universal finite bound constant, independent of sample size and the population law.
$\rho,\sigma$ :: Rho averages the cube of the absolute distance to $\mu$. Sigma is the population standard deviation. The ratio $\rho/\sigma^3$ has no units.
$p,q,K$ :: $p$ is success probability, $q=1-p$ failure probability and $K$ the number of successes. The lab plots the count centered at $np$ and divided by $\sqrt{npq}$.
$m,p_m$ :: For $2m$ fair tosses, $p_m$ is the probability of exactly $m$ heads. It measures the central jump, distinct from the single-toss probability $p$.
""")
guide('bootstrap', 'empirical bootstrap sample samplevar conditional indicator bernoulli binomial root normal cdf mass be slln moment stirling op', r"""
$X_j,\bar X_n,\mu$ :: The original observation, sample mean and population mean. For fair coins $\mu=1/2$. A sample with $k$ heads gives $\bar X_n=k/n$.
$F_n,S_n^2$ :: $F_n$ is the observed fraction at or below cutoff $x$. The empirical variance $S_n^2$ averages squared deviations from $\bar X_n$ with divisor $n$.
$X_j^*,\bar X_n^*$ :: A star marks a fresh draw from the observed entries or the mean of $n$ such draws. The starred draws are independent conditional on the original data.
$\mathbb P^*,\mathbb E^*,\rho_n^*$ :: Compute probability, expectation and third absolute centered moment in the resampling experiment, holding the data fixed. Center at $\bar X_n$.
$G_n,G_n^*,\Phi$ :: $G_n$ is the original centered root’s CDF. $G_n^*$ is its conditional bootstrap counterpart. $\Phi$ is the standard normal CDF. The positive variable $s$ in the derivative is a candidate standard deviation.
""")
guide('probability-law', 'variable prob weak cdf constant uniform sign clt normal iid cf joint squeeze', r"""
$X_n,X,x$ :: Compare the nth variable $X_n$ with the proposed limit $X$. Lowercase $x$ is a cutoff for the CDF. In the lab $X$ is uniform on the unit interval.
$F_n,F_X,c$ :: $F_n(x)$ is the probability that $X_n\le x$. $F_X$ is the limit CDF. With a constant target $c$, the limit CDF jumps at $c$.
$\varepsilon,B_n$ :: Epsilon is the allowed distance. $B_n$ records errors larger than that distance. Its complement $B_n^c$ includes equality.
$Y_n,T_n,T'_n$ :: In the sign example $Y_n$ reverses $X$. In the CLT example $T_n$ is the standardized first-block mean. The prime identifies the same statistic on the next $n$ independent draws.
""")
guide('moments-tails', 'lr moment indicator markov mean prob uniform normal lhopital tonelli derivative order', r"""
$r,\varepsilon,Z$ :: $r>0$ controls how strongly large errors count. Epsilon sets the tolerance. In Markov’s argument $Z$ is any error, here $X_n-X$.
$U,X_n$ :: Draw $U$ uniformly from $[0,1]$ once. At time $n$, $X_n$ equals $n$ inside the interval $[0,1/n]$ and zero elsewhere.
$Y,t,n$ :: For the tail test, $Y=|X|$ is a nonnegative size. $t$ is a continuous cutoff, and integer $n$ labels the interval from $n$ to $n+1$.
$Z,a,\sim$ :: In the normal-tail example $Z$ is a standard normal draw and $a$ a large positive cutoff. Between two positive expressions the tilde says their ratio tends to one.
""")
guide('almost-sure', 'as prob weak lr event indicator uniform limsup above sequence', r"""
$\omega,u,X_n(\omega)$ :: Fix an outcome $\omega$ for the whole path. In the lab this is a number $u$ drawn uniformly from $[0,1)$. The indicator records a hit at time $n$.
$A_n(\varepsilon)$ :: The event that the absolute error at time $n$ exceeds tolerance $\varepsilon$. The union over $n\ge k$ asks whether there is any miss from time $k$ onward.
$B_\varepsilon,1/m$ :: $B_\varepsilon$ means every tail contains a miss of that size. Testing tolerances $1,1/2,1/3,\ldots$ suffices since one is smaller than any given positive error.
$m,j,2^m$ :: In the typewriter, row $m$ contains $2^m$ intervals of equal width. $j$ counts from 0 on the left. The time label $n=2^m+j$ specifies exactly one interval.
""")
guide('borel-cantelli', 'event limsup bc bound above iid uniform bernoulli moment markov as wlln slln', r"""
$A_j,p_j,A$ :: $A_j$ is a hit at index $j$, $p_j$ its probability and $A$ the event of infinitely many hits. Its complement means there is a last hit or no hits at all.
$k,m,D_k$ :: $k$ starts a window and $m$ ends it. $D_k$ means no hits from $k$ onward. Its finite version asks that every event from $k$ through $m$ fail.
$U$ :: One uniform number shared by all nested events. When the threshold decreases, every later event is contained in each earlier one.
$Z_i,m_4,\sigma^2$ :: In the short strong-law proof, each $Z_i$ is centered. Its fourth moment is $m_4=\mathbb E Z_i^4$ and its variance is $\sigma^2$.
$B_j,T_j,X_j$ :: In the counterexample, $B_j$ is a 0 or 1 draw with success probability $1/j$. Set $T_j=jB_j$ and take successive differences $X_j$. Summing those differences leaves $T_n$.
""")
guide('mapping', 'mapping joint sign iid normal chisq lr weak prob as skorokhod sequence bc sigmafield', r"""
$X_n,X,g$ :: A sequence, its target and a measurable function applied to each value. The function may accept several coordinates. Its discontinuities must have probability zero under the limiting law here.
$X,Y,p$ :: In the lab $X$ is a fair sign. A separate coin makes $Y$ agree with $X$ with probability $p$ and disagree with probability $1-p$.
$Z_n,\chi_1^2$ :: $Z_n$ has a standard normal limit. Squaring the limiting normal gives a chi-square distribution with one degree of freedom.
$u,v,r,U$ :: In the moment calculation $u,v$ are real errors and $r>0$ the power. In the product counterexample $U$ is one uniform draw shared by the two factors.
$V_n,V,m_j$ :: The $V$ variables are copies on a new probability space. Separately, $m_j$ labels the jth selected index in the subsequence proof, with tolerance $1/j$.
""")
guide('slutsky', 'slutsky weak prob tight op normal sign cdf squeeze continuous cf mapping', r"""
$X_n,X,A_n,B_n$ :: $X_n$ has limit law given by $X$. The multiplier $A_n$ and shift $B_n$ approach fixed numbers $a$ and $b$ in probability. An affine function has the form $x\mapsto ax+b$.
$R_n,p_n,\varepsilon$ :: $R_n$ is a small additive error. $p_n$ is the chance that its absolute value exceeds the chosen tolerance $\varepsilon$.
$F_n,F_X,x$ :: Compare the nth CDF and limit CDF around a cutoff $x$. Moving the cutoff left and right accounts for any small shift.
$U_n,\eta,M$ :: $U_n=A_n-a$ is the multiplier error. Eta is a tolerance for the product and $M$ cuts off large values of $|X_n|$.
$k_n,N_j,j$ :: $k_n$ is a slowly shrinking cutoff. $N_j$ begins the block where we use $1/j$. The starting points are chosen late enough that the corresponding error probabilities are small.
""")

guide('studentization', 'studentize sample samplevar consistency estimator root variance normal student clt wlln slln mapping slutsky', r"""
$\theta,\hat\theta_n$ :: The fixed quantity you want to learn and the rule estimating it from $n$ observations. For the mean, these are $\mu$ and $\bar X_n$.
$\sigma,S_n$ :: Sigma is the unknown population standard deviation. Here $S_n$ estimates it by taking the square root of the average squared residual, using divisor $n$.
$T_n,Z$ :: The numerator $T_n$ is the mean error multiplied by $\sqrt n$. Its limit in law $Z$ is normal with variance $\sigma^2$. Dividing by $S_n$ removes the unknown scale in the limit.
$t_{n-1},n-1$ :: Using denominator $n-1$ gives an exact Student law for normal data. There are $n-1$ freely varying residuals because all $n$ residuals must sum to zero.
""")
guide('delta', 'delta estimator root asymptotic normal derivative variance mapping tight consistency slutsky chisq', r"""
$\theta,\hat\theta_n,T_n$ :: Theta is the true parameter, the hat denotes its estimate and $T_n$ is the estimation error magnified by $\sqrt n$.
$Z,\tau^2,z$ :: The limit variable $Z$ is normal with variance $\tau^2$. Lowercase $z$ in the graph is one possible numerical value of the scaled error, chosen along the horizontal axis.
$g,g',g''$ :: Transform a value using $g$. Its first derivative gives the tangent slope and its second derivative measures the change in slope. For $g(x)=x^2$ these are $2x$ and 2.
$h(x),\chi_1^2$ :: $h$ is the slope between the transformed values at $x$ and $\theta$, extended continuously at $\theta$. The chi-square law is the distribution of a squared standard normal.
""")
guide('strong-law', 'slln wlln iid as moment lr pareto bc indicator mct cesaro truncation', r"""
$X_i,\bar X_n,\mu,c$ :: Observation $i$, average up to $n$, population mean when defined and a candidate finite constant limit. The proof identifies $c$ with $\mu$.
$X_i^+,X_i^-$ :: These record respectively the positive part and the magnitude of the negative part. For a value of $-3$ they are 0 and 3. Subtract them to recover the original value.
$Y_i,\bar Y_n$ :: In the nonnegative case, keep $X_i$ if it is at most $i$ and replace it by zero otherwise. Average these truncated observations to get $\bar Y_n$.
$a,A_n$ :: Lowercase $a$ controls the Pareto tail in the lab. Uppercase $A_n$ in the necessity proof marks a jump larger than $n$ in absolute value.
""")
guide('subsequences', 'slln iid sequence floor indicator sample variance markov bc tonelli cesaro limsup squeeze maximal cauchy truncation', r"""
$X_i,Y_i,\mu$ :: $X_i$ is a nonnegative observation with finite mean $\mu$. The truncated $Y_i$ equals $X_i$ up to cutoff $i$ and zero beyond it.
$\alpha,k,b_k$ :: Alpha is a fixed growth factor above one. $k$ counts checkpoints. $b_k$ is $\alpha^k$ rounded down. A plain $b$ stands for a candidate sample size.
$\bar Y_b,\varepsilon$ :: Average the first $b$ truncated observations. Epsilon is the allowed distance between that average and its expectation.
$x,K$ :: Temporarily freeze a possible observation at value $x$. $K$ is the first checkpoint index whose cutoff reaches $x$. All later checkpoints also include it.
$n,j,\alpha_j$ :: $n$ can lie between checkpoints. In the last step $j$ chooses growth factors $1+1/j$ approaching one, so only countably many probability-one events are needed.
""")
guide('likelihood', 'mle estimator score asymptotic identifiable consistency iid density mass bernoulli jensen uniformlimit slln derivative clt normal slutsky', r"""
$X_i,x_i,x$ :: $X_i$ is the random observation before seeing it. $x_i$ is its measured value. Lowercase $x$ denotes the entire observed sample.
$\theta_0,\theta,\Theta,\hat\theta_n$ :: The true parameter, a possible candidate, the set of allowed candidates and the maximizing estimate. For a coin, candidates belong to $[0,1]$.
$f_\theta,L_n,\ell_n$ :: $f_\theta$ gives one observation’s mass or density under the candidate. Multiply across independent observations for the likelihood $L_n$. Take its natural logarithm for $\ell_n$.
$U_n,\ell_n'',I$ :: The score is the slope of the log likelihood. The second derivative gives its curvature. $I$ measures information in one observation at the true value.
$k,p,\hat p$ :: $k$ counts observed successes out of $n$ trials. The candidate $p$ is a success probability. The best fit is $\hat p=k/n$.
$Q,\mathbb E_{\theta_0},\tilde\theta_n$ :: $Q$ averages a candidate’s log density under the true law. The expectation subscript indicates that law. The tilde marks a point between the estimate and the truth in the Taylor step.
""")
