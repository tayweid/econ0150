---
margin: {top: 0.65in, right: 0.75in, bottom: 0.65in, left: 0.75in}
fontsize: 11pt
linestretch: 1.08
plass:
  number-equations: false
---

# {++ A3 | Precision of a mean ++}

::: {.table style=grid inset=5pt columns="1fr 1.25fr"}

| {++ Source ++} | {++ Passage ++} |
|  :--- | :--- |
| {++ Notes_3_3_Confidence.md ++} | {++ Lines 12–14, 51–54 ++} |
| {++ Notes_3_3 (1).md ++} | {++ Lines 64, 70–74, 94–98, 102–108, 118–120, 124–126, 138 ++} |

:::

## {++ How precise is the average change? ++}

A confidence interval gives us a range of plausible values for the true population mean ($\mu$) based on the sample mean ($\bar{x}$). It answers the question:

**"What values of the population mean are consistent with the data we observed?"**

{++ Could the average restaurant have lost a whole FTE? Could it have gained one? ++}

### {++ What we know in a simulation ++}

{++ In the exercise, start with a made-up population with mean zero and standard deviation 9.8. Take 331 independent draws each time. These numbers belong to the simulation. We will return to our 309 observed changes in a moment. ++}

{++ For a normal population, about 95% of sample means land within 1.96 standard errors of the known mean. But if we already knew the mean, why would we need to estimate it? ++}

## The Centerpoint Flip

### The Key Insight

The CLT tells us about the *distance* between x̄ and μ. That distance is the same in both directions. If x̄ is within 2 SE of μ, then μ is within 2 SE of x̄.

Instead of asking where x̄ lands relative to μ, we ask where μ could be relative to our observed x̄. That's a question we can answer.

{++ Draw a segment from $\mu$ to $\bar{x}$. Start at either end and walk the same distance. Each sample that puts $\bar{x}$ inside the fixed band also puts $\mu$ inside the moving interval. Look at a miss and see why it misses in both pictures. In the figure we use two standard errors, which gives about 95.45% coverage in this normal simulation. The exact 95% multiplier is about 1.96 when we know the population standard deviation. ++}

![](i/flip.png)

### Interpretation

Our study is one of those bars in the caterpillar plot. Most are green — but some are red. Our interval either contains μ or it doesn't. We don't know which.

"95% confident" means the method works 95% of the time, not that this interval has a 95% chance of containing μ. Our confidence is in the method, not the specific interval we estimated.

## Unknown $\sigma$ and the t-Distribution

### The Remaining Problem

We can center the CI on x̄. But we built it using $\sigma / \sqrt{n}$, and we don't know σ. Can we use S — the sample standard deviation — instead?

Yes, but S is itself a random variable. It varies from sample to sample, just like x̄ varies around μ. This introduces a new source of uncertainty.

### The t-Distribution

The **t-distribution** accounts for this extra uncertainty. It looks like the normal but with heavier tails — more probability in the extremes. The heavier tails widen our confidence intervals just enough to compensate for using S instead of σ.

![](i/reference.png)

The t-distribution has a parameter called degrees of freedom, equal to n − 1. With small samples, the t has much heavier tails. As n grows and S becomes a better estimate of σ, the t approaches the normal. ~~Card and Krueger had 331 restaurants — their t-distribution is nearly identical to the normal.~~

{++ With 309 matched changes we use 308 degrees of freedom. At that size the t and normal curves nearly coincide. ++}

The t-distribution accounts for the extra uncertainty when we use S instead of σ. When n is large, S is close to σ and the t approaches the normal.

### {++ Back to the matched restaurants ++}

{++ Treating the paired changes as independent draws from a population of comparable restaurants, estimate the standard error with the sample standard deviation divided by the square root of 309. Under the central limit theorem the distribution of the average is approximately normal at sufficiently large sample sizes when the draws have finite variance. ++}

If the population standard deviation ($\sigma$) is unknown, we use the sample standard deviation ($s$) and the **t-distribution**:
$$
\text{CI} = \bar{x} \pm t^* \cdot \frac{s}{\sqrt{n}}
$$

{++ Each restaurant contributes a single change. With 308 degrees of freedom, the middle 95% of the reference t distribution runs from about −1.968 to +1.968. Multiply 1.968 by the unrounded standard error to get a margin of about 0.95 FTE. ++}

{++ The estimated standard error is 0.48 FTE. The 95% t interval runs from about −0.48 to +1.41 FTE per store. Over repeated samples under the model, about 95% of intervals built this way would contain the population mean. ++}

![](i/interval.png)

{++ An average loss of one FTE falls outside the interval. An average gain of one FTE falls inside it. Individual restaurants can have much larger gains and losses. What quantity does this interval describe? ++}

The confidence interval tells us where μ could be. But sometimes we want to ask a sharper question — not "where is μ?" but "could μ be this specific value?" That's hypothesis testing, and it works by going back to the null distribution — centering on the claimed value and asking how surprising our data would be.

{++ [Class notebook](A3_Main.ipynb) ++}
