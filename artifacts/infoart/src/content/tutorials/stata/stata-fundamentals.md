---
title: Stata Fundamentals: Data & Commands
level: Beginner
duration: 45 min
---

## What you'll learn

Navigate the Stata interface, load datasets, understand variable types, run descriptive statistics, and execute your first do-file — the reproducible script format every Stata user needs.

---

## 1. The Stata Interface

| Window | Purpose |
|---|---|
| **Command** | Type and run individual commands |
| **Results** | See output from every command |
| **Variables** | List of all variables in the active dataset |
| **Properties** | Details for the selected variable |
| **Do-file Editor** | Write, save, and run `.do` scripts |
| **Data Editor** | Spreadsheet view of the data |

> **Best practice:** Always work in a do-file, not just the command window. This makes your work reproducible.

---

## 2. Your First Do-File

Create a new do-file (`Ctrl+9` or `Cmd+9`), add these lines, and run with `Ctrl+D`:

```stata
* This is a comment — Stata ignores lines starting with *
// This is also a comment (double-slash style)

* Set working directory
cd "C:/Users/Jon/Documents/data"     // Windows
* cd "/Users/Jon/Documents/data"     // macOS/Linux

* Open Stata's built-in auto dataset
sysuse auto, clear

* Always describe the data first
describe
```

---

## 3. Loading and Saving Data

```stata
* Open a Stata (.dta) file
use "mydata.dta", clear

* Open a CSV
import delimited "mydata.csv", clear

* Open an Excel file
import excel "mydata.xlsx", sheet("Sheet1") firstrow clear

* Save as Stata format
save "mydata_clean.dta", replace

* Export to CSV
export delimited "mydata_clean.csv", replace
```

---

## 4. Describing Your Data

```stata
sysuse auto, clear

* Overview — variable names, types, labels
describe

* Detailed variable-by-variable breakdown
codebook make price mpg

* Descriptive statistics
summarize price mpg weight length

* Detailed (includes percentiles)
summarize price, detail

* Frequency table for a categorical variable
tabulate foreign

* Two-way cross-tabulation
tabulate foreign rep78

* List the first 10 rows
list make price mpg in 1/10
```

---

## 5. Variable Types

| Type | Stata keyword | Notes |
|---|---|---|
| Byte / Int / Long | `byte`, `int`, `long` | Integer numeric |
| Float / Double | `float`, `double` | Decimal numeric |
| String | `str#` | Text, up to 2045 chars |
| Date/time | stored as numeric | Displayed with `%td` format |

```stata
* Check types
describe price mpg make

* Convert string to numeric
destring price_str, replace

* Convert numeric to string
tostring mpg, replace
```

---

## 6. Variable and Value Labels

Labels are what make Stata output readable.

```stata
* Label a variable
label variable foreign "Car Origin (0=Domestic, 1=Foreign)"

* Create a value label set
label define origin_lbl 0 "Domestic" 1 "Foreign"

* Attach it to the variable
label values foreign origin_lbl

* Check the result
tabulate foreign
```

---

## 7. Missing Values

Stata stores missing as `.` (numeric) or `""` (string). Stata's missing value is treated as positive infinity in comparisons — a common source of bugs.

```stata
* Count missing values in each variable
misstable summarize

* Never write: if age > 0   — this includes missing!
* Always write:
count if rep78 == .
list make rep78 if rep78 == .

* Drop observations with any missing (use carefully)
drop if missing(rep78)
```

---

## 8. Basic Log File

Always create a log so you have a record of your output:

```stata
log using "analysis_log.txt", text replace

* ... your analysis here ...

log close
```

---

## Summary

| Task | Command |
|---|---|
| Open built-in dataset | `sysuse auto, clear` |
| Open CSV | `import delimited "file.csv", clear` |
| Describe structure | `describe` |
| Descriptive stats | `summarize varname, detail` |
| Frequency table | `tabulate varname` |
| List rows | `list varname in 1/10` |
| Label variable | `label variable x "description"` |

**Next step:** Head to **Data Cleaning & Management** to learn merge, reshape, and `generate`.
