# Design Decisions — Habit Tracker

## Technical decisions

| # | Decision | Reason | Rejected alternative |
|---|---|---|---|
| 1 | Store only completion dates; calculate streaks and percentages | Always correct; undo just removes a date | Storing a streak counter (breaks after undo or missed days) |
| 2 | Frequencies as lists of weekdays | Rest days are simple to detect; new frequencies are one line | "3 times a week" targets (harder to explain and calculate) |
| 3 | Rest days skipped in streaks | A weekday habit should not lose its streak on the weekend | Counting every calendar day |
| 4 | Today does not break a streak and counts in the weekly % only when done | The day is not over; avoids discouraging numbers every morning | Treating "not yet" as "missed" |
| 5 | `createdOn` limits history | Days before the habit existed are shown as "not tracked", not "missed" | Penalizing new habits |
| 6 | Only today can be marked | Simpler and honest tracking | Editing past days |
| 7 | Chart built with HTML/CSS bars | No library; instant | Canvas or chart libraries |
| 8 | Week follows Sun–Thu / Fri–Sat | Matches the Egyptian study and work week | Mon–Fri |

## HCI decisions

| # | Decision | Principle |
|---|---|---|
| 1 | One big check button per habit; tap again to undo | Easy tracking; user control |
| 2 | Disabled "Rest day" button with an explanation | Prevents confusion about why a habit cannot be checked |
| 3 | Card turns green, title crossed out, short "pop" | Immediate visual feedback |
| 4 | Messages change with progress; celebration at 100 % | Motivation |
| 5 | Streak counter with 🔥 on every card and best streak on the dashboard | Motivation through visible progress |
| 6 | 7 dots with distinct symbols (✓ ✕ – •), not only colors | Accessibility; quick history at a glance |
| 7 | Idea chips that fill the name **and** category | Fewer steps for new users |
| 8 | Focus returns to the same button after redraw | Keyboard and screen-reader users keep their place |
| 9 | Delete confirmation mentions the streak | Users understand what they lose |
| 10 | Category colors and icons reused everywhere | Consistency |
| 11 | All information on one page with three anchor links | Simple navigation |
