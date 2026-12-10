# Architecture — Smart University Assistant

## Single page, "state → render"

One HTML page with six `<section>`s; the one with class `active` is visible. All data is kept in JavaScript arrays and saved in LocalStorage. After every change, the app redraws the screen **from the arrays** using one function, `refreshAll()`:

```js
function refreshAll() {
  updateSubjectSelects();   // subject dropdowns + enable/disable forms
  renderSubjects();
  renderSchedule();
  renderExams();
  renderAssignments();
  updateDashboard();
}
```

Redrawing everything after each change is simple and guarantees that every part of the screen (for example the dashboard counters and the subject dropdowns) is always correct. With the small amounts of data a student has, it is instant.

## Relational data with ids

The data is *relational*, like a tiny database: lectures, exams and assignments do not copy the subject's name; they store the subject's **id**.

```
subjects     { id, name, instructor, info }
   ▲  ▲  ▲
   │  │  └── assignments { id, title, subjectId, deadline, completed }
   │  └───── exams       { id, subjectId, date, location }
   └──────── lectures    { id, subjectId, day, start, end, location }

profile      { name, semester }
```

Advantages:
- **Editing a subject's name** updates it everywhere automatically, because the name is looked up with `getSubjectName(subjectId)` when drawing.
- **Deleting a subject** can find and delete its linked items (a "cascade delete"), so nothing is left pointing to a subject that no longer exists.

## Layers

| Layer | Functions |
|---|---|
| Storage | `loadData`, `loadProfile`, `saveData` |
| Generic helpers (know nothing about subjects/exams) | `createId`, `getTodayString`, `toDate`, `formatDate`, `daysUntil`, `formatTime`, `getTodayName`, `removeById`, `sortByDate`, `createElement`, `createButton`, `showMessage`, `showError`, `clearError`, `clearErrorOnInput`, `focusFirstError` |
| Domain logic (change data) | `saveSubject`, `deleteSubject`, `removeItemsOfSubject`, `addLecture`, `deleteLecture`, `addExam`, `deleteExam`, `addAssignment`, `toggleAssignment`, `deleteAssignment`, `calculateGrade` |
| Queries (read data) | `getSubjectName`, `getLecturesForDay`, `getUpcomingExams`, `daysLeftText` |
| Rendering | `refreshAll`, `updateDashboard`, `renderSubjects`, `updateSubjectSelects`, `renderSchedule`, `renderExams`, `renderAssignments` |
| Navigation and UI state | `showSection`, `startEditingSubject`, `stopEditingSubject` |

## Global state

| Variable | Meaning |
|---|---|
| `subjects`, `lectures`, `exams`, `assignments` | The four data lists (`let`, because deletions replace them with new arrays) |
| `profile` | `{ name, semester }` |
| `editingSubjectId` | `null` when adding; the id of the subject being edited otherwise. It switches the subject form between "Add" and "Edit" mode |
| `weekDays` | Constant array `Saturday … Friday`, the order of the schedule columns (the Egyptian university week starts on Saturday) |
| `toastTimer`, `lastId` | Helpers' internal state |

## Why this design

- **One source of truth** (the arrays) and **one redraw function** keep the screen consistent.
- **Ids instead of copied names** keep the data consistent when editing or deleting subjects.
- **Small, single-purpose functions** with generic helpers reused by every section (DRY) keep a 1000-line file readable for beginners.
