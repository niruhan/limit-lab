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
law :: Distribution :: law ~ ∼ distributed as follows distribution population support :: A distribution specifies the probabilities of the possible values or ranges of a random variable. Read $X\sim N(0,1)$ as “$X$ has the standard normal distribution.” Two independent fair tosses share the same distribution even when they give different results. The support describes where the probability is concentrated.
indicator :: Indicator :: I(A) I 1_A 1{ } 𝟙 𝐈 𝟏 characteristic of an event :: $I(A)$ is 1 on the event $A$ and 0 otherwise. For example, $I(X\le 3)$ records whether $X$ is at most 3. Its expected value is the probability of that event.
mean :: Expectation and population mean :: E EX 𝔼 μ mu expected value population average :: $\mathbb E[g(X)]$ averages the transformed values using their probabilities. For discrete $X$ sum $g(x)\mathbb P(X=x)$ over all possible $x$. For a density $f$ integrate $g(x)f(x)$ over the real line. Choosing $g(x)=x$ gives the population mean $\mu$. For complex values average real and imaginary parts separately.
variance :: Variance and standard deviation :: Var σ σ² sigma SD std deviation stddev spread scale centering centring :: Center by subtracting the population mean $\mu$. Variance is the average squared distance from it, $\sigma^2=\mathbb E[(X-\mu)^2]$. The standard deviation $\sigma=\sqrt{\sigma^2}$ measures spread in the original units. When $\sigma>0$, standardizing gives $(X-\mu)/\sigma$, with mean 0 and variance 1.
sample :: Sample, index and sample mean :: n i j Xi X_i Xj X_j Xn X_n Xbar X̄ bar X observations summation ∑ :: A sample $X_1,\ldots,X_n$ contains $n$ observations. The subscript $j$ labels one. The sample mean is $\bar X_n=(X_1+\cdots+X_n)/n$. It changes across samples. For data $1,0,1$ it is $2/3$. Elsewhere $X_n$ may simply label the nth variable of a sequence.
samplevar :: Sample variance and residual :: Sn S_n² S^2 sigma hat estimated scale degrees of freedom :: A residual $X_i-\bar X_n$ is an observation minus the sample mean. Here $S_n^2$ averages the squared residuals using denominator $n$, and $S_n$ is its nonnegative square root.
iid :: Independent and identically distributed :: iid i.i.d. independent independence draws mutually :: “Identically distributed” means every draw has the same probability distribution. Independence means the probability of any finite collection of separate conditions on distinct draws factors into the product of their probabilities. Repeating a fair toss independently is i.i.d. Copying the first result each time preserves its distribution but creates dependence.
joint :: Joint distribution, marginals and coupling :: dependent dependence pairing random vector joint convergence marginal :: A joint distribution describes a pair $(X,Y)$ together. Its marginals describe each coordinate alone. A coupling is a choice of joint distribution with specified marginals. For a fair sign $X$, both $(X,X)$ and $(X,-X)$ have fair marginals. Their sums are $2X$ and 0. Joint convergence concerns the whole vector.
covariance :: Covariance :: uncorrelated Cov :: With finite second moments, covariance is the expectation of $(X-\mathbb EX)(Y-\mathbb EY)$. It measures linear association. Independence gives zero covariance. The converse can fail, as for $X$ uniform on $[-1,1]$ and $Y=X^2$.
mass :: Probability mass and atom :: PMF discrete P(X=x) support point jump lattice :: A discrete variable puts probabilities on individual points. Its mass function assigns $p(x)=\mathbb P(X=x)$. A point with positive probability is an atom and causes a distribution function jump of that size. A lattice distribution lives on evenly spaced grid points, possibly skipping some.
density :: Probability density :: f(x) PDF continuous area histogram frequency :: A density $f$ is nonnegative and integrates to 1. The probability of an interval is the area under $f$ over that interval. A single point has probability zero, even where the density is high. In a density histogram, the area of a bar is its fraction of observations.
cdf :: Distribution function :: d.f. CDF F(x) F_X Fn F_n cutoff cumulative tail probability :: $F_X(x)=\mathbb P(X\le x)$ is the chance of landing at or below cutoff $x$. $1-F_X(x)$ is the right tail. The left limit $F_X(x-)$ counts values strictly below $x$. For a fair coin coded 0 and 1, the distribution function is 0 below 0, one half from 0 up to 1, and 1 from 1 onward.
moment :: Moments and integrability :: kth absolute moment central centered raw fractional L1 integrable rho ρ :: A raw moment of integer order $k$ is $\mathbb E[X^k]$ when defined. An absolute moment is $\mathbb E|X|^r$ for $r>0$. Centered moments use $X-\mu$. Integrability means $\mathbb E|X|<\infty$. A finite second moment gives variance $\mathbb E[X^2]-\mu^2$.
sigmafield :: Sigma-algebra and measurability :: σ-algebra sigma field measurable G H ℱ ℋ 𝒢 information :: A σ-algebra is a collection of events containing the whole space and closed under complements and countable unions. It describes available information. A real variable is measurable with respect to it if every event $\{X\le x\}$ belongs to it. The σ-algebra generated by $X$ is the smallest one making this true.
conditional :: Conditional expectation and tower property :: conditioning E[Y|G] G H conditional probability given :: Given an event of positive probability, $\mathbb P(A\mid B)$ is the fraction of the probability of $B$ also in $A$. For integrable $Y$, $\mathbb E[Y\mid\mathcal G]$ is a prediction using information $\mathcal G$. It is measurable with that information and has the same integral as $Y$ on each event in $\mathcal G$. The tower property says averaging a finer prediction using coarser information gives the coarser prediction.
""")

section('Distributions', r"""
bernoulli :: Bernoulli :: Bernoulli(p) p binary success failure coin toss 0 1 :: One trial with two numerical outcomes. For $0\le p\le1$, $X=1$ with probability $p$ and $X=0$ with probability $1-p$. Thus $\mathbb EX=p$ and $\operatorname{Var}(X)=p(1-p)$. For $p=0.7$ you get 1 about 70% of the time over many independent trials.
binomial :: Binomial :: Bin(n,p) Binomial(n,p) K k count heads choose combinations factorial :: $K$ counts successes in $n$ independent Bernoulli trials with the same probability $p$. For an integer $0\le k\le n$, $$\mathbb P(K=k)=\binom nk p^k(1-p)^{n-k}.$$ The coefficient counts placements of the $k$ successes. The mean is $np$ and variance $np(1-p)$. For three fair tosses, exactly two heads has probability $3/8$.
sign :: Fair sign or Rademacher :: Rademacher symmetric signs ±1 plus minus :: A fair sign $R$ equals $-1$ or $+1$, each with probability $1/2$. It has mean 0 and variance 1. If $B$ is a fair Bernoulli draw, $R=2B-1$ recodes the two outcomes. Its characteristic function is $\cos t$.
constant :: Point mass :: degenerate constant delta Dirac nondegenerate :: All probability is at one number $c$. Then $X=c$ almost surely, its variance is zero, its distribution function steps from 0 to 1 at $c$ and its characteristic function is $e^{itc}$. A nondegenerate distribution puts probability on more than one possible value.
uniform :: Uniform :: U Unif(a,b) uniform measure continuous interval :: For $a<b$, a uniform draw on $[a,b]$ has constant density $1/(b-a)$ on the interval and zero outside. A subinterval gets its length divided by $b-a$. Thus for $U$ uniform on $[0,1]$, $\mathbb P(U\le u)=u$ for $0\le u\le1$. A uniform choice of one of $n$ indices gives each index probability $1/n$.
normal :: Normal distribution :: Gaussian N(μ,σ²) N(0,1) Z standard normal Φ bell curve :: $N(\mu,\sigma^2)$ is a symmetric bell curve centered at $\mu$ with variance $\sigma^2>0$. The second parameter is the variance. For $Z\sim N(0,1)$ the density is $e^{-z^2/2}/\sqrt{2\pi}$ and the distribution function is $\Phi(z)=\mathbb P(Z\le z)$. The variable $\mu+\sigma Z$ has the stated general normal distribution.
chisq :: Chi-square :: chi square chi squared χ χ² chi2 df degrees of freedom :: $\chi_k^2$ is the distribution of the sum of squares of $k$ independent standard normals. The integer $k$ counts degrees of freedom here. With one normal $Z$, the square $Z^2$ is nonnegative and has distribution $\chi_1^2$.
student :: Student’s t :: t t distribution t-test t statistic degrees of freedom df ν :: For independent $Z\sim N(0,1)$ and $V\sim\chi_\nu^2$, the ratio $Z/\sqrt{V/\nu}$ has Student’s $t_\nu$ distribution. The uncertain denominator makes its tails heavier than normal. Its MGF is infinite at every nonzero real argument.
""")

section('Notation', r"""
math :: Numbers, indices and quantifiers :: ℝ real ∀ ∃ ≥ ≤ ∞ ⇒ ⇔ ∈ := ≈ ∼ ∝ arrows :: $\mathbb R$ is the real line. $\forall$ means “for every” and $\exists$ means “there is.” $\Rightarrow$ means “implies” and $\iff$ means “if and only if.” $\le$ and $\ge$ allow equality. $n\to\infty$ means we consider larger and larger indices. $\varepsilon\downarrow0$ means positive tolerances decreasing to zero.
sum :: Sums and products :: Σ ∑ ∏ Π sum product j k n factorial ! binomial coefficient :: $\sum_{j=1}^n a_j$ adds all terms from the first through the nth. $\prod_{j=1}^n a_j$ multiplies them. For $a_j=j$ and $n=3$ this gives $1+2+3$ and $1\cdot2\cdot3$. The factorial $n!$ multiplies the first $n$ positive integers, with $0!=1$. $\binom nk=n!/[k!(n-k)!]$ counts choices of $k$ out of $n$.
power :: Powers, roots and logarithms :: √n n^-1 n^(-1/2) log exp e ln logarithmic scale :: $n^{-1}=1/n$ and $n^{1/2}=\sqrt n$. Thus $n^{-1/2}=1/\sqrt n$, equal to $0.1$ at $n=100$. The natural logarithm $\log x$ undoes the exponential $\exp(x)=e^x$. It turns products of positive numbers into sums. On a base-10 log axis, increasing by one multiplies the original value by ten.
complex :: Complex exponential and Euler’s identity :: i e^it e^{itX} eit t imaginary real part Re Im radians circle π pi phase cosine sine :: The imaginary unit satisfies $i^2=-1$. Think of $a+ib$ as the point $(a,b)$ with real part $a$ and imaginary part $b$. Euler’s identity $e^{iu}=\cos u+i\sin u$ puts it on the unit circle at angle $u$ in radians. Angles $0,\pi/2,\pi,2\pi$ give $1,i,-1,1$ respectively.
modulus :: Absolute value, modulus and conjugate :: |x| |z| distance norm bar conjugate triangle inequality :: For a real number $|x|$ is distance from 0. For $z=a+ib$ its modulus is $\sqrt{a^2+b^2}$ and its conjugate is $\bar z=a-ib$. Then $z\bar z=|z|^2$. The triangle inequality $|u+v|\le |u|+|v|$ also gives $|\mathbb EZ|\le\mathbb E|Z|$ for integrable $Z$.
cf :: Characteristic function :: c.f. CF φ ϕ phi varphi frequency Fourier transform e^itX :: Choose a real frequency $t$. For each possible value $x$ mark the point $e^{itx}$ on the unit circle, then take the probability-weighted average. This is $\phi_X(t)=\mathbb E[e^{itX}]$. The integral against $dF_X(x)$ means this same average using the distribution of $X$. All frequencies together determine that distribution.
mgf :: Moment generating function :: MGF M_X(t) MX Laplace :: $M_X(t)=\mathbb E[e^{tX}]$ uses a real exponential. It can be infinite. When it is finite on an open interval around 0, its kth derivative at zero gives $\mathbb E[X^k]$. Positive arguments emphasize large positive values and negative arguments probe the left tail.
derivative :: Derivative and Taylor expansion :: g' g'' slope tangent kth derivative differentiable h remainder expansion MVT mean value theorem :: $g'(x)$ is the limiting ratio of output change to input change as the input step shrinks to zero. $g''(x)$ measures how the slope changes. The superscript $(k)$ means differentiate $k$ times. Taylor expansion approximates $g$ using its local value and derivatives, leaving a remainder. The mean value theorem equates an interval’s average slope with a derivative somewhere inside under continuity and interior differentiability.
continuous :: Continuity and uniform continuity :: continuous at zero δ delta epsilon ε continuity point jump :: Continuity at $x$ means $g(y)$ approaches $g(x)$ when $y$ approaches $x$. A distribution function is continuous at a point with no atom. Uniform continuity means that for every allowed output error one input tolerance works at every starting point. In the characteristic function proof, $h$ is the input step and the bound works for every $t$.
sup :: Supremum and infimum :: sup inf max min upper bound lower bound worst case :: The supremum is the least upper bound, even if never attained. For example, $\sup_{0<x<1}x=1$ although 1 is excluded. The infimum is the greatest lower bound. For two distribution functions the supremum of their absolute difference measures the largest possible vertical gap, allowing limits just before jumps.
limsup :: Limsup and liminf :: lim sup lim inf subsequential limits infinitely often i.o. :: For numbers, take the supremum or infimum over each remaining tail, then take its limit as the tail starts later. The alternating sequence $0,1,0,1,\ldots$ has liminf 0 and limsup 1. For events, $\limsup_n A_n$ means membership in infinitely many of them, written “i.o.”
floor :: Floor and geometric sequence :: ⌊ ⌋ floor α alpha geometric series ratio β beta β_k :: $\lfloor x\rfloor$ is the largest integer at most $x$. For example, $\lfloor 2.9\rfloor=2$. A geometric sequence multiplies by a fixed ratio each step. Flooring the terms can cause repetitions. For $0<q<1$, the infinite sum starting at $q^K$ equals $q^K/(1-q)$.
order :: Little-o, big-O and equivalence :: o O o(1) O(1) ~ ∼ asymptotic equivalent bounded ratio rate :: For an eventually positive scale $a_n$, $b_n=o(a_n)$ means $b_n/a_n\to0$. Big-O means that ratio stays bounded in absolute value. $b_n\sim a_n$ means the ratio tends to 1. For example, $1/n^2=o(1/n)$. Between a variable and a distribution, $\sim$ instead reads “has distribution.”
""")

section('Limits', r"""
sequence :: Sequence and subsequence :: Xn X_n n_k m_j extraction subsubsequence :: A sequence lists variables in order. A subsequence keeps infinitely many in the original order using strictly increasing indices, for example $X_2,X_4,X_6,\ldots$. A further subsequence selects again. Any limit of the full sequence must persist along every subsequence in the same mode.
weak :: Convergence in distribution :: D →D X_n limit C_X continuity points convergence in law weak convergence :: $X_n\xrightarrow{D}X$ means $F_{X_n}(x)\to F_X(x)$ for every $x\in C_X$, the set where $F_X$ is continuous. The variables can live on different probability spaces. Compare $X_n\overset{D}{=}X$, which says that the two distribution functions agree at every $x$ for that $n$.
prob :: Convergence in probability :: →P P probability limit ε epsilon tolerance error :: $X_n\xrightarrow{P}X$ means that for every fixed $\varepsilon>0$, the probability of $|X_n-X|>\varepsilon$ tends to zero. Compare paired values on the same space. The index needed for a small error probability may depend on the tolerance.
as :: Almost sure convergence :: a.s. as almost surely pathwise ω null event probability one :: An event holds almost surely if its probability is 1. A path fixes one outcome $\omega$ and follows $X_n(\omega)$ through all indices. $X_n\xrightarrow{\mathrm{a.s.}}X$ means these paths converge to $X(\omega)$ except on an event of probability zero. Each path can have its own settling time.
lr :: Lᵣ convergence :: L_r Lr Lᵣ L_1 L1 L_2 L2 rth mean mean square MSE moment convergence :: For $r>0$, $X\in L_r$ means $\mathbb E|X|^r<\infty$. For variables in this class, $X_n\xrightarrow{L_r}X$ means $\mathbb E|X_n-X|^r\to0$. At $r=1$ this measures average absolute error. At $r=2$ the quantity is mean squared error, or MSE. A rare large value can keep it high.
tight :: Bounded in probability :: tightness O_p(1) Op tail budget η eta M :: Write $X_n=O_p(1)$ if for each allowed probability $\eta>0$ there are numbers $M>0$ and $N$ with $\mathbb P(|X_n|>M)<\eta$ for all $n\ge N$. You choose the cutoff after setting the allowed probability. The same cutoff must work for every sufficiently large $n$.
op :: Orders in probability :: stochastic little o_p big O_p op Op oₚ Oₚ scale rate :: Divide by the proposed positive scale $a_n$. With $o_p(a_n)$ the ratio tends to zero in probability. With $O_p(a_n)$ the ratio is bounded in probability. If $Z$ is standard normal, $Z/\sqrt n$ is of order $O_p(n^{-1/2})$ and dividing by that scale leaves $Z$.
wlln :: Weak law of large numbers :: WLLN LLN law of averages :: For an i.i.d. sample with finite absolute first moment, the sample mean approaches the population mean in probability. For every fixed tolerance, the chance of missing by more than that tolerance tends to zero.
slln :: Strong law of large numbers :: SLLN LLN Kolmogorov integrability :: For an i.i.d. sample with finite absolute first moment, almost every sequence of running sample means approaches $\mu=\mathbb EX_1$. On such a path, after some path-dependent time all later means stay inside any prescribed positive tolerance.
clt :: Central limit theorem :: CLT standardized sum root n normal approximation :: For i.i.d. observations with mean $\mu$ and variance $0<\sigma^2<\infty$, $Y_n=\sqrt n(\bar X_n-\mu)\xrightarrow{D}N(0,\sigma^2)$. Standardizing gives $Y_n/\sigma\xrightarrow{D}N(0,1)$.
levy :: Continuity theorem :: Levy c.f. pointwise limit :: $X_n\xrightarrow{D}X$ if and only if $\phi_{X_n}(t)\to\phi_X(t)$ for every real $t$. When the limit function is unknown, check continuity at zero. If the pointwise limit is continuous there, it is a characteristic function and determines the limiting distribution.
be :: Berry–Esseen inequality :: Berry Esseen approximation rate Dn C third moment :: With i.i.d. data, positive finite variance and a finite third absolute centered moment, the largest distribution function gap between the scaled mean error and its normal limit is $O(n^{-1/2})$.
bc :: Borel–Cantelli lemmas :: BC1 BC2 limsup infinitely often i.o. summable :: If the sum of event probabilities is finite, almost surely only finitely many of the events happen. If the events are mutually independent and the sum diverges, infinitely many happen almost surely. Nested events show why dependence matters.
mapping :: Continuous mapping theorem :: CMT g(X) transformation :: A continuous real function preserves almost sure convergence, convergence in probability and convergence in distribution in the same mode. Squaring a standard normal limit gives a chi-square limit with one degree of freedom.
skorokhod :: Skorokhod representation theorem :: copies coupling representation :: If $X_n\xrightarrow{D}X$, we can construct $Y_n,Y$ on a common probability space with $X_n\overset{D}{=}Y_n$, $X\overset{D}{=}Y$ and $Y_n\xrightarrow{\mathrm{a.s.}}Y$. Each copy has its original distribution. The dependence between the copies can change.
slutsky :: Slutsky’s theorem :: affine coefficients random shift product ratio :: If $X_n$ converges in distribution to $X$ and $A_n,B_n$ converge in probability to constants $a,b$, then $A_nX_n+B_n$ converges in distribution to $aX+b$. No independence is required. For division use the reciprocal when the limiting denominator is nonzero.
delta :: Delta method :: transformed estimates g prime derivative first order :: For $g$ continuously differentiable near $\theta$, the slope $g'(\theta)$ multiplies the limiting variable. The variance multiplier is its square.
""")

section('Proof tools', r"""
truncation :: Truncation :: truncate bounded heavy tails WLLN SLLN :: Replace draws beyond a cutoff by zero. For example $Y=XI(|X|\le 10)$ keeps 8 and replaces 12 by 0. This makes $Y$ bounded. You still need to account for the chance or size of what you discarded. The cutoff can grow with sample size.
bound :: Union bound and summability :: Boole subadditivity sum series tail union countable :: The chance of at least one event occurring is at most the sum of their probabilities. Overlap can make the sum too large. A nonnegative series is summable if its sum is finite. Then the sum of terms beyond a moving starting index tends to zero.
above :: Continuity from above :: decreasing events increasing below intersection tail unions :: If events shrink, $B_{k+1}\subseteq B_k$, then $\mathbb P(B_k)$ tends to the probability of their intersection. For growing events the limit is the probability of their union. The latter is continuity from below.
markov :: Markov and Chebyshev inequalities :: probability bound nonnegative deviations variance :: For $Y\ge0$ and $a>0$, $\mathbb P(Y\ge a)\le\mathbb EY/a$ since $Y$ is at least $a$ on that event. Applying this to $Y=(X-\mu)^2$ at $a=\varepsilon^2$ gives Chebyshev’s bound $\sigma^2/\varepsilon^2$ for deviations of at least $\varepsilon$.
mct :: Monotone convergence :: MCT increasing expectations ↑ :: If nonnegative variables increase pointwise to a limit, their expectations increase to its expectation, possibly infinity. For example, $XI(X\le j)$ increases to $X$ for a fixed nonnegative $X$ as the cutoff $j$ rises.
cesaro :: Cesàro averaging :: Cesaro arithmetic average averages convergent sequence :: If $a_j\to a$, then $(a_1+\cdots+a_n)/n\to a$. A fixed initial part contributes less and less to the average, while the remaining terms are all close to $a$. In the strong law the numbers being averaged are expectations.
squeeze :: Squeeze argument :: sandwich upper and lower bounds limsup liminf :: If a sequence lies between two bounds and both bounds approach the same number, the sequence must approach it too. In the strong law, first bound the liminf and limsup for fixed $\alpha$, then let $\alpha$ decrease to one.
""")

section('Statistics', r"""
estimator :: Parameter, statistic and estimator :: θ theta θ0 hat estimate unknown population sampling distribution estimated value :: A parameter $\theta$ is a fixed number describing the population. A statistic is a function of the sample. An estimator $\hat\theta_n$ is a statistic used to estimate the parameter. The estimate is its observed value. Its sampling distribution describes how the estimator varies over repeated samples of size $n$.
asymptotic :: Asymptotic normality :: asymptotic variance asymptotically normal limiting distribution :: If $\sqrt n(\hat\theta_n-\theta)\xrightarrow{D}N(0,\sigma_\theta^2)$, the asymptotic variance of the scaled error is $\sigma_\theta^2$. A large-sample normal approximation for $\hat\theta_n$ uses variance $\sigma_\theta^2/n$. Convergence in distribution alone does not imply convergence of the actual variances.
consistency :: Consistency :: weak strong consistent convergence estimator theta hat :: An estimator is weakly consistent when it converges in probability to the true parameter and strongly consistent when it converges almost surely. These describe increasing sample size. Unbiasedness instead means the estimator’s expectation equals the target at a given size.
influence :: Influence function :: IF influence remainder asymptotically linear :: In an asymptotically linear expansion, the estimation error is an average of centered contributions plus a remainder negligible on the root-n scale. The influence function gives the contribution from one observation. For the population variance it is $(x-\mu)^2-\sigma^2$.
root :: Root-n scaling and standard error :: √n root n scaled error centered root SE normalization :: A standard error is the standard deviation of an estimator across samples. For an i.i.d. mean it is $\sigma/\sqrt n$. A centered root such as $\sqrt n(\bar X_n-\mu)$ magnifies an error of size $1/\sqrt n$ into one of order 1.
studentize :: Studentization :: studentized standardize unknown denominator estimated standard error :: Divide a centered estimator by an estimate of its standard error. For the sample mean this is $(\bar X_n-\mu)/(S_n/\sqrt n)$. Using the true $\sigma$ instead of $S_n$ gives the known-scale standardized statistic.
mle :: Maximum likelihood and argmax :: MLE 𝓛 L log likelihood Θ maximizer objective score equation :: Hold the observed data fixed and vary the candidate $\theta$ within its allowed set $\Theta$. Likelihood assigns each candidate the joint mass or density of the data. Its logarithm is the log likelihood. The argmax gives the maximizing parameter values. Pick one as the maximum likelihood estimate. The maximum itself is the height attained.
score :: Score and Fisher information :: L_1 score function I theta_0 information regular per observation :: The score $L_1(\theta\mid x)$ is the derivative of the log likelihood $L(\theta\mid x)$ with respect to $\theta$. In a regular scalar model the Fisher information $I_{\theta_0}$ per observation is the expected square of one observation’s score at the true parameter $\theta_0$.
""")

def guide(key, related, text):
    ids = related.split()
    assert key not in guides and len(ids) == len(set(ids)) and set(ids) <= terms.keys(), key
    rows = [line.split(' :: ') for line in text.strip().splitlines()]
    assert all(len(row) == 2 for row in rows), key
    guides[key] = dict(terms=ids, symbols=rows)


guide('characteristic-functions', 'variable law bernoulli complex mean cf modulus normal constant cdf iid mgf student continuous sup covariance math sum', r"""
$X,x,p$ :: $X$ is the random observation and $x$ one possible value. In this lab $p$ is the chance of a 1. The chance of a 0 is $1-p$.
$i,t,e^{itx}$ :: $i^2=-1$. Choose an angle per unit $t$ in radians. A value $x$ rotates the point 1 by $tx$. The real and imaginary axes give its horizontal and vertical coordinates.
$\phi_X(t),\mathbb E$ :: Read “phi of X at t.” The expectation averages those points with the probabilities of their inputs. The average can be inside the circle.
$z,|z|,\bar z$ :: Write a complex point as $z=a+ib$ with horizontal coordinate $a$ and vertical coordinate $b$. The bars give a distance, $|z|=\sqrt{a^2+b^2}$. The overbar gives a reflected point, $\bar z=a-ib$. For example, $|3+4i|=5$ and $\overline{3+4i}=3-4i$.
$a,b,c,Y$ :: In the rules for sums, $a$ is a fixed shift, $b$ a multiplier, $c$ a fixed value and $Y$ another random variable.
$F_X,\mu,\sigma^2$ :: $F_X(x)$ counts probability up to $x$. The normal example has mean $\mu$ and variance $\sigma^2$. “a.s.” means with probability one.
$t_j,z_j,\bar z_j$ :: Photo 7 uses a finite list of frequencies and complex weights. A bar on a complex number reverses the sign of its imaginary part. $j,k$ run over pairs of list positions.
$h$ :: The increment from frequency $t$ to $t+h$.
""")
guide('moments', 'moment cf derivative complex modulus mean variance order power normal iid sample levy wlln clt', r"""
$X,\mu,\sigma^2$ :: $X$ is a draw, $\mu$ its mean and $\sigma^2$ its variance. $\mathbb E[X^2]$ averages the squares before centering.
$k,j,j!$ :: $k$ is the highest derivative order being used. $j$ runs from 0 to $k$ in the expansion. The factorial $j!$ is the product from 1 through $j$, with $0!=1$.
$\phi_X^{(k)}(t)$ :: The kth derivative of the characteristic function with respect to frequency $t$. Each differentiation of the exponential brings down one factor $iX$.
$o(u^k),O(a_n)$ :: The first remainder divided by $u^k$ goes to zero. A big-O remainder divided by its scale $a_n$ stays bounded in magnitude.
$t,u,i$ :: $t$ is a fixed frequency, $u$ approaches zero and the imaginary unit satisfies $i^2=-1$.
$n,\bar X_n$ :: The sample size and the mean of its $n$ observations.
""")
guide('levy', 'cdf cf weak continuous levy normal constant mean sample', r"""
$X_n,X,x$ :: $X_n$ labels the nth variable, $X$ a proposed limit, and $x$ a real cutoff. This sequence need not consist of independent observations.
$C_X$ :: The set of continuity points of $F_X$. For a constant $c$ the only jump is at $c$, so $C_c=\mathbb R\setminus\{c\}$.
$F_{X_n}(x),F_X(x)$ :: The probabilities of landing at or below the same $x$ under the two distributions. A continuity point of the limit is a cutoff with no atom.
$t,\phi_{X_n}(t)$ :: Choose a fixed real frequency $t$ before taking $n$ large. Pointwise convergence repeats this test separately at every frequency.
$\mu,\sigma^2/n$ :: The mean and variance of an average of $n$ independent draws with mean $\mu$ and variance $\sigma^2$.
""")
guide('weak-law', 'iid sample mean moment wlln prob bernoulli cf levy constant cdf markov variance sigmafield', r"""
$X_j,n,\bar X_n$ :: $X_j$ is draw number $j$. The bar means add the first $n$ draws and divide by $n$. For a coin coded heads 1 and tails 0, this is the fraction of heads.
$\mu,\sigma^2$ :: $\mu$ is the mean of a single draw. The shorter proof also assumes a finite single-draw variance $\sigma^2$.
$\varepsilon,\mathbb P$ :: Epsilon is the allowed error. The lab estimates the chance of leaving the band by counting misses across 500 repetitions.
$t,u,r_n$ :: The proof fixes frequency $t$ and uses $u=t/n$ for each observation. $r_n$ collects the error left by the linear expansion.
$X_n,c,F_{X_n}$ :: For $X_n\xrightarrow{D}c$ we compare the distribution function $F_{X_n}$ at $c-\varepsilon$ and $c+\varepsilon$. Both cutoffs lie in $C_c$.
""")
guide('sample-variance', 'sample variance samplevar normal estimator consistency moment iid wlln influence conditional sigmafield', r"""
$X_j,\mu,\bar X_n$ :: Observation $j$, the fixed population mean, and the average of the $n$ observed values. In this lab the population is standard normal, so $\mu=0$.
$\sigma^2,\hat\sigma_n^2$ :: The true variance and the sample-based estimate. Here the hat means “estimated” and the denominator is $n$.
$d,Y_j$ :: $d$ is the error $\bar X_n-\mu$. $Y_j$ squares the distance from observation $j$ to the true mean. These distances use a fixed center.
$\theta,\hat\theta_n,g,R_n$ :: In the general pattern, $\theta$ is the target and $\hat\theta_n$ estimates it. Apply $g$ to each observation, average, then add the remaining error $R_n$.
$\mathrm{IF}(x)$ :: The centered contribution of one value $x$ to the estimation error. For variance, subtract $\sigma^2$ from its squared distance to $\mu$.
""")
guide('clt', 'iid sample mean variance root normal density clt weak moment cf order levy', r"""
$n,X_j,\bar X_n$ :: A sample has $n$ independent draws. $X_j$ denotes one, and $\bar X_n$ their average. Each bar in the lab collects results from many separate samples.
$\mu,\sigma,\sigma^2$ :: The population mean, standard deviation and variance. The fair signs in the lab have $\mu=0$ and $\sigma=1$.
$Y_n$ :: The centered sum divided by $\sqrt n$. Here $Y_n$ has variance $\sigma^2$ and $Y_n/\sigma$ has variance one.
$N(0,1),N(\mu,\sigma^2/n)$ :: The first is the limiting distribution of the standardized error. The second approximates the distribution of the sample mean at size $n$.
$t,u,\phi_{X_1-\mu}$ :: $t$ is a frequency for $Y_n$. Each centered draw has the same characteristic function, evaluated at $u=t/\sqrt n$.
""")
guide('rates', 'iid moment mean sample variance clt op cf wlln order', r"""
$r,n,\mu$ :: $r$ is the order of the finite absolute moment, $n$ the sample size, and $\mu$ the population mean. For $r=3/2$, the divisor of the sum is $n^{2/3}$.
$Y_n$ :: Add $n$ centered draws and divide by $n^{1/r}$. In the CLT the divisor is $\sqrt n$. Here $1\le r<2$ makes the divisor larger for $n>1$.
$\sigma^2,n^{1/r}$ :: $\sigma^2$ is the single-draw variance when finite. Dividing the sum by $n^{1/r}$ determines which fluctuations remain visible.
$t,v$ :: $t$ is a fixed real frequency. Each observation sees $v=t/n^{1/r}$.
""")
guide('stochastic-order', 'order op prob tight binomial clt weak sample variance', r"""
$X_n,a_n,Z_n$ :: Compare the random quantity $X_n$ with a fixed positive scale $a_n$ by taking their ratio $Z_n=X_n/a_n$. For a mean error the usual CLT scale is $1/\sqrt n$.
$\varepsilon,\eta$ :: Epsilon sets a size of error. Eta sets how much probability of exceeding a cutoff you will tolerate. Keeping these roles separate matters.
$M,N,n$ :: $M$ is the cutoff you choose, $N$ the first index from which the guarantee holds and $n$ any index from then on.
$A_n,X_n$ :: In the product rule $A_n$ vanishes in probability and $X_n$ stays bounded in probability. They may use the same data.
""")
guide('berry-esseen', 'be clt sup normal cdf moment iid root order', r"""
$Y_n,Z$ :: The centered average magnified by $\sqrt n$, and the normal target for comparison.
$D_n,C$ :: The supremum of the absolute distribution function differences, and a finite constant in the big-O bound.
$\mu,\sigma^2,x$ :: The mean and variance of one draw, and a real cutoff for comparing the two distribution functions.
""")
guide('probability-law', 'prob weak cdf joint constant sign indicator uniform as lr', r"""
$X_n,X,x$ :: Compare the nth variable $X_n$ with the proposed limit $X$. Lowercase $x$ is a cutoff for the distribution function. The sign example uses $X=1$ or $X=-1$ with equal probability.
$F_{X_n},F_X,C_X$ :: $F_{X_n}(x)$ is the probability that $X_n\le x$. Check its limit at every $x\in C_X$, where $F_X$ is continuous. For a constant $c$, only $x=c$ is excluded.
$\varepsilon,B_n$ :: Epsilon is the allowed distance. $B_n$ records errors larger than that distance. Its complement $B_n^c$ includes equality.
$X_n=-X$ :: For a fair sign, $X_n\overset{D}{=}X$. The two outcomes always differ by 2, so convergence in probability fails.
""")
guide('moments-tails', 'lr moment indicator markov mean prob uniform normal derivative order', r"""
$r,\varepsilon,Z$ :: $r>0$ controls how strongly large errors count. Epsilon sets the tolerance. In Markov’s argument $Z$ is any error, here $X_n-X$.
$U,X_n$ :: Draw $U$ uniformly from $[0,1]$ once. At time $n$, $X_n$ equals $n$ inside the interval $[0,1/n]$ and zero elsewhere.
$Z,a,\sim$ :: In the normal-tail example $Z$ is a standard normal draw and $a$ a large positive cutoff. Between two positive expressions the tilde says their ratio tends to one.
$Y,a$ :: A nonnegative quantity and a fixed positive cutoff in Markov’s inequality.
""")
guide('almost-sure', 'as prob weak lr event indicator uniform limsup above sequence', r"""
$\omega,u,X_n(\omega)$ :: Fix an outcome $\omega$ for the whole path. In the lab this is a number $u$ drawn uniformly from $[0,1)$. The indicator records a hit at time $n$.
$A_n(\varepsilon)$ :: The event that the absolute error at time $n$ exceeds tolerance $\varepsilon$. The union over $n\ge k$ asks whether there is any miss from time $k$ onward.
$B_\varepsilon,1/m$ :: $B_\varepsilon$ means every tail contains a miss of that size. Testing tolerances $1,1/2,1/3,\ldots$ suffices since one is smaller than any given positive error.
$m,j,2^m$ :: In the typewriter, row $m$ contains $2^m$ intervals of equal width. $j$ counts from 0 on the left. The time label $n=2^m+j$ specifies exactly one interval.
""")
guide('borel-cantelli', 'bc event limsup above bound markov iid as slln moment', r"""
$A_j,p_j,A$ :: $A_j$ is a hit at index $j$, $p_j$ its probability and $A$ the event of infinitely many hits. Its complement means there is a last hit or no hits at all.
$k,m,D_k$ :: $k$ starts a window and $m$ ends it. $D_k$ means no hits from $k$ onward. Its finite version asks that every event from $k$ through $m$ fail.
$\varepsilon,m$ :: An error tolerance and the integer used to choose the countable tolerances $1/m$.
""")
guide('mapping', 'mapping as prob weak lr sum cf iid normal chisq skorokhod', r"""
$X_n,X,g$ :: A sequence, its target and a continuous real function applied to each value.
$Z_n,\chi_1^2$ :: $Z_n$ has a standard normal limit. Squaring the limiting normal gives a chi-square distribution with one degree of freedom.
$Y_n,Y$ :: Copies of $X_n,X$ on one space. Each has the same distribution as the corresponding original variable and $Y_n\xrightarrow{\mathrm{a.s.}}Y$.
$Y_n,Y$ :: The second summand and its limit in the independent sum rule.
""")
guide('slutsky', 'slutsky weak prob tight op normal sign cdf squeeze continuous cf mapping', r"""
$X_n,X,A_n,B_n$ :: $X_n\xrightarrow{D}X$. The multiplier $A_n$ and shift $B_n$ approach fixed numbers $a$ and $b$ in probability. An affine function has the form $x\mapsto ax+b$.
$B_n,p_n,\varepsilon$ :: In case 1 the shift $B_n$ tends to zero in probability. Here $p_n$ is the chance that $|B_n|$ exceeds $\varepsilon$.
$F_{X_n},F_X,C_X$ :: Compare the two distribution functions near a cutoff $x\in C_X$. Moving the cutoff left and right accounts for the shift.
$A_n,\eta,M$ :: In case 2, $A_n\xrightarrow{P}0$. The tolerance for $|A_nX_n|$ is $\eta$ and $M$ cuts off large values of $|X_n|$.
$R_n$ :: In case 3 the remaining error is $(A_n-a)X_n+(B_n-b)$.
$k_n,N_j,j$ :: $k_n$ is a slowly shrinking cutoff. $N_j$ begins the block where we use $1/j$. The starting points are chosen late enough that the corresponding error probabilities are small.
""")
guide('studentization', 'studentize sample samplevar consistency estimator root variance normal clt wlln slln mapping slutsky', r"""
$\theta,\hat\theta_n$ :: The fixed quantity you want to learn and the rule estimating it from $n$ observations. For the mean, these are $\mu$ and $\bar X_n$.
$\sigma,S_n$ :: Sigma is the unknown population standard deviation. Here $S_n$ estimates it by taking the square root of the average squared residual, using divisor $n$.
$X_n,A_n,Z$ :: In Slutsky’s theorem use $X_n=\sqrt n(\bar X_n-\mu)$, $A_n=1/S_n$ and $B_n=0$. The limit in distribution of the numerator is $Z\sim N(0,\sigma^2)$.
""")
guide('delta', 'delta estimator root asymptotic normal derivative variance mapping consistency slutsky', r"""
$\theta,\hat\theta_n,X_n$ :: The parameter, its estimate and the scaled error $X_n=\sqrt n(\hat\theta_n-\theta)$.
$A_n$ :: The slope $g'(\theta_n^*)$ plays the role of the multiplier in Slutsky’s theorem.
$Z,\sigma_\theta^2$ :: The limiting normal variable and its variance.
$g,g',\theta_n^*$ :: The transformation, its derivative and a point between the estimate and the true parameter.
""")
guide('strong-law', 'slln wlln iid as moment lr bc indicator mct cesaro truncation', r"""
$X_i,\bar X_n,\mu,c$ :: Observation $i$, average up to $n$, population mean when defined and a candidate finite constant limit. The proof identifies $c$ with $\mu$.
$X_i^+,X_i^-$ :: These record respectively the positive part and the magnitude of the negative part. For a value of $-3$ they are 0 and 3. Subtract them to recover the original value.
$Y_i,\bar Y_n$ :: In the nonnegative case, keep $X_i$ if it is at most $i$ and replace it by zero otherwise. Average these truncated observations to get $\bar Y_n$.
$A_n$ :: The event $|X_n|>n$ describes a large jump in the necessity proof.
""")
guide('subsequences', 'slln iid sequence floor indicator sample variance markov bc cesaro limsup squeeze truncation', r"""
$X_i,Y_i,\mu$ :: $X_i$ is a nonnegative observation with finite mean $\mu$. The truncated $Y_i$ equals $X_i$ up to cutoff $i$ and zero beyond it.
$\alpha,k,\beta_k$ :: Choose a fixed growth factor $\alpha>1$. The index $k$ counts checkpoints and $\beta_k=\lfloor\alpha^k\rfloor$ gives the sample size at checkpoint $k$.
$\bar Y_{\beta_k},\varepsilon$ :: Average the first $\beta_k$ truncated observations. Epsilon is the allowed distance between that average and its expectation.
$x,K$ :: Temporarily freeze a possible observation at value $x$. $K$ is the first checkpoint index whose cutoff reaches $x$. All later checkpoints also include it.
$n,j,\alpha_j$ :: $n$ can lie between checkpoints. In the last step $j$ chooses growth factors $1+1/j$ approaching one, so only countably many probability-one events are needed.
""")
guide('likelihood', 'mle estimator score asymptotic consistency iid density mass slln derivative normal slutsky', r"""
$X_i,x_i,X,x$ :: $X_i$ is the random observation before seeing it. Lowercase $x_i$ is its measured value. The full random sample is $X$ and the observed sample is $x$.
$f(x_i,\theta)$ :: The mass or density at the observed value $x_i$ under the candidate $\theta$.
$\mathcal L(\theta\mid x),L(\theta\mid x)$ :: The likelihood is the product of the individual masses or densities. The log likelihood is its natural logarithm.
$\theta_0,\theta,\Theta,\hat\theta_n$ :: The true value, a candidate value, the allowed parameter set and the maximizing estimate.
$L_1(\theta\mid x),I_{\theta_0}$ :: The derivative of the log likelihood and the Fisher information per observation at the true parameter.
$\mathbb E_{\theta_0}$ :: Expectation computed under the true distribution.
""")
