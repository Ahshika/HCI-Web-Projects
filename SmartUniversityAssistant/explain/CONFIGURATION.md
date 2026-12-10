# Configuration — Smart University Assistant

No configuration file, no environment variables, no secrets. Adjustable values:

## `script.js`

| What | Where | Value |
|---|---|---|
| Order of days in the schedule | `const weekDays` | Saturday → Friday (Egyptian university week) |
| Toast time | `setTimeout(…, 2500)` in `showMessage` | 2.5 s |
| Exam badge urgency | `renderExams` | ≤ 2 days red, ≤ 7 days orange, later blue |
| Assignment badge urgency | `renderAssignments` | ≤ 2 days orange, past → "Overdue" red |
| Grade ratings | `calculateGrade` | ≥ 85 Excellent, ≥ 75 Very Good, ≥ 65 Good, ≥ 50 Pass, else Fail |
| Dashboard list length | `updateDashboard` | 5 exams, 5 assignments |
| LocalStorage keys | `loadData` / `saveData` | `subjects`, `lectures`, `exams`, `assignments`, `profile` |

The grade scale follows the common Egyptian university scale; change the numbers in `calculateGrade` for another scale.

## `index.html`

| What | Where |
|---|---|
| Days available for lectures | `<select id="lecture-day">` (must match `weekDays`) |
| Default lecture times | `value="09:00"` / `value="10:30"` on the time inputs |
| Maximum text lengths | `maxlength` on each input (e.g. subject name 50, location 40) |

## `style.css`

Colors and sizes in `:root`; sidebar width `250px` (also in `.main { margin-left }`); breakpoints `1100px`, `800px`, `420px`.
