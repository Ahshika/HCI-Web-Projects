# `index.html` — Detailed Explanation (Life Organizer)

`index.html` defines everything the user sees. It contains no logic; JavaScript fills in the changing parts.

## Document head

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Life Organizer</title>
  <link rel="stylesheet" href="style.css">
</head>
```

| Line | Meaning |
|---|---|
| `<!DOCTYPE html>` | Use modern HTML5 rules |
| `lang="en"` | The page language; screen readers use it to pronounce text correctly |
| `charset="UTF-8"` | Allows any character, including emoji and Arabic |
| `viewport` meta | Makes the page use the real phone width instead of a zoomed-out desktop view; needed for the responsive design |
| `<title>` | Text in the browser tab |
| `<link rel="stylesheet">` | Loads `style.css` |

## Page layout

```
<body>
 ├─ <aside class="sidebar">   logo + <nav> with three buttons
 ├─ <main class="main">
 │    ├─ <section id="dashboard" class="section active">
 │    ├─ <section id="tasks" class="section">
 │    └─ <section id="goals" class="section">
 ├─ <div id="toast">          feedback message
 └─ <script src="script.js">
```

## Sidebar (`<aside class="sidebar">`)

- `.logo` — the 🗂️ icon (`aria-hidden="true"` so screen readers skip the emoji) and the app name.
- `<nav aria-label="Main navigation">` — tells assistive technology this is the main menu.
- Three `<button class="nav-btn" data-section="…">` elements. They are **buttons**, not links, because they do not go to another page; they change what is shown. `data-section` holds the id of the section to show (read by JavaScript as `button.dataset.section`).
- The first button starts with `class="active"` and `aria-current="page"` because the dashboard is visible first.

## Dashboard section (`#dashboard`)

| Element | Purpose | Filled by |
|---|---|---|
| `<h1 id="welcome-message">` | Greeting ("Good afternoon! 👋") | `showWelcome()` |
| `<p id="current-date">` | Full date | `showWelcome()` |
| `.cards` with three `.stat-card` | Total / Completed / Pending; numbers in `#total-tasks`, `#completed-tasks`, `#pending-tasks` | `updateDashboard()` |
| `<div id="progress-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-label="Completed tasks">` | The bar; the ARIA attributes let screen readers announce the percentage | `updateDashboard()` changes the width of the inner `#progress-fill` and `aria-valuenow` |
| `<p id="progress-text">` | Percentage in words | `updateDashboard()` |
| `<ul id="today-list">` | Tasks due today | `showTodayTasks()` |

## Tasks section (`#tasks`)

### The form `<form id="task-form" novalidate>`

`novalidate` turns off the browser's own error bubbles so the app can show its own clear messages.

| Field | Element | Notes |
|---|---|---|
| Title | `<input type="text" id="task-title" maxlength="60">` | Required (red `*`). `aria-describedby="task-title-error"` links it to its error text |
| Due date | `<input type="date" id="task-date">` | Gives a calendar picker on every device; `min` and `value` are set by JavaScript |
| Description | `<textarea id="task-description" maxlength="200">` | Optional |
| Category | `<select id="task-category">` | Five fixed options; a list prevents typing mistakes |
| Priority | `<select id="task-priority">` | Medium is `selected` by default |
| Submit | `<button type="submit">+ Add Task</button>` | Submitting triggers the form's `submit` event |

Every field has a `<label for="…">`. Clicking the label focuses the field, and screen readers read the label with the field.

Each required field is followed by `<p class="error" id="…-error">`, empty until there is an error.

`.form-row` groups two fields side by side on wide screens.

### Filters

```html
<div class="filters" role="group" aria-label="Filter tasks">
  <button class="filter-btn active" data-filter="all" aria-pressed="true">All</button>
  …
</div>
```
- `role="group"` + `aria-label` describe the four buttons as one control.
- `aria-pressed` makes them *toggle buttons* for screen readers.
- `data-filter` holds the filter name read by JavaScript.

### `<div id="task-list">`
Empty in the HTML; `renderTasks()` puts the task cards here.

## Goals section (`#goals`)

- `<form id="goal-form" class="inline-form" novalidate>` with one field `#goal-title` (max 80) and a submit button, side by side.
- `<div id="goal-list">` — filled by `renderGoals()`.

## Toast

```html
<div id="toast" class="toast" role="status" aria-live="polite"></div>
```
- Invisible until JavaScript adds the class `show`.
- `role="status"` + `aria-live="polite"`: when its text changes, screen readers announce it without interrupting the user.

## Script

`<script src="script.js"></script>` is the **last** element in `<body>`, so the whole page exists before the script looks for elements.

## Accessibility summary

Labels on all fields; error text linked by `aria-describedby`; decorative emoji hidden with `aria-hidden`; `aria-current` on the active page; `aria-pressed` on filters; progress bar with ARIA values; live region for messages; real `<button>` elements so everything works with the keyboard.
