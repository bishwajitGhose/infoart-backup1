---
title: Statistical Modeling in R
level: Intermediate
duration: 90 min
---

## Overview

R was built for statistics. This tutorial covers the workhorse modeling functions: `lm()` for linear regression, `glm()` for generalized linear models, and `lme4` for mixed-effects models. The `broom` package keeps output tidy and pipeable.

---

## 1. Linear Regression with `lm()`

```r
data(mtcars)

# Fit a model
model <- lm(mpg ~ wt + hp + cyl, data = mtcars)

# Full statistical summary
summary(model)

# Key output:
# Coefficients, Std. Error, t value, Pr(>|t|)
# R-squared, Adjusted R-squared
# F-statistic and p-value
```

### Extracting results with broom

```r
library(broom)

tidy(model)       # coefficients as a data frame
glance(model)     # model-level stats (R², AIC, BIC…)
augment(model)    # fitted values, residuals, leverage
```

---

## 2. Model Diagnostics

```r
# Four diagnostic plots in one call
par(mfrow = c(2, 2))
plot(model)

# Test for heteroskedasticity (Breusch-Pagan)
library(lmtest)
bptest(model)

# Variance Inflation Factor (multicollinearity)
library(car)
vif(model)
```

---

## 3. Logistic Regression with `glm()`

```r
# Binary outcome (0/1)
logit <- glm(am ~ wt + hp,
             data   = mtcars,
             family = binomial(link = "logit"))

summary(logit)

# Odds ratios
exp(coef(logit))
exp(confint(logit))

# Predicted probabilities
predict(logit, type = "response")
```

---

## 4. ANOVA

```r
# One-way ANOVA
aov_model <- aov(mpg ~ factor(cyl), data = mtcars)
summary(aov_model)

# Post-hoc pairwise comparisons
TukeyHSD(aov_model)
```

---

## 5. Mixed-Effects Models with lme4

```r
library(lme4)
library(lmerTest)  # adds p-values to lmer output

# Random intercept by subject
data("sleepstudy")
m <- lmer(Reaction ~ Days + (1 | Subject), data = sleepstudy)
summary(m)

# Random slope too
m2 <- lmer(Reaction ~ Days + (Days | Subject), data = sleepstudy)
anova(m, m2)   # likelihood ratio test
```

---

## 6. Model Comparison

```r
m1 <- lm(mpg ~ wt, data = mtcars)
m2 <- lm(mpg ~ wt + hp, data = mtcars)
m3 <- lm(mpg ~ wt + hp + cyl, data = mtcars)

AIC(m1, m2, m3)
BIC(m1, m2, m3)
anova(m1, m2, m3)   # F-tests for nested models
```

**Next step:** For temporal data see **Time Series Analysis with R**.
