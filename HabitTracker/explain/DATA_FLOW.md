# Data Flow — Habit Tracker

## Stored

One LocalStorage key, `habits`, containing the array of habits (each with its `completions` dates).

## Flow

```
form ─addHabit()─▶ habits.push(habit) ─▶ saveHabits() ─▶ localStorage["habits"]
"Mark as done" ─toggleToday()─▶ habit.completions (+/- today) ─▶ saveHabits()
habits + today's date ─▶ calculations ─▶ page
```

## Calculations from the stored data

| Output | Input | Function |
|---|---|---|
| Scheduled today? | `frequency.days`, today's weekday, `createdOn` | `isScheduled` |
| Done today? | `completions` | `isDone` |
| Completed / remaining today | all habits | `renderDashboard` |
| Daily % | done ÷ scheduled today | `renderDashboard` |
| Best current streak | max of `getStreak` over habits | `renderDashboard` |
| Chart bar per day | done ÷ scheduled that day | `renderWeekChart` |
| Weekly % | sum done ÷ sum scheduled (today: done only) | `renderWeekChart` |
| Dots | each of the last 7 days | `createWeekDots` |

## Date handling

| Need | Solution |
|---|---|
| A date as text | `toDateString(date)` → `"YYYY-MM-DD"` from the **local** date |
| The date n days ago | `daysAgo(n)` — `setDate(getDate() - n)`; JavaScript automatically moves to the previous month/year when needed |
| Weekday of a stored date | `getDayOfWeek("2026-11-28")` → 6 (Saturday), building the `Date` from its parts to avoid time-zone shifts |
| Before/after comparisons | Text comparison of `"YYYY-MM-DD"` (`date < habit.createdOn`) |
