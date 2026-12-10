# Project Structure — Life Organizer

```
LifeOrganizer/
├── index.html        Page structure: sidebar, 3 sections (Dashboard, Tasks, Goals), forms, toast
├── style.css         All visual design: colors, layout, cards, priority colors, responsive rules
├── script.js         All behavior: data, saving, validation, rendering, filtering, navigation
└── explain/          This documentation (not needed to run the app)
    ├── README.md
    ├── PROJECT_OVERVIEW.md … KNOWN_LIMITATIONS.md
    ├── FILE_EXPLANATIONS/
    │   ├── index.html.md
    │   ├── style.css.md
    │   └── script.js.md
    └── DIAGRAMS/
        └── DIAGRAMS.md
```

## The three source files

| File | Lines (approx.) | Responsibility | Talks to |
|---|---|---|---|
| `index.html` | 176 | Declares every element the user sees. Elements that JavaScript changes have an `id` | Loads `style.css` and `script.js` |
| `style.css` | 397 | Styles the HTML elements and the CSS classes that JavaScript adds (`active`, `completed`, `priority-high`, `show`, `invalid` …) | Used by `index.html` |
| `script.js` | 600 | Keeps the `tasks` and `goals` arrays, saves them, validates forms, and rebuilds the lists on screen | Reads/changes elements of `index.html`; uses LocalStorage |

## Why only three files?

The assignment asked for exactly `index.html`, `style.css` and `script.js`. One file per language also makes it obvious where to look: *structure* → HTML, *appearance* → CSS, *behavior* → JavaScript.

## Inside `script.js` (sections in order)

1. Data (`tasks`, `goals`, `currentFilter`)
2. LocalStorage helpers (`loadData`, `saveData`)
3. Unique id helper (`createId`)
4. Date helpers (`getTodayString`, `formatDate`)
5. Feedback message (`showMessage`)
6. Form error helpers (`showError`, `clearError`)
7. Navigation (`showSection`)
8. Dashboard (`showWelcome`, `updateDashboard`, `showTodayTasks`)
9. Tasks (`addTask`, `toggleTask`, `deleteTask`)
10. Filtering (`matchesFilter`) and drawing (`renderTasks`, `createTaskCard`, `createBadge`)
11. Goals (`addGoal`, `toggleGoal`, `deleteGoal`, `renderGoals`)
12. Start-up calls
