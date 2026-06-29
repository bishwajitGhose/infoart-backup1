---
title: Time Series Analysis with R
level: Advanced
duration: 90 min
---

## Overview

R has a rich ecosystem for time series: base `ts` objects, the `forecast` package (ARIMA, ETS), and the modern `tsibble` / `fable` framework. This tutorial covers both classical and tidy approaches.

---

## 1. The `ts` Object

```r
# Monthly airline passengers 1949–1960
data(AirPassengers)
class(AirPassengers)  # "ts"

plot(AirPassengers)
frequency(AirPassengers)  # 12 = monthly
start(AirPassengers)      # 1949 Jan
```

---

## 2. Decomposition

```r
# Multiplicative STL decomposition
decomp <- decompose(AirPassengers, type = "multiplicative")
plot(decomp)

# Modern approach
library(forecast)
mstl(AirPassengers) %>% autoplot()
```

---

## 3. ACF and PACF

```r
# Autocorrelation → MA order
acf(AirPassengers)

# Partial autocorrelation → AR order
pacf(AirPassengers)

# On differenced series
acf(diff(log(AirPassengers)))
```

---

## 4. ARIMA Modelling

```r
library(forecast)

# Auto-select ARIMA order
model <- auto.arima(AirPassengers)
summary(model)

# Forecast 24 months ahead
fc <- forecast(model, h = 24)
autoplot(fc) +
  labs(title = "Airline Passengers Forecast", y = "Passengers (thousands)")

# Residual diagnostics
checkresiduals(model)
```

---

## 5. The tsibble / fable Framework

```r
library(tsibble)
library(fable)
library(feasts)

aus_economy <- global_economy %>%
  filter(Country == "Australia")

# Fit ETS and ARIMA, compare
fit <- aus_economy %>%
  model(
    ets   = ETS(GDP),
    arima = ARIMA(GDP)
  )

glance(fit)        # model stats
fit %>% forecast(h = "5 years") %>% autoplot(aus_economy)
```

---

## 6. Seasonal Adjustment and STL

```r
us_retail <- us_employment %>%
  filter(Title == "Retail Trade") %>%
  select(Month, Employed)

# STL decomposition + ETS on seasonally adjusted
us_retail %>%
  model(stlf = decomposition_model(
    STL(Employed ~ season(window = 7), robust = TRUE),
    ETS(season_adjust ~ season("N"))
  )) %>%
  forecast(h = 24) %>%
  autoplot(us_retail)
```

**Next step:** Package your analysis in a shareable document with **R Markdown & Reproducible Reports**.
