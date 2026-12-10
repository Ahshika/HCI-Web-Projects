# Execution Flow — Life Organizer

## 1. When the page opens

1. The browser reads `index.html` from top to bottom and builds the elements.
2. `style.css` (linked in `<head>`) is applied.
3. At the end of `<body>`, `script.js` runs. Because it is at the end, every element already exists.
4. The top of `script.js` runs immediately:
   - `tasks = loadData("tasks")` and `goals = loadData("goals")` read saved data (or start with empty arrays).
   - `currentFilter = "all"`.
5. Event listeners are attached (sidebar buttons, forms, filter buttons, input fields).
6. The date field gets `min = today` and `value = today`.
7. The start-up calls at the bottom run:
   `showWelcome()` → greeting and date; `renderTasks()` → task cards; `renderGoals()` → goal cards; `updateDashboard()` → numbers, progress bar, today's tasks.
8. The app now waits for the user.

## 2. Navigating

Click a sidebar button → its listener calls `showSection(button.dataset.section)` → all sections lose `active`, the chosen one gets it → CSS shows only that section and highlights the button.

## 3. Adding a task

1. The user fills the form and presses **+ Add Task** (or Enter).
2. The form's `submit` listener runs `event.preventDefault()` (stops the page from reloading) and calls `addTask()`.
3. `addTask()` reads and trims the values and validates them:
   - title empty → error; title shorter than 3 → error;
   - date empty → error; date earlier than today → error.
4. **If invalid:** red messages appear under the fields, a red toast says "Please fix the highlighted fields.", the cursor moves to the first wrong field. The function stops.
5. **If valid:** a task object is created with `createId()`, pushed into `tasks`, saved with `saveData()`, the form is reset (date back to today), the lists and dashboard are redrawn, and the toast says `Task "…" added ✅`.

## 4. Completing / undoing a task

Click **✔ Complete** → `toggleTask(id)` finds the task, flips `completed`, shows a toast, saves, then redraws the task list and the dashboard (counters and progress bar change immediately).

## 5. Deleting a task

Click **🗑 Delete** → `deleteTask(id)` asks `confirm(...)`. Cancel → nothing happens. OK → a new array without that task replaces `tasks`, it is saved, the page is redrawn, and the toast says "Task deleted".

## 6. Filtering

Click a filter → `currentFilter` changes, the clicked button becomes active (`aria-pressed="true"`), `renderTasks()` redraws and shows only the tasks for which `matchesFilter(task)` is true.

## 7. Goals

Same pattern as tasks: `addGoal()` (validation: not empty, at least 3 characters), `toggleGoal(id)`, `deleteGoal(id)` (with confirmation), and `renderGoals()`.

## 8. After a page refresh

Everything starts again from step 1; `loadData` brings back the saved tasks and goals, so nothing is lost.
