# `script.js` — Detailed Explanation (Life Organizer)

`script.js` contains all the behavior of the app. It is loaded by the `<script src="script.js">` tag at the end of `index.html`, so when it runs, all HTML elements already exist.

It uses only basic JavaScript: `let`/`const` variables, functions, `if/else`, `for` loops, arrays, objects, DOM methods and event listeners. It has **no imports** and uses **no libraries**.

Each function below is described with the same headings: purpose, where it is called, parameters (with types and defaults), return value, side effects, errors and edge cases, dependencies, security and performance, followed by its execution steps.

---

## Part 1 — Global data

```js
let tasks = loadData("tasks");
let goals = loadData("goals");
let currentFilter = "all";
```

| Variable | Type | Meaning |
|---|---|---|
| `tasks` | Array of objects | Every task. Declared with `let` because `deleteTask` replaces it with a new array |
| `goals` | Array of objects | Every goal. `let` for the same reason |
| `currentFilter` | String | The active filter: `"all"`, `"pending"`, `"completed"` or `"high"` |

These lines run first, so the saved data is in memory before anything is drawn. `loadData` is a *function declaration*, and JavaScript makes function declarations available before the line where they are written ("hoisting"), which is why it can be called on the first line.

---

## Part 2 — Storage helpers

### `loadData(key)`

| | |
|---|---|
| **Purpose** | Read one saved list from LocalStorage and turn it back into an array |
| **Why it exists** | Both tasks and goals are loaded the same way; one function avoids repeating the code (DRY) |
| **Called from** | The first two lines of the file |
| **Parameters** | `key` — String, no default. The LocalStorage key: `"tasks"` or `"goals"` |
| **Returns** | An array (the saved list, or `[]`) |
| **Side effects** | None (only reads) |
| **Errors / edge cases** | First visit: `getItem` returns `null` → returns `[]`. Damaged text: `JSON.parse` throws → caught → returns `[]` |
| **Dependencies** | `localStorage`, `JSON.parse` |
| **Security** | The `try/catch` prevents a crash if the stored text was edited or broken |
| **Performance** | One read and one parse; instant for normal data sizes |

**Steps**
1. `const saved = localStorage.getItem(key);` — read the text.
2. `if (saved === null) return [];` — nothing saved yet.
3. `try { return JSON.parse(saved); }` — convert text → array.
4. `catch (error) { return []; }` — if the text is not valid JSON, start with an empty list.

### `saveData()`

| | |
|---|---|
| **Purpose** | Write both arrays to LocalStorage |
| **Why it exists** | Data must survive a refresh; one function saves everything so no list is forgotten |
| **Called from** | `addTask`, `toggleTask`, `deleteTask`, `addGoal`, `toggleGoal`, `deleteGoal` |
| **Parameters** | None |
| **Returns** | Nothing (`undefined`) |
| **Side effects** | Overwrites the `"tasks"` and `"goals"` keys in LocalStorage |
| **Errors / edge cases** | If storage is full or blocked, `setItem` would throw; not expected with text-only data (see KNOWN_LIMITATIONS) |
| **Dependencies** | `localStorage.setItem`, `JSON.stringify`, the globals `tasks` and `goals` |
| **Performance** | Converts both arrays to text each time; tiny for normal use |

**Steps**
1. `JSON.stringify(tasks)` → text, stored under `"tasks"`.
2. `JSON.stringify(goals)` → text, stored under `"goals"`.

---

## Part 3 — Unique id

```js
let lastId = 0;
function createId() { … }
```

### `createId()`

| | |
|---|---|
| **Purpose** | Return a number that no other task or goal has |
| **Why it exists** | Each item needs an id so the Complete/Delete buttons know which item to change. Plain `Date.now()` failed in testing: two goals added in the same millisecond got the same id |
| **Called from** | `addTask`, `addGoal` |
| **Parameters** | None |
| **Returns** | Number (milliseconds since 1970, made unique) |
| **Side effects** | Updates the global `lastId` |
| **Errors / edge cases** | Same millisecond → returns `lastId + 1`. After a refresh, `lastId` starts at 0 again, but `Date.now()` is then later than any saved id, so ids stay unique |
| **Dependencies** | `Date.now()` |
| **Performance** | Constant time |

**Steps**
1. `let id = Date.now();`
2. `if (id <= lastId) id = lastId + 1;` — never reuse or go backwards.
3. `lastId = id;` and `return id;`

---

## Part 4 — Date helpers

### `getTodayString()`

| | |
|---|---|
| **Purpose** | Return today's local date as `"YYYY-MM-DD"` |
| **Why it exists** | This is the format of `<input type="date">`, and such strings can be compared directly (`"2026-11-27" < "2026-11-28"`) |
| **Called from** | Setting the date input's `min`/`value`, `addTask` (past-date check and form reset), `showTodayTasks` |
| **Parameters** | None |
| **Returns** | String, for example `"2026-11-28"` |
| **Side effects** | None |
| **Edge cases** | Month and day below 10 get a leading `"0"` (`"2026-03-05"`), otherwise text comparison would fail |
| **Dependencies** | `Date` |
| **Why not `toISOString()`** | That gives the UTC date, which in Egypt (UTC+2) is still "yesterday" between midnight and 2 AM |

**Steps**
1. `const today = new Date();`
2. `let month = today.getMonth() + 1;` — `getMonth()` counts from 0 (January = 0).
3. `let day = today.getDate();`
4. `if (month < 10) month = "0" + month;` and the same for `day`.
5. Return `year + "-" + month + "-" + day`.

### `formatDate(dateString)`

| | |
|---|---|
| **Purpose** | Turn `"2026-11-28"` into a readable `"Nov 28, 2026"` |
| **Called from** | `createTaskCard` (the 📅 badge) |
| **Parameters** | `dateString` — String `"YYYY-MM-DD"`, no default |
| **Returns** | String |
| **Side effects** | None |
| **Edge cases** | The `Date` is built from its parts (`new Date(year, month - 1, day)`) to use local time; `new Date("2026-11-28")` would be read as UTC and could show the previous day |
| **Dependencies** | `String.split`, `Date`, `toLocaleDateString("en-US", …)` |

**Steps**
1. `dateString.split("-")` → `["2026", "11", "28"]`.
2. `new Date(parts[0], parts[1] - 1, parts[2])` — month again counts from 0.
3. `toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })`.

---

## Part 5 — Feedback message (toast)

```js
let toastTimer;
```
Stores the id of the timer that hides the toast, so a new message can cancel the old timer.

### `showMessage(text, isError)`

| | |
|---|---|
| **Purpose** | Show a short message at the bottom of the screen for 2.5 seconds |
| **Why it exists** | HCI requirement: immediate feedback after every action |
| **Called from** | Every add / complete / delete function and every failed validation |
| **Parameters** | `text` — String, the message. `isError` — Boolean, optional (no default; `undefined` counts as false). `true` → red background |
| **Returns** | Nothing |
| **Side effects** | Changes `#toast` text and classes; starts a timer |
| **Edge cases** | Two messages quickly in a row: `clearTimeout` cancels the first timer, so the second message stays its full 2.5 seconds |
| **Dependencies** | `#toast` element, CSS classes `show` and `error`, `setTimeout`, `clearTimeout` |
| **Accessibility** | `#toast` has `role="status"` and `aria-live="polite"` in the HTML, so screen readers read the message aloud |
| **Security** | Uses `textContent`, so even a task title with HTML inside is shown as text |

**Steps**
1. Get `#toast`, set `textContent = text`.
2. `if (isError)` add class `error`, `else` remove it.
3. Add class `show` (CSS makes it visible with a slide-up animation).
4. `clearTimeout(toastTimer)`, then `toastTimer = setTimeout(…, 2500)` which removes `show`.

---

## Part 6 — Form error helpers

### `showError(inputId, message)`

| | |
|---|---|
| **Purpose** | Mark a field as wrong and write the error under it |
| **Called from** | `addTask`, `addGoal` |
| **Parameters** | `inputId` — String, the input's id (e.g. `"task-title"`). `message` — String |
| **Returns** | Nothing |
| **Side effects** | Adds class `invalid` (red border) to the input; writes into the element with id `inputId + "-error"` |
| **Dependencies** | Naming convention in the HTML: every field `X` has an error paragraph `X-error`. The input's `aria-describedby` points to it, so screen readers read the error with the field |

### `clearError(inputId)`

Opposite of `showError`: removes the `invalid` class and empties the error text. Called at the start of each validation (to remove old errors) and from `input` listeners (so the error disappears as soon as the user starts fixing the field).

---

## Part 7 — Navigation

```js
const navButtons = document.querySelectorAll(".nav-btn");
for (let i = 0; i < navButtons.length; i++) {
  navButtons[i].addEventListener("click", function () {
    showSection(navButtons[i].dataset.section);
  });
}
```

- `querySelectorAll` returns all sidebar buttons.
- The loop gives each one a click listener. Because `i` is declared with `let`, each listener remembers its own `i`.
- `dataset.section` reads the HTML attribute `data-section="tasks"`.

### `showSection(sectionId)`

| | |
|---|---|
| **Purpose** | Show one page (section) and hide the others |
| **Called from** | The sidebar button listeners |
| **Parameters** | `sectionId` — String: `"dashboard"`, `"tasks"` or `"goals"` |
| **Returns** | Nothing |
| **Side effects** | Moves the `active` class between sections and buttons; moves `aria-current="page"` |
| **Edge cases** | An unknown id would make `getElementById` return `null`; not possible because ids come from the HTML buttons |
| **Accessibility** | `aria-current="page"` tells screen readers which page is open |

**Steps**
1. Loop over all `.section` elements: remove `active`.
2. Loop over all nav buttons: remove `active` and `aria-current`.
3. Add `active` to the chosen section (CSS: `.section.active { display: block }`).
4. Find the matching button with `querySelector('.nav-btn[data-section="…"]')`, add `active` and `aria-current="page"`.

---

## Part 8 — Dashboard

### `showWelcome()`

| | |
|---|---|
| **Purpose** | Show a greeting that matches the time of day, and today's full date |
| **Called from** | Start-up only |
| **Parameters / Returns** | None / nothing |
| **Side effects** | Writes `#welcome-message` and `#current-date` |
| **Dependencies** | `Date.getHours()`, `toLocaleDateString` |

**Steps**
1. `hour = new Date().getHours()` (0–23).
2. `greeting = "Good evening"`; if `hour < 12` → `"Good morning"`; else if `hour < 18` → `"Good afternoon"`.
3. Write `greeting + "! 👋"`.
4. Write the date, e.g. "Saturday, November 28, 2026".

### `updateDashboard()`

| | |
|---|---|
| **Purpose** | Recalculate and show total, completed, pending, the progress bar and today's tasks |
| **Called from** | Start-up, `addTask`, `toggleTask`, `deleteTask` |
| **Parameters / Returns** | None / nothing |
| **Side effects** | Updates the three numbers, the bar width, `aria-valuenow`, the progress text; calls `showTodayTasks()` |
| **Edge cases** | No tasks: percentage stays 0 (avoids dividing by zero) and the text invites the user to add a task. All done: special "Great job! 🎉" text |
| **Performance** | One loop over `tasks` |

**Steps**
1. `total = tasks.length`.
2. Loop: count tasks with `completed === true` → `completed`.
3. `pending = total - completed`.
4. Write the three numbers.
5. `percent = 0`; if `total > 0`, `percent = Math.round((completed / total) * 100)`.
6. Set `#progress-fill` width to `percent + "%"` (CSS animates the change) and `aria-valuenow` on the `role="progressbar"` element.
7. Choose the text: normal, "No tasks yet…" (total 0) or "100% completed. Great job! 🎉".
8. `showTodayTasks()`.

### `showTodayTasks()`

| | |
|---|---|
| **Purpose** | List the tasks whose due date is today |
| **Called from** | `updateDashboard` |
| **Side effects** | Rebuilds `#today-list` |
| **Edge cases** | None due today → one item "No tasks due today. Enjoy your day! ☀️" |
| **Security** | Titles are inserted with `textContent` |

**Steps**
1. Empty the list (`innerHTML = ""`).
2. `today = getTodayString()`, `count = 0`.
3. Loop over `tasks`; if `dueDate === today`:
   create `<li>`, a priority badge (`badge badge-low|medium|high`), and a title `<span>`; completed tasks get class `done-text` (line-through) and the text "(done)". Append, `count++`.
4. If `count === 0`, append the empty message.

---

## Part 9 — Tasks

### Form set-up (runs once)

```js
const taskForm = document.getElementById("task-form");
const taskDateInput = document.getElementById("task-date");
taskDateInput.min = getTodayString();
taskDateInput.value = getTodayString();
```
- `min` makes the date picker grey out past days (error prevention).
- `value` pre-fills today (a sensible default; fewer steps).

```js
taskForm.addEventListener("submit", function (event) {
  event.preventDefault();
  addTask();
});
```
- Listening to `submit` (not to the button's click) means pressing **Enter** in a field also works.
- `preventDefault()` stops the browser's default behavior of reloading the page.

Two `input` listeners call `clearError` for the title and date as the user types.

### `addTask()`

| | |
|---|---|
| **Purpose** | Validate the form, create a task, save it and update the screen |
| **Called from** | The task form's `submit` listener |
| **Parameters / Returns** | None / nothing |
| **Side effects** | May add to `tasks`, save, reset the form, redraw lists, show a toast, move focus |
| **Errors / edge cases** | Empty or 1–2 character title; empty date; past date (someone could type it even with `min`). Spaces-only titles are rejected thanks to `trim()` |
| **Dependencies** | `getTodayString`, `showError`, `clearError`, `showMessage`, `createId`, `saveData`, `renderTasks`, `updateDashboard` |
| **Security** | Values are trimmed and length-limited; they are displayed later with `textContent` only |

**Steps**
1. Read and `trim()` title and description; read category, priority, date.
2. `isValid = true`; clear old errors.
3. Title checks: `""` → "Please enter a task title."; `length < 3` → "must be at least 3 characters". Set `isValid = false`.
4. Date checks: `""` → "Please choose a due date."; `dueDate < getTodayString()` (text comparison) → "cannot be in the past".
5. If not valid: red toast, focus the title if it is the problem, else the date, then `return`.
6. Build `newTask = { id: createId(), title, description, category, priority, dueDate, completed: false }`.
7. `tasks.push(newTask)`, `saveData()`.
8. `taskForm.reset()` and put today's date back.
9. `renderTasks()`, `updateDashboard()`, toast `Task "…" added ✅`.

### `toggleTask(id)`

| | |
|---|---|
| **Purpose** | Switch a task between completed and pending |
| **Called from** | The Complete / Undo button of each task card |
| **Parameters** | `id` — Number, the task's id |
| **Side effects** | Flips `completed`, toast, save, redraw |
| **Edge cases** | Unknown id: the loop simply finds nothing; still saves and redraws harmlessly |

**Steps**
1. Loop over `tasks`; when `tasks[i].id === id`: `completed = !completed` (the `!` operator inverts a Boolean).
2. Toast: "Task marked as completed 🎉" or "Task moved back to pending".
3. `saveData()`, `renderTasks()`, `updateDashboard()`.

### `deleteTask(id)`

| | |
|---|---|
| **Purpose** | Remove a task after the user confirms |
| **Called from** | The Delete button of each task card |
| **Parameters** | `id` — Number |
| **Side effects** | Replaces `tasks` with a new array, saves, redraws, toast |
| **Edge cases** | Cancel in the dialog → `return` with no change |
| **HCI** | Confirmation prevents accidental loss (deletion cannot be undone) |

**Steps**
1. `if (!confirm("Are you sure…")) return;`
2. Build `remaining = []`; loop and push every task whose id is **not** `id`.
3. `tasks = remaining` (this is why `tasks` is `let`).
4. `saveData()`, `renderTasks()`, `updateDashboard()`, toast "Task deleted 🗑️".

---

## Part 10 — Filtering and drawing tasks

### Filter buttons (runs once)
A loop gives each `.filter-btn` a click listener that:
1. sets `currentFilter = button.dataset.filter`;
2. removes `active` and sets `aria-pressed="false"` on all filter buttons (inner loop with `j`);
3. adds `active` and `aria-pressed="true"` to the clicked one;
4. calls `renderTasks()`.

`aria-pressed` tells screen readers which filter is on.

### `matchesFilter(task)`

| | |
|---|---|
| **Purpose** | Decide whether one task should be shown with the current filter |
| **Called from** | `renderTasks` |
| **Parameters** | `task` — Object |
| **Returns** | Boolean |
| **Side effects** | None (a "pure" function: same input → same output) |

**Steps** — `"pending"` → `!task.completed`; `"completed"` → `task.completed`; `"high"` → `task.priority === "High"`; otherwise (`"all"`) → `true`.

### `renderTasks()`

| | |
|---|---|
| **Purpose** | Redraw the task list from the `tasks` array and the current filter |
| **Called from** | Start-up, `addTask`, `toggleTask`, `deleteTask`, filter buttons |
| **Side effects** | Rebuilds `#task-list` |
| **Edge cases** | No tasks at all → "You have no tasks yet. Use the form above to add one."; tasks exist but none match → "No tasks match this filter." (two different messages so the user understands why the list is empty) |
| **Performance** | One loop; each visible task creates one card |

**Steps**
1. Clear the list; `shown = 0`.
2. Loop; if `matchesFilter(task)` → append `createTaskCard(task)` and `shown++`.
3. If `shown === 0`, append the right empty message.

### `createTaskCard(task)`

| | |
|---|---|
| **Purpose** | Build the HTML card for one task |
| **Called from** | `renderTasks` |
| **Parameters** | `task` — Object |
| **Returns** | A `<div>` element (not yet on the page; the caller appends it) |
| **Security** | Every piece of user text uses `textContent` |
| **Accessibility** | Buttons get `aria-label`s that include the task title ("Delete: Study HCI"), because several buttons have the same visible text |

**Steps**
1. `<div class="task-card priority-low|medium|high">` — the class gives the colored left border; add `completed` if done (CSS: faded, line-through title).
2. Left side `info`: title `<p class="task-title">`; description `<p>` only if not empty; a `task-meta` row with badges: priority, 📁 category, 📅 formatted date, and "✔ Completed" if done (using `createBadge`).
3. Right side `actions`: Complete button (text "✔ Complete" or "↩ Undo") whose click calls `toggleTask(task.id)`; Delete button calling `deleteTask(task.id)`.
4. Return the card.

**Closure note:** the click functions use `task.id` from the function's parameter. Each card's buttons remember *their own* task — this is called a closure.

### `createBadge(text, className)`

Small helper: creates a `<span>`, sets `className` and `textContent`, and returns it. Used for every badge so they all look the same (consistency) and the code is not repeated.

---

## Part 11 — Goals

The goal functions follow exactly the same patterns as tasks, which keeps the code predictable.

- **Form set-up:** `submit` listener with `preventDefault()` → `addGoal()`; `input` listener → `clearError("goal-title")`.
- **`addGoal()`** — reads and trims `#goal-title`; empty → "Please write your goal first."; shorter than 3 → error; on error: red toast, focus the field, return. Otherwise pushes `{ id: createId(), title, completed: false }`, saves, resets the form, `renderGoals()`, toast "Goal added 🎯".
- **`toggleGoal(id)`** — flips `completed`; toast "Goal achieved! 🏆" or "Goal moved back to in progress"; saves; `renderGoals()`.
- **`deleteGoal(id)`** — `confirm` first; rebuilds `goals` without that id; saves; redraws; toast.
- **`renderGoals()`** — empty list → "You have no goals yet. What do you want to achieve?"; otherwise builds one card per goal (class `task-card goal-card`, reusing the task card styles) with a badge "🏆 Achieved" or "⏳ In progress" and Complete/Undo and Delete buttons with descriptive `aria-label`s.

Goals do not affect the dashboard numbers, which count tasks only.

---

## Part 12 — Start-up

```js
showWelcome();
renderTasks();
renderGoals();
updateDashboard();
```

Runs once when the page loads, after all listeners are attached, to draw everything from the loaded data.

---

## Important operators and statements used

| Code | Meaning |
|---|---|
| `===` / `!==` | Strict equality (compares value **and** type; `"1" === 1` is `false`) |
| `!value` | Logical NOT; flips `true`/`false` |
| `a < b` on strings | Compares text alphabetically; works for `YYYY-MM-DD` dates |
| `x++` | Adds 1 |
| `Math.round(n)` | Rounds to the nearest whole number |
| `.trim()` | Removes spaces at the start and end of text |
| `return;` inside a function | Stops the function early (used after validation errors and cancelled confirmations) |
| `event.preventDefault()` | Stops the browser's default action (page reload on submit) |
