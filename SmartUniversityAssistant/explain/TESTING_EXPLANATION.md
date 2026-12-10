# Testing Explanation — Smart University Assistant

## Method

Functional tests were run in the Chromium-based browser built into the Claude desktop app, with the page served locally by `python -m http.server`. A script drove the real page like a user: it filled fields, submitted forms with `requestSubmit()`, clicked buttons, and then read the page and LocalStorage. Screenshots were taken at desktop size and at 375 px (phone) width.

**Limitations:** the scripts were run interactively and are not saved as an automated suite; only Chromium was used; no screen reader was used.

## Results

| # | Test | Expected | Result |
|---|---|---|---|
| 1 | Schedule / Exams / Assignments with no subjects | Yellow hint shown, forms disabled | PASS |
| 2 | Empty subject form | "Please enter the subject name." and "Please enter the instructor name." | PASS |
| 3 | Add 3 subjects; add "hci" when "HCI" exists | 3 cards; duplicate error | PASS |
| 4 | Edit "Databases" → "Database Systems" | Form switches to edit mode; card updated | PASS |
| 5 | Lecture with end 09:00 before start 10:00 | "The end time must be after the start time." | PASS |
| 6 | Overlapping lecture on the same day | "This time overlaps with HCI (9:00 AM – 10:30 AM) on Saturday." | PASS |
| 7 | Lecture without location | "Please enter the location." | PASS |
| 8 | Today's column | Labelled "Saturday (Today)" and highlighted | PASS |
| 9 | Exam dated 2020-01-01 | "The exam date cannot be in the past." | PASS |
| 10 | 3 exams | Sorted by date: Tomorrow, In 5 days, In 10 days | PASS |
| 11 | Empty assignment form | Title and deadline errors | PASS |
| 12 | Assignment titled `<img src=x onerror=alert(1)>` | Shown as text, no image element | PASS |
| 13 | Tick an assignment | Status "Completed", pending count drops | PASS |
| 14 | Dashboard | 3 subjects, 3 upcoming exams, 2 pending, 2 lectures today | PASS |
| 15 | Profile "Ahmed", "Fall 2026" | "Welcome, Ahmed! 👋", "Semester: Fall 2026" | PASS |
| 16 | Delete a subject with linked items | Subject and its lecture, exam and assignment removed | PASS |
| 17 | Grades: empty, 60/50, −1/50, 10/0 | Matching error messages | PASS |
| 18 | Grades: 42/50, 20/50, 33.5/50 | 84 % Very Good, 40 % Fail, 67 % Good | PASS |
| 19 | Refresh | All data and profile restored | PASS |
| 20 | Phone width 375 px, every section | No horizontal scrolling | **FAIL → fixed → PASS** |

## Bugs found and fixed

1. **Mobile navigation:** on phones the logo read "UniversityAssistant" (no space) and the "Schedule" label was cut off. Fixed by putting a space after the `<br>` and showing nav icons above the text on small screens.
2. **Horizontal scrolling on Exams and Assignments (phone):** the hidden "Actions" column header uses the `.sr-only` class, which is `position: absolute`. Without a positioned parent it was placed relative to the page, outside the scrolling table box, and made the page wider (394 px and 490 px on a 375 px screen). Fixed by adding `position: relative` to `.table-wrapper`. Re-measured: every section is exactly 375 px wide.

## How to test it yourself

Add two subjects, a lecture for today, an exam next week and an assignment due tomorrow, then check the dashboard. Try the error cases listed above and refresh the page.
