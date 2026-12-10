# Architecture — Life Organizer

## Style: a single-page application with "state → render"

The whole app is one HTML page. The three "pages" (Dashboard, Tasks, Goals) are `<section>` elements; only the one with the CSS class `active` is visible. Nothing is loaded from a server.

The JavaScript follows one simple rule that keeps it easy to understand:

> **The arrays are the truth. The screen is redrawn from the arrays.**

```
user action ──▶ change the array (tasks / goals) ──▶ saveData() ──▶ render functions redraw the page
```

For example, when a task is completed, `toggleTask` changes `completed` in the array, saves, and calls `renderTasks()` and `updateDashboard()`. The functions never try to "patch" a single number on the screen; they rebuild the affected part from the data. This avoids the screen and the data ever disagreeing.

## Layers inside `script.js`

| Layer | Functions | Knows about |
|---|---|---|
| Storage | `loadData`, `saveData` | LocalStorage only |
| Helpers | `createId`, `getTodayString`, `formatDate`, `showMessage`, `showError`, `clearError`, `createBadge` | Nothing about tasks or goals |
| Logic (change data) | `addTask`, `toggleTask`, `deleteTask`, `addGoal`, `toggleGoal`, `deleteGoal`, `matchesFilter` | The arrays |
| Rendering (draw data) | `updateDashboard`, `showTodayTasks`, `renderTasks`, `createTaskCard`, `renderGoals`, `showWelcome` | The arrays and the HTML |
| Navigation | `showSection` | The HTML sections and sidebar buttons |

## Global state

| Variable | Type | Meaning |
|---|---|---|
| `tasks` | Array of task objects | All tasks |
| `goals` | Array of goal objects | All goals |
| `currentFilter` | String: `"all"`, `"pending"`, `"completed"`, `"high"` | Which tasks are shown on the Tasks page |
| `toastTimer` | Timer id | So a new message can cancel the timer of the previous one |
| `lastId` | Number | Last id given out, to keep ids unique |

Global variables are acceptable here because the app is small and the course asked for basic JavaScript (no modules or classes). They are declared once at the top, so they are easy to find.

## Data model

```js
// A task
{ id: 1795864529587, title: "Study HCI", description: "", category: "University",
  priority: "High", dueDate: "2026-11-28", completed: false }

// A goal
{ id: 1795864529590, title: "Read 10 books", completed: false }
```

## Why this design

- **Separation of concerns:** HTML = structure, CSS = look, JS = behavior; inside JS, helpers do not know about tasks, and render functions do not save.
- **KISS / YAGNI:** no classes, modules or frameworks, because a beginner must be able to follow every line.
- **One source of truth:** the arrays, so the screen is always consistent after any action.

See [DIAGRAMS/DIAGRAMS.md](DIAGRAMS/DIAGRAMS.md) for pictures of this architecture.
