# {++ E4 | Comparing nested models ++}

## {++ Do the additional terms help jointly? ++}

{++ Which two restrictions turn the larger model back into the smaller one? ++}

{++ Use the same outcome and observations. The joint null sets both age coefficients to zero. Compare the reduction in residual sum of squares per restriction to the full model’s residual variance estimate. ++}

{++ With an intercept in both models we can do the same calculation using $R^2$. Write $q$ for the number of added coefficients and $d$ for the full model’s residual degrees of freedom. ++}

{++ $F = \dfrac{(R^2_{full} - R^2_{restricted})/q}{(1-R^2_{full})/d}$ ++}

{++ In the 1,000-person sample, adding age and age squared increases $R^2$ from 0.2232 to 0.3160. Using unrounded values, the gain per added coefficient is 0.0464. Divide by the remaining share per residual degree of freedom to get $F = 67.47$ with 2 and 994 degrees of freedom. Under the classical model assumptions, the p-value is below 0.001. ++}

{++ The partial F-test targets the added terms. The overall F-test compares the model with an intercept alone. Rejecting the joint null does not tell us that both coefficients are individually significant. ++}

{++ [Class notebook](E4_Main.ipynb) ++}
