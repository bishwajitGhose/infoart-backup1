---
title: Data Wrangling with the Tidyverse
level: Beginner
duration: 60 min
---

## Overview

The tidyverse is a collection of R packages designed around a consistent philosophy: data should be **tidy** (one observation per row, one variable per column), and code should read like prose. The two workhorses are **dplyr** for row/column operations and **tidyr** for reshaping.

```r
install.packages("tidyverse")  # installs all core packages
library(tidyverse)
```

---

## 1. The Pipe Operator `%>%`

The pipe sends the result of one function into the first argument of the next. This eliminates deeply nested function calls.

```r
# Without pipe — reads inside-out
result <- filter(arrange(select(df, name, age), age), age > 25)

# With pipe — reads left-to-right
result <- df %>%
  select(name, age) %>%
  filter(age > 25) %>%
  arrange(age)
```

> R 4.1+ ships with a native pipe `|>` that works without loading any package. The tidyverse `%>%` is still widely used and slightly more flexible.

---

## 2. Core dplyr Verbs

```r
library(dplyr)
data(starwars)   # built-in dataset

# select() — keep/drop columns
starwars %>% select(name, height, mass, species)
starwars %>% select(-films, -vehicles, -starships)   # drop

# filter() — keep rows matching a condition
starwars %>% filter(species == "Human", height > 170)

# mutate() — add or modify columns
starwars %>% mutate(
  bmi      = mass / (height / 100)^2,
  tall     = height > 180
)

# arrange() — sort rows
starwars %>% arrange(desc(height))

# rename() — rename columns
starwars %>% rename(character = name)

# summarise() + group_by() — aggregate
starwars %>%
  group_by(species) %>%
  summarise(
    n          = n(),
    avg_height = mean(height, na.rm = TRUE),
    avg_mass   = mean(mass,   na.rm = TRUE)
  ) %>%
  filter(n >= 3) %>%
  arrange(desc(avg_height))
```

---

## 3. Working Across Multiple Columns

```r
# across() applies the same function to many columns at once
starwars %>%
  group_by(species) %>%
  summarise(across(c(height, mass), mean, na.rm = TRUE))

# where() selects columns by type
starwars %>%
  summarise(across(where(is.numeric), ~ mean(.x, na.rm = TRUE)))
```

---

## 4. Joining Tables

```r
# Sample tables
orders    <- data.frame(id = c(1,2,3), customer_id = c(10, 10, 20), amount = c(50, 80, 30))
customers <- data.frame(id = c(10, 20, 30), name = c("Alice", "Bob", "Carol"))

# inner_join — only matched rows
orders %>% inner_join(customers, by = c("customer_id" = "id"))

# left_join — all rows from orders, NAs for unmatched customers
orders %>% left_join(customers, by = c("customer_id" = "id"))
```

---

## 5. Reshaping with tidyr

```r
library(tidyr)

# Wide to long
wide <- data.frame(
  country = c("Canada", "USA"),
  `2021`  = c(100, 200),
  `2022`  = c(110, 210),
  check.names = FALSE
)

long <- wide %>%
  pivot_longer(cols = -country, names_to = "year", values_to = "gdp")

# Long to wide
long %>%
  pivot_wider(names_from = year, values_from = gdp)

# Separate one column into multiple
data.frame(date = c("2023-01-15", "2023-06-22")) %>%
  separate(date, into = c("year", "month", "day"), sep = "-")
```

---

## 6. Handling Missing Values

```r
df <- data.frame(x = c(1, NA, 3, NA, 5), y = c("a", "b", NA, "d", "e"))

# Drop rows with any NA
df %>% drop_na()

# Drop NAs only in a specific column
df %>% drop_na(x)

# Replace NAs
df %>% replace_na(list(x = 0, y = "unknown"))

# Fill down/up
df %>% fill(x, .direction = "down")
```

---

## Summary

| Task | dplyr/tidyr function |
|---|---|
| Keep columns | `select()` |
| Filter rows | `filter()` |
| Add/transform columns | `mutate()` |
| Sort | `arrange()` |
| Aggregate | `group_by()` + `summarise()` |
| Join tables | `left_join()`, `inner_join()` |
| Long ↔ wide | `pivot_longer()`, `pivot_wider()` |
| Handle NAs | `drop_na()`, `replace_na()`, `fill()` |

**Next step:** Now that your data is clean, head to **Data Visualization with ggplot2** to make it speak.
