# `script.js` — Detailed Explanation (Digital Student ID)

Runs at the end of `<body>`. Defines settings and sample data, loads the profile, attaches listeners, builds the quick-access pages, renders the student everywhere and fills the form. Plain JavaScript plus the browser features `FileReader`, `<canvas>` and `window.print()`.

Each function lists purpose/reason, callers, parameters, return value, side effects, edge cases, dependencies, and steps.

---

## Part 1 — Settings and sample data

| Constant | Type | Purpose |
|---|---|---|
| `UNIVERSITY_NAME` | String | Fictional university name shown in the header and on the card |
| `faculties`, `years` | Arrays of strings | Dropdown options |
| `sampleStudent` | Object | Profile used the first time (fictional) |
| `scheduleData` | Array of arrays `[day, time, subject, room]` | Rows of the schedule table (an array per row, because each row is just four cells) |
| `subjectData` | Array of objects `{ code, name, instructor, hours }` | Subject tiles |
| `serviceData` | Array of objects `{ icon, name, text, place }` | Service tiles |

## Part 2 — State

```js
let student = loadStudent();       // saved profile
let formPhoto = student.photo;     // photo in the form (draft)
let hasUnsavedChanges = false;     // true after any edit until Save / Undo
```

---

## Part 3 — Storage

### `loadStudent()` → Object
Returns the parsed `"student"` value; if missing or damaged (`try/catch`), returns `copyStudent(sampleStudent)`.

### `saveStudent()` → Boolean
`localStorage.setItem("student", JSON.stringify(student))` inside `try/catch`; `true` on success, `false` if storage is full or blocked.

### `copyStudent(source)` → Object
| | |
|---|---|
| Purpose | Make an independent copy of a profile |
| Why | In JavaScript, `let a = b` for objects makes **two names for the same object**; changing `a` would change `b`. A copy is needed for the backup in `saveProfile` and so `sampleStudent` is never modified |
| Steps | Return a new object with the six fields copied one by one |

---

## Part 4 — Helpers

### `createElement(tag, text, className)`
Element with safe `textContent` and an optional class.

### `getInitials(name)` → String
| | |
|---|---|
| Purpose | "Sara Mahmoud" → "SM" for when there is no photo |
| Steps | `split(" ")`; loop while fewer than 2 letters collected; skip empty parts (double spaces); take `parts[i][0].toUpperCase()` |

### `fillPhoto(element, photo, name)`
Clears the element; if `photo` is not empty, adds `<img src=photo alt="Photo of NAME">`; otherwise writes the initials. Used for every photo place so they behave the same.

### `setTextForClass(className, text)`
Finds all elements with the class and sets their `textContent`. Lets one value appear in many places.

### `getAcademicYear()` → String
| | |
|---|---|
| Purpose | "2026/2027" for the "Valid for" line |
| Steps | `startYear = this year`; if the month is before September (`getMonth() < 8`, months count from 0), the academic year started last year → `startYear - 1`; return `startYear + "/" + (startYear + 1)` |

### `showMessage(text, isError)` (+ `toastTimer`)
Toast for 3 s, red when `isError`.

---

## Part 5 — Navigation

Click listeners on `.nav-btn` (→ `dataset.section`) and every `[data-go]` (tiles, back buttons, "Show My ID Card", "Edit these details", etc.).

### `showSection(sectionId)`
| | |
|---|---|
| Purpose | Switch pages, protecting unsaved form changes |
| Steps | 1) If the profile page is open, the target is another page and `hasUnsavedChanges` is true → `confirm("You have unsaved changes. Leave without saving?")`; Cancel → return; OK → `fillForm()` (discard the draft). 2) Show only the target section. 3) Decide which tab to highlight: the four quick-access pages map to `"dashboard"`. 4) Update `active` and `aria-current` on the tabs. 5) Scroll to the top |

---

## Part 6 — Rendering the student

### `renderStudent()`
| | |
|---|---|
| Purpose | Show the saved profile everywhere |
| Called from | Start-up and after a successful save |

Steps:
1. `setTextForClass` for `university-name`, `name-text`, `first-name` (first word), `student-id-text` ("ID 20231045"), `faculty-text`, `department-text`, `year-text`, `academic-year`.
2. On the card, the ID is shown as just the number: loop over `.id-card .student-id-text` and set `student.studentId`.
3. All `.photo-holder` elements except the form's own preview (`#form-photo`) → `fillPhoto` with the **saved** photo.
4. `renderDetailsList` for the card's details panel and the Student Information page.
5. `drawQrPattern(student.studentId)`.

### `renderDetailsList(list)`
Rebuilds a `<dl>` from an array of `[label, value]` pairs: Full name, Student ID, University, Faculty, Department, Academic year, Valid for. A loop appends a `<dt>` and a `<dd>` for each pair.

---

## Part 7 — Decorative QR pattern

### `drawQrPattern(studentId)`
| | |
|---|---|
| Purpose | Draw a 21 × 21 QR-looking pattern unique to the ID |
| Not a real QR | Encodes no data; cannot be scanned |
| Steps | 1) Clear `#qr`. 2) Seed: start at 7; for each digit, `seed = (seed * 31 + digit) % 100000` (`%` keeps the number small). 3) For each row and column (two nested loops): if the cell is in a corner square (`isFinderPattern`), use `isFinderDark`; otherwise dark when `(row * 17 + col * 31 + seed + row * col * 7) % 11 < 5`. 4) Append a `<span>`, with class `on` when dark |
| Why a formula | Same ID → same pattern every time (deterministic), different IDs → different patterns; no randomness needed |
| Performance | 441 iterations |

### `isFinderPattern(row, col, size)` → Boolean
True for cells in the 8 × 8 areas at top-left, top-right and bottom-left (7 × 7 square + 1 cell of white space), like a real QR code.

### `isFinderDark(row, col, size)` → Boolean
Converts the cell to a position `r, c` inside its 7 × 7 square (subtracting the offset for right/bottom squares). Outside 0–6 → white space. Dark when on the square's border (`r` or `c` is 0 or 6) or in its 3 × 3 center.

---

## Part 8 — Card interactions

### `flipCard()`
Toggles the class `flipped` on the card (CSS rotates it) and updates `aria-label` to say which side is now visible. Called by the card's own click and by the Flip button.

### Details button
Toggles `hidden` on the details panel; updates the button text ("📋 Show Details" / "📋 Hide Details") and `aria-expanded`; when opening, `scrollIntoView({ block: "nearest" })` brings the panel into view only if needed.

### Print button
Shows the tip "choose "Save as PDF"…" and calls `window.print()`, which opens the browser's print window. What is printed is decided by the `@media print` CSS.

---

## Part 9 — Edit profile

### `fillSelect(selectId, options)`
Adds one `<option>` per string to a select. Used for faculties and years.

### `fillForm()`
Copies `student` into the five fields, sets `formPhoto = student.photo` and its preview, clears the file input and all errors, and sets `hasUnsavedChanges = false`. Used at start-up, by Undo, and when leaving without saving.

### `showError(inputId, message)` / `clearError(inputId)`
Add/remove `invalid` and write/clear `inputId + "-error"`.

### Field listeners
For each of the five fields: `input` → `hasUnsavedChanges = true` and clear that field's error.

### `isValidName(name)` → Boolean
Loops over the characters; returns `false` if any is in the list of not-allowed characters (digits and symbols such as `!@#$%`). Letters of any language, spaces, dots, hyphens and apostrophes are allowed (e.g. "Abd-El Rahman", "O'Neil", Arabic names).

### `isOnlyDigits(text)` → Boolean
`false` if any character is outside `"0"`–`"9"` (characters can be compared like text).

### `saveProfile()`
| | |
|---|---|
| Purpose | Validate the draft and save it |
| Called from | Form `submit` |

Steps:
1. Read and trim the values; clear errors.
2. Name: empty → error; shorter than 3 **or** no space → "Please enter your first and last name."; invalid characters → error.
3. Student ID: empty → error; not only digits → error; length not 6–10 → error.
4. Faculty and year: empty → error (defensive; the selects always have a value).
5. Department: empty → error; shorter than 2 → error.
6. On errors: red toast; focus the first `.invalid`; return.
7. `oldStudent = copyStudent(student)`; copy the draft (including `formPhoto`) into `student`.
8. `if (!saveStudent())` → `student = oldStudent`; error on the photo field ("The photo is too large to save…"); red toast; return.
9. `hasUnsavedChanges = false`; `renderStudent()`; toast "Profile saved. Your ID card has been updated ✅".

### Undo button
No changes → toast "There are no changes to undo."; otherwise `fillForm()` and toast "Changes undone ↩".

### Photo input (`change`)
| | |
|---|---|
| Checks | No file → nothing; not `image/…` → error; over 10 MB → error (the input is cleared) |
| Processing | `FileReader.readAsDataURL` (asynchronous) → `reader.onload` → `new Image()` → `image.onload` → scale so the larger side is at most 300 px → draw on a `<canvas>` → `toDataURL("image/jpeg", 0.8)` |
| Result | `formPhoto` set; form preview updated; `hasUnsavedChanges = true`; toast "Photo ready. Press "Save Changes"…" |
| Errors | `image.onerror` → "This image could not be opened…" |

### Remove photo
No photo → toast; otherwise `formPhoto = ""`, clear the input, preview shows initials, mark unsaved, toast.

### `beforeunload`
If there are unsaved changes, `event.preventDefault()` and `event.returnValue = ""` ask the browser to show its own "Leave site?" dialog (browsers do not allow custom text there).

---

## Part 10 — Quick-access pages

- `renderSchedule()` — one `<tr>` per row of `scheduleData`, one `<td>` per value (nested loop).
- `renderSubjects()` — one `<article class="tile">` per subject: "CS305 · Human-Computer Interaction", "👤 Dr. Mona Ali", "3 credit hours".
- `renderServices()` — one tile per service: icon + name, description, "📍 place".

## Part 11 — Start-up

```js
fillSelect("faculty-input", faculties);
fillSelect("year-input", years);
renderSchedule();
renderSubjects();
renderServices();
renderStudent();
fillForm();
```
The selects are filled before `fillForm()` so the saved faculty and year can be selected.

---

## Concepts used

| Concept | Where |
|---|---|
| Object copy vs. reference | `copyStudent` |
| Nested loops | QR grid, schedule table |
| `%` (remainder) | QR seed and pattern |
| Asynchronous callbacks | `FileReader`, `Image` |
| `classList.toggle` | Flip, details |
| `beforeunload` event | Tab-closing warning |
| Draft/saved separation | Form vs. `student` |
