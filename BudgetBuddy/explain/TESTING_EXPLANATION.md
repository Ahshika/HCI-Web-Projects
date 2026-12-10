# Testing Explanation — Budget Buddy

## Method

Functional tests in the Chromium-based browser built into the Claude desktop app, served by `python -m http.server`. A script operated the real forms and buttons, answered the confirmation dialogs with "OK" or "Cancel" as needed, and read the page and LocalStorage. Screenshots at 1280 px and 375 px.

**Limitations:** not saved as an automated suite; Chromium only; no screen reader.

## Results

| # | Test | Expected | Result |
|---|---|---|---|
| 1 | Budget: empty, −5, 0, 5,000,000, 100.555 | Five matching error messages | PASS |
| 2 | Budget 3000 | 3,000.00 EGP; button "Update Budget"; "✅ You are on track…" | PASS |
| 3 | Expense form empty | Name, amount, date and category errors; focus on name | PASS |
| 4 | Amount 0, date 2099-01-01 | "must be greater than 0", "cannot be in the future" | PASS |
| 5 | Amount 12.345 | "Use at most 2 digits after the decimal point." | PASS |
| 6 | Add 85, 0.1, 0.2, 1200 | Spent 1,285.30; remaining 1,714.70; 4 transactions; 43 %; green | PASS |
| 7 | Add 900 | 73 %, "⚠️ Careful… 814.70 EGP left.", orange bar | PASS |
| 8 | Add 600 | 93 %, "🚨 Warning… Only 214.70 EGP left!", red | PASS |
| 9 | Add 500 and answer **Cancel** to the over-budget question | Nothing added; question said "over your budget by 285.30 EGP" | PASS |
| 10 | Add 500 and answer **OK** | 110 %; "⛔ Over budget! You spent 285.30 EGP more…"; remaining −285.30 in red; bar 100 % wide | PASS |
| 11 | Category chart | Correct totals and shares (Shopping 1,400.00, 43 %) | PASS |
| 12 | Filter Transportation | 2 expenses, total 0.30 EGP | PASS |
| 13 | Order | Newest date first | PASS |
| 14 | Delete the newest | 6 left; totals and percentage updated | PASS |
| 15 | Set budget 100 (below spending) | Confirmation question shown; Cancel keeps 3000 | PASS |
| 16 | Name `<img src=x onerror=alert(1)>` | Shown as text | PASS |
| 17 | Phone width 375 px | No horizontal scrolling | PASS |
| 18 | Category buttons look | One clean box per category | **FAIL → fixed → PASS** |
| 19 | Progress bar at 93 % | Fill 93 % wide and red (checked by measuring, because a screenshot caught the animation midway) | PASS |

## Bug found and fixed

**Test 18:** the CSS rule `.category-option span` also styled the icon and name spans *inside* each button, so boxes appeared inside boxes. Fixed with the child selector `.category-option > span`. The same bug existed in QueueLess and was fixed there too.
