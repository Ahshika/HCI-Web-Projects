# Architecture — Habit Tracker

## The habit model: store completions, calculate everything else

```js
{
  id: 1795866535001,
  name: "Morning run",
  category: "Fitness",
  frequency: "daily",           // "daily" | "weekdays" | "weekend"
  createdOn: "2026-11-21",
  completions: ["2026-11-25", "2026-11-26", "2026-11-28"]   // days marked done
}
```

The only "history" stored is the list of dates on which the habit was done. Everything else is **calculated** from it and today's date:

| Shown value | Calculated by |
|---|---|
| Is it scheduled on a day? | `isScheduled(habit, date)` — day of week in the frequency's `days`, and not before `createdOn` |
| Is it done on a day? | `isDone(habit, date)` — date is in `completions` |
| Streak | `getStreak(habit)` — walk back day by day |
| Dots of the last 7 days | `createWeekDots` |
| Today's counts, daily %, weekly % and chart | `renderDashboard`, `renderWeekChart` |

Storing only facts (dates done) and calculating the rest means streaks and percentages are always correct, even after many days or after undoing.

## Frequencies as data

```js
const frequencies = [
  { key: "daily",    label: "Every day",            days: [0, 1, 2, 3, 4, 5, 6] },
  { key: "weekdays", label: "Weekdays (Sun – Thu)", days: [0, 1, 2, 3, 4] },
  { key: "weekend",  label: "Weekend (Fri – Sat)",  days: [5, 6] }
];
```

A frequency is just the list of weekdays (0 = Sunday) the habit is scheduled. The week follows the Egyptian work week (Sunday–Thursday, weekend Friday–Saturday). A new frequency (e.g. "Mon, Wed, Fri") is one new line.

## The streak algorithm

```
streak = 0
for n = 0 (today), 1 (yesterday), … up to 365:
    date = n days ago
    if date is before the habit was created → stop
    if the habit is not scheduled that day  → skip (rest days do not break the streak)
    if it was done                          → streak + 1
    else if n is 0 (today)                  → skip (today is not over yet)
    else                                    → stop (a missed scheduled day ends the streak)
```

## Weekly percentage rule

Completed ÷ scheduled over the last 7 days. **Today counts only for habits already done**, because the day is not over; otherwise the percentage would drop every morning, which would be discouraging and inaccurate.

## Rendering

After every change `refreshAll()` → `renderDashboard()` (stats, bar, message, celebration, chart) and `renderHabits()` (cards). Since cards are rebuilt, `toggleToday` puts the keyboard focus back on the same habit's button afterwards.

## Layers

| Layer | Functions |
|---|---|
| Storage | `loadHabits`, `saveHabits` |
| Date helpers | `toDateString`, `getTodayString`, `daysAgo`, `getDayOfWeek` |
| Domain logic | `isScheduled`, `isDone`, `getStreak`, `toggleToday`, `deleteHabit`, `addHabit` |
| Lookups | `getCategory`, `getFrequency`, `findHabit` |
| Rendering | `renderDashboard`, `renderWeekChart`, `renderHabits`, `createHabitCard`, `createWeekDots`, `createCategoryOptions`, `createFrequencyOptions` |
| UI helpers | `createElement`, `showMessage`, `getSelectedCategory`, `selectCategory` |
