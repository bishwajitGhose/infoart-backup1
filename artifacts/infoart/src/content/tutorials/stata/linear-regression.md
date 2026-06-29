---
title: Linear Regression & Diagnostics
level: Intermediate
duration: 75 min
---

## Overview

Stata's `regress` command is the workhorse of applied econometrics. This tutorial covers OLS estimation, interpreting output, testing assumptions, and producing publication-quality regression tables.

---

## 1. Basic OLS

```stata
sysuse auto, clear

* Simple regression: mpg on weight
regress mpg weight

* Multiple regression
regress mpg weight length foreign

* Regression output explained:
* - Coef.       → change in Y per one-unit change in X
* - Std. Err.   → precision of estimate
* - t           → Coef. / Std. Err.
* - P>|t|       → two-tailed p-value
* - [95% Conf.] → 95% confidence interval
* - R-squared   → proportion of variance explained
```

---

## 2. Interpreting Coefficients

```stata
regress price mpg weight foreign

* foreign coefficient:
* holding mpg and weight constant, foreign cars cost on
* average [coef] more/less than domestic cars
```

---

## 3. Heteroskedasticity-Robust Standard Errors

Always use robust SEs in applied work — violations of homoskedasticity are the rule, not the exception.

```stata
regress mpg weight length foreign, robust

* Cluster-robust (panel/grouped data)
regress mpg weight foreign, cluster(manufacturer_id)
```

---

## 4. Post-Estimation Commands

```stata
regress mpg weight foreign

* Fitted values
predict yhat

* Residuals
predict ehat, resid

* Test a hypothesis: is the coefficient on weight = -0.006?
test weight = -0.006

* Joint test: are all coefficients except constant = 0?
testparm weight foreign

* Confidence intervals
lincom weight + foreign   // linear combination
```

---

## 5. Regression Diagnostics

```stata
regress mpg weight foreign

* Residuals vs fitted
rvfplot, yline(0)

* Histogram of residuals
predict ehat, resid
histogram ehat, normal

* Normal quantile plot
qnorm ehat

* Breusch-Pagan test for heteroskedasticity
estat hettest

* Variance Inflation Factor (multicollinearity)
estat vif

* Ramsey RESET test (functional form)
estat ovtest

* Leverage and influence
leverage
dfbeta
```

---

## 6. Categorical Variables

```stata
* Automatically create dummies with factor notation
regress mpg i.foreign

* Multiple categories
regress mpg i.rep78       // rep78 has 5 levels; base = 1

* Change reference category
regress mpg ib3.rep78     // base = category 3

* Interactions
regress mpg c.weight##i.foreign
```

---

## 7. Publication Tables with estout / outreg2

```stata
* Install once:
ssc install estout
ssc install outreg2

* Store models
regress mpg weight
estimates store m1

regress mpg weight foreign
estimates store m2

regress mpg weight foreign length
estimates store m3

* esttab — clean LaTeX or text output
esttab m1 m2 m3, ///
  se star(* 0.10 ** 0.05 *** 0.01) ///
  label r2 ar2 ///
  title("Effect of Vehicle Characteristics on Fuel Economy")

* Export to RTF (Word-friendly)
esttab m1 m2 m3 using "tables/regression.rtf", ///
  replace se star(* 0.10 ** 0.05 *** 0.01)
```

---

## Summary

| Task | Command |
|---|---|
| OLS | `regress y x1 x2` |
| Robust SEs | `regress y x, robust` |
| Fitted values | `predict yhat` |
| Residuals | `predict ehat, resid` |
| Heteroskedasticity test | `estat hettest` |
| VIF | `estat vif` |
| Factor variable | `i.varname` |
| Interaction | `c.x1##i.x2` |

**Next step:** For longitudinal data, see **Panel Data Analysis**.
