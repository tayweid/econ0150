---
margin: {top: 0.55in, right: 0.65in, bottom: 0.55in, left: 0.65in}
fontsize: 10.5pt
linestretch: 1.08
plass:
  number-equations: false
---

# {++ B1 | One prediction and two groups ++}

::: {.table style=grid inset=5pt columns="1fr 1.25fr"}

| {++ Source ++} | {++ Passage ++} |
|  :--- | :--- |
| {++ Notes_3_4.md ++} | {++ Lines 65–71, 53–57, 87–95, 99–103, 135–137, 151–155, 159–167 ++} |
| {++ Notes_1_1_Categorical.md ++} | {++ Lines 45–51 ++} |
| {++ Notes_2_3_Filtering.md ++} | {++ Lines 71–73 ++} |

:::

## {++ What if we predict the same change for every store? ++}

{++ Think back to NJ-113. The manager’s head counts give us 15 full-time equivalents before and 27 after. We know the change for this store. What would we have predicted before asking the manager? ++}

The simplest GLM has no real predictor variable. We set $x_i = 1$ for every observation, so the model reduces to:

$$\hat{y}_i = b$$

The prediction is the same for everyone — a horizontal line at height $b$. The error for each observation is just how far it sits from that line: $\epsilon_i = y_i - b$.

Now imagine choosing different values of $b$. Where should the line go?

### Choosing the Line — MSE

We want the line that is least wrong. But how do we measure "wrongness"? We use the **mean squared error**:

$$MSE = \frac{1}{n}\sum_{i=1}^{n} \epsilon_i^2 = \frac{1}{n}\sum_{i=1}^{n}(y_i - \hat{y}_i)^2$$

{++ Compare the squared errors for zero, the sample mean and one more worker per store. ++}

{++ For NJ-113, zero misses by 12. Predicting one misses by 11. The squared errors are 144 and 121. Before declaring a winner we have 308 more restaurants to check. ++}

![](i/prediction.png)

The value of $b$ that minimizes MSE is the sample mean, $\bar{y}$.

This connects two ideas we've developed separately:

1. The **sample mean** isn't just a summary statistic — it's the optimal parameter of the simplest possible model. When you compute the mean, you're fitting a model. You're finding the single number that is least wrong, on average, as a prediction for every observation.

2. The **MSE at the minimum** equals the variance. When $b = \bar{y}$, the mean squared error is:

$$MSE = \frac{1}{n}\sum(y_i - \bar{y})^2 = Var(y)$$

{++ Here Var uses the divisor $n$. The sample variance we used for inference divides by $n-1$. ++}

{++ Try moving the line up by one. Write $y_i-b=(y_i-\bar y)+(\bar y-b)$. Square it and average. The cross term drops out because the deviations from the mean sum to zero. ++}

{++ $$MSE(b)=MSE(\bar y)+(\bar y-b)^2$$ ++}

{++ At the mean the MSE is 71.208 FTE². Zero gives 71.426 and one gives 71.493. ++}

### Writing the Model

We write this model as $y \sim 1$. The notation tells software: "find the best constant to predict $y$." The $1$ represents the intercept — a column of ones as the predictor variable. When you fit $y \sim 1$, the software returns the sample mean as the estimated coefficient.

Why ones? Because the model is $\hat{y}_i = b \cdot x_i$, and if $x_i = 1$ for every observation, then $\hat{y}_i = b$ — a horizontal line. The "predictor" is just the constant 1, and the "slope" of that predictor is the intercept.

{++ Fit an intercept alone to the New Jersey changes. Its estimate, standard error and test against zero reproduce the results from A. Which prediction would we make if we knew a store’s state? ++}

$$H_0: \beta_0 = 0$$

"The intercept is zero." In the intercept-only model, this means "the population mean is zero."

When we fit $y \sim 1$ in software, we get back:
- The estimated coefficient $b = \bar{y}$
- The standard error $S / \sqrt{n}$
- The t-statistic $b / (S / \sqrt{n})$
- The p-value for the test $H_0: \beta_0 = 0$

{++ The intercept is +0.467 FTE with a standard error of 0.481. Dividing gives 0.97. Under our Part A assumptions the two-sided p-value is 0.333. Ask which of those numbers would change if we measured employment in hundreds of FTE. ++}

### Testing Other Nulls

The default null is $\beta_0 = 0$, but what if we want to test a different value? Say we want to test $\mu_0 = 2$ — is the population mean different from 2?

The trick: subtract 2 from every observation and test whether the shifted data has a mean of zero.

$$y_i^{shifted} = y_i - 2$$

Now fit $y^{shifted} \sim 1$. The intercept is $\bar{y} - 2$. The test $H_0: \beta_0 = 0$ on the shifted data is equivalent to testing $H_0: \mu = 2$ on the original data.

### {++ Which stores are we comparing? ++}

{++ Bring in Pennsylvania. Count stores by state and chain before comparing outcomes. Check whether a row is a store or an interview. ++}

### The Framework: Select, Transform, Encode

Every visualization follows three steps:

- **SELECT** — Which rows are we looking at?
- **TRANSFORM** — How do we summarize or reshape the data?
- **ENCODE** — How do we map values to visual elements?

#### Combining Filters

Filters can be used on their own or can be combined to look at subsets of subsets of the data. Logical expressions are combined using logical operators like AND and OR. The idea here is that the condition is being applied to each location. This is the idea you may know from Venn Diagrams.

{++ Select the first wave and the stores in New Jersey. There are 331. Now select Burger King as well. There are 136. Which question would 136 divided by 171 answer? ++}

![](i/counts.png)

{++ Among New Jersey restaurants, 41% are Burger Kings. Among Burger Kings, 80% are in New Jersey. The numerator stayed put while we changed the group we started from. We still have to find out which restaurants reported employment. ++}

{++ [Class notebook](B1_Main.ipynb) ++}
