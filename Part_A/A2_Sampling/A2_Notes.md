# {++ A2 | Variation across samples ++}

::: {.table style=grid inset=5pt columns="1fr auto"}

| {++ Source ++} | {++ Passage ++} |
| :--- | :--- |
| {++ Notes_3_2.md ++} | {++ Lines 110–113 ++} |

:::

## {++ Would another sample tell the same story? ++}

{++ In the first histogram, each observation is a restaurant’s change in employment. What does one observation represent in the second? ++}

{++ For a simulation, treat the 309 observed changes as a population and draw stores independently with replacement. Take an average after each draw of 30 stores. Repeat with 120 stores. ++}

{++ Let $\sigma$ describe the spread of the individual changes. For $n$ independent draws, how much do the averages vary? ++}

$$
SD(\bar{x}) = \sqrt{\frac{\sigma^2}{n}} = \frac{\sigma}{\sqrt{n}}
$$
This is what we call the standard error. As $n$ grows, the standard error shrinks — but it shrinks at the rate of $\sqrt{n}$, not $n$. To cut the standard error in half, you need four times as many observations, not twice as many. This is worth remembering.

{++ Check the horizontal scales. How close did the simulated standard deviations come to that prediction? ++}

{++ [Class notebook](A2_Main.ipynb) ++}
