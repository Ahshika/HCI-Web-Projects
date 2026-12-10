# Design Decisions — Smart University Assistant

## Technical decisions

| # | Decision | Reason | Rejected alternative |
|---|---|---|---|
| 1 | Plain HTML/CSS/JS, three files | Course requirement; beginner-readable | Frameworks |
| 2 | Lectures/exams/assignments store `subjectId`, not the subject name | Editing a subject updates everywhere; deleting can cascade | Copying the name (would go out of date after an edit) |
| 3 | One `refreshAll()` after every change | Dropdowns, grid, tables and dashboard can never be out of sync | Updating each part by hand |
| 4 | Generic helpers (`createElement`, `createButton`, `removeById`, `sortByDate`, `clearErrorOnInput`) | Six sections share the same patterns — avoids repeated code | Copy-pasting the same lines in each section |
| 5 | `sortByDate` sorts a copy (`slice()`) | Saved order is not changed by displaying | Sorting the saved array in place |
| 6 | Dates `"YYYY-MM-DD"` and times `"HH:MM"` compared as text | Simple, no time-zone problems, works for sorting and overlap checks | Date arithmetic for every comparison |
| 7 | Grades are not saved | It is a calculator; saving was not requested (YAGNI) | A grades history |
| 8 | Only subjects can be edited | "Edit if simple": subjects are the base data; other items are quick to delete and re-add | Edit forms for every type (more code for a beginner project) |

## HCI decisions

| # | Decision | Principle |
|---|---|---|
| 1 | Forms needing a subject are disabled with a "Go to Subjects →" link until a subject exists | Error prevention; guide the user to the next step |
| 2 | Overlap check names the conflicting lecture and its time | Clear, helpful error messages |
| 3 | Deleting a subject says how many linked items will be deleted | Informed decisions; error prevention |
| 4 | Dashboard cards are buttons that open their section | Minimal unnecessary steps |
| 5 | Schedule drawn as a weekly calendar, today's column highlighted and labelled | Recognition rather than recall; clear organization |
| 6 | Countdown badges ("Tomorrow", "In 5 days") colored by urgency, plus text | Visual hierarchy; color is not the only signal |
| 7 | Subject form switches to "Edit Subject / Save Changes" with a Cancel button | Visibility of system status; user control |
| 8 | Dropdowns and time pickers instead of free typing | Easy forms; fewer mistakes |
| 9 | Toast after every action; errors under fields; focus moved to the first error | Immediate feedback |
| 10 | Grade result shows percentage, a bar, "42 out of 50" and a rating | Clear information |
| 11 | Same layout pattern in every section: form card on top, list below | Consistency |
| 12 | Sidebar becomes a 3×2 grid of buttons with icons on top on phones | Responsive, readable navigation |
