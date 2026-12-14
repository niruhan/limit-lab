// Supplement to SS9657_Convergence_01.pdf. Compile from the project root with Typst.
#let ink=rgb("#19314b")
#let teal=rgb("#006d69")
#let gold=rgb("#99500b")
#let rule=rgb("#bbcccd")
#set document(title:"Limit Lab · Convergence, photos 11–61",author:"Limit Lab")
#set text(font:"DM Sans",size:11pt,fill:ink)
#set par(leading:.49em,spacing:.86em)
#show math.equation: set text(font:"New Computer Modern Math", size:1.06em)
#let caps(body)=text(size:9pt,weight:700,fill:teal,tracking:.4pt,upper(body))
#let hline()=line(length:100%,stroke:.6pt+rule)
#set page(paper:"us-letter", margin:(x:40pt,top:55pt,bottom:52pt),
 header: [#caps[SS 9657   /   Advanced Probability] #h(1fr) #caps[Limit Lab   /   02]
 #v(-6pt)#line(length:100%,stroke:1.1pt+teal)],
 footer: context [#hline()#v(-4pt)#caps[Convergence] #h(1fr) #caps[Lecture photos   11–61] #h(1fr) #caps[#counter(page).display("1 / 1",both:true)]])
#let title(t,p)=[#text(size:23pt,weight:700,t) #h(1fr) #caps[p. #p] #v(1pt)]
#let sub(n,t)=[#v(1pt)#hline()#v(-5pt)#caps(n) #h(6pt) #text(size:14pt,weight:700,t) #v(-2pt)]
#let panel(t,body,warning:false)=block(width:100%,breakable:false,fill:if warning {rgb("#fff3df")}else{rgb("#e7f4f2")},inset:10pt,stroke:(left:2pt+if warning {gold}else{teal}))[#text(weight:700,fill:if warning {gold}else{teal},t) #linebreak() #body]
#let P=math.bb("P")
#let E=math.bb("E")
#let xb=$overline(X)_n$
#let toP=$arrow.r^P$
#let toD=$arrow.r^d$
#let toA=$arrow.r^("a.s.")$
#title[Rates and resampling][11–18]
#panel[Choose the scale first][For i.i.d. observations put $S_n=sum_(i=1)^n (X_i-mu)$. If $E abs(X_1)^r < infinity$ and $1<=r<2$, then $S_n/n^(1/r) toP 0$. For $0<sigma^2<infinity$, $S_n/sqrt(n) toD N(0,sigma^2)$. Divide the centered sum by $sigma sqrt(n)$ for a standard normal limit.]
#sub[01][Why the boundary is 2]
Write $U=X_1-mu$. For real $v$, $R(v)=e^(i v)-1-i v$ satisfies $abs(R(v))<=v^2/2$ and $abs(R(v))<=3abs(v)^r$. The first bound gives a pointwise zero limit for $frac(R(t U),abs(t)^r)$ as $t->0$, and the second supplies an integrable dominator. Since $E U=0$,
$ phi_U (t)=1+o(abs(t)^r), quad [phi_U (t/n^(1/r))]^n -> 1. $
Lévy gives the point mass at zero. At $r=2$ the quadratic term $-sigma^2 t^2/2$ survives the power, giving the CLT instead.
#sub[02][Two meanings of small]
For $a_n>0$, let $V_n=X_n/a_n$. Little-$o_p (a_n)$ means $V_n toP 0$. Big-$O_p (a_n)$ means that for each $eta>0$ some finite $M$ gives $P(abs(V_n)>M)<eta$ for all sufficiently large $n$. A real weak limit gives tightness by choosing $plus.minus M$ at continuity points. Thus $xb-mu=O_p (n^(-1/2))$ under the CLT. The product $o_p (1)O_p (1)$ is $o_p (1)$.
#sub[03][Berry–Esseen]
With positive variance and $rho=E abs(X_1-mu)^3<infinity$, for an absolute constant $C$,
$ sup_x abs(P(S_n/(sigma sqrt(n))<=x)-Phi(x)) <= (C rho)/(sigma^3 sqrt(n)). $
The bound measures a CDF error. At a jump of mass $a$ any continuous CDF misses by at least $a/2$ in supremum distance. Fair coins can attain the root-$n$ order.
#sub[04][Empirical bootstrap]
Resample $n$ indices independently with replacement from the observed sample. Given those data, one draw has mean $xb$ and variance $s_n^2=n^(-1)sum_i (X_i-xb)^2$. Compare $sqrt(n)(overline(X)_n^star-xb)$ conditionally with $sqrt(n)(xb-mu)$ unconditionally. A permutation alone keeps the mean fixed.
#panel(warning:true)[Check photos 16 and 18][A third moment alone does not give a little-$o_p (n^(-1/2))$ bootstrap CDF error. For an odd number of fair coins, the centered count jumps at half-integers and its conditional bootstrap version jumps at integers. A central jump has order $1/sqrt(n)$.]
#pagebreak()
#title[Modes of convergence][19–36]
#panel[Which event has to vanish?][Set $A_n (epsilon)={abs(X_n-X)>epsilon}$. For every fixed $epsilon>0$, convergence in probability asks for $P(A_n (epsilon)) -> 0$. Almost sure convergence asks for $P(union_(n>=k) A_n (epsilon)) -> 0$ as $k->infinity$. This controls all future errors at once.]
#sub[01][The implication map]
$ X_n toA X quad ==> quad X_n toP X quad ==> quad X_n toD X. $
For $r>0$, convergence in $L^r$ also implies convergence in probability, since
$ P(A_n (epsilon)) <= (E abs(X_n-X)^r)/(epsilon^r). $
For the probability-to-law step let $p_n=P(A_n (epsilon))$. On the good event shift the cutoff by $epsilon$ in both directions to obtain
$ F_X (x-epsilon)-p_n <= F_n (x) <= F_X (x+epsilon)+p_n. $
Take limits in $n$ first, then let $epsilon$ shrink at a continuity point $x$. For a constant target $c$, $F_n (c-epsilon)+1-F_n (c+epsilon)$ bounds the error probability and tends to zero under weak convergence.
#sub[02][Three counterexamples to memorize]
*Law without closeness.* For a fair sign $X$, $X_n=-X$ has the same distribution as $X$ but the distance is always 2.

*Almost surely without moment convergence.* For one uniform $U$, let $X_n=n^(1/r) bold(1)_{U<=1/n}$. Every $U>0$ eventually escapes the spike, but $E abs(X_n)^r=1$.

*Moments without pathwise convergence.* For $n=2^m+j$, $0<=j<2^m$, take the indicator of $[j/2^m,(j+1)/2^m)$ on the unit interval. Its $r$th absolute moment is $2^(-m)$. Each point in $[0,1)$ is hit once in every row.
#sub[03][Tail sums and infinitely many hits]
For $Y>=0$ and $r>0$, Tonelli gives $E Y^r=integral_0^infinity r t^(r-1) P(Y>t) dif t$. Compare successive unit intervals. Finiteness is equivalent to $sum_(n>=1)n^(r-1)P(Y>n)<infinity$.
The bad paths are $union_(m>=1) inter_(k>=1) union_(n>=k) A_n (1/m)$. Tail unions decrease. Continuity from above and a countable union give the almost sure criterion.
#sub[04][The fourth-moment shortcut]
For centered i.i.d. variables with finite fourth moment, put $S_n=sum_i X_i$ over the first $n$ terms. Expanding leaves only fourth powers and pairs, since every singleton has mean zero.
$ E S_n^4 = n E X_1^4+3 n(n-1)(E X_1^2)^2. $
Markov gives $P(abs(S_n)>n epsilon)=O(n^(-2))$ for each $epsilon>0$. Summability and the first Borel–Cantelli lemma at tolerances $1/m$ yield almost sure convergence of the averages to zero.
#panel(warning:true)[Exam reminder][Two marginal weak limits do not determine the sum. Use joint convergence, independence at each index and in the target, or a constant limit for one coordinate. Never subtract a random weak limit without a joint argument.]
#pagebreak()
#title[Slutsky and transformations][34–47]
#panel[Reconstruct the three cases from photos 42–47][If $X_n toD X$, $A_n toP a$ and $B_n toP b$ for constants $a,b$, then $A_n X_n+B_n toD a X+b$. No independence is needed.]
#sub[01][A small shift]
Suppose $R_n toP 0$ and write $p_n=P(abs(R_n)>epsilon)$. Split on the good event to get
$ F_n (x-epsilon)-p_n <= P(X_n+R_n<=x) <= F_n (x+epsilon)+p_n. $
At a continuity point $x$ of $F_X$, choose $epsilon_j$ decreasing to zero so that both shifted points avoid the countable set of jumps. Take liminf and limsup in $n$ first, then let $j$ grow. Both bounds approach $F_X (x)$.
#sub[02][A small multiplier]
For $U_n toP 0$ and $eta,M>0$,
$ P(abs(U_n X_n)>eta)<=P(abs(X_n)>M)+P(abs(U_n)>eta/M). $
Choose a large fixed $M$ using tightness, then take $n$ large. Equivalently, find $k_n$ decreasing to zero with $P(abs(U_n)>k_n)<=k_n$ by using $1/j$ on successive sufficiently late blocks. Compare $eta/k_n$ with a fixed cutoff.
#sub[03][General coefficients]
Write $A_n X_n+B_n=a X_n+b+(A_n-a)X_n+(B_n-b)$. Case 2 makes the remainder vanish in probability. Continuous mapping gives the affine limit. Case 1 absorbs the remainder.
#sub[04][Mapping, studentization and the delta method]
For continuous $g$, Skorokhod copies turn weak convergence into almost sure convergence on a new space. Map the copies and transfer laws back. For probability convergence, extract from any subsequence a further one whose errors above $1/j$ have probability below $2^(-j)$. Borel–Cantelli gives the pathwise limit.

For i.i.d. data with finite positive variance, $s_n^2=n^(-1)sum_i (X_i-mu)^2-(xb-mu)^2 toP sigma^2$. Hence $1/s_n toP 1/sigma$, with any convention at zero. Slutsky gives $frac(sqrt(n)(xb-mu),s_n) toD N(0,1)$.

*Product trap.* Put $Y_n=n^(1/(2r)) bold(1)_{U<=1/n}$ for a uniform $U$. Then $E abs(Y_n)^r=1/sqrt(n)$, but $E abs(Y_n^2)^r=1$. Two factors converging in $L^r$ need not have a product converging in $L^r$.
#panel(warning:true)[Check the derivative][If $sqrt(n)(hat(theta)_n-theta) toD Z$, divide by $sqrt(n)$ to get consistency. Multiply the root by the difference quotient extended at $theta$ by $g'(theta)$. The limit is $g'(theta) Z$. For finite variance this gives $g'(theta)^2 op("Var")(Z)$. At a flat point check the second-order scale.]
#pagebreak()
#title[The strong law, both directions][48–58]
#panel[Kolmogorov’s theorem][For i.i.d. real observations, $xb$ converges almost surely to a finite constant iff $E abs(X_1)<infinity$. That constant must be $mu=E X_1$.]
#sub[01][Two Borel–Cantelli arguments]
Write $A=inter_k union_(n>=k) A_n$. If the probabilities are summable, the union bound sends the probability of each tail union to zero. If events are independent and their probabilities sum to infinity, the chance of no hits from $k$ to $m$ is bounded by $exp(-sum_(j=k)^m P(A_j))$. Take $m$ to infinity and then a countable union over $k$.

*Necessity.* Converging averages give $X_n/n=xb-((n-1)/n)overline(X)_(n-1) toA 0$. Thus the independent events $abs(X_n)>n$ occur only finitely often. The second lemma forces summability, so the tail test gives integrability. The weak law identifies the limit.
#sub[02][Reduce, truncate, center]
Apply the nonnegative case to positive and negative parts. For $X_i>=0$ let $Y_i=X_i bold(1)_{X_i<=i}$. Since $sum_i P(X_i>i)<infinity$, the first lemma gives only finitely many changes almost surely. Hence $xb-overline(Y)_n toA 0$. By monotone convergence $E Y_i -> mu$, so Cesàro gives $E overline(Y)_n -> mu$.
#sub[03][Geometric indices]
Fix $alpha>1$ and $b_k=floor(alpha^k)$. Independence and Chebyshev give
$ P(abs(overline(Y)_b-E overline(Y)_b)>epsilon)<= (E[X_1^2 bold(1)_{X_1<=b}])/(b epsilon^2). $
Freeze $x>0$ and take $K=min {k>=1:b_k>=x}$. Since $b_k>=alpha^k/2$,
$ x^2 sum_(k>=K) 1/b_k <= (2x^2 alpha^(-K))/(1-alpha^(-1)) <= (2x)/(1-alpha^(-1)). $
At zero the weighted sum vanishes. Use Tonelli with $x=X_1$, then the first lemma for tolerances $1/m$. Thus $overline(X)_(b_k) toA mu$.
#sub[04][Interpolate and take a countable intersection]
For $b_k<=n<b_(k+1)$, nonnegative partial sums give
$ b_k/b_(k+1) overline(X)_(b_k) <= xb <= b_(k+1)/b_k overline(X)_(b_(k+1)). $
The ratios tend to $1/alpha$ and $alpha$. Intersect the probability-one events for $alpha=1+1/j$, then send $j$ to infinity. Both bounds squeeze to $mu$. Subtract the two parts to finish.
#panel(warning:true)[Check photos 57–58][With $alpha=1.5$, the first two checkpoints are 1 and 2. Their ratio is 2. Use $alpha^k-1 < b_k <= alpha^k$ to obtain $b_k/alpha^k -> 1$ before taking a limit of ratios.]
#pagebreak()
#title[Likelihood and inference][59–61]
#panel[Hold the data fixed][For i.i.d. observations, maximize the joint mass or density $L_n (theta)=product_i f_theta (x_i)$ over the parameter space. The log likelihood $ell_n (theta)=sum_i log f_theta (x_i)$ has the same maximizers. A differentiable interior maximum has score $U_n=ell'_n =0$.]
#sub[01][Consistency needs control of the maximizer]
Under integrability, the strong law at a fixed $theta$ gives $frac(ell_n (theta),n) toA Q(theta)=E_(theta_0) log f_theta (X)$. Under common support, Jensen gives
$ Q(theta)-Q(theta_0)<=log E_(theta_0) [frac(f_theta (X), f_(theta_0) (X))]=0. $
Identifiability gives a unique population maximizer. Assume uniform almost sure convergence of the objectives and a strictly positive gap outside every neighborhood. When the uniform error is below one third of that gap, a maximizer cannot lie outside the neighborhood. Apply to radii $1/j$.
#sub[02][Asymptotic normality for a regular scalar model]
Assume a consistent interior score root with probability tending to one, centered individual scores with finite variance $I>0$, twice differentiability nearby, and normalized negative curvature converging uniformly in probability locally to a function continuous at the truth with value $I$. Taylor expansion around $theta_0$ yields
$ 0=U_n (theta_0)+ell''_n (tilde(theta)_n)(hat(theta)_n-theta_0). $
The intermediate value lies between the estimate and the truth. Solve to get
$ sqrt(n)(hat(theta)_n-theta_0)=frac(frac(U_n (theta_0),sqrt(n)),frac(-ell''_n (tilde(theta)_n),n)) toD N(0,1/I). $
The score CLT gives numerator limit $N(0,I)$, the denominator tends in probability to $I$, and Slutsky finishes. Here $I$ is per observation.
#sub[03][Bernoulli example]
With $k$ successes among $n$ observations and $0<p<1$,
$ ell_n (p)=k log p+(n-k)log(1-p), quad U_n (p)=(k-n p)/(p(1-p)). $
The derivative changes from positive to negative at $hat(p)=k/n$ for an interior maximum. On $[0,1]$ the all-success and all-failure samples maximize at the endpoints. At a true interior probability $p_0$, $I=1/(p_0 (1-p_0))$.
#panel(warning:true)[Check photo 61][A pointwise law of large numbers is not an argmax theorem. Check uniform control and separation, or prove consistency directly for the explicit estimator.]
#pagebreak()
#title[Closed-book practice][11–61]
#panel[Give yourself 35 minutes][Write the key inclusions, the order of limits and the hypotheses used at each step. Cover the answers until you have tried all six questions.]
#set enum(spacing: 7pt)
#sub[A][Questions]
+ Assume $E abs(X_1)^(3/2)<infinity$ for i.i.d. observations. Derive the scale of the mean error using the centered characteristic function.
+ Construct a sequence converging almost surely but not in mean square and a second sequence with the reverse behavior.
+ For odd $n$ and fair coins, explain why the conditional bootstrap of the centered root need not have uniform error $o_p (n^(-1/2))$.
+ Given $X_n toD X$, $A_n toP 2$, $B_n toP -1$, prove the limit of $A_n X_n+B_n$ using a product bound and a CDF squeeze.
+ Why can one discard $X_i>i$ in the nonnegative strong law? Justify summability of the geometric Chebyshev bounds with only a first moment.
+ For i.i.d. Bernoulli observations with $p=1/2$, find the MLE of $p$. For $g(p)=p(1-p)$ identify the limits of the transformed error at scales $sqrt(n)$ and $n$.
#v(10pt)
#sub[B][Solutions]
+ The centered CF is $1+o(abs(t)^(3/2))$ by the dominated remainder bound. Substitute $t/n^(2/3)$ and raise to the $n$th power. The limit 1 gives $n^(1/3)(xb-mu) toP 0$.
+ Use $sqrt(n) bold(1)_{U<=1/n}$ for fixed uniform $U$. The second moment stays one. Conversely the dyadic typewriter has second moment $2^(-m)$ in row $m$ and hits each outcome once per row.
+ Multiply the roots by $sqrt(n)$. The true centered count has half-integer support and a central atom of order $n^(-1/2)$. The bootstrap centered count is integer-valued. At the true jump the other CDF is continuous, forcing at least half the jump as error.
+ Tightness and the fixed-$M$ product bound give $(A_n-2) X_n toP 0$. Add $B_n+1$ and absorb the small shift between the two CDF bounds at continuity points. The limit has law $2X-1$.
+ The tail sum is finite, so the first lemma gives eventual equality. With $K$ the first eligible checkpoint, $x^2 sum_(k>=K)1/b_k<=2x/(1-alpha^(-1))$. Integrate using Tonelli.
+ The MLE is $xb$. Exactly $g(xb)-1/4=-(xb-1/2)^2$. The root-$n$ limit is zero. Since $sqrt(n)(xb-1/2) toD N(0,1/4)$, the scale-$n$ limit is $-chi_1^2/4$.

