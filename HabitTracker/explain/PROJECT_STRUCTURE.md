# Project Structure — Habit Tracker

```
HabitTracker/
├── index.html    Header with date, dashboard (stats + daily bar), add-habit form, weekly chart, habit list, toast
├── style.css     Green theme, stat cards, progress bars, chart, category buttons, habit cards, week dots, responsive
├── script.js     Categories/frequencies, storage, date helpers, scheduling and streak logic, rendering, actions
└── explain/      This documentation
```

| File | Lines (approx.) | Responsibility |
|---|---|---|
| `index.html` | 133 | Structure; containers filled by JavaScript |
| `style.css` | 553 | Visual design, animations, responsive layout |
| `script.js` | 693 | All behavior |

## Sections inside `script.js`

1. Settings: `categories`, `frequencies`, `dayNames`
2. Data: `habits`
3. Storage: `loadHabits`, `saveHabits`
4. Dates: `toDateString`, `getTodayString`, `daysAgo`, `getDayOfWeek`
5. Habit helpers: `createId`, `getCategory`, `getFrequency`, `findHabit`, `isScheduled`, `isDone`, `getStreak`, `createElement`, `showMessage`
6. Dashboard: `renderDashboard`, `renderWeekChart`
7. Cards: `renderHabits`, `createHabitCard`, `createWeekDots`
8. Actions: `toggleToday`, `deleteHabit`
9. Form: `createCategoryOptions`, `createFrequencyOptions`, `getSelectedCategory`, `selectCategory`, idea chips, `addHabit`
10. Start-up: `refreshAll`
