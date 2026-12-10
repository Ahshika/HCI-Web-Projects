# Performance Explanation — Budget Buddy

## Summary

Three local files (about 45 KB), no network, no chart library. Every action recalculates totals from the expense list and redraws the page; with a month of expenses (tens to a few hundred) this is instant.

## Work per refresh

| Function | Work |
|---|---|
| `getTotalExpenses()` | One pass over expenses |
| `renderCategoryBars()` | For each of 6 categories, one pass over expenses (6 × n) |
| `getSortedExpenses()` | Copy + sort (n log n) |
| `renderExpenseList()` | One pass, one row per visible expense |

For 300 expenses this is a few thousand simple operations — well under a millisecond.

## Why no chart library

A chart library would add tens or hundreds of kilobytes and was not allowed by the assignment. The category chart is made of `<div>`s whose widths are percentages; the browser draws them instantly, and `transition: width 0.5s` animates the change cheaply.

## Measurements

No formal profiling; no delays observed in testing.
