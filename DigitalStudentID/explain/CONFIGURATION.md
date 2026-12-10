# Configuration — Digital Student ID

## `script.js`

| What | Where | Value |
|---|---|---|
| University name (fictional) | `const UNIVERSITY_NAME` | "Horizon University" — written into every `.university-name` element |
| Faculties | `const faculties` | 6 faculties (dropdown options) |
| Academic years | `const years` | First Year … Fifth Year |
| First-time profile | `const sampleStudent` | Fictional student "Sara Mahmoud", ID 20231045 |
| Sample schedule / subjects / services | `scheduleData`, `subjectData`, `serviceData` | Shown on the quick-access pages |
| Student ID length | `saveProfile` | 6 to 10 digits |
| Photo size | `maxSize` in the photo handler; JPEG quality `0.8` | max 300 px |
| Photo upload limit | photo handler | 10 MB |
| Start of the academic year | `getAcademicYear` (`today.getMonth() < 8`) | September |
| Toast time | `showMessage` | 3 s |
| LocalStorage key | `loadStudent` / `saveStudent` | `"student"` |

## `style.css`

- Theme: `--navy`, `--gold`, … in `:root`.
- Card size: `.id-card { width: min(540px, 100%); aspect-ratio: 85.6 / 54 }` (the ratio of a real ID card, ISO/IEC 7810 ID-1).
- Flip speed: `.id-card-inner { transition: transform 0.7s }`.
- Print: `@page { size: A4 landscape; margin: 12mm }` and `.id-face { width: 125mm }` inside `@media print`.

## Important

Keep the "DEMO" label and the demo note on the back if the project is shown or shared, so the card cannot be mistaken for a real ID.
