---
title: Data Cleaning & Management
level: Beginner
duration: 60 min
---

## Overview

Real data is messy. This tutorial covers the essential operations for getting a dataset into analysis-ready shape: generating new variables, handling missing values, merging tables, and reshaping between wide and long formats.

---

## 1. Generate and Replace

```stata
sysuse auto, clear

* Create a new variable
generate price_thousands = price / 1000

* Conditional creation
generate expensive = (price > 10000)

* Using recode for cleaner dummy creation
generate size = .
replace size = 1 if weight < 2500
replace size = 2 if weight >= 2500 & weight < 3500
replace size = 3 if weight >= 3500 & weight != .

label define size_lbl 1 "Small" 2 "Medium" 3 "Large"
label values size size_lbl
```

---

## 2. String Operations

```stata
* Extract part of a string
generate brand = word(make, 1)   // first word

* Change case
generate make_upper = upper(make)

* Search for a pattern
generate is_buick = regexm(make, "Buick")

* Remove leading/trailing spaces
replace make = strtrim(make)
```

---

## 3. Merging Datasets

Merge requires a **key variable** that uniquely identifies observations in at least one dataset.

```stata
* 1:1 merge — one row per key in both datasets
use "base.dta", clear
merge 1:1 id using "supplement.dta"

* Many-to-one — multiple rows in master, one in using
use "transactions.dta", clear
merge m:1 customer_id using "customers.dta"

* Check the merge result
tabulate _merge
// 1 = master only, 2 = using only, 3 = matched

* Keep only matched
keep if _merge == 3
drop _merge

* Append (stack rows)
use "data_2022.dta", clear
append using "data_2023.dta"
```

---

## 4. Reshape: Wide ↔ Long

```stata
* Wide format: one row per person, columns for each year
* person  income2020  income2021  income2022
*   1       45000       48000       52000
use "wide_data.dta", clear

reshape long income, i(person) j(year)
* Result: long format — one row per person-year

* Back to wide
reshape wide income, i(person) j(year)
```

---

## 5. Duplicates

```stata
* Check for duplicates
duplicates report id

* List duplicate rows
duplicates list id

* Tag duplicates (1 = duplicate)
duplicates tag id, generate(dup_flag)

* Keep only first occurrence
duplicates drop id, force
```

---

## 6. Ordering and Sorting

```stata
* Sort by one or more variables
sort price
gsort -price          // descending

* Move variables to front
order id name, first

* Rename
rename old_name new_name
rename (var1 var2) (new1 new2)

* Drop variables/observations
drop if foreign == 0
drop weight length    // drop variables
keep make price mpg   // keep only these variables
```

---

## 7. Documenting Your Workflow

A clean do-file structure:

```stata
* ==================================================
* PROJECT: Auto Dataset Analysis
* AUTHOR:  Jon Neo
* DATE:    2024-01-15
* PURPOSE: Data cleaning and variable construction
* ==================================================

clear all
set more off
log using "logs/cleaning.txt", text replace

* 1. Load raw data
import delimited "data/raw/auto_raw.csv", clear

* 2. Rename variables
rename car_name make

* 3. Generate new variables
generate price_k = price / 1000

* 4. Save clean data
save "data/clean/auto_clean.dta", replace
log close
```

**Next step:** With clean data ready, see **Linear Regression & Diagnostics** to start modelling.
