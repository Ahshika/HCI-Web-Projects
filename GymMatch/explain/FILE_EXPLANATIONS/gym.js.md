# gym.js — line-by-line explanation

**What it is:** the JavaScript of the "Find My Gym" page (`gym.html`).
**Why it exists:** it reads the user's choices, scores every gym, shows the ranked gyms and builds the workout plan.
**Depends on:** `data.js` (the variables `areas`, `gyms`, `splits`). `gym.html` loads `data.js` first, then `gym.js`, so these variables already exist when `gym.js` runs.

---

## 1. Constants (top of the file)

```js
const AVERAGE_SPEED_KMH = 25;
```
`const` makes a value that cannot be changed later. 25 km/h is an assumed average car speed inside Alexandria. It is used only to *estimate* travel time.

```js
const START_SCORE = 100;
const POINTS_LOST_PER_KM = 4;
const POINTS_LOST_IF_CLOSED = 40;
const POINTS_LOST_PER_MISSING_MACHINE = 10;
const POINTS_LOST_IF_OVER_BUDGET = 25;
```
The scoring rules. Every gym starts with 100 points and loses points for each problem. They are named constants (not numbers hidden inside the code) so anyone can read and change the rules in one place. Being **closed at your time** costs the most (40) because you simply cannot train there.

---

## 2. Helper functions

### `toRadians(degrees)`
- **Input:** `degrees` (number). **Output:** the same angle in radians (number).
- `Math.sin` and `Math.cos` in JavaScript work with radians, not degrees. Formula: `degrees * Math.PI / 180`.
- Called by `getDistanceKm`.

### `getDistanceKm(lat1, lng1, lat2, lng2)`
- **Inputs:** latitude/longitude of point 1 and point 2 (numbers, degrees).
- **Output:** straight-line distance in kilometres (number).
- **Formula:** Haversine — the standard formula for distance between two points on a sphere.
  - `earthRadiusKm = 6371` — average radius of the Earth.
  - `dLat`, `dLng` — the difference between the two points, converted to radians.
  - `a = sin²(dLat/2) + cos(lat1)·cos(lat2)·sin²(dLng/2)` — written as `Math.sin(x) * Math.sin(x)` to keep it simple.
  - `c = 2 · atan2(√a, √(1−a))` — the angle between the points seen from the centre of the Earth.
  - `return earthRadiusKm * c` — angle × radius = distance.
- **Why straight-line?** Real road distance needs a map service on the internet (an API). The project must work with HTML/CSS/JS only, so we use the straight line and say clearly that it is an estimate.
- Called by `evaluateGym`.

### `getTravelMinutes(distanceKm)`
- **Input:** distance in km. **Output:** whole minutes (number, at least 1).
- `distanceKm / AVERAGE_SPEED_KMH` gives hours; `* 60` gives minutes; `Math.round` removes decimals.
- `Math.max(1, ...)` makes sure a very close gym shows "1 min", not "0 min" (found during visual testing).

### `formatHour(hour)`
- **Input:** hour in 24-hour form (0–24). **Output:** text like `"6 PM"`.
- `if (hour === 0 || hour === 24)` → `"12 AM"` (midnight). `===` checks value **and** type.
- `if (hour === 12)` → `"12 PM"` (noon).
- `if (hour < 12)` → morning, e.g. `9` → `"9 AM"`. `+` joins a number and a string.
- Otherwise → afternoon/evening: `hour - 12`, e.g. `18` → `"6 PM"`.
- Each `if` ends with `return`, so the function stops at the first matching case (no `else` needed).

### `getSplitForDays(days)`
- **Input:** training days per week (2–6). **Output:** one split object from `splits`.
- 2–3 days → `splits.fullBody` (train everything each session).
- 4 days → `splits.upperLower`.
- 5–6 days → `splits.pushPullLegs`.
- Reason: with few days each muscle must be trained every session; with more days each day can focus on fewer muscles.

### `getRequiredEquipment(split)`
- **Input:** a split object. **Output:** array of equipment names, no repeats, without `"Bodyweight"`.
- `const required = [];` — empty list to fill.
- Outer `for` loop goes over each day (`split.days[i]`); inner `for` loop goes over that day's exercises.
- `if (item !== "Bodyweight" && !required.includes(item))` — add the machine only if it really is a machine **and** it is not already in the list. `includes` checks if an array contains a value; `!` means "not"; `&&` means both conditions must be true.
- Used to know which machines the gym must have.

### `isOpenAt(gym, hour)`
- **Output:** `true` or `false`.
- `hour >= gym.openHour && hour < gym.closeHour` — open from the opening hour, and closed starting from the closing hour. Example: a gym open 10–22 is open at 10 but not at 22.

### `getMissingEquipment(gym, requiredEquipment)`
- **Output:** array of the required machines the gym does **not** have.
- Loops over the required list and pushes every item that `gym.equipment` does not include.

### `findArea(areaName)`
- **Output:** the area object whose `name` matches, or `null` if none matches.
- Used to turn the text chosen in the drop-down into an object with coordinates. Returning `null` lets the form detect a missing/invalid choice.

---

## 3. `evaluateGym(gym, userArea, hour, budget, requiredEquipment)`

The heart of the recommendation.

1. Calculates `distance`, `minutes`, `open`, `missing`, `withinBudget` using the helpers above.
2. `let score = START_SCORE;` — `let` (not `const`) because the score changes.
3. Subtracts `distance * 4`.
4. If not open → subtract 40.
5. Subtracts `10 × number of missing machines`.
6. If over budget → subtract 25.
7. Returns an object with everything (the gym, the numbers, and the rounded score) so the display functions do not need to calculate anything again.

**Example (tested):** living in Smouha with an 800 EGP budget at 6 PM → the Smouha gym is 0.2 km away, open, has every machine and costs 700 → score 99 → best match.

---

## 4. Functions that build the results (HTML)

### `buildReasonsHtml(result, hour, budget)`
Builds a `<ul>` list explaining the score. Each line gets the class `good` (green) or `bad` (red). This is an **HCI** decision: the user sees *why* a gym is recommended, not just a number (transparency builds trust).
- `result.distance.toFixed(1)` → one decimal place, e.g. `4.4`.
- `result.missing.join(", ")` → turns `["Squat Rack","Barbell"]` into `"Squat Rack, Barbell"`.
- `(result.gym.price - budget)` → how much over budget.

### `buildGymCard(result, hour, budget, isBest)`
Builds one card. `isBest ? " best" : ""` is the conditional (ternary) operator: if `isBest` is true add the class `best` (orange border) and the "Best match for you" badge.

### `buildPlanHtml(split, days)`
- Loops `days` times. `split.days[i % split.days.length]` — `%` is the remainder operator. With Upper/Lower (2 days in the split) and 4 training days: i = 0,1,2,3 → 0,1,0,1 → Upper, Lower, Upper, Lower. It repeats the split in order.
- Inner loop writes each exercise and its sets.

---

## 5. Page setup and events

### `fillAreaOptions()` / `fillHourOptions()`
Create `<option>` elements with `document.createElement("option")`, set `value` and `textContent`, then `appendChild` to the `<select>`. The lists come from the data, so adding an area to `data.js` adds it to the page automatically. Hours 6 → 23; default `"18"` (6 PM).

### `showError(message)`
Puts the message in `#gym-error` using `textContent` (safe: text is never treated as HTML). `errorBox.hidden = message === ""` hides the box when there is no error.

### `handleGymForm(event)` — runs when the user presses "Find my gym"
1. `event.preventDefault()` — stops the browser from reloading the page (the default action of a form).
2. Reads the 4 inputs. `Number(...)` turns the text from the input into a number.
3. **Validation:** area must exist, days 2–6, budget 100–10000. `!(budget >= 100 && budget <= 10000)` is also true when the budget is empty or not a number (`NaN`), because any comparison with `NaN` is false. On error → show message and `return` (stop).
4. Gets the split and the required machines.
5. Evaluates every gym in a `for` loop into `results`.
6. `results.sort(function (a, b) { return b.score - a.score; })` — sorts from highest to lowest score (a positive result puts `b` first).
7. Builds the cards; the first card (`i === 0`) is the best.
8. Writes the HTML into `#gym-results` and `#plan-results` with `innerHTML`, then scrolls to the results.

### Last 3 lines
Run once when the page loads: fill the two drop-downs, then `addEventListener("submit", handleGymForm)` connects the form to the function.
