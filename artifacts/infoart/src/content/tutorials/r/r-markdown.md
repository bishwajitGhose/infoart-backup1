---
title: R Markdown & Reproducible Reports
level: Intermediate
duration: 60 min
---

## What is R Markdown?

R Markdown (`.Rmd`) files interleave prose, code, and output in a single document. One click renders them to HTML, PDF (via LaTeX), or Word — no copy-pasting required.

---

## 1. Document Structure

````markdown
---
title: "My Analysis"
author: "Jon Neo"
date: "`r Sys.Date()`"
output: html_document
---

## Introduction

This report analyses the `mtcars` dataset.

```{r setup, include=FALSE}
knitr::opts_chunk$set(echo = TRUE, warning = FALSE, message = FALSE)
library(ggplot2)
library(dplyr)
```

## Results

```{r plot, fig.width=7, fig.height=4}
ggplot(mtcars, aes(x = wt, y = mpg, colour = factor(cyl))) +
  geom_point(size = 3) +
  theme_minimal() +
  labs(title = "Weight vs MPG", colour = "Cylinders")
```
````

---

## 2. YAML Header Options

```yaml
---
title: "Quarterly Report"
author: "Jon Neo"
date: "`r Sys.Date()`"
output:
  html_document:
    toc: true
    toc_float: true
    theme: flatly
    code_folding: hide
  pdf_document:
    latex_engine: xelatex
params:
  region: "North America"
---
```

---

## 3. Chunk Options

| Option | Default | Effect |
|---|---|---|
| `echo` | TRUE | Show source code |
| `eval` | TRUE | Run the code |
| `include` | TRUE | Include output |
| `message` | TRUE | Show messages |
| `warning` | TRUE | Show warnings |
| `fig.width` | 7 | Figure width (inches) |
| `fig.height` | 5 | Figure height (inches) |
| `cache` | FALSE | Cache chunk results |

---

## 4. Inline Code and Parameters

```r
# In prose, wrap in backticks with r:
# The mean MPG is `r round(mean(mtcars$mpg), 1)`.

# Parameterised reports — set in YAML, access in code:
params$region
```

Render a parameterised report:

```r
rmarkdown::render(
  "report.Rmd",
  params = list(region = "Europe"),
  output_file = "report_europe.html"
)
```

---

## 5. Rendering

```r
# In R
rmarkdown::render("analysis.Rmd")

# In terminal
Rscript -e "rmarkdown::render('analysis.Rmd')"
```

Or click the **Knit** button in RStudio.

---

## Summary

R Markdown ties together analysis, narrative, and output into one reproducible file. When your data or code changes, re-knit — your report updates automatically.
