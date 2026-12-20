# {++ Card and Krueger | Employment in fast-food restaurants ++}

{++ Start with [New Jersey changes](nj_changes.csv) in Part A. Each of the 309 rows gives the change in full-time equivalents (FTE) for a restaurant with employment recorded in both waves. A positive number means employment rose. ++}

{++ In Part B, [open both waves](stores.csv). The table contains 410 restaurants and 820 rows. Use the store and wave together to identify a row. Sheet 407 appears in both states, so the store identifier includes the state. ++}

## {++ From interviews to changes ++}

{++ The [survey file](../../parts/part-0/njmin/public.dat) places both interviews on one row. See the [codebook](../../parts/part-0/njmin/codebook) and [original calculations](../../parts/part-0/njmin/check.sas). FTE counts full-time employees and managers at one each and part-time employees at one half each. If any count is missing, FTE is blank. The six permanent closures have recorded zeros in the second wave. Keep those zeros. ++}

{++ For each matched store, subtract the first FTE from the second. The average change is +0.47 FTE in New Jersey and −2.28 FTE for the 75 matched Pennsylvania stores. Subtracting the latter from the former gives +2.75 FTE. A causal interpretation needs a separate argument about what would have happened without the law. ++}

## {++ Reproduce the tables ++}

{++ Run the following from the course root with Python 3. The script uses the standard library and requires a new output directory. ++}

```sh
python3 data/card_krueger/prepare.py survey_check
diff data/card_krueger/nj_changes.csv survey_check/nj_changes.csv
diff data/card_krueger/stores.csv survey_check/stores.csv
```

{++ Open each class notebook from its block folder or the course root with the repository present locally. Parts A and B use pandas, NumPy, Matplotlib, SciPy and statsmodels. ++}
