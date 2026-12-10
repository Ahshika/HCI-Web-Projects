# tests/ — explanation

These files are **not** part of the website. They are used to prove the website works.

## tests/playwright.config.js
Settings for Playwright (a free, open-source browser-testing tool):
- `testDir: "."` — the tests are in this folder.
- `channel: "msedge"` — run the tests in the Microsoft Edge browser already installed on Windows.
- `reporter` — print a list, and save an HTML report and a JSON file inside `test-results/`.
- `screenshot: "only-on-failure"` — save a picture if a test fails.

## tests/gymmatch.spec.js
- `pageUrl(fileName)` — builds a `file://` address to open a page from the project folder.
- `watchErrors(page)` — collects any JavaScript error the page prints, so a test can fail if there is one.
- Test groups:
  1. **Home page** — loads, buttons and nav links go to the right pages, no JS errors.
  2. **Gym logic functions** — runs the real functions inside the page: distance (0 for the same point, ~11.1 km for 0.1° latitude), travel time (25 km → 60 min, very close → 1 min), `formatHour`, the split for 2–6 days, `isOpenAt` at the opening/closing hour, required and missing equipment, unknown area → `null`.
  3. **Find My Gym page** — error with no area, error with a negative budget, Smouha + 800 EGP picks the Smouha gym with a 3-day Full Body plan, scores are sorted high → low, a closed gym and an over-budget gym show the right reasons, 4 days gives Upper/Lower/Upper/Lower.
  4. **Diet logic functions** — BMI, BMI categories, BMR for male, female and with InBody body fat, macros, carbs never negative, every validation message.
  5. **Diet Plan page** — full plan (2798 kcal, 160/365/78 g), Katch-McArdle with body fat + "lose" goal (2216 kcal), wrong weight error, empty form error.
  6. **Phone screen** — no sideways scrolling at 375 px width on all 3 pages; form fields stay white when the system is in dark mode.

## How to run
```powershell
cd tests
$env:NODE_PATH = (npm root -g)
npx playwright test --config playwright.config.js
```
