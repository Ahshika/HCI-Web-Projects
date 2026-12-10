# Testing Explanation — Digital Student ID

## Method

Functional tests in the Chromium-based browser built into the Claude desktop app, served by `python -m http.server`. A script operated the real page: clicked tiles, the card and buttons, filled and submitted the form, uploaded a generated 900 × 1200 image and a PDF, and answered the confirmation dialogs. `window.print` was replaced by a recorder during the run so the test could check that it was called without opening the print window. Screenshots at 1280 px, 375 px and an A4-landscape-sized window.

**Limitations:** not saved as an automated suite; Chromium only; no screen reader; the real print dialog was not opened (see test 20).

## Results

| # | Test | Expected | Result |
|---|---|---|---|
| 1 | Dashboard (sample student) | "Welcome, Sara! 👋", "ID 20231045 · Faculty of Computer Science", initials "SM" | PASS |
| 2 | Four quick-access tiles + back buttons | Schedule 7 rows (header + 6), Subjects 6 tiles, Services 6 tiles, Info 7 details; Dashboard tab stays highlighted | PASS |
| 3 | Card front | Name, ID 20231045, "Horizon University", "2026/2027" | PASS |
| 4 | QR pattern | 441 cells (21 × 21), about half dark | PASS |
| 5 | Click the card | Flipped; label "…back side…" | PASS |
| 6 | Flip button | Back to the front | PASS |
| 7 | Show Details / Hide Details | Panel with 7 rows; button text and `aria-expanded` change | PASS |
| 8 | Print button | `window.print()` called | PASS |
| 9 | Save with empty name, ID and department | Three "Please enter…" errors | PASS |
| 10 | Name "Sara", ID "12ab", department "X" | "first and last name", "only numbers", "too short" | PASS |
| 11 | Name "Sara M0hamed", ID "123" | "only letters and spaces", "6 to 10 digits"; focus on the name | PASS |
| 12 | Change a field, then click another tab and answer **Cancel** | Stays on Edit Profile; question "You have unsaved changes…" | PASS |
| 13 | Save a valid new profile | Toast; card shows new name, ID and faculty; initials "OK"; QR pattern changed | PASS |
| 14 | Change the department, then Undo | Value restored; "Changes undone ↩" | PASS |
| 15 | Upload a photo | Preview in the form; **not** on the card before saving | PASS |
| 16 | Save | Photo on the card and dashboard; stored size about 4 KB | PASS |
| 17 | Upload a PDF | "Please choose an image file (JPG or PNG)." | PASS |
| 18 | Refresh | Profile restored | PASS |
| 19 | Phone width 375 px, all 7 pages; card contents | No horizontal scrolling; nothing overflows the card | PASS |
| 20 | Print layout (print CSS applied on screen, card flipped) | Only the card; front and back side by side, both upright, 472 × 298 px each | PASS |

No bugs were found in this project's testing. Test 20 checks the print layout by applying the print CSS rules on screen; the real browser print window should be checked once by hand (**Ctrl+P**).
