---
margin: {top: 0.65in, right: 0.75in, bottom: 0.65in, left: 0.75in}
fontsize: 11pt
linestretch: 1.08
plass:
  number-equations: false
---

# {++ A4 | Testing mean change ++}

::: {.table style=grid inset=5pt columns="1fr 1.25fr"}

| {++ Source ++} | {++ Passage ++} |
|  :--- | :--- |
| {++ Notes_3_3_Confidence.md ++} | {++ Lines 69–78 ++} |
| {++ Notes_3_3 (1).md ++} | {++ Lines 148–152, 173–175, 165–167, 191, 195, 183, 199 ++} |

:::

## {++ How surprising is a change of +0.47 FTE? ++}

Confidence intervals are closely tied to hypothesis testing. Both involve the same fundamental question: **How far apart can the population mean ($\mu$) and the sample mean ($\bar{x}$) be, given the variability in the data?**

In hypothesis testing:
- Assume $\mu = \mu_0$, where $\mu_0$ is the null hypothesis.
- Use the sampling distribution centered at $\mu_0$ to decide if $\bar{x}$ is consistent with $\mu_0$.

In confidence intervals:
- Assume $\bar{x}$ is fixed (from the observed sample).
- Use the same variability to find all plausible values for $\mu$.

Instead of asking where μ might be, we test a specific value: μ = 0.

### The Null Hypothesis

We formalize this with hypotheses:

{++ Let $\mu$ be the mean change per restaurant in FTE. Write $H_0:\mu=0$ and $H_1:\mu\ne0$. Both gains and losses count against the null. We need a comparison group in Part B before making a claim about the law. ++}

{++ If the population mean change were zero, where would we center the sampling distribution? ++}

### The t-Statistic

The t-statistic measures how many standard errors our sample mean is from the null:

{++ $t = (\bar{x}-\mu_0)/(S/\sqrt{n}) = (0.4667-0)/0.4808 \approx 0.97$. ++}

{++ Use the same mean and standard error as in A3. The observed mean is 0.97 standard errors above zero. A two-sided test counts outcomes at least that far from zero in either direction. ++}

![](i/observed.png)

### The p-value

The **p-value** answers this. It's the fraction of the null distribution that is at least as extreme as our sample — the probability of seeing a result this far or farther from zero, if the true mean is zero.

{++ Mark $-0.97$ and $+0.97$ on the reference t curve with 308 degrees of freedom. Shade the area to the left of the first mark and to the right of the second. What mistake would we make by counting only gains? ++}

![](i/tails.png)

{++ The p-value is about 0.33 under the independent-store model. Does that mean there is a one-in-three chance that the true mean change is zero? ++}

### Common Misinterpretations

{++ The calculation starts by assuming the null. It gives the probability of a result at least this extreme under that assumption. It cannot assign a probability to the assumption itself. ++}

**The p-value is NOT the probability the result is "due to chance."** All results reflect some combination of signal and noise. The p-value doesn't separate them.

{++ If the true mean change were zero, a test statistic at least this far from zero would occur about one time in three. The data are compatible with zero mean change. What would have happened to these stores without the wage increase? ++}

### The Decision

{++ At a 5% significance level we fail to reject zero. Turn back to the 95% interval from A3. It contains zero. With the same sample and the same two-sided t procedure those decisions agree. ++}

### Statistical vs Practical Significance

{++ Could an average gain of one FTE matter to a manager? The interval includes that value, too. Even a very precise estimate of the change would leave us asking what would have happened without the law. ++}

{++ New Jersey gives us a before and an after. Next we’ll ask what Pennsylvania adds. ++}

{++ [Class notebook](A4_Main.ipynb) ++}
