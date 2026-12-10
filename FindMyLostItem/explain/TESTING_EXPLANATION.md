# Testing Explanation — Find My Lost Item

## Method

Functional tests in the Chromium-based browser built into the Claude desktop app, page served by `python -m http.server`. A script operated the real page: filled fields, submitted forms, generated a real image file (a 1600 × 1200 PNG drawn on a canvas) and put it into the file input, clicked cards and buttons, then read the page and LocalStorage. Screenshots at desktop and 375 px phone width.

**Limitations:** interactive scripts, not a saved automated suite; Chromium only; no screen reader.

## Results

| # | Test | Expected | Result |
|---|---|---|---|
| 1 | Submit the Lost form empty | 6 error messages; focus on the name | PASS |
| 2 | Short description, future date, contact "abc" | Matching errors | PASS |
| 3 | Contact "ahmed@uni" and "0100 12" | Rejected (no dot after @ / too few digits) | PASS |
| 4 | Upload 1600 × 1200 image | Preview shown; stored as 600 × 450, ~3 KB | PASS |
| 5 | Upload a `.txt` file | "Please choose an image file (JPG, PNG...)." | PASS |
| 6 | Valid lost report with photo | Saved, Browse opens, toast "Your lost item report was published ✅" | PASS |
| 7 | Two found reports, one lost report named `<img src=x onerror=alert(1)>` | 4 items; the name shown as text | PASS |
| 8 | Home counters | 4 reported, 2 lost, 2 found, 0 returned | PASS |
| 9 | Search "KEY" | Only "Car keys" (case-insensitive) | PASS |
| 10 | Search "zzz" | "No items match…" and "Showing 0 of 4 items" | PASS |
| 11 | Filters: Found / Lost / Electronics / Library | 2 / 2 / 1 / 1 items | PASS |
| 12 | Home search "wallet" | Browse opens with "Black Wallet" | PASS |
| 13 | Click the "Found" counter | Browse with the Found filter | PASS |
| 14 | Open details of the wallet | Title, 🔴 Lost, "Last seen at: Library — 2nd floor", contact, photo | PASS |
| 15 | Change status to Found, then Returned | Labels update; toast "Great news! … returned to its owner 🎉"; counters 1 lost / 2 found / 1 returned | PASS |
| 16 | Close the dialog | Closes | PASS |
| 17 | Refresh | Reports and statuses restored | PASS |
| 18 | Details dialog in a dark-mode browser | Readable | **FAIL → fixed → PASS** |
| 19 | Phone width 375 px | No horizontal scrolling; filters stack | PASS |

## Bug found and fixed

**Test 18:** in a browser using dark mode, the `<dialog>` took the browser's dark default colors, so its text was unreadable (black window, gray text). **Fix:** the dialog, status buttons, small buttons and close button now set their own `background` and `color`, and `:root` declares `color-scheme: light`. The same `color-scheme` line was added to the earlier projects as a precaution.
