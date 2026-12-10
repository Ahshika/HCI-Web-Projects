# `script.js` — Detailed Explanation (Smart University Assistant)

`script.js` holds all behavior. It runs once when the page loads (it is the last element of `<body>`), sets up the data and event listeners, draws every section, and then reacts to the user. It uses only basic JavaScript (variables, functions, `if/else`, loops, arrays, objects, DOM, events) and no libraries.

For every important function you will find: purpose and reason, where it is called, parameters (types, defaults), return value, side effects, errors and edge cases, dependencies, security/performance notes, and the execution steps.

---

## Part 1 — Global data (lines 1–17)

```js
let subjects = loadData("subjects");
let lectures = loadData("lectures");
let exams = loadData("exams");
let assignments = loadData("assignments");
let profile = loadProfile();
let editingSubjectId = null;
const weekDays = ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
```

| Name | Type | Meaning |
|---|---|---|
| `subjects`, `lectures`, `exams`, `assignments` | Arrays | The four data lists. `let` because delete functions replace them with new arrays |
| `profile` | Object `{ name, semester }` | The student's name and semester |
| `editingSubjectId` | `null` or Number | `null` → the subject form adds; a number → it edits that subject |
| `weekDays` | Constant array | Column order of the schedule (Egyptian week starts on Saturday) |

`loadData` and `loadProfile` are function declarations, which JavaScript "hoists", so they can be called before the lines where they are written.

---

## Part 2 — Storage helpers

### `loadData(key)`
| | |
|---|---|
| Purpose | Read one saved list from LocalStorage |
| Called from | Lines 7–10 |
| Parameters | `key` — String (`"subjects"`, `"lectures"`, `"exams"`, `"assignments"`); no default |
| Returns | Array (saved list or `[]`) |
| Side effects | None |
| Edge cases | Nothing saved → `[]`; damaged text → `JSON.parse` throws → caught → `[]` |
| Dependencies | `localStorage.getItem`, `JSON.parse` |

Steps: `getItem(key)` → `null`? return `[]` → `try { return JSON.parse(saved) } catch { return [] }`.

### `loadProfile()`
Same pattern for the profile object. Returns `{ name: "", semester: "" }` when nothing is saved or the text is damaged.

### `saveData()`
| | |
|---|---|
| Purpose | Save all five pieces of data |
| Called from | Every function that changes data, and the profile form |
| Side effects | Writes five LocalStorage keys with `JSON.stringify` |
| Why one function | Simpler than remembering which list changed; the data is small |

---

## Part 3 — Ids, dates and times

### `createId()` (with `let lastId = 0`)
Returns `Date.now()`, or `lastId + 1` if that number was already used, then stores it in `lastId`. Guarantees unique ids even when items are created in the same millisecond. Used by every add function.

### `getTodayString()`
Returns today's **local** date as `"YYYY-MM-DD"` (month and day padded with `"0"`). Used to block past dates, to find "upcoming" items, and to compute countdowns. Built by hand instead of `toISOString()` because that returns the UTC date, which can be a day behind in Egypt after midnight.

### `toDate(dateString)`
| | |
|---|---|
| Purpose | Turn `"2026-12-05"` into a `Date` at local midnight |
| Parameters | `dateString` — String `YYYY-MM-DD` |
| Returns | `Date` |
| Why | `new Date("2026-12-05")` is read as UTC and may shift a day; building from parts (`new Date(y, m - 1, d)`) uses local time |
| Called from | `formatDate`, `daysUntil` |

### `formatDate(dateString)`
Returns e.g. `"Sat, Dec 5, 2026"` using `toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" })`.

### `daysUntil(dateString)`
| | |
|---|---|
| Purpose | Number of days from today to a date (negative = past) |
| Returns | Number (integer) |
| Steps | `oneDay = 24*60*60*1000` ms → `difference = toDate(date) - toDate(today)` (subtracting dates gives milliseconds) → `Math.round(difference / oneDay)` |
| Why `Math.round` | On daylight-saving changes a day can be 23 or 25 hours; rounding still gives the right whole number |
| Called from | `daysLeftText`, `renderExams`, `renderAssignments` |

### `formatTime(time)`
| | |
|---|---|
| Purpose | `"14:30"` → `"2:30 PM"` (12-hour format is easier to read for most users) |
| Parameters | `time` — String `"HH:MM"` (24-hour, from `<input type="time">`) |
| Steps | Split on `":"` → `hour = Number(parts[0])` → `period = hour >= 12 ? "PM"` (written with `if`) → if `hour > 12` subtract 12 → if `hour === 0` use 12 (midnight) → return `hour + ":" + minutes + " " + period` |

### `getTodayName()`
Returns today's weekday name (`"Saturday"`). `getDay()` returns 0 for Sunday, so a names array starting with `"Sunday"` is indexed with it.

---

## Part 4 — Lookup and DOM helpers

### `getSubjectName(subjectId)`
| | |
|---|---|
| Purpose | Find a subject's name from its id |
| Parameters | `subjectId` — Number |
| Returns | The name, or `"Unknown subject"` if not found |
| Why | Other items store only the id (see ARCHITECTURE). The fallback prevents a crash if data is inconsistent |
| Performance | One loop over subjects per call |

### `removeById(list, id)`
Returns a **new** array with every item except the one whose `id` matches. Used by all delete functions. Building a new array with a loop and `push` is easier for beginners to follow than `filter`.

### `createElement(tag, text, className)`
| | |
|---|---|
| Purpose | Create an element, optionally with text and a class, in one call |
| Parameters | `tag` — String; `text` — String, optional (skipped when `undefined` or `null`); `className` — String, optional |
| Returns | The new element |
| Security | Text is set with `textContent`, so user text can never become HTML. This single helper is why the whole app is protected from script injection |

### `createButton(text, className, label, onClick)`
Creates a `<button type="button">` with visible text, a class, an `aria-label` (a fuller description for screen readers, e.g. "Delete Human-Computer Interaction") and a click listener. Used for every Edit/Delete button.

---

## Part 5 — Feedback and errors

### `showMessage(text, isError)` (with `let toastTimer`)
Puts `text` in `#toast`, adds `error` (red) when `isError` is true, adds `show`, and hides it after 2.5 s. `clearTimeout(toastTimer)` first, so a quick second message is not hidden early. `#toast` has `aria-live="polite"`, so screen readers announce it.

### `showError(inputId, message)` / `clearError(inputId)`
Add/remove the `invalid` class (red border) on the input and write/clear the text of the element `inputId + "-error"`. The HTML links that element to its input with `aria-describedby`.

### `clearErrorOnInput(inputIds)`
| | |
|---|---|
| Purpose | For each id in the array, remove the field's error as soon as the user types in it |
| Parameters | `inputIds` — Array of Strings |
| Why | Immediate feedback that the problem is being fixed; avoids writing the same listener many times |
| Detail | `const id = inputIds[i]` inside the loop, so each listener remembers its own id (closure) |

### `focusFirstError(form)`
Finds the first element with class `invalid` inside `form` and focuses it, so keyboard and screen-reader users land on the problem.

---

## Part 6 — Navigation (lines ~201–235)

Two loops attach click listeners:
- every `.nav-btn` → `showSection(button.dataset.section)`;
- every element with `data-go` (dashboard cards, "Go to Subjects →" links) → `showSection(element.dataset.go)`.

### `showSection(sectionId)`
Removes `active` from all sections and nav buttons (and `aria-current`), then adds them to the chosen section and its button, and scrolls to the top (`window.scrollTo(0, 0)`) so the new page starts at its title.

---

## Part 7 — Dashboard

### `updateDashboard()`
| | |
|---|---|
| Purpose | Fill the welcome text, semester, date, the three lists and the four counters |
| Called from | `refreshAll`, the profile form |
| Side effects | Rewrites many elements on the dashboard |
| Edge cases | No name → "Welcome, Student!"; no semester → "Semester not set"; empty lists → friendly messages ("No lectures today. 🎉") |

Steps:
1. Welcome: `profile.name` or `"Student"`; semester label; today's long date.
2. **Today's lectures:** `getLecturesForDay(getTodayName())` → one `<li>` each with subject name and "9:00 AM – 10:30 AM · Hall 1".
3. **Upcoming exams:** `getUpcomingExams()` → first 5 (`i < upcoming.length && i < 5`) with date and countdown.
4. **Pending assignments:** loop over `sortByDate(assignments, "deadline")`; count those not completed; show the first 5.
5. Counters: subjects, upcoming exams, pending assignments, today's lectures.

### `daysLeftText(dateString)`
Turns `daysUntil` into words: 0 → "Today", 1 → "Tomorrow", >1 → "In N days", −1 → "Yesterday", otherwise "N days ago". Words are faster to understand than dates (recognition over calculation).

### `sortByDate(list, field)`
| | |
|---|---|
| Purpose | Return a **copy** of `list` sorted by `field` (earliest first) |
| Parameters | `list` — Array; `field` — String name of a property (`"date"`, `"deadline"`, `"start"`) |
| Steps | `list.slice()` makes a copy → `copy.sort(function (a, b) { … })`; the unnamed compare function returns −1, 1 or 0 by comparing `a[field]` and `b[field]` as text |
| Why a copy | `sort` changes the array it is called on; sorting a copy keeps the saved data untouched |
| Note | Works for times too (`"09:00" < "13:00"`) |

### `getUpcomingExams()`
Sorted exams whose `date >= today`.

### Profile form listener
On submit: `preventDefault()`, save trimmed name and semester into `profile`, `saveData()`, `updateDashboard()`, toast "Profile saved 👍".

---

## Part 8 — Subjects

Set-up: `subjectForm` submit → `saveSubject()`; `clearErrorOnInput(["subject-name", "subject-instructor"])`; the Cancel button → `stopEditingSubject()` + toast.

### `saveSubject()`
| | |
|---|---|
| Purpose | Add a new subject, or save changes to the one being edited |
| Called from | Subject form submit |
| Side effects | Changes `subjects`, saves, resets the form to Add mode, `refreshAll()`, toast |
| Validation | Name required; **no duplicate name** (case-insensitive, ignoring the subject being edited, so saving it unchanged is allowed); instructor required |

Steps:
1. Read and trim name, instructor, info; clear old errors.
2. Validate (above). On error: red toast, `focusFirstError(subjectForm)`, return.
3. `if (editingSubjectId === null)` → push `{ id: createId(), name, instructor, info }`, toast "Subject … added 📚".
   `else` → find the subject with that id and update its three fields, toast "Subject updated ✏️".
4. `saveData()`, `stopEditingSubject()`, `refreshAll()`.

Because lectures, exams and assignments store only `subjectId`, the new name appears everywhere after the refresh.

### `startEditingSubject(subject)`
Sets `editingSubjectId`, fills the three fields, changes the form title to "Edit Subject" and the button to "Save Changes", shows "Cancel Editing", scrolls up and focuses the name. These visible changes tell the user clearly that they are editing, not adding (visibility of system status).

### `stopEditingSubject()`
The reverse: `editingSubjectId = null`, reset the form, clear errors, restore "Add a Subject" / "+ Add Subject", hide Cancel.

### `deleteSubject(subject)`
| | |
|---|---|
| Purpose | Delete a subject **and everything linked to it** |
| Parameters | `subject` — Object |
| Edge cases | Cancel → nothing changes. If that subject was being edited, the form returns to Add mode |
| HCI | The confirmation states how many linked items will be deleted, so the user is not surprised |

Steps: count linked lectures, exams and assignments (three loops) → build the question (adds the count line only when > 0) → `confirm` → `subjects = removeById(...)` → each linked list = `removeItemsOfSubject(list, id)` → stop editing if needed → save → refresh → toast.

### `removeItemsOfSubject(list, subjectId)`
Returns a new array without the items whose `subjectId` matches (cascade delete helper).

### `renderSubjects()`
Empty → "No subjects yet…". Otherwise one `<article class="subject-card">` per subject: `<h3>` name, "👤 instructor", optional info, and Edit / Delete buttons from `createButton`. The click functions use the `subject` variable of their loop iteration (`const subject = subjects[i]`), so each button acts on its own subject.

### `updateSubjectSelects()`
| | |
|---|---|
| Purpose | (1) Fill every subject dropdown with the current subjects; (2) enable or disable the three forms that need a subject |
| Called from | `refreshAll` (first) |
| Steps | For each `.subject-select`: remember `oldValue`, clear, add one `<option value="id">name</option>` per subject, restore `oldValue` (keeps the user's choice), and if it no longer exists select the first option. Then for each hint/form pair: no subjects → show the hint and add `form-disabled`; otherwise hide the hint and remove the class |
| Note | The hints and forms are in the same order in the HTML (schedule, exams, assignments), so index `i` matches them |

---

## Part 9 — Lecture schedule

### `addLecture()`
| | |
|---|---|
| Purpose | Validate and add a weekly lecture |
| Validation order | Subjects exist → start filled → end filled → end after start → location filled → **no overlap** |
| Overlap rule | Two lectures on the same day overlap when `start < other.end && end > other.start`. Lectures that only touch (one ends 10:30, the next starts 10:30) are allowed |
| Side effects | Pushes, saves, clears only the location (keeps day and times for the next entry), refreshes, toast "Lecture added to Monday 🗓️" |

Notes:
- `Number(document.getElementById("lecture-subject").value)` — option values are text; the id must be a number to match `subject.id` with `===`.
- The overlap check runs only if everything else is valid (`if (isValid)`), and `break` stops at the first conflict. The error names the conflicting lecture and its time, which helps the user fix it.

### `getLecturesForDay(day)`
Returns that day's lectures sorted by start time (`sortByDate(result, "start")`).

### `deleteLecture(lecture)`
Confirm ("Delete the HCI lecture on Monday?") → `removeById` → save → refresh → toast.

### `renderSchedule()`
For each day in `weekDays`: a `.day-column` (with class `today` and title "Saturday (Today)" for the current day), its lectures as `.lecture-block` cards (subject, time range, 📍 location, Delete), or "No lectures". This produces the calendar-like grid.

---

## Part 10 — Exams

Set-up: `examDateInput.min = getTodayString()` (the date picker greys out past days); `clearErrorOnInput`; submit → `addExam()`.

### `addExam()`
Validates subject existence, date (required, not before today) and location; pushes `{ id, subjectId, date, location }`; saves; clears date and location; refreshes; toast "Exam added 📝 Good luck!".

### `deleteExam(exam)`
Confirmation with subject and formatted date → remove → save → refresh → toast.

### `renderExams()`
| | |
|---|---|
| Purpose | Draw the exam table sorted by date |
| Badge rules | Past → "Finished" (gray, row faded); ≤ 2 days → red; ≤ 7 days → orange; later → blue. Text comes from `daysLeftText` |
| Empty | One row "No exams yet…" with `colSpan = 5` across all columns |

Each row: subject, formatted date, badge, location, Delete button. Past exams stay visible (marked "Finished") so the user can see them, but they are not counted as upcoming.

---

## Part 11 — Assignments

Set-up: `deadlineInput.min = today`; `clearErrorOnInput`; submit → `addAssignment()`.

### `addAssignment()`
Validates subject existence, title (required), deadline (required, not past); pushes `{ id, title, subjectId, deadline, completed: false }`; saves; clears title and deadline; refreshes; toast.

### `toggleAssignment(assignment)`
Flips `completed` on the matching item, toast "Assignment completed 🎉" or "moved back to pending", saves, refreshes.

### `deleteAssignment(assignment)`
Confirm → remove → save → refresh → toast.

### `renderAssignments()`
Rows sorted by deadline. Each row: a checkbox (`checked` when completed; its `change` event calls `toggleAssignment`; `aria-label` "Mark … as completed"), title, subject, date, status badge, Delete.

Status rules: completed → "Completed" (green); past and not completed → "Overdue" (red); ≤ 2 days → orange countdown; otherwise blue countdown. Completed rows are faded with a line-through title. Empty → one row with `colSpan = 6`.

---

## Part 12 — Grade calculator

Set-up: `clearErrorOnInput` for both fields; `submit` → `calculateGrade()`; `reset` (the Clear button) → clear errors and hide the result.

### `calculateGrade()`
| | |
|---|---|
| Purpose | Validate the marks and show percentage, bar and rating |
| Inputs | `obtainedText`, `maximumText` (strings from the number inputs) and their `Number(...)` versions |
| Validation | obtained empty → error; obtained < 0 → error; maximum empty → error; maximum ≤ 0 → error; then obtained > maximum → error (only checked if the others passed) |
| Calculation | `percentage = Math.round((obtained / maximum) * 10000) / 100` → rounds to 2 decimal places (e.g. 66.666… → 66.67) |
| Rating | ≥ 85 "Excellent 🌟", ≥ 75 "Very Good 👏", ≥ 65 "Good 👍", ≥ 50 "Pass ✔️", else "Fail ❌ — don't give up…", each with a color |
| Output | `#grade-percent` text and color, `#grade-fill` width and color, `#grade-label` "42 out of 50 · Very Good 👏", result box shown, toast |
| Not saved | Grades are a one-time calculation |

Why the empty-text check uses the string: `Number("")` is `0`, so an empty field would otherwise look like a valid 0.

---

## Part 13 — Start-up

```js
function refreshAll() {
  updateSubjectSelects();
  renderSubjects();
  renderSchedule();
  renderExams();
  renderAssignments();
  updateDashboard();
}
document.getElementById("student-name").value = profile.name;
document.getElementById("semester").value = profile.semester;
refreshAll();
```

`updateSubjectSelects` runs first so dropdowns exist before anything else. `refreshAll` is also called after every data change.

---

## Operators and statements worth knowing

| Code | Meaning |
|---|---|
| `===`, `!==` | Strict comparison (value and type) |
| `&&`, `||`, `!` | AND, OR, NOT |
| `"09:00" < "10:30"` | Text comparison; correct for fixed-format times and dates |
| `date1 - date2` | Subtracting `Date` objects gives milliseconds |
| `Number(text)` | Converts text to a number (`Number("")` is 0, `Number("abc")` is `NaN`) |
| `list.slice()` | Copies an array |
| `continue` / `break` | Skip to the next loop step / leave the loop |
| `return;` | Leave the function early |
| `event.preventDefault()` | Stop the page from reloading on form submit |
