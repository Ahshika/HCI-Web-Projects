# Configuration — Life Organizer

The app has no configuration file and no environment variables (it has no server and no secrets). Everything that can be adjusted is a plain value in one of the three files.

## In `index.html`

| What | Where | Current value |
|---|---|---|
| Task categories | `<select id="task-category">` options | University, Personal, Work, Health, Other |
| Priorities | `<select id="task-priority">` options | Low, Medium (selected by default), High |
| Maximum title length | `maxlength` on `#task-title` | 60 characters |
| Maximum description length | `maxlength` on `#task-description` | 200 characters |
| Maximum goal length | `maxlength` on `#goal-title` | 80 characters |

To add a category, add one `<option>` to the select. The script reads the selected value, so no JavaScript change is needed.

## In `style.css`

| What | Where |
|---|---|
| Theme colors | Variables in `:root` (`--primary`, `--low`, `--medium`, `--high`, …) |
| Corner roundness, shadow | `--radius`, `--shadow` in `:root` |
| Sidebar width | `.sidebar { width: 240px }` and `.main { margin-left: 240px }` (change both) |
| Phone / tablet breakpoint | `@media (max-width: 800px)` |

## In `script.js`

| What | Where | Current value |
|---|---|---|
| Toast display time | `setTimeout(..., 2500)` in `showMessage` | 2.5 seconds |
| Minimum title / goal length | `title.length < 3` in `addTask` / `addGoal` | 3 characters |
| LocalStorage key names | `loadData("tasks")`, `loadData("goals")`, `saveData()` | `"tasks"`, `"goals"` |
| Greeting hours | `showWelcome` | before 12 → morning, before 18 → afternoon, else evening |
