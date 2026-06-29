---
title: Getting Started with R and RStudio
level: Beginner
duration: 45 min
---

## What you'll learn

By the end of this tutorial you will be able to install R and RStudio, navigate the IDE, write and run your first scripts, and work comfortably with vectors and data frames — the two most fundamental data structures in R.

---

## 1. Installing R and RStudio

R is the language; RStudio is the IDE that makes working with R far more pleasant.

**Step 1 — Install R**

Download the latest version from [CRAN](https://cran.r-project.org/). Choose the installer for your operating system (Windows, macOS, or Linux) and follow the defaults.

**Step 2 — Install RStudio Desktop**

Download the free Desktop edition from [posit.co/download/rstudio-desktop](https://posit.co/download/rstudio-desktop/). RStudio requires R to already be installed.

> **Tip:** Always keep R and RStudio updated. Many packages require a recent R version.

---

## 2. The RStudio Interface

When you open RStudio for the first time you will see four panes:

| Pane | Purpose |
|---|---|
| **Source** (top-left) | Write and save R scripts (`.R` files) |
| **Console** (bottom-left) | Execute commands interactively |
| **Environment / History** (top-right) | See objects in memory and past commands |
| **Files / Plots / Help** (bottom-right) | Browse files, view plots, read documentation |

You can resize panes by dragging the dividers. Most of your work will be in the **Source** pane — write there, then run lines with `Ctrl+Enter` (Windows/Linux) or `Cmd+Enter` (macOS).

---

## 3. Your First R Commands

Open the console and type these line by line:

```r
# Arithmetic
2 + 3
10 / 4
2 ^ 8      # exponentiation

# Assign a value to a variable
x <- 42    # '<-' is the standard assignment operator
x          # print x

# Character strings
name <- "Jon"
paste("Hello,", name)

# Logical values
is_sunny <- TRUE
!is_sunny  # negation → FALSE
```

### Getting help

```r
?mean        # open help page for the mean() function
help(paste)  # same thing, longer form
```

---

## 4. Vectors

A vector is an ordered collection of values of the **same type**. Almost all R operations work on vectors directly — no loops required.

```r
# Create vectors with c() — 'combine'
ages   <- c(25, 31, 28, 45, 22)
cities <- c("Toronto", "Vancouver", "Montreal")

# Basic operations apply element-wise
ages * 2
ages - mean(ages)   # centre around zero

# Access elements by index (1-based!)
ages[1]       # → 25
ages[c(1, 3)] # → 25 28
ages[-2]      # → all except element 2

# Useful functions
length(ages)
sum(ages)
mean(ages)
sd(ages)
range(ages)
sort(ages)
```

### Named vectors

```r
scores <- c(math = 88, english = 74, science = 92)
scores["math"]     # → 88
names(scores)      # → "math" "english" "science"
```

### Logical subsetting

```r
ages > 30          # → FALSE TRUE FALSE TRUE FALSE
ages[ages > 30]    # → 31 45   (filter)
```

---

## 5. Data Frames

A data frame is a table — each column is a vector of the same length. It is R's equivalent of a spreadsheet or SQL table.

```r
# Build one from scratch
df <- data.frame(
  name  = c("Alice", "Bob", "Carol", "David"),
  age   = c(28, 35, 22, 41),
  score = c(91, 78, 85, 63)
)

df                 # print the whole table
nrow(df)           # number of rows
ncol(df)           # number of columns
str(df)            # structure — types and first values
summary(df)        # descriptive statistics for each column
```

### Accessing columns and rows

```r
df$name            # column by name → character vector
df[, "score"]      # same, bracket syntax
df[1, ]            # first row
df[df$age > 30, ]  # filter rows where age > 30
```

### Reading a CSV file

```r
# Most real data comes from files
my_data <- read.csv("path/to/data.csv")

# Or from the web
url <- "https://raw.githubusercontent.com/datasets/iris/master/data/iris.csv"
iris_raw <- read.csv(url)
head(iris_raw)       # first 6 rows
```

---

## 6. Basic Plotting

R's built-in `plot()` function covers quick exploratory charts.

```r
# Scatter plot
plot(df$age, df$score,
     main = "Age vs Score",
     xlab = "Age", ylab = "Score",
     pch  = 16, col = "steelblue")

# Histogram
hist(df$score,
     breaks = 5,
     main   = "Score Distribution",
     xlab   = "Score",
     col    = "skyblue",
     border = "white")

# Bar chart
barplot(df$score,
        names.arg = df$name,
        main      = "Scores by Person",
        col       = "coral")
```

> For publication-quality graphics, see the **Data Visualization with ggplot2** tutorial.

---

## 7. Installing and Loading Packages

R's power comes from thousands of community packages on CRAN.

```r
# Install once (you only need to do this once per machine)
install.packages("dplyr")
install.packages(c("ggplot2", "tidyr"))   # multiple at once

# Load every session you need it
library(dplyr)
library(ggplot2)
```

---

## Summary

| Concept | Key syntax |
|---|---|
| Assignment | `x <- value` |
| Vector creation | `c(1, 2, 3)` |
| Data frame creation | `data.frame(col = values)` |
| Column access | `df$col` or `df[, "col"]` |
| Row filtering | `df[condition, ]` |
| Load package | `library(pkg)` |

**Next step:** Head to the **Data Wrangling with the Tidyverse** tutorial to learn how to clean, reshape, and summarize data with `dplyr` and `tidyr`.
