# {++ D3 | Project D · Limits of time series ++}

::: {.table style=grid inset=5pt columns="1fr auto"}

| {++ Source ++} | {++ Passage ++} |
| :--- | :--- |
| {++ Notes_4_4.md ++} | {++ Lines 31–33 ++} |

:::

## {++ When do more observations add little new information? ++}

**Autocorrelation** means observations are correlated with their own past values. If it's hot today, it'll probably be hot tomorrow. If GDP grew last quarter, it'll probably grow this quarter. Each observation "remembers" what came before.

We can visualize autocorrelation directly with a **lag plot**: plot today's value ($Y_t$) against yesterday's value ($Y_{t-1}$).

{++ Present the panel comparison. Point to a single country and show where its change appears. ++}

{++ Look at a time plot before fitting a line. A trend or a seasonal pattern can make adjacent errors look alike. Compare a residual with its lag. ++}

{++ Decide whether treating the observations as independent is credible. A change of scale or a first difference alone cannot guarantee it. ++}

{++ [Class notebook](D3_Main.ipynb) ++}
