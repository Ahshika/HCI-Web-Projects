# Configuration — Habit Tracker

## `script.js`

| What | Where | Value |
|---|---|---|
| Categories | `const categories` | Health ❤️, Study 📚, Fitness 💪, Personal 🌱, Other ⭐ — each with `color` and `light` |
| Frequencies | `const frequencies` | Every day; Weekdays (Sun–Thu, days 0–4); Weekend (Fri–Sat, days 5–6) |
| Day names | `const dayNames` | Sun … Sat (used in the chart and dots) |
| Streak look-back limit | `getStreak` (`n < 366`) | One year |
| Minimum habit name | `addHabit` | 3 characters |
| Toast time | `showMessage` | 3 s |
| LocalStorage key | `loadHabits` / `saveHabits` | `"habits"` |

**Adding a frequency:** add `{ key: "mwf", label: "Mon, Wed, Fri", days: [1, 3, 5] }`. It appears in the dropdown, and scheduling, dots, chart and streaks work automatically.

## `index.html`

- Idea chips: `<button class="chip" data-name="…" data-category="…">` — change or add ideas without touching JavaScript (the category must match a category name).
- `maxlength="40"` on the habit name.

## `style.css`

Colors in `:root`; breakpoints `950px` and `600px`; chart bar height (`.day-bar-track { height: 140px }`, 110 px on phones).
