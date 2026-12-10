# `script.js` — Detailed Explanation (Habit Tracker)

Runs at the end of `<body>`. Defines categories and frequencies, loads the habits, attaches listeners, builds the form choices and draws the page. Plain JavaScript only.

Each function lists purpose/reason, callers, parameters, return value, side effects, edge cases, dependencies, and steps.

---

## Part 1 — Settings

```js
const categories = [ { name: "Health", icon: "❤️", color: "#be123c", light: "#ffe4e6" }, … ];
const frequencies = [
  { key: "daily",    label: "Every day",            days: [0, 1, 2, 3, 4, 5, 6] },
  { key: "weekdays", label: "Weekdays (Sun – Thu)", days: [0, 1, 2, 3, 4] },
  { key: "weekend",  label: "Weekend (Fri – Sat)",  days: [5, 6] }
];
const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
```
`days` and `dayNames` use JavaScript's weekday numbers (`getDay()`: 0 = Sunday).

## Part 2 — Data

`let habits = loadHabits();` — each habit: `{ id, name, category, frequency, createdOn, completions }`.

---

## Part 3 — Storage

### `loadHabits()` → Array
Parsed `"habits"` or `[]` (missing or damaged, `try/catch`).

### `saveHabits()`
Writes the array with `JSON.stringify`. Called after every change.

---

## Part 4 — Date helpers

### `toDateString(date)` → `"YYYY-MM-DD"`
Builds the text from the **local** year, month (+1, padded) and day (padded). Used by the two helpers below.

### `getTodayString()`
`toDateString(new Date())`.

### `daysAgo(n)` → `"YYYY-MM-DD"`
| | |
|---|---|
| Purpose | The date `n` days before today (`daysAgo(1)` = yesterday) |
| Steps | `date = new Date()`; `date.setDate(date.getDate() - n)`; return `toDateString(date)` |
| Edge case | Going back past the 1st of a month or 1 January: `setDate` with 0 or a negative number automatically moves to the previous month/year |

### `getDayOfWeek(dateString)` → 0–6
Splits the text and builds `new Date(year, month - 1, day)` (local time, no time-zone shift), then `getDay()`.

---

## Part 5 — Habit helpers

### `createId()` (+ `lastId`)
Unique id from `Date.now()`, +1 when repeated.

### `getCategory(name)` / `getFrequency(key)`
Return the matching object; fallbacks: the last category ("Other") and the first frequency ("Every day"), so a damaged value never breaks the page.

### `findHabit(id)` → habit or `null`

### `isScheduled(habit, dateString)` → Boolean
| | |
|---|---|
| Purpose | Should this habit be done on this date? |
| Steps | 1) Date before `createdOn` → `false` (the habit did not exist). 2) Get the frequency's `days`. 3) Return whether the date's weekday is in that list (loop) |
| Used by | Dashboard counts, chart, dots, streaks, the check button, `toggleToday` |

### `isDone(habit, dateString)` → Boolean
`habit.completions.indexOf(dateString) !== -1`.

### `getStreak(habit)` → Number
| | |
|---|---|
| Purpose | Count consecutive scheduled days completed |
| Rules | Rest days are skipped; today does not end the streak if not yet done; the first missed scheduled day before today ends it |
| Steps | `for (n = 0; n < 366; n++)`: `date = daysAgo(n)`; if `date < createdOn` → `break`; if not scheduled → `continue`; if done → `streak++`; else if `n === 0` → `continue`; else → `break` |
| Edge cases | Brand-new habit → 0; the 366 limit guarantees the loop ends |
| Example | Weekday habit on Saturday, done Thu and Wed, missed Tue → Sat skip, Fri skip, Thu +1, Wed +1, Tue stop → **2** |

### `createElement(tag, text, className)`
Safe element creation with `textContent`.

### `showMessage(text, type)`
Toast for 3 s. `type` is `"error"` (red), `"success"` (green) or nothing (dark). The class list is reset with `toast.className = "toast show"` before adding the type class.

---

## Part 6 — Dashboard

### `renderDashboard()`
| | |
|---|---|
| Purpose | Statistics, daily bar, motivation, celebration, chart |
| Called from | `refreshAll` |

Steps:
1. One loop over habits: count `scheduledToday` and `doneToday`; compute each habit's streak and keep the highest (`bestStreak`).
2. Write total, done, remaining (`scheduledToday - doneToday`), best streak.
3. `percent` = done ÷ scheduled today (0 when nothing is scheduled — no division by zero); bar width, text and `aria-valuenow`.
4. Motivation message, checked in this order: no habits → invite to add; nothing scheduled → "rest day"; 100 % → "🏆 Perfect day!"; ≥ 50 % → "💪 More than halfway there. N to go!"; > 0 → "🚀 Good start!"; else "🌅 A new day!".
5. Celebration banner visible only when something was scheduled and everything is done.
6. `renderWeekChart()`.

### `renderWeekChart()`
| | |
|---|---|
| Purpose | 7 bars (6 days ago → today) and the weekly percentage |

Steps:
1. `for (n = 6; n >= 0; n--)` — oldest first, so today is on the right.
2. For that date: count scheduled and done habits.
3. Add to the weekly totals; **for today, only the done habits are added to the scheduled total** (the day is not over).
4. Column: percentage text ("–" if nothing scheduled), a track with a fill whose `height` is the percentage (lighter green class `partial` when between 0 and 100), and the day name ("Today" for n = 0; the column gets class `today`).
5. Accessibility: each column has `role="img"` and an `aria-label` like "Wed: 2 of 3 habits done", because the bar itself is only visual.
6. Weekly % = total done ÷ total scheduled (0 if none).

---

## Part 7 — Habit cards

### `renderHabits()`
Clears the list; empty → "You have no habits yet. Add one using the form above, or tap one of the ideas."; otherwise one card per habit (in the order added — stable positions, so cards do not jump when checked).

### `createHabitCard(habit)` → `<article>`
| | |
|---|---|
| Classes | `habit-card`, plus `done` (green) and/or `rest-day` (faded) |
| CSS variables | `--cat-color`, `--cat-light` from the category |

Contents:
1. **Top:** category icon (decorative, `aria-hidden`), `<h3>` name, category label and frequency label, streak box ("🔥 2" and "days streak", with singular "day streak" for 1).
2. **Dots:** `createWeekDots(habit)`.
3. **Check button:**
   - not scheduled → "😌 Rest day: not scheduled today", `disabled`;
   - done → "✓ Done today (tap to undo)", class `checked`, `aria-pressed="true"`;
   - otherwise → "○ Mark as done", `aria-pressed="false"`.
   Its `aria-label` combines the habit name and state; click → `toggleToday(habit.id)`.
4. **Delete button** "🗑" with `title` and `aria-label` "Delete habit …"; click → `deleteHabit(habit.id)`.

### `createWeekDots(habit)` → `<ul>`
For each of the last 7 days, an `<li>` with a dot and a day label:

| Condition (checked in order) | Dot | Description for screen readers |
|---|---|---|
| Before `createdOn` | dotted empty | "not tracked yet" |
| Not scheduled | gray "–" | "rest day" |
| Done | green "✓" | "done" |
| Today, not done | dashed "•" | "not done yet" |
| Otherwise | red "✕" | "missed" |

The dot is `aria-hidden`; the `<li>` gets `aria-label` "Wed: done", so screen readers hear words instead of symbols.

---

## Part 8 — Actions

### `toggleToday(id)`
| | |
|---|---|
| Purpose | Mark today done, or undo it |
| Edge cases | Unknown id or not scheduled today → return |
| Side effects | Changes `completions`, saves, redraws, focus, animation, toast |

Steps:
1. If today is in `completions`: rebuild the list without today (undo); toast "… marked as not done."
2. Otherwise push today; `nowDone = true`.
3. `saveHabits()`, `refreshAll()`.
4. Find the redrawn card (`.habit-card[data-id="…"]`) and focus its check button (the old button no longer exists after the redraw).
5. If now done: add class `pop`; toast "✅ Great job! … done.", or "🔥 N days in a row!…" when the streak is ≥ 2, or "🎉 All habits done for today. Amazing!" when the celebration banner is visible (it was just updated by `refreshAll`).

### `deleteHabit(id)`
Question `Delete the habit "…"?`, plus "Your N-day streak and its history will be lost." when the streak is > 0 → `confirm` → rebuild `habits` without it → save → refresh → toast.

---

## Part 9 — Add habit form

### `createCategoryOptions()`
Five radio "cards" (label > hidden radio + visible span with icon and name), each with the category's CSS colors; `change` clears the category error.

### `createFrequencyOptions()`
One `<option value="daily">Every day</option>` per frequency.

### `getSelectedCategory()` → name or `""` / `selectCategory(name)`
Read or set the checked radio (`radio.checked = radio.value === name` — the comparison gives `true` for exactly one radio). `selectCategory` also clears the category error.

### Idea chips
Each `.chip` click: name field = `data-name`, `selectCategory(data-category)`, clear the name error, focus the name field. The user can still edit before adding.

### `addHabit()`
| | |
|---|---|
| Validation | Name empty → error; < 3 → error; same name already tracked (lower-case comparison) → "You already track this habit."; no category → error |
| On error | Red toast; focus the name if it is wrong, else the first category radio |
| On success | Push `{ id, name, category, frequency, createdOn: today, completions: [] }`; save; `form.reset()`; refresh; green toast "New habit added: … 🌱" |

---

## Part 10 — Start-up

```js
function refreshAll() { renderDashboard(); renderHabits(); }
// header date, e.g. "Saturday, November 28, 2026"
createCategoryOptions();
createFrequencyOptions();
refreshAll();
```

---

## Concepts used

| Concept | Where |
|---|---|
| Counting backwards in a loop | Chart and dots (oldest → today) |
| `continue` / `break` | Streak algorithm |
| `indexOf` for membership | `isDone` |
| Date arithmetic with `setDate` | `daysAgo` |
| Derived data instead of stored counters | Streaks, percentages |
| Restoring focus after redraw | `toggleToday` |
