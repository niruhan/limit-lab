"""Concrete starting points before the lecture notation, keyed by lesson slug."""


def start(hook, example, question, answer, read):
    return dict(hook=hook, example=example, question=question, answer=answer, read=read)


starts = {
    'characteristic-functions': start(
        r"How could you recognize a distribution without listing all its possible values? Imagine running a test on every output of a randomized program and keeping the average result.",
        r"Suppose a request succeeds 1 time in 4 on average. Encode success as $X=1$ and failure as $X=0$. Choose an angle $t$ and turn an arrow by $tX$ radians from the right. Take $t=\pi$, a half turn. A failure leaves the arrow pointing right at $+1$. A success sends it left to $-1$. The average position is $\tfrac34(1)+\tfrac14(-1)=\tfrac12$.",
        r"Where does the average land for an even split?",
        r"At zero. The arrows point in opposite directions with equal weights. Changing $t$ gives a new test. Together the answers for all real $t$ determine the entire distribution.",
        r"Read $e^{itX}$ as the coordinates of one arrow and $\mathbb E$ as a weighted average over possible outputs. The horizontal coordinate is the cosine and the vertical coordinate is the sine. The frequency $t$ is a setting you choose. The observation $X$ is random."),
    'moments': start(
        r"All characteristic functions give the same answer at zero. How can you tell two coins with different success probabilities apart? Watch what happens just after you turn the frequency dial.",
        r"Encode heads as 1 and tails as 0. Only the heads arrow moves. For a tiny positive angle $u$, its height $\sin u$ is close to $u$. With heads probability $0.8$, the average height is about $0.8u$. With probability $0.2$, it is about $0.2u$. The two curves start together but leave at different rates.",
        r"At 0.01 radians, what height would you predict for a fair coin?",
        r"About $0.5\times0.01=0.005$. Exactly half the probability moves, so the exact height is $\tfrac12\sin(0.01)$. The slope at zero is the mean in this vertical direction.",
        r"Taylor expansion means keeping a few local features of a curve. Its value, slope and curvature give the constant, linear and quadratic terms. A moment is an average of a power. Here $i$ is the imaginary unit, with $i^2=-1$. Each derivative brings down $iX$, so at zero the $k$th derivative reveals the $k$th moment when $\mathbb E|X|^k$ is finite."),
    'levy': start(
        r"Suppose each version of a simulator produces a different distribution. How could you tell whether the outputs are approaching a particular law?",
        r"Ask what fraction of outputs fall at or below a cutoff $x$. This is the cumulative distribution function, or CDF. Suppose version $n$ always returns $1/n$ and the target always returns 0. At cutoff $0.01$, every version from 100 onward passes. At cutoff 0, none ever passes, although its output gets arbitrarily close to zero.",
        r"Which cutoff creates the apparent contradiction?",
        r"Exactly zero. The target puts all its probability there, so its CDF jumps there. Moving a value by an arbitrarily small amount can flip a comparison at a jump. This is why the definition tests continuity points of the target.",
        r"Keep two checks separate. For CDFs test each continuous cutoff of the limit. For characteristic functions test every fixed frequency. If you obtained a new function by taking a limit, continuity at zero ensures it describes a probability distribution."),
    'weak-law': start(
        r"If you benchmark a randomized algorithm, how many runs can you trust to give a representative average? First decide what counts as a bad estimate.",
        r"Suppose each independent run succeeds with probability $0.7$. Record success as 1 and failure as 0. The mean of the first $n$ values is the observed success fraction. Allow an error of $0.05$. A batch with 62 successes out of 100 misses the allowed range because $|0.62-0.7|=0.08$.",
        r"Does one bad batch of 100 runs contradict the law?",
        r"No. Imagine repeating the whole batch many times. The fraction of batches missing by more than $0.05$ estimates the error probability at size 100. The weak law says that probability tends to zero as the batch size grows.",
        r"First fix any positive tolerance $\varepsilon$. Then increase $n$. The probability outside the band $\mu\pm\varepsilon$ tends to zero. The proof below works even with infinite variance, provided the observations are i.i.d. and their absolute mean is finite."),
    'sample-variance': start(
        r"Two servers can have the same mean response time and very different reliability. How can you estimate the spread when you have to estimate the center from the same log?",
        r"Take two response times, 10 and 14 milliseconds (ms). Their average is 12. The deviations from 12 are $-2$ and $2$. Squaring and averaging gives 4 square milliseconds. If the long-run mean were 11 instead, the same calculation around 11 would give $(1+9)/2=5$.",
        r"Why is the second answer larger by exactly 1?",
        r"The centers differ by $12-11=1$. The average squared distance drops by the square of this difference when you center at the sample mean. The mixed term vanishes because the deviations from 12 add up to zero.",
        r"The hat means estimated from data. This lesson divides by $n$. The identity below says that estimating the center subtracts a squared error that goes to zero. Using $n-1$ instead multiplies the estimate by $n/(n-1)$, which also leaves its limit unchanged."),
    'clt': start(
        r"Your benchmark average gets more accurate as you collect data. If you zoom in on the remaining error, what does its distribution look like?",
        r"Suppose independent runs from the same distribution have mean 50 ms and standard deviation 10 ms. For 100 runs the mean has standard deviation $10/\sqrt{100}=1$ ms. An observed mean of 52 is two standard errors above 50. The standard error is the standard deviation of the mean across repeated batches. Repeat this whole experiment and plot the resulting scores.",
        r"What changes if you collect 400 runs?",
        r"The standard error halves to $0.5$ ms. An observed mean of 51 now gives the same score of 2. Four times the data buys a factor of two in precision.",
        r"Subtract the true mean to move the center to zero. Divide by the standard error to make the spread one. The central limit theorem predicts a bell-shaped distribution for these scores in the limit. It does not require individual latencies to have a normal distribution."),
    'rates': start(
        r"A few extremely long jobs can dominate a running time average. If the variance might be infinite, how much accuracy can you still guarantee?",
        r"Take independent draws from the same distribution. Imagine magnifying the sample mean’s error on a graph. A finite mean lets us watch the error shrink without any zoom. If the average of $|X|^{3/2}$ is finite, we can zoom by $n^{1/3}$ and still see the error vanish in probability. At $n=1000$ that zoom is 10.",
        r"Does a zoom of 10 guarantee an error below 0.1 at 1,000 runs?",
        r"No. The statement describes a limit as the sample size increases. It supplies no numerical failure probability for a particular sample size. A finite sample guarantee would need more information.",
        r"The exponent $1-1/r$ is the zoom power. At $r=1$ it is zero. As $r$ approaches 2 it approaches one half. The proof needs $r<2$ because at the square-root scale the fluctuations can have a nonzero spread, as in {{clt}}."),
    'stochastic-order': start(
        r"Big O in algorithms compares costs with a scale. Here the cost can change on every run. We also have to say how often an unusually large value is allowed.",
        r"Let $Z$ be a standard normal draw with mean zero and variance one. Compare $Z$ with $Z/\sqrt n$. The first keeps the same spread, so a large fixed band catches nearly all draws. The second shrinks, so even a narrow fixed band eventually catches nearly all draws.",
        r"Can a quantity be bounded in probability without going to zero?",
        r"Yes. The constant 5 always fits inside $[-6,6]$, so it is $O_p(1)$. It never fits inside $[-1,1]$, so it is not $o_p(1)$. A standard normal draw illustrates the same distinction with unbounded possible values.",
        r"For little-o, someone gives you the size cutoff and the chance of exceeding it must vanish. For big-O, someone gives you a small allowed probability and you choose a cutoff large enough. Divide by the proposed scale first, just as you would when comparing two running times."),
    'berry-esseen': start(
        r"At a finite sample size, how far off could a normal approximation be? Think of checking a model at every possible decision threshold.",
        r"For a score $T$, suppose the exact probability of $T\le 0$ is $0.60$ and the normal approximation gives $0.50$. The error there is 0.10. Checking all cutoffs could reveal a bigger gap, so this one measurement gives a lower bound on the worst error.",
        r"If the sample size quadruples, must the actual error halve?",
        r"No. For a fixed population satisfying the moment assumptions, the theorem’s upper bound halves because it contains $1/\sqrt n$. The actual error may already be much smaller or even zero.",
        r"The symbol $\sup$ asks for the least upper bound over cutoffs. The third absolute centered moment gives extra weight to extreme observations. Dividing it by $\sigma^3$ makes the bound independent of whether you used seconds or milliseconds."),
    'bootstrap': start(
        r"You have one log file and cannot rerun the experiment. How much would the average change if you could collect another log of the same size?",
        r"Treat the three recorded times $[2,4,9]$ as an array. Draw a random index uniformly three times, replacing the index each time. One possible resample is $[9,2,9]$. Its mean is $20/3$. The original mean is 5, so the resampled mean is $5/3$ above it.",
        r"Why would shuffling the rows fail?",
        r"A shuffle keeps each row exactly once, so its average is always 5. Sampling with replacement allows duplicates and omissions. Repeating the resampling gives a distribution of errors conditional on the observed log.",
        r"A star means a draw or quantity from resampling. The real sample mean is compared with the population mean. The resampled mean is compared with the original sample mean, because the observed data serve as the population in the resampling experiment."),
    'probability-law': start(
        r"Two classifiers report the same fraction of positive predictions. Do they agree on individual inputs? This is the difference between looking at a histogram and comparing paired outputs.",
        r"Run both on four equally likely inputs. Classifier A returns $[1,0,1,0]$. Classifier B returns $[0,1,0,1]$. Each gives a 1 half the time. Yet the absolute difference on every input is 1. Repeating this pattern at every sample size keeps the laws identical and the disagreement permanent.",
        r"What if the target always outputs zero?",
        r"Every pairing then uses the same target. The probability of missing it by more than a fixed amount can be read directly from the output distribution. This is why a constant limit makes the two modes equivalent.",
        r"The arrow marked $P$ asks whether the chance of a large paired error tends to zero. The arrow marked $d$ compares distributions at fixed cutoffs. For the first, keep the row IDs. For the second, the two distributions suffice."),
    'moments-tails': start(
        r"A system can fail less often each year while its expected cost rises. To understand why, keep track of the cost of a failure as well as its probability.",
        r"At size $n$, a job incurs a loss of $n$ with probability $1/n$ and zero otherwise. At size 100 it fails only 1% of the time. The average loss is $100(0.01)=1$. The average squared loss is $100^2(0.01)=100$.",
        r"What happens to the average loss at size 1,000?",
        r"It is still 1. Raising the loss to a power $r>0$ gives average $n^r/n=n^{r-1}$. That tends to zero only when $r<1$. A rare mistake can dominate a metric that penalizes large errors.",
        r"Read $L^r$ convergence as a test on the average powered error. Put the absolute value and the power inside the expectation. Markov’s inequality converts this average into a bound on how often a tolerance can be exceeded."),
    'almost-sure': start(
        r"Imagine a table of training runs. Each row is one random seed and each column is one training step. Does a small fraction of bad runs in every late column mean each run eventually stays good?",
        r"At step $n$, flag a run if its error exceeds a chosen tolerance. Convergence in probability looks down column $n$. Almost sure convergence follows a row across time. A moving band of failures can be narrow in every late column and still revisit every row forever.",
        r"Must every successful row settle at the same time?",
        r"No. Each row that settles can have its own last bad step for each tolerance. Almost sure convergence allows a set of exceptional rows with probability zero. The table represents a population of possible runs that can be infinite.",
        r"In the tail union, $\bigcup_{n\ge k}$ means at least one failure from time $k$ onward. Moving $k$ to the right makes the test stricter. The intersection over all $k$ means there is always another failure, however late you start."),
    'borel-cantelli': start(
        r"A monitoring system sends an alert at random times. If alerts get rarer, will they eventually stop? The answer depends on their probabilities and on how the trials are related.",
        r"At time $n$, suppose an alert has chance $1/(n+1)$. Fresh independent draws give infinitely many alerts almost surely because the probabilities have a divergent sum. Now draw one uniform number $U$ from $[0,1]$ and reuse it. Alert when $U\le 1/(n+1)$. Each time has exactly the same alert probability as before.",
        r"If the reused number is 0.2, when do the alerts stop?",
        r"The last alert is at $n=4$, since $1/5=0.2$ and $1/6<0.2$. For every $U>0$ the threshold eventually falls below $U$. The exceptional value zero has probability zero. Reusing the draw changes the dependence.",
        r"Sum the probabilities first. A finite sum rules out infinitely many hits almost surely, even with dependence. If the sum diverges, check independence before using the second lemma. A divergent sum alone leaves the answer open."),
    'mapping': start(
        r"Suppose an estimator gets close to the right input. Can you safely pass it through the next function in a pipeline?",
        r"Squaring $1.01$ gives $1.0201$, close to $1^2$. A threshold can behave differently. Define $g(x)=1$ for positive $x$ and 0 otherwise. Inputs $1/n$ approach 0 but their outputs stay at 1, while $g(0)=0$.",
        r"Does one discontinuity always ruin the result?",
        r"No. The limit must avoid the discontinuities with probability one. For this threshold, any limiting variable with zero probability of being exactly zero passes that test. A continuous normal density is one example.",
        r"Check where the input lands, then check continuity there. A function of two inputs needs the pair as its input. Two separate distributional limits can lose the pairing information. For almost sure convergence or convergence in probability on one space, coordinatewise convergence does give convergence of the pair."),
    'slutsky': start(
        r"You know the limiting behavior of a score, but your program also estimates a calibration multiplier and offset. When can you replace those estimates by constants?",
        r"Write a calibrated score as $A_nX_n+B_n$. Suppose $A_n$ is near 2 and $B_n$ near 1. For a raw score of 3, using 2.01 and 0.98 gives 7.01 instead of 7. The multiplier error contributes $0.01\times3$, while the offset error contributes $-0.02$.",
        r"Why do we need to control the raw score?",
        r"A multiplier error of $1/n$ vanishes. If the raw score were $n$, their product would stay at 1. A finite limit in distribution makes the score bounded in probability, which prevents that persistent amplification.",
        r"Find the part with a limiting distribution and the parts that approach constants in probability. A random scale and the score may share data. Check that a limiting divisor is nonzero before taking a ratio."),
    'studentization': start(
        r"A standardized benchmark score uses the true variability of the system. You only have a sample. Can you estimate the variability from those same observations?",
        r"Suppose 100 observations have average 52 ms and sample standard deviation 10 ms. Test a proposed population mean of 50 ms. The estimated standard error is $10/\sqrt{100}=1$ ms. The observed difference is 2 ms, so the studentized score is 2.",
        r"Why divide by 1 ms when the sample spread is 10 ms?",
        r"The 10 ms measures variation in individual observations. The 1 ms estimates the variation in a mean of 100 independent observations. A score of 2 counts standard errors of the mean.",
        r"Studentization means dividing an error by an estimated standard error. The CLT handles the numerator, consistency makes the sample spread approach the population spread, and Slutsky combines them. These are three distinct checks."),
    'delta': start(
        r"Suppose you estimate a quantity accurately, then report its square. How much does the transformation amplify the original error?",
        r"The target is 3 and the estimate is 3.01. The input error is 0.01. The output error is $3.01^2-3^2=0.0601$. The slope of $g(x)=x^2$ at 3 is 6, so multiplying the input error by the slope predicts $0.06$. The leftover $0.0001$ is the squared input error.",
        r"What changes if the target is zero?",
        r"At zero the slope is zero. An input error of $0.01$ gives an output error of $0.0001$. If the original error has scale $1/\sqrt n$, the square has scale $1/n$. We must zoom in further to see those fluctuations.",
        r"The derivative multiplies the limiting random variable. Its square multiplies the limiting variance. The proof checks that replacing the exact slope between the estimate and target by the derivative has negligible effect."),
    'strong-law': start(
        r"Imagine computing a running average on a stream that never ends. Could an occasional enormous observation keep knocking the average away from its target?",
        r"If the first 99 values average 2 and the next value is 102, the new average is $(99\times2+102)/100=3$. One observation 100 above the old average moved it by 1. At step $n$, an observation $n$ above the previous average does exactly the same thing.",
        r"Could jumps of size 1 continue forever on a convergent path?",
        r"No. Once all later averages are within 0.4 of the same limit, any two of them differ by at most 0.8. Repeated large jumps contradict convergence. This explains why we study observations comparable to their index.",
        r"The proof has two directions. For necessity, use consecutive averages to show that large jumps eventually stop. For sufficiency, truncate the data by setting extreme observations to zero, show that only finitely many were changed, then control the remaining fluctuations in {{subsequences}}."),
    'subsequences': start(
        r"You check a streaming algorithm at sample sizes 4, 8, 16 and so on. Even if every checkpoint looks right, what can you say about the steps in between?",
        r"Suppose all inputs are nonnegative. The running total is 12 at time 4 and 20 at time 8. At time 5 the total must be between 12 and 20, so the average lies between $12/5$ and $20/5$. The total can only increase even though the average can go down.",
        r"Why bring neighboring checkpoints closer together?",
        r"The bounds compare different denominators. With checkpoints that double, the ratio between them stays near 2, leaving a wide gap. We prove the result for each of a countable collection of ratios approaching 1. That makes both bounds approach the same mean.",
        r"Use sparse checkpoints to make the error probabilities summable. Then use increasing partial sums to fill the gaps. For signed inputs apply the argument to positive and negative parts separately. The floor symbol rounds a checkpoint down to a whole number of observations."),
    'likelihood': start(
        r"Training a model by minimizing negative log likelihood is familiar in machine learning. What does that loss tell you about the true parameter and the uncertainty of the fitted value?",
        r"Suppose a model predicts the same success probability $p$ for every trial. In four independent trials we observe three successes and one failure. The probability of this exact sequence is $p^3(1-p)$. At $p=0.5$ it is $0.0625$. At $p=0.75$ it is about $0.1055$. We hold the data fixed and vary the candidate $p$.",
        r"Would setting the probability to 1 fit even better?",
        r"No. The observed failure would become impossible. The likelihood is zero there. In this example the maximum occurs at $3/4$, the observed success fraction. With all successes the maximum over the closed interval would be at the boundary.",
        r"The score is the gradient of log likelihood, which is a derivative for one parameter. At a smooth interior maximum the score vanishes. Curvature tells us how quickly the score changes. The proof divides a random score by a stabilizing curvature to quantify estimation error."),
}
