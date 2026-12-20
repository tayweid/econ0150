---
margin: {top: 0.55in, right: 0.55in, bottom: 0.55in, left: 0.55in}
fontsize: 10.5pt
linestretch: 1.08
plass:
  number-equations: false
  page-numbers: {show: false}
---

# {++ ECON 0150 | Homework A1 ++}

## Dataset 2: dataset2.csv

- **Index:** ?
- **Structure:** ?
- **Variable:** ?
- **N Variables:** ?

```python
from pathlib import Path
import pandas as pd
import matplotlib.pyplot as plt
root = Path.cwd()
if not (root / "data").is_dir():
    root = root.parent.parent
file_path = str(root / "data") + "/"
d2 = pd.read_csv(file_path + 'dataset2.csv')
d2.head()
```

### {++ Coffee shop wait times ++}

You have 30 paired observations of wait times at a coffee shop. Each value is the afternoon wait minus the morning wait, measured in minutes. A positive difference means the afternoon wait was longer. Is there a systematic difference, or is it just noise?

```python
wait_difference = [1.3, 2.4, 2.2, 1.3, 3.0, 2.3, 0.8, 2.7, 2.0, 2.9, 1.7, 1.9, 2.2,
                   2.1, 2.4, 1.7, 1.7, 1.9, 1.7, 2.5, 2.4, 2.2, 1.9, 1.9, 2.7, 1.8,
                   1.8, 2.0, 1.9, 2.1]
data = pd.DataFrame({'wait_difference': wait_difference})
```

**Question 1.** Compute the sample mean and sample standard deviation of the wait time differences, in minutes. Use the sample standard deviation (`ddof=1`).

**Question 2.** Make a histogram of the wait time differences. Are the values centered near zero, or somewhere else?
