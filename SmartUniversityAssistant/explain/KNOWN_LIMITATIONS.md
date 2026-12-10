# Known Limitations — Smart University Assistant

## Functional

- Only **subjects** can be edited; lectures, exams and assignments must be deleted and re-added.
- Exams have a date but **no time**.
- The schedule is the same every week; there are no one-off changes, holidays or alternating weeks.
- Past exams stay in the table (marked "Finished") until deleted; there is no automatic cleanup.
- Grades are not saved and there is no GPA calculation.
- No reminders or notifications.

## Data

- Stored only in this browser (LocalStorage): not synced, no backup/export, lost if browser data is cleared.
- No login or multiple users.

## Technical

- `confirm()` dialogs use the browser's default look.
- Tested only in a Chromium-based browser; no screen-reader test; no saved automated test suite (see [TESTING_EXPLANATION.md](TESTING_EXPLANATION.md)).
- Very large amounts of data would make the "redraw everything" approach slower (see [PERFORMANCE_EXPLANATION.md](PERFORMANCE_EXPLANATION.md)).
