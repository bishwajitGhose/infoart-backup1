---
title: Causal Inference with Stata: A Practitioner's Guide
date: May 03, 2023
readTime: 14 min read
category: Analysis
excerpt: When correlation isn't enough — applying instrumental variables, diff-in-diff, and RDD to extract causal signals from observational data.
---

## Why Causality is Hard

Regression gives you correlations dressed up in coefficient clothing. That's not nothing — correlations are often useful — but they can mislead catastrophically when the variable you care about is confounded with things you haven't measured.

The canonical example: cities with more hospitals have higher death rates. Should we close hospitals? No — sicker people go to cities with more hospitals. The correlation is real; the causal interpretation is backwards.

Causal inference is the discipline of figuring out when and how we can move from "X and Y are correlated" to "X causes Y, by this much."

---

## The Potential Outcomes Framework

Every unit has two potential outcomes:

- **Y(1)**: what would happen if treated
- **Y(0)**: what would happen if not treated

The causal effect for unit *i* is `Y_i(1) - Y_i(0)`. The fundamental problem: we only ever observe one of these. The other is the counterfactual.

The **Average Treatment Effect (ATE)** is `E[Y(1) - Y(0)]`. Most methods estimate the ATE or ATT (average treatment effect on the treated).

---

## Method 1: Difference-in-Differences

DiD is your first tool when you have pre- and post-treatment observations for both a treated and a control group.

**Identifying assumption:** In the absence of treatment, treated and control groups would have trended in parallel.

```stata
* Card and Krueger (1994): effect of NJ minimum wage on employment
* Treated = NJ restaurants; Control = PA restaurants
* Pre = Feb 1992; Post = Nov 1992

regress fte i.nj i.post c.nj#c.post, robust

* The coefficient on nj#post is the DiD estimate
```

**What to check:**

```stata
* 1. Parallel pre-trends (using multiple pre-periods)
regress fte i.nj i.period c.nj#i.period, robust
* Coefficients on nj#pre-treatment periods should be ~0

* 2. Placebo treatment — assign fake treatment year
* DiD on fake date should find no effect
```

---

## Method 2: Instrumental Variables

IV handles confounding when you have a variable (the instrument) that:
1. Is correlated with your treatment (`relevance`)
2. Affects the outcome **only** through the treatment (`exclusion restriction`)
3. Is independent of unobservables (`exogeneity`)

The exclusion restriction is untestable — it's an assumption you must defend on substantive grounds.

**Classic example:** Angrist & Krueger (1991) use quarter of birth as an instrument for years of schooling. Children born in Q1 can legally drop out earlier → less education → lower wages.

```stata
* Quarter of birth as instrument for education
ivregress 2sls log_wage (educ = q1birth q2birth q3birth) age age2 i.state, robust

* Test instrument relevance (must be strong)
estat firststage
* Want F-stat > 10; ideally > 20-25

* If overidentified, test exclusion restriction (partially)
estat overid
```

---

## Method 3: Regression Discontinuity

RDD exploits a threshold rule: units just above and below a cutoff are nearly identical except for treatment assignment.

**Examples:**
- Test score cutoff for university admission
- Income threshold for a benefits programme
- Geographic border for a policy

```stata
ssc install rdrobust

* Sharp RDD: all units above cutoff are treated
rdrobust test_score running_var, c(0)

* The estimate is a Local Average Treatment Effect (LATE)
* — valid only near the cutoff

* Check for manipulation of the running variable
rddensity running_var, c(0) plot
* McCrary density test: large jump at cutoff → suspicious
```

**Bandwidth matters:** narrower = more credible, less precise. `rdrobust` selects the MSE-optimal bandwidth automatically.

---

## Choosing the Right Method

| Question | Method |
|---|---|
| Do you have before/after data for both groups? | DiD |
| Can you find a valid instrument? | IV |
| Is assignment determined by a threshold? | RDD |
| Do you have rich covariates and ignorability? | Matching / IPW |

No method is universally superior. Each makes different, untestable assumptions. Your job is to argue convincingly that those assumptions hold in your context — and to run robustness checks that would fail if they didn't.

---

## Communicating Results Honestly

State your identifying assumption explicitly. Then show the reader why they should believe it:

1. **Pre-trend plots** for DiD
2. **First-stage F-statistics** and instrument relevance narrative for IV
3. **Density tests and bandwidth sensitivity** for RDD
4. **Covariate balance** for matching

The best applied economists don't just report a number. They build a case, anticipate objections, and address them directly.
