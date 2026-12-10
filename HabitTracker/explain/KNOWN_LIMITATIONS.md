# Known Limitations — Habit Tracker

## Functional

- Only **today** can be marked; forgotten days in the past cannot be filled in.
- Habits cannot be edited (name, category or frequency); delete and re-add instead — which resets the history.
- Frequencies are fixed weekday sets; "3 times a week" style goals are not supported.
- No reminders or notifications.
- The page does not refresh itself at midnight; reopening or refreshing it shows the new day.
- No long-term statistics beyond the last 7 days and the current streak.

## Data

- LocalStorage only: per browser, not synced, no backup, cleared with browser data.

## Technical

- Tested in Chromium only; no screen-reader test; no saved automated tests.
- Streak calculation looks back at most one year.
