---
title: Survey Data & Complex Samples
level: Advanced
duration: 65 min
---

## Overview

Surveys with stratification, clustering, and unequal probabilities of selection require special estimation that accounts for the complex sample design. Stata's `svy` prefix does this in one step.

---

## 1. Why Standard Errors Are Wrong Without `svy`

Ignoring the sample design leads to:
- **Clustering**: understated standard errors (false precision)
- **Stratification**: overstated standard errors (wasted efficiency)
- **Unequal weights**: biased point estimates

---

## 2. Declaring the Survey Design

```stata
* Must do this once before any svy: commands
svyset psu_id [pweight = sampling_weight], strata(stratum_id)

* Multistage sampling (PSU within strata, SSU within PSU)
svyset psu_id [pweight = wgt], strata(stratum) singleunit(centered)

* Check the declared design
svydescribe
```

---

## 3. Basic svy: Commands

```stata
* Weighted mean
svy: mean income

* Weighted mean by subgroup
svy: mean income, over(region)

* Weighted proportion
svy: proportion employed

* Weighted total
svy: total income
```

---

## 4. Regression with svy:

```stata
* OLS — produces design-corrected standard errors
svy: regress wage educ age i.region

* Logistic regression
svy: logistic employed educ age i.female

* Poisson (count outcomes)
svy: poisson doctor_visits age chronic_condition
```

---

## 5. Subpopulation Analysis

Never use `if` to restrict to a subgroup — it discards design information. Use `subpop()` instead.

```stata
* WRONG — biased SE
svy: mean income if female == 1

* CORRECT
svy: mean income, subpop(if female == 1)

* Using a variable (0/1)
generate is_female = (female == 1)
svy: mean income, subpop(is_female)
```

---

## 6. Survey-Weighted Descriptive Statistics

```stata
* Weighted cross-tabulation
svy: tabulate region employed, row

* Weighted percentiles
_pctile income [pweight = sampling_weight], p(25 50 75)
```

---

## 7. Calibration and Post-Stratification

```stata
* Post-stratify to match known population totals
svyset psu_id [pweight = wgt], poststrata(agegroup) postweight(pop_total)

* After calibration, all svy: commands use calibrated weights
svy: mean income
```

---

## Summary

| Step | Command |
|---|---|
| Declare design | `svyset psu [pweight=w], strata(s)` |
| Weighted mean | `svy: mean varname` |
| OLS regression | `svy: regress y x1 x2` |
| Subgroup analysis | `svy: mean y, subpop(if cond)` |
| Weighted cross-tab | `svy: tabulate var1 var2` |
