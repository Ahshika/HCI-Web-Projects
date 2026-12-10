# Testing Explanation — Habit Tracker

## Method

Functional tests in the Chromium-based browser built into the Claude desktop app, served by `python -m http.server`. A script operated the real page (chips, form, check buttons, delete). To test streaks and the weekly chart, which need past days, habits **with a prepared history** (completions on earlier dates) were written into the app's data and the page was redrawn. Every expected value was then **calculated by hand** and compared. Screenshots at 1280 px and 375 px. The test day was **Saturday 28 November 2026**, so the Sun–Thu habit had a rest day.

**Limitations:** not saved as an automated suite; Chromium only; no screen reader.

## Results — daily use

| # | Test | Expected | Result |
|---|---|---|---|
| 1 | No habits | "👋 Add your first habit…" and an empty-state message | PASS |
| 2 | Submit empty | "Please enter a habit name." + "Please choose a category." | PASS |
| 3 | Name "ab" | "must be at least 3 characters" | PASS |
| 4 | Tap the "💧 Drink water" chip | Name filled, Health selected | PASS |
| 5 | Add "drink 8 GLASSES of water" again | "You already track this habit." | PASS |
| 6 | Add a Weekdays habit and a daily habit | 3 habits; 0 done; 2 remaining (weekdays habit rests on Saturday) | PASS |
| 7 | Weekdays habit on Saturday | Button "😌 Rest day: not scheduled today", disabled | PASS |
| 8 | Mark one done | 1 done, 1 left, 50 %; card class `done pop`; focus stays on its button | PASS |
| 9 | Mark the other | 100 %; celebration banner; toast "🎉 All habits done…"; "🏆 Perfect day!" | PASS |
| 10 | Undo | Back to 1 done; banner hidden; toast "… marked as not done." | PASS |

## Results — history, streaks and chart

Prepared data (today = Sat): *Daily reading* done Fri, Thu, Wed; *Gym* (Sun–Thu) done Thu, Wed; *Meditate* done Thu only; *New habit* created today.

| # | Check | Hand calculation | App | Result |
|---|---|---|---|---|
| 11 | Reading streak | Fri ✓ Thu ✓ Wed ✓ Tue ✗ → 3 (today pending does not break it) | 3 | PASS |
| 12 | Gym streak | Sat rest, Fri rest, Thu ✓, Wed ✓, Tue ✗ → 2 | 2 | PASS |
| 13 | Meditate streak | Fri ✗ → 0 | 0 | PASS |
| 14 | Chart Wed / Thu / Fri / Today | 2/3, 3/3, 1/2 (gym rests), 0/3 | 67 %, 100 %, 50 %, 0 % | PASS |
| 15 | Weekly % | Done 0+0+0+2+3+1 = 6; scheduled 3+3+3+3+3+2 = 17 (+0 for today) → 35 % | 35 % | PASS |
| 16 | Mark reading today | Streak 4; weekly 7/18 → 39 %; toast "🔥 4 days in a row!" | 4, 39 % | PASS |
| 17 | Delete reading | Confirmation mentions "4-day streak" | Yes | PASS |
| 18 | Dots | Gym: missed, missed, missed, done, done, rest, rest | Matches | PASS |

## Results — layout

| # | Test | Result |
|---|---|---|
| 19 | Phone 375 px: no horizontal scrolling | PASS |
| 20 | Last dot label reads "Today" | **FAIL → fixed → PASS** |

## Bug found and fixed

**Test 20:** every dot label was cut to 3 letters with `slice(0, 3)`, so "Today" showed as "Tod". The day names are already 3 letters, so the `slice` was removed; "Today" now fits on a 375 px screen.
