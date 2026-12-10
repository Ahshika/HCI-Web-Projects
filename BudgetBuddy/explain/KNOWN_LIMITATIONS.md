# Known Limitations — Budget Buddy

## Functional

- **No monthly reset or history:** all expenses count against the one budget. To start a new month, the user deletes old expenses (there is no "new month" button).
- Expenses cannot be edited, only deleted and added again.
- One currency at a time (set in `script.js`).
- No income tracking, recurring expenses or savings goals.
- Only one filter (category); no search or date range.
- If the user types a new budget but adds an expense **before** saving it, the field returns to the saved budget (the redraw refills it).

## Data

- LocalStorage only: per browser, not synced, no export, cleared with browser data.

## Technical

- Tested in Chromium only; no screen-reader test; no saved automated tests.
- The 70 % / 90 % marks on the bar are positioned in CSS; if the constants change, the marks must be moved by hand.
