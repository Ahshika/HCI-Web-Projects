# `index.html` — Detailed Explanation (Habit Tracker)

## Head

`lang="en"`, UTF-8, `viewport` meta, title, stylesheet link.

## Header

🌱 "Habit Tracker" with `p#today-date` (filled by JavaScript) and `<nav aria-label="Page sections">` with anchor links: Dashboard (`#dashboard`), Today (`#habits`), Add Habit (`#add-habit`).

## Dashboard (`section#dashboard`)

| Element | Purpose |
|---|---|
| `h1` "Today's Progress" | Section title |
| `.stats` — four `.stat-card` | `#stat-total`, `#stat-done`, `#stat-left`, `#stat-streak` with icons and labels |
| `.progress-card` | "Daily progress", `#daily-percent`, `#daily-bar` (`role="progressbar"`, `aria-label="Habits completed today"`, `aria-valuemin/max/now`) containing `#daily-fill`, and `p#motivation` (`aria-live="polite"`, so new messages are announced) |

## Two columns

### Add a New Habit (`section#add-habit`)

`form#habit-form novalidate`:
- `input#habit-name` (max 40, placeholder "e.g. Drink 8 glasses of water", error `#habit-name-error` via `aria-describedby`).
- `.suggestions` — "Ideas:" and four `button.chip type="button"` with `data-name` and `data-category` (type `button` so they do not submit the form).
- `<fieldset>` with `<legend>Category *</legend>`, `#category-options` (radio cards created by JS) and `#category-error`.
- `select#habit-frequency` (options created by JS).
- Submit button "Add Habit".

### Weekly Progress

Title, `#weekly-percent`, a hint ("Completion of scheduled habits in the last 7 days.") and `#week-chart` (7 columns created by JS).

## Today's Habits (`section#habits`)

- `h2` "Today's Habits".
- `#celebration.hidden` with `role="status"` — "🎉 Amazing! You completed all of today's habits. Keep it up!"; shown by JS when everything is done, and announced by screen readers.
- `#habit-list.habit-grid` — habit cards created by JS.

## Toast

`<div id="toast" role="status" aria-live="polite">`.

## Accessibility summary

Labels and a fieldset/legend for the form; live regions for the motivation, celebration and toast; progress bar with ARIA values; chart columns and dots get spoken descriptions from JavaScript; all controls are native buttons, inputs and selects.
