# {++ B3 | Two changes ++}

::: {.table style=grid inset=5pt columns="1fr auto"}

| {++ Source ++} | {++ Passage ++} |
| :--- | :--- |
| {++ Notes_1_4_Panel.md ++} | {++ Line 3 ++} |

:::

## {++ Did the two states change by the same amount? ++}

{++ A cross-section shows many stores at one date. A time series follows one store across dates. ++}

**Panel data** combines both — it tracks the same units (people, countries, stores) over time. This is also called longitudinal data or time series cross-sectional data. Examples include GDP by country by year, or sales by store by hour.

{++ A restaurant can appear twice in the survey. How many changes does that give us? ++}

{++ Pair interviews using both state and sheet number. Compute after minus before for each store with both measurements. Average those changes by state. Subtract the Pennsylvania change from the New Jersey change. ++}

{++ The 309 New Jersey stores average +0.47 FTE and the 75 Pennsylvania stores average −2.28. The difference in changes is +2.75 FTE per store. Regressing change on the state indicator gives that same difference. ++}

{++ [Class notebook](B3_Main.ipynb) ++}
