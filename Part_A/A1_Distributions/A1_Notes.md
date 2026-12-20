# {++ A1 | One row per restaurant ++}

::: {.table style=grid inset=5pt columns="1fr auto"}

| {++ Source ++} | {++ Passage ++} |
| :--- | :--- |
| {++ Notes_Welcome.md ++} | {++ Lines 89–91 ++} |
| {++ Notes_0.md ++} | {++ Lines 15–17 ++} |

:::

## {++ Did employment fall in New Jersey? ++}

In early 1992, Card and Krueger designed a telephone survey of fast-food restaurants in New Jersey and eastern Pennsylvania. They chose the fast-food industry for several practical reasons. Fast-food restaurants are major employers of low-wage workers, they comply with minimum wage laws, and the jobs and products are similar across stores, making comparison straightforward. They built a sample of 410 restaurants from the Burger King, KFC, Wendy's, and Roy Rogers chains.

The first wave of surveys went out in late February and early March 1992, just before New Jersey's minimum wage rose from \$4.25 to \$5.05 on April 1st. Card and Krueger asked managers about employment levels, starting wages, prices, and store characteristics. The second wave followed in November and December 1992, about eight months after the increase. Remarkably, they successfully re-interviewed nearly 100 percent of the original stores, including tracking down the six restaurants that had permanently closed.

Now lets talk about how we organize data. Notation helps keep things straight. We write $x$ with subscripts $i$ and $t$. The $i$ indexes entities: people, firms, countries, whatever we're measuring. It's unordered. Person 1 isn't before Person 2 in any meaningful way. The $t$ indexes time: days, months, years. It is ordered. January comes before February.

This distinction between $i$ and $t$ gives us what we call substantive variables versus index variables. The substantive variable is the thing we're measuring: income, employment, whatever. The index variables tell us how the data is organized: which entity, which time period.

{++ Before looking at the average, what would you expect to see in a histogram if most stores cut jobs? ++}

{++ Count each manager and each full-time employee as one full-time equivalent (FTE). Count each part-time employee as half an FTE. Store NJ-113 went from 22 part-time employees and 4 managers to 2 full-time employees, 40 part-time employees and 5 managers. That takes it from 15 to 27 FTE. Where does its change of +12 belong in the histogram? ++}

{++ Each row in our first table records one New Jersey restaurant’s change in FTE, after minus before. We need an employment count in both interviews to calculate a change. What happens to a store that closed? What happens to a store that skipped a question? ++}

{++ The 309 matched changes average +0.47 FTE. Their standard deviation is 8.45. How much might that average move if we sampled again? ++}

{++ [Class notebook](A1_Main.ipynb) ++}
