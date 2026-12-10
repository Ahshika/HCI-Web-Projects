# Data Flow — Digital Student ID

## Stores

| Store | Contents |
|---|---|
| LocalStorage `student` | The saved profile (JSON) |
| `student` (JS object) | The saved profile in memory |
| Form fields + `formPhoto` | The draft being edited |
| `scheduleData`, `subjectData`, `serviceData` | Fixed sample content (not saved, not editable) |

## Photo

```
file ─FileReader.readAsDataURL─▶ Image ─canvas, max 300 px─▶ JPEG 80 % data URL ─▶ formPhoto (preview)
                                                                         └─Save─▶ student.photo ─▶ every .photo-holder
```
A test photo of 900 × 1200 px became about **4 KB**.

## From `student` to the page

| Value | Displayed through |
|---|---|
| `name` | `.name-text` (card front and back), `.first-name` (first word only, dashboard greeting), details lists, initials when there is no photo, photo `alt` |
| `studentId` | `.student-id-text` ("ID 20231045" on the dashboard; plain "20231045" on the card), QR pattern |
| `faculty`, `department`, `year` | Matching classes and details lists |
| `photo` | `fillPhoto` in every `.photo-holder` except the form's own preview |
| today's date | `getAcademicYear()` → "2026/2027" ("Valid for …") |

## Transformations

| Data | Transformation | Function |
|---|---|---|
| Name → initials | "Sara Mahmoud" → "SM" | `getInitials` |
| Date → academic year | November 2026 → "2026/2027"; March 2027 → "2026/2027" (the year starts in September) | `getAcademicYear` |
| Student ID → pattern | digits → seed → 441 on/off cells | `drawQrPattern` |
| Draft → saved | form values (trimmed) → `student` | `saveProfile` |
| Saved → draft | `student` → form values | `fillForm` |
