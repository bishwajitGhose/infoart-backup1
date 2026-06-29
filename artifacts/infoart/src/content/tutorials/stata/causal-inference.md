---
title: Causal Inference Methods
level: Advanced
duration: 100 min
---

## Overview

Causal inference is about estimating what *would have happened* under a counterfactual. This tutorial covers the four main quasi-experimental designs: difference-in-differences, instrumental variables, regression discontinuity, and matching.

---

## 1. Difference-in-Differences (DiD)

DiD compares the change in outcomes for a treated group vs a control group before and after treatment.

```stata
* Manual DiD (2x2 case)
regress outcome i.treated i.post c.treated#c.post, robust

* With controls
regress outcome i.treated##i.post age educ income, robust

* Parallel trends check — plot pre-treatment trends
bysort year treated: egen mean_y = mean(outcome)
twoway (line mean_y year if treated==0) ///
       (line mean_y year if treated==1), ///
  xline(2010) legend(label(1 "Control") label(2 "Treated")) ///
  title("Parallel Trends Check")

* Event study design
* Generates leads and lags around treatment
regress outcome i.rel_time i.firm_id i.year, cluster(firm_id)
```

---

## 2. Instrumental Variables (IV)

IV uses an instrument Z that affects Y *only through* X (exclusion restriction).

```stata
* Two-Stage Least Squares
ivregress 2sls wage (educ = parent_educ distance_college) age, robust

* First stage — is the instrument strong?
* Rule of thumb: F-statistic > 10
estat firststage

* Overidentification test (when multiple instruments)
estat overid

* Cragg-Donald F statistic (weak instrument test)
ivreg2 wage (educ = parent_educ distance_college) age, robust ffirst
```

---

## 3. Regression Discontinuity (RDD)

RDD exploits a threshold in an assignment variable. Units just above and below the cutoff are assumed comparable.

```stata
ssc install rdrobust
ssc install rddensity

* Sharp RDD
rdrobust outcome running_var, c(0)

* Optimal bandwidth selection
rdbwselect outcome running_var, c(0)

* Manipulation test (McCrary density test)
rddensity running_var, c(0)
rddensity running_var, c(0) plot

* Visualise the discontinuity
rdplot outcome running_var, c(0) ///
  title("Regression Discontinuity Plot")
```

---

## 4. Matching

Matching creates a comparison group by pairing treated units with similar untreated units.

```stata
ssc install psmatch2
ssc install teffects

* Propensity Score Matching
psmatch2 treated age educ income, outcome(wage) neighbor(1) ties logit

* Covariate balance after matching
pstest age educ income, both

* Modern teffects approach (preferred in Stata 13+)
teffects psmatch (wage) (treated age educ income, logit), nneighbor(1)

* Inverse probability weighting
teffects ipw (wage) (treated age educ income, logit)
```

---

## 5. Synthetic Control

```stata
ssc install synth

synth gdp gdp(1990) gdp(1985) trade population, ///
  trunit(7) trperiod(1995) ///
  unitnames(country) ///
  resultsperiod(1985(1)2000)
```

---

## Summary

| Design | Key assumption | Stata command |
|---|---|---|
| DiD | Parallel trends | `regress` with interaction |
| IV | Exclusion restriction | `ivregress 2sls` |
| RDD | Continuity at cutoff | `rdrobust` |
| PSM | Conditional independence | `teffects psmatch` |
| Synthetic control | MSPE minimization | `synth` |

**Next step:** For weighted survey data, see **Survey Data & Complex Samples**.
