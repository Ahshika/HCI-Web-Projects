# Execution Flow — Smart University Assistant

## 1. Page load

1. The browser builds `index.html` and applies `style.css`.
2. `script.js` (last element of `<body>`) runs:
   1. Loads `subjects`, `lectures`, `exams`, `assignments` with `loadData(key)` and `profile` with `loadProfile()`.
   2. Attaches listeners: sidebar buttons, every `[data-go]` button (dashboard cards, "Go to Subjects →" links), all forms, input fields (to clear errors while typing), and the grade form's `submit` and `reset` events.
   3. Sets `min = today` on the exam date and assignment deadline inputs.
   4. Puts the saved name and semester into the profile form.
   5. Calls `refreshAll()` → every section is drawn.

## 2. Navigation

Sidebar button or dashboard card → `showSection(id)` → only that section gets `active`; the matching sidebar button is highlighted; the page scrolls to the top.

## 3. First use (no subjects yet)

`updateSubjectSelects()` sees `subjects.length === 0` and:
- shows the yellow hint "You need at least one subject first. Go to Subjects →" in Schedule, Exams and Assignments;
- adds class `form-disabled` to those three forms (faded, not clickable).

This guides the user to the right first step instead of letting them fill a form that cannot work.

## 4. Adding or editing a subject

1. Submit → `saveSubject()`.
2. Validation: name required and not a duplicate (case-insensitive; the subject being edited is ignored), instructor required.
3. If `editingSubjectId === null` → push a new subject; otherwise update the existing one.
4. `saveData()`, `stopEditingSubject()` (form back to "Add" mode), `refreshAll()` (the new subject appears in every dropdown and the forms become enabled), toast.

**Edit:** the ✏️ button on a card calls `startEditingSubject(subject)` → the form is filled, its title becomes "Edit Subject", the button becomes "Save Changes" and a "Cancel Editing" button appears.

## 5. Deleting a subject

`deleteSubject(subject)` counts its lectures, exams and assignments, shows a confirmation that says how many linked items will also be deleted, then removes the subject and its linked items from all lists, saves and refreshes.

## 6. Adding a lecture

`addLecture()` → checks a subject exists → start and end required → end after start → location required → **no overlap** with another lecture on the same day → push, save, refresh, toast "Lecture added to Monday 🗓️".

## 7. Exams and assignments

- `addExam()`: date required and not in the past, location required.
- `addAssignment()`: title required, deadline required and not in the past.
- The tables are sorted by date and show countdown/status badges.
- Assignment checkbox → `toggleAssignment()` → completed ↔ pending.

## 8. Grade calculator

Submit → `calculateGrade()` → validation (both required, no negatives, maximum > 0, obtained ≤ maximum) → percentage rounded to 2 decimals → rating and color → result box shown. The **Clear** button resets the form; its `reset` listener also hides the result and the errors. Grades are **not saved** (it is a calculator).

## 9. Profile

Profile form submit → name and semester saved in `profile` → `updateDashboard()` → "Welcome, Ahmed! 👋" and "Semester: Fall 2026".
