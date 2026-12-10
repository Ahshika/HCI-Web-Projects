# Project Structure — Digital Student ID

```
DigitalStudentID/
├── index.html    Header + nav, Dashboard, ID Card (front/back), Edit Profile, 4 quick-access pages, toast
├── style.css     Navy/gold theme, the ID card (3D flip, sizes relative to the card), forms, tables, print layout
├── script.js     Sample data, profile storage, rendering, QR pattern, flip/details/print, form + photo
└── explain/      This documentation
```

| File | Lines (approx.) | Responsibility |
|---|---|---|
| `index.html` | 242 | Structure of all pages and the card |
| `style.css` | 608 | Visual design, card flip, responsive and **print** rules |
| `script.js` | 665 | All behavior |

## Sections inside `script.js`

1. Settings and sample data: `UNIVERSITY_NAME`, `faculties`, `years`, `sampleStudent`, `scheduleData`, `subjectData`, `serviceData`
2. State: `student`, `formPhoto`, `hasUnsavedChanges`
3. Storage: `loadStudent`, `saveStudent`, `copyStudent`
4. Helpers: `createElement`, `getInitials`, `fillPhoto`, `setTextForClass`, `getAcademicYear`, `showMessage`
5. Navigation: `showSection` (with the unsaved-changes check)
6. Rendering the student: `renderStudent`, `renderDetailsList`
7. QR-style pattern: `drawQrPattern`, `isFinderPattern`, `isFinderDark`
8. Card interactions: `flipCard`, details toggle, print
9. Edit profile: `fillSelect`, `fillForm`, `showError`, `clearError`, `isValidName`, `isOnlyDigits`, `saveProfile`, undo, photo, remove photo, `beforeunload`
10. Quick-access pages: `renderSchedule`, `renderSubjects`, `renderServices`
11. Start-up

## The "class" trick for repeated information

The student's name appears in several places (card front, card back, dashboard). In the HTML, each of those elements has the same class, e.g. `class="name-text"`. The function `setTextForClass("name-text", student.name)` fills all of them at once, so no place can show an old name.
