# Performance Explanation — Habit Tracker

## Summary

Three local files (about 50 KB), no network, no chart library. Each action recalculates streaks and statistics from the completion dates; for a personal habit list this is instant.

## Cost of the calculations

| Function | Work |
|---|---|
| `isDone(habit, date)` | `indexOf` in the habit's completions (grows by at most one per day) |
| `getStreak(habit)` | Walks back day by day until the streak ends — usually a few days, at most 366 |
| `renderWeekChart()` | 7 days × all habits |
| `createWeekDots()` | 7 days per habit |
| `renderDashboard()` | One streak per habit |

With 10 habits and a long streak, a refresh does a few thousand simple steps — far below a millisecond.

## Possible optimization (not needed)

For years of history, `completions` could be stored as an object keyed by date for instant lookups, and streaks could be cached. With realistic data this would add complexity without a visible benefit.

## Animations

The card "pop" (`transform`), progress bar and chart heights (`transition`) are cheap for the browser and are disabled for users who prefer reduced motion.

## Measurements

No formal profiling; no delays observed in testing.
