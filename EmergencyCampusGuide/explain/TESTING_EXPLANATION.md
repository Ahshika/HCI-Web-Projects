# Testing Explanation — Emergency Campus Guide

## Method

Functional tests in the Chromium-based browser built into the Claude desktop app, served by `python -m http.server`. A script clicked the real buttons, cards and markers, typed into the search boxes, and read the page. It also listened for JavaScript errors during the whole run. Screenshots at 1280 px and 375 px.

**Limitations:** not saved as an automated suite; Chromium only; call links were checked for the correct `tel:` address but no real call was made; no screen reader.

## Results

| # | Test | Expected | Result |
|---|---|---|---|
| 1 | Home contacts | Ambulance/Fire/Police with `tel:123`, `tel:180`, `tel:122`; campus extensions as labels | PASS |
| 2 | Important locations | 5 entries with map buttons | PASS |
| 3 | Search "LAB" | 2 results: Computer Labs, Science Laboratories (case-insensitive) | PASS |
| 4 | Search "xyz" | "0 results…" and "No location found. Try a shorter word…" | PASS |
| 5 | Empty search | "Showing all 11 locations" | PASS |
| 6 | Home search "library" | Locations page with Central Library | PASS |
| 7 | "Show on map" on a card | Map tab, Library marker selected, details shown | PASS |
| 8 | 11 markers; click Medical Unit | Details with building, floor, "Open 24 hours ● Open now", phone, call link `tel:123`; exactly one marker selected | PASS |
| 9 | Quick access "Security Office" | Map with Security selected | PASS |
| 10 | Header Emergency button | Emergency page | PASS |
| 11 | Each emergency card | Correct title, 4–5 steps, call button (none for Lost Student), map button; only that card active; `aria-expanded="true"` | PASS |
| 12 | Guide "Show … on map" (security) | Map with Security selected | PASS |
| 13 | Markers inside the map box | All 11 inside | PASS |
| 14 | Open now on Saturday 13:41 | Library open (Sat–Thu), Computer Labs and Cafeteria closed (Sun–Thu), Medical open (24 h) | PASS |
| 15 | Phone width 375 px on all 4 pages | No horizontal scrolling | PASS |
| 16 | Markers at phone width | 30 px each, no two overlapping | PASS |
| 17 | JavaScript errors during the run | None | PASS |

No bugs were found in this project's testing. Before testing, two variables that were set but never read (dead code) were removed, and a `scroll-margin-top` was added so the sticky header does not cover the guide or the map after scrolling.
