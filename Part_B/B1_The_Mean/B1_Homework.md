---
margin: {top: 0.55in, right: 0.55in, bottom: 0.55in, left: 0.55in}
fontsize: 10.5pt
linestretch: 1.08
plass:
  number-equations: false
  page-numbers: {show: false}
---

# {++ ECON 0150 | Homework B1 ++}

### Amazon Book Sales by Genre

The dataset `amazon_book_sales.csv` lists Amazon's 50 bestselling books each year from 2009 to 2022. The column `Genre` marks each as Fiction or Non Fiction.

a) Create a boxplot showing the distribution of `User Rating` by `Genre`.

b) Add a stripplot on top of your boxplot to see individual books.

c) Calculate the mean, standard deviation, and count of `User Rating` by `Genre`.

d) Which genre has the higher average rating? Do the two distributions overlap much?

How many bestsellers are fiction books?

How many nonfiction bestsellers cost more than 50 dollars?

How many bestsellers from after 2015 didn't cost anything?

### Study Hours

An economics professor claims that students spend 6 hours per week on average studying for their economics class. You survey 20 students and record the following number of hours they reported studying per week:

```python
study_hours = [5.2, 7.1, 4.8, 6.5, 8.0, 5.5, 7.3, 4.2, 6.7, 5.8,
               7.5, 6.2, 5.0, 7.8, 6.3, 4.5, 6.9, 5.7, 7.2, 6.0]
```

Use an intercept-only regression (GLM) model to test the professor's claim. The p-value on the intercept tests whether the population mean is *zero*, so first subtract 6 from each student's hours. Then the intercept is the average difference from 6 hours, and its p-value tests the null hypothesis that this difference is zero. The Homework ~~3.4~~ {++ B1 ++} Notebook includes this step:

```python
study_hours_df['difference'] = study_hours_df['study_hours'] - 6
model = smf.ols('difference ~ 1', data=study_hours_df).fit()
```

a) What is the estimated difference in study hours from 6 hours?

b) What is the intercept's p-value?

c) In your own words, what does the p-value in this model represent?
