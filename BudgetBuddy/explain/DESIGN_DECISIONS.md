# Design Decisions — Budget Buddy

## Technical decisions

| # | Decision | Reason | Rejected alternative |
|---|---|---|---|
| 1 | Settings as named constants (`CURRENCY`, `WARNING_PERCENT`, …) | Rules are visible and changeable in one place | Numbers scattered through the code |
| 2 | Round money to cents on save and after sums | Avoids floating-point surprises (0.1 + 0.2) | Showing raw sums |
| 3 | Check decimals on the typed **text** | `Number("12.345")` loses the information that the user typed 3 decimals | Checking the number only |
| 4 | `MAX_AMOUNT = 1,000,000` | Catches mistakes like an extra zero | No upper limit |
| 5 | Totals and warnings always calculated | Never out of sync with the list | Storing running totals |
| 6 | Category chart with HTML/CSS bars | Required (no chart libraries); simple and fast | Canvas drawing or a library |
| 7 | Sorting a copy, newest date first (same date: newest added first via `id`) | Saved order unchanged; most relevant expenses on top | Sorting in place |
| 8 | Expenses not split by month | Requirement asked for one monthly budget; keeps the logic simple | Monthly archives (see KNOWN_LIMITATIONS) |

## HCI decisions

| # | Decision | Principle |
|---|---|---|
| 1 | Four warning levels with icon + words + color + exact amount | Clear warnings; not color alone |
| 2 | Marks at 70 % and 90 % on the bar, with a scale | Users see how close they are to the next warning |
| 3 | Confirm before going over budget, and say by how much | Error prevention with useful information |
| 4 | Confirm before saving a budget lower than current spending | Prevent confusing states |
| 5 | Category chosen with icon buttons, not a dropdown | Faster, recognition over recall |
| 6 | Keep the date after adding; focus returns to the name | Simple data entry for several expenses |
| 7 | Remaining balance turns red when negative; list amounts shown as "-85.00" | Clear financial information |
| 8 | Thousands separators and always 2 decimals | Readable amounts |
| 9 | Same color and icon per category everywhere | Consistency |
| 10 | Filter shows the total of the filtered category | Answers "how much on food?" directly |
| 11 | Empty states explain what to do | Reduce confusion for new users |
