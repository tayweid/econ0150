---
margin: {top: 0.65in, right: 0.75in, bottom: 0.65in, left: 0.75in}
fontsize: 11pt
linestretch: 1.08
plass:
  number-equations: false
---

# {++ B4 | Project B · Comparison groups ++}

::: {.table style=grid inset=5pt columns="1fr 1.25fr"}

| {++ Source ++} | {++ Passage ++} |
|  :--- | :--- |
| {++ Notes_Welcome.md ++} | {++ Lines 105–107, 113–117 ++} |
| {++ Notes_3_3 (1).md ++} | {++ Lines 187–189 ++} |
| {++ part-5-causality/Notes_4_4.md ++} | {++ Lines 141 ++} |

:::

## {++ Would Pennsylvania tell us what would have happened in New Jersey? ++}

{++ Why do we get +0.59 for New Jersey from the survey averages and +0.47 from the store changes? ++}

### Results

The results contradicted the standard prediction. Employment at Pennsylvania stores *fell* by an average of 2.16 full-time-equivalent workers per store while employment at New Jersey stores *rose* by 0.59 workers per store. This difference-in-differences of 2.76 more employees per store in New Jersey than Pennsylvania meant that the state with the minimum wage increase actually saw *relative employment gains* of about 13 percent.

{++ The first calculation uses the stores measured in each wave. The second uses the same stores twice. Check the missing employment counts before choosing a comparison. ++}

{++ The earlier table reports +2.76. Its rounded entries need not reproduce that figure. Compute the means in the course file before rounding. New Jersey changes by +0.588 FTE and Pennsylvania by −2.166. The gap is +2.754. Using the same stores twice gives +0.467 and −2.283, a gap of +2.750. The estimates are close. Keep the numbers from each calculation together. ++}

{++ In Pennsylvania 77 stores report employment each time. Two report only before and two only after. In New Jersey we have 12 before only and 10 after only. A permanent closure recorded as zero is an observation. A missing head count is a different thing. ++}

### What Card and Krueger Did Next

Card and Krueger didn't stop here. They compared the changes in NJ to Pennsylvania~~, which faced the same economic conditions but no wage increase. The difference-in-differences was +2.76 FTE workers per store (SE = 1.36, p ≈ 0.04). That result was statistically significant. The comparison removed confounding factors that affected both states equally. We'll see this approach — using control groups — when we get to regression in Part 4~~.

{++ What we need is a claim about the path New Jersey would have followed. The states can start at different levels. Could they have changed by the same amount without the increase? ++}

![](i/counterfactual.png)

{++ Start at 20.43 FTE for the matched New Jersey stores. Apply the Pennsylvania change of −2.28. The dashed line ends at 18.15. The observed New Jersey mean is 20.90. Which of these numbers did a survey give us? ++}

{++ For a causal reading we need a credible case that, absent the policy, the states would have had similar employment trends. A single pre-policy wave cannot establish that assumption. Present the comparison and one reason it might mislead. ++}

{++ Suppose a separate shock reduced demand in Pennsylvania alone. Subtracting that extra decline would make the estimated gain from the law too large. Ask what earlier employment data could tell us and what they would still leave open. ++}

Making causal claims requires both statistical tools and domain knowledge. You need to understand the mechanisms — how would $X$ cause $Y$? What confounders might exist? Is reverse causality plausible? Good empirical research combines careful statistical analysis with deep knowledge of the context.

### Conclusions

The Card and Krueger study became one of the most cited and debated papers in labor economics. It didn't settle the minimum wage debate. Critics questioned the data, the methodology, and the generalizability of the results. But it demonstrated something important: careful data collection and analysis can challenge long-held theoretical predictions.

Economic theory told us one thing. The data told us something different. Understanding **why** requires more than theory alone. It requires learning how to gather data, how to measure what we care about, how to compare groups fairly, and how to interpret what we find. That is what this course is about.

### {++ Project B ++}

{++ Use the [project sheet](../B_Project.md). Ask the audience to name the two groups and reconstruct the subtraction before discussing what the comparison leaves open. ++}

{++ [Class notebook](B4_Main.ipynb) ++}
