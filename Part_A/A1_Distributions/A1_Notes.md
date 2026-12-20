---
margin: {top: 0.65in, right: 0.75in, bottom: 0.65in, left: 0.75in}
fontsize: 11pt
linestretch: 1.08
plass:
  number-equations: false
---

# {++ A1 | One row per restaurant ++}

::: {.table style=grid inset=5pt columns="1fr 1.25fr"}

| {++ Source ++} | {++ Passage ++} |
|  :--- | :--- |
| {++ Notes_Welcome.md ++} | {++ Lines 17–29, 83–91 ++} |
| {++ Notes_0.md ++} | {++ Lines 15–27 ++} |
| {++ Notes_1_2_Numerical.md ++} | {++ Lines 52–56, 68–73 ++} |

:::

## {++ Did employment fall in New Jersey? ++}

You've taken Econ theory courses, where you talk about things like the demand curve or marginal cost and such.

You write out some equation with a y variable and some x variables and some parameters.

Think about the inverse demand curve for a second, we have price is equal to some intercept term plus a slope parameter times quantity.

It's such a fundamental idea in our field, allowing us to talk about what people like.

But have you ever wondered where that slope parameter comes from?

Does someone just make it up? No.

We get it from data.

{++ Today we can ask where a number in an economic argument came from. What did someone actually measure? ++}

In a labor market buyers are firms doing the hiring of labor and sellers are workers who bring labor to the firm. In a competitive labor market with many buyers of labor (many companies competing for their hires) and many sellers of labor (many workers competing for jobs) the equilibrium wage the market reaches can in theory be so low that it's difficult to afford to pay ones bills. This was the motivation for New Jersey to raise it's minimum wage in 1992 with the aim of impacting labor markets like the fast-food industry.

Right across the border at the same time Pennsylvania did not raise *their* state minimum wage. This meant the nearby local labor markets in New Jersey and Pennsylvania would experience different minimum wage policies while sharing similar economic conditions, similar weather, and similar workers crossing borders for jobs. Two economists at Princeton, David Card and Alan Krueger, recognized this as an opportunity. Rather than relying on economic theory alone to predict what would happen, they could collect data and measure what *actually* happened.

### Data

In early 1992, Card and Krueger designed a telephone survey of fast-food restaurants in New Jersey and eastern Pennsylvania. They chose the fast-food industry for several practical reasons. Fast-food restaurants are major employers of low-wage workers, they comply with minimum wage laws, and the jobs and products are similar across stores, making comparison straightforward. They built a sample of 410 restaurants from the Burger King, KFC, Wendy's, and Roy Rogers chains.

The first wave of surveys went out in late February and early March 1992, just before New Jersey's minimum wage rose from \$4.25 to \$5.05 on April 1st. Card and Krueger asked managers about employment levels, starting wages, prices, and store characteristics. The second wave followed in November and December 1992, about eight months after the increase. Remarkably, they successfully re-interviewed nearly 100 percent of the original stores, including tracking down the six restaurants that had permanently closed.

### {++ What counts as one observation? ++}

Now lets talk about how we organize data. Notation helps keep things straight. We write $x$ with subscripts $i$ and $t$. The $i$ indexes entities: people, firms, countries, whatever we're measuring. It's unordered. Person 1 isn't before Person 2 in any meaningful way. The $t$ indexes time: days, months, years. It is ordered. January comes before February.

This distinction between $i$ and $t$ gives us what we call substantive variables versus index variables. The substantive variable is the thing we're measuring: income, employment, whatever. The index variables tell us how the data is organized: which entity, which time period.

There are three dimensions we use to describe data: structure, variable type, and number of variables.

Data structure depends on which indices are active. If only $i$ varies, we call it cross-sectional data. Think of household incomes measured in 2024. There are many households, one point in time. If only $t$ varies, we call it timeseries data. Think of average US income measured from 1950 to 2024. It's one unit over many time periods. If both $i$ and $t$ vary, we call it panel data. Think of income across many households tracked from 1950 to 2024. There are many units that we track over many time periods.

Variable type refers to what kind of values $x$ can take. There are two main types: categorical and numerical. Categorical variables have distinct categories. Binary means two categories, like employed or unemployed. Nominal means unordered categories, like blood type. Ordinal means ordered categories, like education level. Numerical variables have numbers that mean something. Discrete means countable values, like number of children. Continuous means values that can take any real number, like income.

Number of variables is straightforward. Univariate means one variable. Bivariate means two. Multivariate means more than two.

When we work with data, there are three steps we go through every time. First, select. What does our data contain? This is about where the data comes from and what part of the data we choose. Second, transform. How do we change the data to make it more useful? Sometimes this means changing a variable mathematically in some way, like taking a log of income. Third, encode. How do we turn values into visual elements?

{++ Count each manager and each full-time employee as one full-time equivalent (FTE). Count each part-time employee as half an FTE. Store NJ-113 went from 22 part-time employees and 4 managers to 2 full-time employees, 40 part-time employees and 5 managers. That takes it from 15 to 27 FTE. Where does its change of +12 belong in the histogram? ++}

{++ Each row in our first table records one New Jersey restaurant’s change in FTE, after minus before. We need an employment count in both interviews to calculate a change. What happens to a store that closed? What happens to a store that skipped a question? ++}

{++ The 331 New Jersey stores include 309 with both measurements. A confirmed permanent closure gives us a zero in the second wave. A missing answer leaves the change unknown. In our table, store identifies the row and change_fte measures the outcome. ++}

{++ Look at NJ-113 again. It contributes two interviews, one change and one count in a bin. Where would a store that lost 12 FTE go? ++}

{++ Before looking at the average, what would you expect to see in a histogram if most stores cut jobs? ++}

![](i/bins.png)

{++ Read the horizontal axis first. A bin from 0 up to 5 contains stores with no change as well as stores that added employment. Count the negative, zero and positive changes separately in the notebook before deciding how many stores grew. Of the 309 stores, 136 lost FTE, 14 stayed the same and 159 gained FTE. ++}

### Summary

- Use **histograms** to visualize continuous variables.
- Make histograms with bins that are equally sized.
- Histograms with bins that are too narrow increase statistical noise, which can obscure underlying relationships.

### Describing Center and Spread

Two numbers summarize a histogram: the **mean** (center) and the **standard deviation** (spread).

- **Mean** — the average value
- **Standard Deviation (SD)** — typical distance from the mean

{++ Do the two histograms give us different means? All we changed was the width of the bins. The mean and standard deviation use the original store changes. ++}

{++ A store can gain FTE without hiring another person if some part-time employees move to full-time work. Keep the units in the answer. ++}

{++ The 309 matched changes average +0.47 FTE. Their standard deviation is 8.45. How much might that average move if we sampled again? ++}

{++ [Class notebook](A1_Main.ipynb) ++}
