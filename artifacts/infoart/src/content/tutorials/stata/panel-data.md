---
title: Panel Data Analysis
level: Intermediate
duration: 80 min
---

## Overview

Panel data has repeated observations on the same units (firms, individuals, countries) over time. Stata's `xt` suite handles fixed effects, random effects, and dynamic panel models.

---

## 1. Declaring Panel Structure

```stata
* Set panel identifier and time variable
xtset firm_id year

* Balanced or unbalanced?
xtdescribe

* Summary panel statistics
xtsum revenue employment

* Visualise one panel unit's trajectory
xtline revenue, overlay i(firm_id) t(year)
```

---

## 2. Between vs Within Variation

```stata
xtsum wage           // overall, between, within standard deviations
* "Between" variation = differences across firms
* "Within" variation  = changes within a firm over time
* FE models use only within variation
```

---

## 3. Fixed Effects (Within Estimator)

```stata
* Two-way FE (unit + time)
xtreg wage tenure educ, fe

* Add time dummies explicitly
xtreg wage tenure, fe i(firm_id)
xi: xtreg wage tenure i.year, fe

* Verify unit FE is needed (F-test)
xtreg wage tenure, fe
* F-test at bottom: "all u_i=0"

* Get fixed effects (intercepts per firm)
predict alpha, u
```

---

## 4. Random Effects

```stata
xtreg wage tenure educ, re

* Hausman test: FE vs RE
* H0: RE is consistent (use RE)
* H1: FE is consistent (use FE)
xtreg wage tenure educ, fe
estimates store fe
xtreg wage tenure educ, re
estimates store re
hausman fe re
```

---

## 5. First Differencing

```stata
* FD removes unit FE by differencing
* Useful when T=2 or for robustness check
regress D.(wage) D.(tenure educ), nocons robust
```

---

## 6. IV with Panel Data

```stata
* xtivreg — instrumental variables + FE
xtivreg wage (tenure = lagged_tenure) educ, fe
```

---

## 7. Dynamic Panel (Arellano-Bond)

```stata
* GMM estimator for dynamic models (lagged DV as regressor)
ssc install xtabond2

xtabond2 wage L.wage tenure educ, ///
  gmm(L.wage, lag(2 4)) ///
  iv(educ) ///
  robust twostep
```

---

## Summary

| Model | Command | Use when |
|---|---|---|
| Fixed effects | `xtreg y x, fe` | Correlated unit effects |
| Random effects | `xtreg y x, re` | Uncorrelated unit effects |
| First difference | `regress D.y D.x` | T = 2 or robustness |
| IV + FE | `xtivreg` | Endogenous regressors |
| Dynamic GMM | `xtabond2` | Lagged DV as regressor |

**Next step:** Apply causal thinking in **Causal Inference Methods**.
