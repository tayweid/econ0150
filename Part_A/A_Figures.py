"""Reproduce the Part A projection or notes figures in a new directory.

Run from the course root with python3 Part_A/A_Figures.py NEW_DIRECTORY.
Append light for the notes figures. The style comes from the adjacent Graphite checkout.
"""
from pathlib import Path
import sys

import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
from scipy import stats

if len(sys.argv) not in (2, 3) or (len(sys.argv) == 3 and sys.argv[2] not in ("dark", "light")):
    raise SystemExit("Usage: python3 Part_A/A_Figures.py NEW_DIRECTORY [dark|light]")
mode = sys.argv[2] if len(sys.argv) == 3 else "dark"
out = Path(sys.argv[1])
out.mkdir()
root = Path(__file__).resolve().parents[1]
plt.style.use(root.parent / f"Graphite/styles/graphite-{mode}.mplstyle")
zero_color = "white" if mode == "dark" else plt.rcParams["text.color"]
blue, orange, green, red, purple, _ = plt.rcParams["axes.prop_cycle"].by_key()["color"]
changes = pd.read_csv(root / "data/card_krueger/nj_changes.csv").change_fte
n = len(changes)
mean = changes.mean()
se = changes.sem()
critical = stats.t.ppf(.975, n - 1)


def save(fig, name):
    fig.savefig(out / (name + ".png"), dpi=155)
    plt.close(fig)


# A1. One set of observations, two choices of bin width.
fig, axes = plt.subplots(1, 2, figsize=(12, 4), sharex=True, layout="constrained")
for ax, width in zip(axes, (5, 2)):
    ax.hist(changes, bins=range(-40, 41, width), color=blue, rwidth=.94)
    ax.axvline(0, color=orange, ls="--")
    ax.set(xlabel="Change in employment (FTE)", ylabel="Restaurants",
           title=f"Bin width of {width} FTE", xlim=(-40, 40))
save(fig, "bins")

# A2. Match the order and seed in A2_Main. Compare on a single scale.
rng = np.random.default_rng(150)
fig, axes = plt.subplots(1, 2, figsize=(12, 4), sharex=True, sharey=True, layout="constrained")
for ax, size in zip(axes, (30, 120)):
    means = rng.choice(changes, size=(5000, size)).mean(axis=1)
    ax.hist(means, bins=np.arange(-7, 8, .4), color=blue, rwidth=.92)
    ax.axvline(mean, color=orange, ls="--")
    ax.set(xlabel="Mean change (FTE)", title=f"{size} draws per sample")
axes[0].set_ylabel("Samples out of 5,000")
save(fig, "means")

# A3. Adapt the two-way coverage display in concept_3_3, lines 264–333.
# Known-sigma simulation, independent of the observed restaurant changes.
rng = np.random.default_rng(123)
sim_se = 9.8 / np.sqrt(331)
averages = rng.normal(0, 9.8, (40, 331)).mean(axis=1)
radius = 2 * sim_se
hits = abs(averages) <= radius
assert hits.any() and not hits.all()
colors = np.where(hits, green, red)
rows = np.arange(1, 41)
fig, (left, right) = plt.subplots(1, 2, figsize=(11, 4.8), sharex=True, sharey=True,
                                  layout="constrained")
left.hlines(rows, -radius, radius, colors=colors)
left.scatter(averages, rows, color=colors, s=18)
left.set(title="Does the sample mean fall inside?", ylabel="Sample number")
right.hlines(rows, averages - radius, averages + radius, colors=colors)
right.scatter(averages, rows, color=colors, s=18)
right.set_title("Does the interval contain zero?")
for ax in (left, right):
    ax.axvline(0, color=zero_color, ls="--", lw=1)
    ax.set_yticks([1, 10, 20, 30, 40])
    ax.set(xlabel="Change in employment (FTE)", xlim=(-3, 3), ylim=(41, 0))
save(fig, "flip")

fig, ax = plt.subplots(figsize=(9, 3.5), layout="constrained")
x = np.linspace(-4, 4, 801)
ax.plot(x, stats.norm.pdf(x), label="Normal", lw=3)
for df, style in [(14, "-"), (n - 1, "--")]:
    ax.plot(x, stats.t.pdf(x, df), style, label=f"t with {df} df", lw=2)
ax.set(xlabel="Standardized value", ylabel="Density")
ax.legend()
save(fig, "reference")

fig, ax = plt.subplots(figsize=(10, 2.8), layout="constrained")
lo, hi = mean - critical * se, mean + critical * se
ax.axvline(0, color=orange, ls="--")
ax.errorbar(mean, 0, xerr=critical * se, fmt="o", color=green, ms=11, lw=3, capsize=10)
for value in (lo, mean, hi):
    ax.text(value, .24, f"{value:+.2f}", ha="center", fontsize=16)
ax.set(ylim=(-.55, .8), xlim=(-1.3, 1.8), yticks=[], xlabel="Mean change per restaurant (FTE)")
ax.spines["left"].set_visible(False)
save(fig, "interval")

# A4. Show the observation before shading the two tails.
x = np.linspace(-4.5, 4.5, 1801)
t = mean / se
density = stats.t.pdf(x, n - 1)
fig, ax = plt.subplots(figsize=(10, 3.8), layout="constrained")
ax.plot(x, density, lw=2.5, color=blue)
ax.axvline(0, ls="--", color=zero_color, lw=1.2)
ax.axvline(t, color=orange, lw=2)
ax.text(t + .12, .36, f"Observed t = {t:.2f}")
ax.set(xlabel="t under the zero-change hypothesis (308 df)", ylabel="Density")
fig.savefig(out / "observed.png", dpi=155)
ax.fill_between(x, density, where=abs(x) >= t, color=orange, alpha=.65)
ax.axvline(-t, color=orange, lw=2)
for sign in [-1, 1]:
    ax.text(sign * 1.95, .16, f"{stats.t.sf(t, n - 1):.3f}", ha="center")
save(fig, "tails")
