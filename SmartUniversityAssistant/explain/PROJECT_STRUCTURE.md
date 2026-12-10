# Project Structure — Smart University Assistant

```
SmartUniversityAssistant/
├── index.html        Sidebar + 6 sections (Dashboard, Subjects, Schedule, Exams, Assignments, Grades), forms, tables, toast
├── style.css         Theme, sidebar, cards, forms, subject cards, weekly grid, tables, badges, responsive rules
├── script.js         Data, storage, validation, rendering of every section, navigation, grade calculation
└── explain/          This documentation
    ├── README.md … KNOWN_LIMITATIONS.md
    ├── FILE_EXPLANATIONS/ (index.html.md, style.css.md, script.js.md)
    └── DIAGRAMS/DIAGRAMS.md
```

| File | Lines (approx.) | Responsibility |
|---|---|---|
| `index.html` | 313 | All visible structure. Containers that JavaScript fills (lists, tables, grid) are empty and have ids |
| `style.css` | 500 | All visual design and the responsive layout |
| `script.js` | 1047 | All behavior, organized in sections (below) |

## Sections inside `script.js` (in order)

1. Saved data: `subjects`, `lectures`, `exams`, `assignments`, `profile`, `editingSubjectId`, `weekDays`
2. Helpers: storage (`loadData`, `loadProfile`, `saveData`), ids (`createId`), dates and times (`getTodayString`, `toDate`, `formatDate`, `daysUntil`, `formatTime`, `getTodayName`), lookups (`getSubjectName`, `removeById`), DOM (`createElement`, `createButton`), feedback (`showMessage`, `showError`, `clearError`, `clearErrorOnInput`)
3. Navigation (`showSection`)
4. Dashboard (`updateDashboard`, `daysLeftText`, `sortByDate`, `getUpcomingExams`, profile form)
5. Subjects (`saveSubject`, `startEditingSubject`, `stopEditingSubject`, `deleteSubject`, `removeItemsOfSubject`, `renderSubjects`, `updateSubjectSelects`, `focusFirstError`)
6. Lecture schedule (`addLecture`, `getLecturesForDay`, `deleteLecture`, `renderSchedule`)
7. Exams (`addExam`, `deleteExam`, `renderExams`)
8. Assignments (`addAssignment`, `toggleAssignment`, `deleteAssignment`, `renderAssignments`)
9. Grade calculator (`calculateGrade`)
10. Start-up (`refreshAll` and the first calls)
