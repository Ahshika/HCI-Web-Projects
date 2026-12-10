# Data Flow — Life Organizer

## Where data lives

| Place | What is there | Lifetime |
|---|---|---|
| Form fields | What the user is typing | Until the form is submitted or reset |
| `tasks`, `goals` arrays (JavaScript memory) | The working data | Until the page is closed |
| LocalStorage keys `"tasks"`, `"goals"` | The same arrays as JSON text | Permanently in this browser, until cleared |
| The page (DOM) | Cards, numbers, progress bar | Rebuilt from the arrays after every change |

## Flow of a new task

```
Form inputs ──read & trim──▶ addTask() ──validate──▶ task object
                                                     │
                                         tasks.push(task)
                                                     │
                     saveData(): JSON.stringify(tasks) ──▶ localStorage["tasks"]
                                                     │
              renderTasks() + updateDashboard(): tasks ──▶ HTML cards, numbers, progress bar
```

## Data transformations

| Step | From | To | Done by |
|---|---|---|---|
| Reading input | `"  Study HCI  "` | `"Study HCI"` | `.value.trim()` |
| Saving | Array of objects | Text `'[{"id":…}]'` | `JSON.stringify` |
| Loading | Text | Array of objects | `JSON.parse` (inside `try/catch`) |
| Date for comparison | `Date` object | `"2026-11-28"` | `getTodayString()` |
| Date for display | `"2026-11-28"` | `"Nov 28, 2026"` | `formatDate()` |
| Statistics | `tasks` array | total, completed, pending, percentage | loop in `updateDashboard()` |
| Filtering | `tasks` array | only matching tasks | `matchesFilter()` inside `renderTasks()` |

## Why dates are stored as `"YYYY-MM-DD"` text

- It is exactly what `<input type="date">` gives and accepts.
- Text in this format can be compared directly: `"2026-11-27" < "2026-11-28"` is `true`, so checking "date in the past" needs no date arithmetic.
- It avoids time-zone problems: `getTodayString()` builds the text from the *local* date, not from `toISOString()` (which uses UTC and can be one day off).

## Output to the user

All user-entered text (titles, descriptions) is put on the page with `textContent`, never `innerHTML`, so it is shown as plain text. See [SECURITY_IMPLEMENTATION.md](SECURITY_IMPLEMENTATION.md).
