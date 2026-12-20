---
margin: {top: 0.65in, right: 0.75in, bottom: 0.65in, left: 0.75in}
fontsize: 11pt
linestretch: 1.08
plass:
  number-equations: false
---

# {++ B2 | A gap between means ++}

::: {.table style=grid inset=5pt columns="1.35fr 1fr"}

| {++ Source ++} | {++ Passage ++} |
|  :--- | :--- |
| {++ Notes_Welcome.md ++} | {++ Lines 93–95 ++} |
| {++ Notes_1_5_Wide.md ++} | {++ Lines 56 ++} |
| {++ Notes_4_2.md ++} | {++ Lines 68, 116–120, 124 ++} |
| {++ Notes_2_2.md ++} | {++ Lines 99 ++} |
| {++ concept_4_3_notes.txt ++} | {++ Lines 6–7 ++} |
| {++ part-4-twosample/concept_4_3.qmd ++} | {++ Lines 378–380, 384–386 ++} |

:::

## {++ Did the states start at the same level of employment? ++}

### Summarization

Before the minimum wage increase, restaurants in both states looked similar. The average starting wage was \$4.61 in New Jersey and \$4.63 in Pennsylvania. About 30 percent of New Jersey stores were paying exactly the \$4.25 federal minimum. Average employment was 20.4 full-time-equivalent workers per store in New Jersey and 23.3 in Pennsylvania.

{++ Compare the two distributions of employment before the law changed. How much of their overlap would you expect to see if the means differed? ++}

Boxplots visually summarize the data. But their real power lies in the ease of comparisons between distributions. Let's ask some smaller, more focused questions.

![](i/baseline.png)

{++ The line inside each box marks the median. The dots show the spread among restaurants. What if we put a horizontal line at the mean in each state, the way we did in B1? ++}

### {++ One model for two means ++}

{++ Set the indicator to one for New Jersey and zero for Pennsylvania. The intercept gives the Pennsylvania average. Adding the indicator coefficient gives the New Jersey average. ++}

{++ $$\widehat{FTE}_i = b_0+b_1 NJ_i$$ ++}

The line connects two points — one at $x = 0$ and one at $x = 1$ — instead of running through a continuous cloud. But it's still a line, and we still find it by minimizing MSE.

![](i/fitted.png)

{++ We can choose the two heights separately. Changing one leaves the squared errors in the other state alone. B1 tells us each height should be the mean of the group it predicts. ++}

{++ At zero we get $b_0=23.33$. At one we get $b_0+b_1=20.44$. Subtract. The estimated slope is $-2.89$ FTE per store. If we coded Pennsylvania as one instead, the slope would be $+2.89$. ++}

*Is the difference we observe actually meaningful, or could it have happened by chance?*

{++ Test the difference using the uncertainty in the estimated gap. The spread among stores and the uncertainty in a difference of averages answer different questions. ++}

now what if we had two groups we wanted to test whether they were different?
how would we do this?

{++ Treat stores as independent for this calculation. Each state contributes sampling variation. When we subtract independent averages their variances add. ++}

**For a single sample mean:**

$$SE_{\bar{x}} = \sqrt{\frac{s^2}{n}}$$

**For the difference in sample means:**

$$SE_{\bar{x}_1 - \bar{x}_2} = \sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}}$$

{++ Pennsylvania has fewer observations and more variation. Its mean has a standard error of 1.35 FTE. New Jersey’s has a standard error of 0.51. Combining them gives 1.44 FTE per store. ++}

### Hypothesis Testing — Is $\beta_1 = 0$?

The default null hypothesis is:

$$H_0: \beta_1 = 0$$

The p-value answers: how surprising is our observed slope if the true difference is zero?

{++ In the notebook HC2 allows each group its own variance. Here it gives the same standard error as the formula above. The software uses a large-sample normal reference, so the column says z. Dividing −2.892 by 1.444 gives −2.00 and the two-sided p-value is about 0.045. At 5% we reject equal baseline means under these assumptions. ++}

{++ The measurement comes before the wage increase. Could it possibly tell us how much employment changed because of the law? ++}

{++ [Class notebook](B2_Main.ipynb) ++}
