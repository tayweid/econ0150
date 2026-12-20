# {++ A3 | Precision of a mean ++}

::: {.table style=grid inset=5pt columns="1fr auto"}

| {++ Source ++} | {++ Passage ++} |
| :--- | :--- |
| {++ Notes_3_3_Confidence.md ++} | {++ Lines 12–14 ++} |

:::

## {++ How precise is the average change? ++}

A confidence interval gives us a range of plausible values for the true population mean ($\mu$) based on the sample mean ($\bar{x}$). It answers the question:

**"What values of the population mean are consistent with the data we observed?"**

{++ Could the average restaurant have lost a whole FTE? Could it have gained one? ++}

{++ Treating the paired changes as independent draws from a population of comparable restaurants, estimate the standard error with the sample standard deviation divided by the square root of 309. Under the central limit theorem the distribution of the average is approximately normal at sufficiently large sample sizes when the draws have finite variance. ++}

{++ The estimated standard error is 0.48 FTE. The 95% t interval runs from about −0.48 to +1.41 FTE per store. Over repeated samples under the model, about 95% of intervals built this way would contain the population mean. ++}

{++ [Class notebook](A3_Main.ipynb) ++}
