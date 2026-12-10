# diet.js — line-by-line explanation

**What it is:** the JavaScript of the "Diet Plan" page (`diet.html`).
**Why it exists:** turns body data (weight, height, age, gender, optional InBody body fat %, activity, goal) into BMI, daily calories, macros and a meal split.
**Depends on:** nothing else (it does not use `data.js`).

---

## 1. Constants

```js
const ACTIVITY_FACTORS = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, veryActive: 1.9 };
```
An object used like a lookup table. The `<select id="activity">` values are exactly these keys, so `ACTIVITY_FACTORS[activity]` gives the number. These are the standard activity multipliers used with BMR.

```js
const GOAL_CALORIES = { lose: -500, maintain: 0, gain: 300 };
```
Calories added to/removed from the maintenance calories: about −500 per day for fat loss, +300 for slow muscle gain.

```js
const PROTEIN_GRAMS_PER_KG = 2;
const FAT_PERCENT = 0.25;
const CALORIES_PER_GRAM_PROTEIN = 4;
const CALORIES_PER_GRAM_CARBS = 4;
const CALORIES_PER_GRAM_FAT = 9;
```
Macro rules: 2 g protein per kg body weight (common for people who lift weights), 25% of calories from fat, the rest from carbs. 1 g of protein or carbs = 4 kcal, 1 g of fat = 9 kcal.

```js
const MEALS = [ { name: "Breakfast", percent: 0.25, ideas: "..." }, ... ];
```
Array of 4 meals. The percents add up to 1.00 (25% + 35% + 10% + 30%). `ideas` are simple food examples (no exact nutrition numbers are claimed).

---

## 2. Calculation functions

### `calculateBMI(weightKg, heightCm)`
- BMI = weight ÷ height². Height is converted from cm to metres first (`heightCm / 100`).
- Example (tested): 80 kg, 200 cm → 80 ÷ 4 = 20.

### `getBMICategory(bmi)`
- `< 18.5` Underweight, `< 25` Normal weight, `< 30` Overweight, else Obese (WHO adult categories).
- Each `if` returns immediately, so the checks run from smallest to largest.

### `calculateBMR(weightKg, heightCm, age, gender, bodyFat)`
BMR = calories the body burns at complete rest.
- `if (bodyFat > 0)` → the user entered InBody body fat, so we use **Katch-McArdle**, which is more accurate when body fat is known:
  - `leanMassKg = weightKg * (1 - bodyFat / 100)` — weight without fat.
  - `return 370 + 21.6 * leanMassKg`.
- Otherwise → **Mifflin-St Jeor**:
  - men: `10·weight + 6.25·height − 5·age + 5`
  - women: `10·weight + 6.25·height − 5·age − 161`
- Tested: male 80 kg/180 cm/25 y → 1805; female 60/165/30 → 1320.25; male 80 kg with 20% fat → 1752.4.

### `calculateMacros(calories, weightKg)`
1. `protein = 2 × weight`.
2. `fat = calories × 0.25 ÷ 9`.
3. `caloriesLeft = calories − protein×4 − fat×9` → what remains goes to carbs.
4. `carbs = Math.max(0, caloriesLeft ÷ 4)` — `Math.max(0, ...)` prevents a negative number of carbs if calories are very low.
5. Returns `{ protein, fat, carbs }` rounded with `Math.round`.
- Tested: 2798 kcal, 80 kg → protein 160 g, fat 78 g, carbs 365 g.

### `validateDietInputs(weight, height, age, bodyFat)`
- Returns an error message, or `""` (empty text) if everything is valid.
- `!(weight >= 30 && weight <= 300)` — true if the value is outside the range **or** empty/not a number (`NaN` fails every comparison).
- Body fat: `bodyFat === 0` means "left empty" (because `Number("")` is `0`), which is allowed; otherwise it must be 3–60.

---

## 3. `buildDietHtml(bmi, bmr, tdee, target, macros, usedInBody)`
Builds the result: 4 stat cards (BMI, BMR, maintenance calories, target calories — the target is highlighted with the class `highlight`), a note saying which formula was used, 3 macro cards, and a `<table>` of meals where each meal's calories = `target × meal.percent`. Ends with a "not medical advice" note (honest and responsible design).

`usedInBody ? "Katch-McArdle ..." : "Mifflin-St Jeor"` — the ternary operator picks the right text.

---

## 4. Events

### `showDietError(message)`
Same idea as `showError` in gym.js: `textContent` + `hidden`.

### `handleDietForm(event)`
1. `event.preventDefault()` — no page reload.
2. Reads all inputs; numbers through `Number(...)`.
3. Validates; on error shows the message and stops (`return`).
4. Calculates in order: BMI → BMR → `tdee = bmr × activity factor` → `target = round(tdee + goal calories)` → macros.
5. Writes the result into `#diet-results` and scrolls to it.

### Last line
`addEventListener("submit", handleDietForm)` connects the form to the function.
