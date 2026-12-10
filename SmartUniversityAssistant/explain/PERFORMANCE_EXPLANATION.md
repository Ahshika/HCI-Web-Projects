# Performance Explanation — Smart University Assistant

## Summary

Three local text files (about 60 KB), no images, no network requests. The app opens instantly and works offline.

## Cost of operations

| Operation | Work done |
|---|---|
| `refreshAll()` after a change | Redraws subjects, the weekly grid, two tables and the dashboard: a few loops over small arrays |
| `getSubjectName(id)` | A loop over subjects; called once per drawn item. For *n* subjects and *m* items this is *n × m* steps — e.g. 10 × 50 = 500 steps, still instant |
| `renderSchedule()` | For each of the 7 days, filters and sorts that day's lectures |
| `sortByDate()` | Sorts a **copy**; small lists |
| Saving | `JSON.stringify` of five small lists |

A student typically has under 10 subjects and under 100 items, so every action finishes in a few milliseconds.

## Why the simple "redraw everything" approach is acceptable

It is slower in theory than updating only the changed element, but it removes a whole class of bugs (forgetting to update a counter or a dropdown). With this data size the difference cannot be noticed.

## Measurements

No formal profiling was done; the conclusions above come from the code structure and the small data size. No delays were noticed during testing.

## Possible improvement (not needed now)

For very large data, `getSubjectName` could use an object that maps ids to names, built once per redraw, instead of a loop for every item.
