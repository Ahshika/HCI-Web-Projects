# `index.html` — Detailed Explanation (Smart University Assistant)

## Head

Standard HTML5 head: `lang="en"`, `charset="UTF-8"` (emoji and any language), the `viewport` meta (correct width on phones, needed for responsive design), the `<title>`, and `<link rel="stylesheet" href="style.css">`.

## Overall layout

```
<body>
 ├─ <aside class="sidebar">  logo + <nav> with 6 buttons (data-section="…")
 ├─ <main class="main">
 │    ├─ section#dashboard (active)
 │    ├─ section#subjects
 │    ├─ section#schedule
 │    ├─ section#exams
 │    ├─ section#assignments
 │    └─ section#grades
 ├─ div#toast  (role="status", aria-live="polite")
 └─ <script src="script.js">
```

Only the section with class `active` is visible. Navigation buttons are `<button>`s (they change the view, not the URL). Emoji icons have `aria-hidden="true"` so screen readers read only the words.

## Dashboard (`#dashboard`)

| Element | Role |
|---|---|
| `h1#welcome-message`, `span#current-date`, `span#semester-label` | Filled by `updateDashboard()` |
| `.cards` — four `<button class="card stat-card" data-go="…">` | Statistic cards that are also shortcuts. Being real buttons, they work with the keyboard. Numbers go into `#count-subjects`, `#count-exams`, `#count-assignments`, `#count-lectures` |
| Two `.two-columns` rows with `ul#today-lectures`, `ul#dashboard-exams`, `ul#dashboard-assignments` | Lists filled by JavaScript |
| `form#profile-form` | `#student-name` and `#semester` (plain text fields, max 40 characters); "Save Profile" |

## Subjects (`#subjects`)

- `h2#subject-form-title` — changes between "Add a Subject" and "Edit Subject".
- `form#subject-form novalidate` — `#subject-name` (max 50), `#subject-instructor` (max 50), `#subject-info` textarea (optional, max 200). Each required field has a `<p class="error" id="…-error">` connected with `aria-describedby`.
- `.form-buttons` — `#subject-submit` (its text changes to "Save Changes" in edit mode) and `#subject-cancel` (`hidden` until editing).
- `div#subject-list.subject-grid` — subject cards drawn by `renderSubjects()`.

## Schedule (`#schedule`)

- `p.no-subjects-hint` — the yellow "You need at least one subject first. Go to Subjects →" message; the link is a `<button data-go="subjects">`.
- `form#lecture-form` — `select#lecture-subject.subject-select` (options added by JavaScript), `select#lecture-day` (Saturday…Friday), `input type="time"` `#lecture-start` (default `09:00`) and `#lecture-end` (default `10:30`), `#lecture-location`. `.form-row.three` puts three fields in a row.
- `div#week-grid` — the 7-column weekly calendar drawn by `renderSchedule()`.

## Exams (`#exams`)

- Same hint pattern; `form#exam-form` with subject dropdown, `input type="date"` `#exam-date`, `#exam-location`.
- A `<table>` inside `div.table-wrapper` (allows horizontal scrolling on small screens). Header cells use `<th scope="col">` so screen readers link each cell to its column. The last header is `<span class="sr-only">Actions</span>`: invisible but read by screen readers. `tbody#exam-table` is filled by `renderExams()`.

## Assignments (`#assignments`)

Same structure: `form#assignment-form` (title, subject, deadline) and a table (`Done`, `Title`, `Subject`, `Deadline`, `Status`, Actions) with `tbody#assignment-table`.

## Grades (`#grades`)

- `form#grade-form` — `input type="number"` `#obtained-marks` (`min="0"`, `step="0.5"`) and `#maximum-marks` (`min="1"`), a **Calculate** submit button and a **Clear** `type="reset"` button (the browser empties the form; JavaScript also hides the result).
- `div#grade-result.hidden` with `aria-live="polite"` — percentage, progress bar and rating, announced by screen readers when shown.

## Why the hints and forms are paired in order

The three `.no-subjects-hint` paragraphs and the three forms appear in the same order (schedule, exams, assignments). `updateSubjectSelects()` relies on this order to enable/disable each form together with its hint.

## Accessibility summary

`<label for>` on every input and select; error messages linked with `aria-describedby`; `scope="col"` table headers; screen-reader-only column name; `aria-live` regions for the toast and the grade result; `aria-current="page"` on the active nav button; all interactive elements are native buttons, links, inputs or checkboxes, so they work with the keyboard.
