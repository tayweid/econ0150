# {++ C3 | Where the line misses ++}

::: {.table style=grid inset=5pt columns="1fr auto"}

| {++ Source ++} | {++ Passage ++} |
| :--- | :--- |
| {++ Notes_4_3.md ++} | {++ Lines 40–45 ++} |

:::

## {++ Where does the line miss? ++}

Every model produces two quantities that are the raw material for diagnostics:

1. **Predicted values** ($\hat{y}_i$): the model's best guess for each observation — the point on the line.
2. **Residuals** ($\hat{\epsilon}_i = y_i - \hat{y}_i$): the gap between what we observe and what the model predicts — the vertical distance from the point to the line.

*[Stage direction: scatter plot with a regression line. Data points in blue, line in red. For a few representative points, draw green dashed segments from the data point vertically to the line. Label one segment: "$y_i$" at the data point, "$\hat{y}_i$" where the segment meets the line, and "$\epsilon_i$" as the length of the segment. Fade the data and line slightly, and highlight the green segments to emphasize that residuals are what we're analyzing.]*

{++ Which countries have higher life evaluation than the model predicts? ++}

{++ Subtract each fitted value from its observed outcome. Plot these residuals against the fitted values. Compare the raw and log specifications on the same observations. ++}

{++ A curve suggests the mean relationship needs work. A fan suggests the variance changes with the prediction. A clean plot alone cannot establish independence. ++}

{++ [Class notebook](C3_Main.ipynb) ++}
