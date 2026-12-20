---
margin: {top: 0.65in, right: 0.75in, bottom: 0.65in, left: 0.75in}
fontsize: 11pt
linestretch: 1.08
plass:
  number-equations: false
---

# {++ B3 | Two changes ++}

::: {.table style=grid inset=5pt columns="1fr 1.25fr"}

| {++ Source ++} | {++ Passage ++} |
|  :--- | :--- |
| {++ Notes_1_4_Panel.md ++} | {++ Lines 3 ++} |
| {++ Notes_1_5_Wide.md ++} | {++ Lines 110, 252–255 ++} |
| {++ Notes_1_5_Wide_optional.md ++} | {++ Lines 34–36 ++} |
| {++ Notes_Welcome.md ++} | {++ Lines 99–101 ++} |

:::

## {++ Did the two states change by the same amount? ++}

{++ A cross-section shows many stores at one date. A time series follows one store across dates. ++}

~~So far we’ve looked at cross-sectional data (many entities at one point in time) and time series data (one entity across many points in time).~~ **Panel data** combines both — it tracks the same units (people, countries, stores) over time. This is also called longitudinal data or time series cross-sectional data. Examples include GDP by country by year, or sales by store by hour.

{++ A restaurant can appear twice in the survey. How many changes does that give us? ++}

### Two Formats, Same Data

### Reshaping: Long to Wide

Going from long to wide is called "pivoting" or "spreading."

{++ Pair interviews using both state and sheet number. Compute after minus before for each store with both measurements. Average those changes by state. Subtract the Pennsylvania change from the New Jersey change. ++}

{++ Sheet 407 occurs in both states. The file includes the state in the store identifier. Use store and wave together to find one record. After the pivot NJ-113 has 15 and 27 on the same row. PA-46 has 40.5 and 24. ++}

- **Wide format:** Each time period is a column
- **Multi-boxplots** compare distributions across time periods
- **Scatterplots with 45° lines** track individual changes between two time points
- **Filtering** with `df[df['col'] > 0]` counts subsets

![](i/paired.png)

{++ What does it take to land on the diagonal? Among the 384 complete pairs, 190 rose, 176 fell and 18 stayed put. A positive mean change in one state tells us very little about an individual restaurant. ++}

### Analysis

Card and Krueger used what economists call a **difference-in-differences** approach. The logic is simple: compare how employment changed at New Jersey restaurants to how it changed at Pennsylvania restaurants over the same period. ~~Any difference in the *changes* can be attributed to the minimum wage increase, since both groups of restaurants faced similar economic conditions otherwise.~~

{++ For now we can calculate the comparison. In B4 we’ll ask what would justify the causal step. ++}

![](i/changes.png)

{++ The 309 New Jersey stores average +0.47 FTE and the 75 Pennsylvania stores average −2.28. The difference in changes is +2.75 FTE per store. Regressing change on the state indicator gives that same difference. ++}

{++ $$\widehat{\Delta FTE}_i = -2.283 + 2.750\, NJ_i$$ ++}

{++ Read this like B2. The zero group lost 2.28 FTE on average. Adding 2.75 takes us back to the estimate we carried through Part A. ++}

{++ The same independent-store calculation as B2 gives a standard error of 1.34 and a 95% interval from 0.12 to 5.38 FTE. This describes uncertainty under a sampling model. An entire state could experience a demand shock. Having many stores in that state gives us no additional states to compare. ++}

{++ [Class notebook](B3_Main.ipynb) ++}
