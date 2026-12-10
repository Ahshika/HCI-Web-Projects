# Testing Explanation — QueueLess

## Method

Functional tests in the Chromium-based browser built into the Claude desktop app, page served by `python -m http.server`. A script operated the real page (typed names, selected services, submitted the form, clicked Call Next / Cancel / Reset, used the filter) and read the page and LocalStorage. Screenshots at 1280 px and 375 px.

**Limitations:** not saved as an automated suite; Chromium only; no screen reader.

## Results

| # | Test | Expected | Result |
|---|---|---|---|
| 1 | Submit empty | "Please enter your name." + "Please choose the service you need." | PASS |
| 2 | Name "A" | "Your name must be at least 2 characters." | PASS |
| 3 | Select a service with nobody waiting | Preview "Nobody is waiting. Estimated wait: No wait." | PASS |
| 4 | Ali, Mona → Student Affairs; Sara → Admin; Omar → Cafeteria | Codes S-001, S-002, A-001, C-001 | PASS |
| 5 | "ali" again for Student Affairs | "ali already has ticket S-001 for Student Affairs." | PASS |
| 6 | Ahmed → Student Affairs | Ticket S-003, 2 people ahead, ~10 min | PASS |
| 7 | Dashboard | 5 waiting, status 🔵 Normal | PASS |
| 8 | Waiting list | Positions #1, #2, #3 per service; Ahmed's row marked "(you)" | PASS |
| 9 | Call Next (Student Affairs) | Now serving S-001; Ahmed: 1 ahead, ~10 min (1 ahead + 1 at counter × 5) | PASS |
| 10 | Call Next again | S-002 serving; Ahmed "You are next in line!" | PASS |
| 11 | Call Next again | S-003 serving; Ahmed "✅ It's your turn!"; Cancel button hidden | PASS |
| 12 | Call Next on Library (empty) | "Nobody is waiting for Library." | PASS |
| 13 | Take L-001, cancel it from the ticket card | "✖ This ticket was cancelled" | PASS |
| 14 | Cancel from a list row | Waiting count decreases | PASS |
| 15 | Filter "Library" with nobody waiting | "Nobody is waiting for Library." | PASS |
| 16 | Refresh | Queue, Now Serving and your ticket restored | PASS |
| 17 | Phone width 375 px | No horizontal scrolling | **FAIL → fixed → PASS** |
| 18 | Service choice buttons look | One box per option | **FAIL → fixed → PASS** |

## Bugs found and fixed

1. **Horizontal scrolling on phones (test 17).** The waiting-list table made its grid column wider than the screen (715 px on a 375 px screen). Cause 1: grid items default to `min-width: auto` and grow to fit wide content. Fix: `.two-columns > * { min-width: 0 }`, so the table scrolls inside its own box. Cause 2: the hidden "Actions" header (`.sr-only`, `position: absolute`) was positioned against the page instead of the table box. Fix: `.table-wrapper { position: relative }`. Re-measured: 375 px.
2. **Boxes inside boxes on the service buttons (test 18).** The rule `.service-option span` also matched the inner icon and name spans, giving each its own border. Fix: the child selector `.service-option > span`, which matches only the outer box.
