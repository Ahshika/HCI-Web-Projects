# Testing Explanation — Life Organizer

## How the app was tested

The app was tested **functionally in a real browser**: the Chromium-based browser built into the Claude desktop app. The page was served locally (`python -m http.server`) and every feature was exercised by a script that used the real page the way a user does: setting form values, submitting forms with `requestSubmit()`, clicking buttons with `.click()`, and then reading what appeared on the page and in LocalStorage.

Screenshots were taken at desktop size and at phone size (375 px wide) to check the layout.

**Limitations of this testing:** the test scripts were run interactively and were not saved as an automated test suite (there is no Playwright/Vitest test file in the project). Only one browser engine (Chromium) was used. No screen-reader software was used.

## What was checked

| # | Test | Expected | Result |
|---|---|---|---|
| 1 | Submit the task form empty | "Please enter a task title." under the title | PASS |
| 2 | Due date 2020-01-01 | "The due date cannot be in the past." | PASS |
| 3 | Add 4 valid tasks | 4 cards appear, toast confirms | PASS |
| 4 | Title `<b>xss</b>` | Shown as plain text, no HTML element created | PASS |
| 5 | Complete one task | Stats 4 / 1 / 3, "25% of your tasks are completed" | PASS |
| 6 | Today's tasks list | Only tasks due today, completed ones marked "(done)" | PASS |
| 7 | Filters | Pending 3, Completed 1, High 2, All 4 | PASS |
| 8 | Delete a task (confirm = OK) | 3 tasks remain, total updates | PASS |
| 9 | Goal form empty | "Please write your goal first." | PASS |
| 10 | Add 2 goals, complete the first | Only the first is marked achieved | **FAIL → fixed → PASS** |
| 11 | Refresh the page | Tasks, goals and progress are restored | PASS |
| 12 | Phone width 375 px | Sidebar becomes a top bar, cards stack, no sideways scrolling | PASS |
| 13 | Dark-mode browser | Form controls stay readable (`color-scheme: light`) | PASS |

## Bug found by testing

**Test 10 failed at first.** Two goals added in the same millisecond received the same id from `Date.now()`, so completing or deleting one affected both. **Fix:** the `createId()` helper, which returns `Date.now()` but adds 1 if that number was already used. After the fix, all ids were unique and test 10 passed.

## How to test it yourself

1. Open `index.html`.
2. Try to add a task with an empty title, then with yesterday's date: you should see the red messages.
3. Add three tasks with different priorities, complete one, and check the numbers and the progress bar on the Dashboard.
4. Try each filter.
5. Refresh the page: everything should still be there.
6. Make the window narrow (or use the phone view in the browser's developer tools) and check the layout.
