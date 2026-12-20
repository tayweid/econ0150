---
margin: {top: 0.65in, right: 0.75in, bottom: 0.65in, left: 0.75in}
fontsize: 11pt
linestretch: 1.08
plass:
  number-equations: false
---

# {++ A2 | Variation across samples ++}

::: {.table style=grid inset=5pt columns="1fr 1.25fr"}

| {++ Source ++} | {++ Passage ++} |
|  :--- | :--- |
| {++ Notes_3_2.md ++} | {++ Lines 134–140, 152, 94–102, 105–113, 148–149 ++} |

:::

## {++ Would another sample tell the same story? ++}

{++ In the first histogram, each observation is a restaurant’s change in employment. What does one observation represent in the second? ++}

{++ For a simulation, treat the 309 observed changes as a population and draw stores independently with replacement. Take an average after each draw of 30 stores. Repeat with 120 stores. ++}

{++ Before running the simulation, mark where you expect the means of 30 draws to pile up. Now predict the center again for 120 draws. Which part of the picture should change? ++}

### {++ A sampling distribution ++}

{++ Every time we draw 30 stores we get one $\bar{x}$. After 5,000 repetitions, the second histogram contains 5,000 averages. We can choose how many times to repeat the experiment. That choice changes how clearly we see the distribution. The number of stores in each sample determines its spread. ++}

### Key Properties

Three things to notice about the sampling distribution of $\bar{x}$:

**1. Centered on $\mu$.** The distribution of sample means is centered on the true population mean. The sample mean is neither systematically too high nor too low — it's an unbiased estimator of $\mu$.

**2. Gets tighter with larger $n$.** As the sample size increases, the standard error $\sigma / \sqrt{n}$ decreases. Larger samples produce more precise estimates. With n = 30, the sample means are clustered much more tightly than with n = 5.

{++ For independent draws with a common distribution and finite, positive variance, the central limit theorem gives us a normal approximation for the sample mean when $n$ is large enough. How large depends on the distribution. ++}

And the CLT says the distribution *approaches* a normal — it doesn't say it equals one exactly. With very small samples from non-normal populations, the approximation can be poor.

{++ Let $\sigma$ describe the spread of the individual changes. For $n$ independent draws, how much do the averages vary? ++}

### The Standard Error: $\sigma / \sqrt{n}$

Ok but where does $\sqrt{n}$ come from? To show you all the details would take us a bit beyond the core scope of this class, but here's the brief derivation.

We know each observation $x_i$ is drawn independently from a population with variance $\sigma^2$. One of the properties of variance is that the variance of a sum of independent variables is the sum of their variances. So the variance of the sum of $n$ observations is:

$$
Var(x_1 + x_2 + \cdots + x_n) = n\sigma^2
$$

{++ To go from the sum to the mean, divide the sum by $n$. That divides its variance by $n^2$. ++}

$$
Var\Big(\frac{x_1 + x_2 + \cdots + x_n}{n}\Big) = \frac{n\sigma^2}{n^2} = \frac{\sigma^2}{n}
$$
Then we take the square root of the variance to get the standard deviation of the sample mean.

$$
SD(\bar{x}) = \sqrt{\frac{\sigma^2}{n}} = \frac{\sigma}{\sqrt{n}}
$$
This is what we call the standard error. As $n$ grows, the standard error shrinks — but it shrinks at the rate of $\sqrt{n}$, not $n$. To cut the standard error in half, you need four times as many observations, not twice as many. This is worth remembering.

![](i/means.png)

{++ Check the horizontal scales. How close did the simulated standard deviations come to that prediction? ++}

### {++ Back to the survey ++}

{++ For the simulation, we know the whole population because we chose it. For inference, the 309 changes are the sample. We must estimate the spread of changes among comparable stores. What if several restaurants have the same owner or face the same local shock? ++}

- The observations need to be **independent** — each observation is drawn separately, without being influenced by the others. ~~When we talk about models of timeseries data in Part 4, we'll show that the CLT doesn't work well in that context because timeseries data is rarely **independent**.~~

  {++ In Part D we’ll look for dependence between observations of the same country in different years. ++}
- The observations need to be **identically distributed** — they all come from the same population.

{++ [Class notebook](A2_Main.ipynb) ++}
