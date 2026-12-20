"""Reproduce the Part B projection or notes figures in a new directory.

Run from the course root with python3 Part_B/B_Figures.py NEW_DIRECTORY.
Append light for the notes figures. The style comes from the adjacent Graphite checkout.
"""
from pathlib import Path
import sys

import matplotlib.pyplot as plt
import numpy as np
import pandas as pd


if len(sys.argv) not in (2, 3) or (len(sys.argv) == 3 and sys.argv[2] not in ("dark", "light")):
    raise SystemExit("Usage: python3 Part_B/B_Figures.py NEW_DIRECTORY [dark|light]")
mode = sys.argv[2] if len(sys.argv) == 3 else "dark"
out = Path(sys.argv[1])
out.mkdir()
root = Path(__file__).resolve().parents[1]
plt.style.use(root.parent / f"Graphite/styles/graphite-{mode}.mplstyle")
zero_color = "white" if mode == "dark" else plt.rcParams["text.color"]
blue, orange, green, red, purple, _ = plt.rcParams["axes.prop_cycle"].by_key()["color"]

survey = pd.read_csv(root / "data/card_krueger/stores.csv")
before = survey.loc[survey.wave == "before"]
wide = survey.pivot(index=["state", "store"], columns="wave", values="fte")
pairs = wide.dropna(subset=["before", "after"])
means = pairs.groupby(level="state")[["before", "after"]].mean()
nj = pairs.loc["NJ"]
changes = nj.after - nj.before


def panel(width=10, height=3.9):
    return plt.subplots(figsize=(width, height), layout="constrained")


def save(fig, name):
    fig.savefig(out / (name + ".png"), dpi=155)
    plt.close(fig)


# B1. Use the original intercept demonstration with the Part A data.
fig, axes = plt.subplots(1, 2, figsize=(12, 4), layout="constrained")
sample = changes.iloc[:12]
x = np.arange(len(sample))
axes[0].vlines(x, changes.mean(), sample, color=green, ls="--")
axes[0].scatter(x, sample, color=blue, s=44)
axes[0].axhline(changes.mean(), color=red)
axes[0].set(xticks=[], xlabel="12 of the 309 stores", ylabel="Change (FTE)",
            title="One prediction for every store")
grid = np.linspace(-1.5, 2.5, 201)
axes[1].plot(grid, [((changes - b)**2).mean() for b in grid], color=blue)
for b, color in [(0, orange), (1, orange), (changes.mean(), red)]:
    axes[1].scatter(b, ((changes - b)**2).mean(), color=color, s=60, zorder=3)
axes[1].set(xlabel="Prediction (FTE)", ylabel="Mean squared error",
            title="Errors across all 309 stores", xticks=[-1, 0, .47, 1, 2])
save(fig, "prediction")

fig, ax = panel()
counts = pd.crosstab(before.chain, before.state)
x = np.arange(len(counts))
for state, offset, color in [("PA", -.19, orange), ("NJ", .19, blue)]:
    bars = ax.bar(x + offset, counts[state], width=.36, color=color, label=state)
    ax.bar_label(bars, padding=3)
ax.set(xticks=x, xticklabels=counts.index, ylabel="Restaurants", ylim=(0, 155))
ax.legend()
save(fig, "counts")

# B2. Keep points fixed while adding the fitted means.
for fit in [False, True]:
    fig, ax = panel()
    rng = np.random.default_rng(150)
    groups = [before.loc[before.state == st, "fte"].dropna() for st in ["PA", "NJ"]]
    for i, (y, color) in enumerate(zip(groups, (orange, blue))):
        ax.scatter(i + rng.uniform(-.16, .16, len(y)), y, s=14, alpha=.6, color=color)
    if fit:
        values = [g.mean() for g in groups]
        ax.plot([0, 1], values, "o-", color=zero_color, lw=2, markersize=9)
        for i, y in enumerate(values):
            ax.text(i + (.23 if i == 0 else -.23), y + 4, f"{y:.2f}", ha="center")
    else:
        ax.boxplot(groups, positions=[0, 1], widths=.36, showfliers=False,
                   medianprops={"color": red, "linewidth": 3},
                   **{prop: {"color": zero_color} for prop in
                      ["boxprops", "whiskerprops", "capprops"]})
    ax.set(xticks=[0, 1], xticklabels=["Pennsylvania   (0)", "New Jersey   (1)"],
           ylabel="Before the increase (FTE)", xlim=(-.4, 1.4), ylim=(-2, 90))
    save(fig, "fitted" if fit else "baseline")

# B3. Match stores, then compare changes. B4 adds the missing outcome.
fig, ax = panel(7, 4.6)
maximum = np.ceil(pairs[["before", "after"]].max().max()/10)*10
ax.plot([0, maximum], [0, maximum], ls="--", color=zero_color, lw=1.4)
for state, color in [("NJ", blue), ("PA", orange)]:
    df = pairs.loc[state]
    ax.scatter(df.before, df.after, s=20, alpha=.7, color=color, label=state)
ax.scatter(15, 27, s=95, facecolor="none", edgecolor=zero_color)
ax.annotate("NJ-113", xy=(15, 29), xytext=(3, 55), arrowprops=dict(arrowstyle="->", color=zero_color))
ax.set(xlabel="Before (FTE)", ylabel="After (FTE)", xlim=(0, maximum),
       ylim=(0, maximum), aspect="equal")
ax.legend(loc="lower right")
save(fig, "paired")

for hypothetical in [False, True]:
    fig, ax = panel()
    for state, color in [("PA", orange), ("NJ", blue)]:
        y = means.loc[state]
        ax.plot([0, 1], y, "o-", lw=3, color=color)
        ax.text(-.035, y.before, f"{state}   {y.before:.2f}", ha="right", va="center", color=color)
        ax.text(1.035, y.after + (.11 if state == "PA" else -.11),
                f"{y.after:.2f}", color=color, va="center")
    if hypothetical:
        y0 = means.loc["NJ", "before"]
        y1 = y0 + means.loc["PA", "after"] - means.loc["PA", "before"]
        ax.plot([0, 1], [y0, y1], "--", color=zero_color)
        ax.scatter(1, y1, facecolor="none", edgecolor=zero_color, s=60)
        ax.text(1.035, y1, f"{y1:.2f} ?", va="center")
        ax.text(.61, 18.12, "If NJ followed PA", ha="center")
    ax.set(xlim=(-.3, 1.24), ylim=(17.5, 24), xticks=[0, 1],
           xticklabels=["Before", "After"], ylabel="Mean FTE per matched store")
    save(fig, "counterfactual" if hypothetical else "changes")
