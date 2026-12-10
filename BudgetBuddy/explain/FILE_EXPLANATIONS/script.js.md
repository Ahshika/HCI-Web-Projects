# `script.js` — Detailed Explanation (Budget Buddy)

Runs at the end of `<body>`. Defines settings, loads the budget and expenses, attaches listeners, builds the category buttons and filter, and draws the page. Plain JavaScript only.

Each function lists purpose/reason, callers, parameters, return value, side effects, edge cases, dependencies, and steps.

---

## Part 1 — Settings and categories

```js
const CURRENCY = "EGP";
const WARNING_PERCENT = 70;
const DANGER_PERCENT = 90;
const MAX_AMOUNT = 1000000;
const categories = [
  { name: "Food", icon: "🍔", color: "#c2410c", light: "#ffedd5" },
  …
  { name: "Other", icon: "📦", color: "#4b5563", light: "#e5e7eb" }
];
```

Names written in CAPITALS are a common convention for fixed settings. Each category has a main `color` (text and bars) and a `light` color (backgrounds) chosen so text stays readable.

## Part 2 — Data

```js
let budget = loadBudget();     // Number; 0 = not set
let expenses = loadExpenses(); // Array
```

---

## Part 3 — Storage

### `loadBudget()`
| | |
|---|---|
| Returns | The saved budget (Number > 0) or `0` |
| Steps | `saved = Number(localStorage.getItem("budget"))` → `if (saved > 0) return saved;` → `return 0` |
| Edge cases | Missing → `Number(null)` is `0` → returns 0. Damaged text → `NaN`; `NaN > 0` is `false` → returns 0 |

### `loadExpenses()`
Parsed array from `"expenses"`, or `[]` (missing or damaged, using `try/catch`).

### `saveData()`
Writes `String(budget)` and `JSON.stringify(expenses)`. Called after every change.

---

## Part 4 — Helpers

### `createId()` (+ `let lastId`)
Unique id from `Date.now()`, +1 if repeated.

### `roundMoney(value)` → Number
| | |
|---|---|
| Purpose | Round to 2 decimals (cents) |
| Formula | `Math.round(value * 100) / 100` |
| Example | `0.1 + 0.2` = `0.30000000000000004` → `0.3` |
| Why | Computers store decimals in binary, which creates tiny errors; rounding to cents removes them |
| Called from | `getTotalExpenses`, `renderDashboard`, `saveBudget`, `addExpense`, `renderCategoryBars`, `renderExpenseList` |

### `formatMoney(value)` → String
`value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })` → `1234.5` becomes `"1,234.50"`. Always 2 decimals and thousands separators.

### `getTodayString()` / `formatDate(dateString)`
Local `"YYYY-MM-DD"` for today; `"2026-11-28"` → `"Sat, Nov 28, 2026"` (built from parts to avoid time-zone shifts).

### `getCategory(name)` → category object
Loop over `categories`; if no match, return the last one ("Other") as a safe fallback.

### `getTotalExpenses()` → Number
Sum of all amounts with a `for` loop, then `roundMoney`.

### `hasValidDecimals(text)` → Boolean
| | |
|---|---|
| Purpose | Check that typed text has at most 2 digits after the decimal point |
| Steps | `dot = text.indexOf(".")`; no dot → `true`; otherwise `text.length - dot - 1 <= 2` (number of characters after the dot) |
| Why the text | `Number("12.345")` is `12.345`; checking the number later could not tell the user that they typed a third decimal |

### `createElement(tag, text, className)`
Element with `textContent` (safe) and optional class.

### `showMoney(elementId, value)`
Writes `formatMoney(value)` into the element and appends `<span class="currency">EGP</span>`, so the currency is smaller than the number (visual hierarchy).

### `showMessage(text, isError)` (+ `toastTimer`)
Toast for 3 s; red if `isError`.

### `showError(inputId, errorId, message)` / `clearError(inputId, errorId)`
Add/remove `invalid` on the input and write/clear the error text. Here the error element id is passed explicitly, because one error (`expense-category-error`) belongs to a group of buttons, not one input.

---

## Part 5 — Dashboard

### `renderDashboard()`
| | |
|---|---|
| Purpose | Update the four cards, the progress section and the category chart |
| Steps | 1) `spent = getTotalExpenses()`; `remaining = roundMoney(budget - spent)`. 2) `showMoney` for budget, spent and remaining; transaction count. 3) Remaining < 0 → add class `negative` (red), else remove it. 4) `renderProgress(spent, remaining)`. 5) `renderCategoryBars(spent)` |

### `renderProgress(spent, remaining)`
| | |
|---|---|
| Purpose | Progress bar, percentage, ARIA value and warning message |
| Parameters | `spent`, `remaining` — Numbers (already calculated, so they are not recalculated) |
| Edge case: no budget | Bar 0 %, message "👋 Set your monthly budget to start tracking your spending." (blue), and return — this also avoids dividing by zero |

Steps (budget set):
1. `percent = Math.round((spent / budget) * 100)`.
2. `barWidth = percent`, but at most 100 (a bar cannot be longer than full).
3. Set the fill width, the percentage text, and `aria-valuenow` on the `role="progressbar"` element.
4. Choose level:
   - `percent >= 100` → red bar and message. If `remaining < 0`: "⛔ Over budget! You spent 285.30 EGP more than your budget." (`-remaining` makes the overspend positive). If exactly 0: "⛔ You have used your whole budget…".
   - `percent >= DANGER_PERCENT` → red; "🚨 Warning: you have used 93% of your budget. Only 214.70 EGP left!"
   - `percent >= WARNING_PERCENT` → orange; "⚠️ Careful: you have used 73%…"
   - otherwise → green; "✅ You are on track. … left to spend."

The checks go from the highest level down, so the first true condition wins.

The message box has `role="status"` and `aria-live="polite"`, so screen readers announce changes in the warning.

### `renderCategoryBars(totalSpent)`
| | |
|---|---|
| Purpose | Bar chart of spending per category, HTML/CSS only |
| Edge case | Nothing spent → explanatory text instead of empty bars |
| Steps | For each category: sum its expenses (inner loop), round; `percent` = share of total spending; build a row: name with icon, a track with a fill whose `width` is the percentage and whose `background` is the category color, and "85.00 EGP (3%)" |
| Note | Percentages are shares of **spending** (they add up to about 100 %), not of the budget |

---

## Part 6 — Budget

`budgetInput` `input` listener clears its error; the form's `submit` calls `saveBudget()`.

### `saveBudget()`
| | |
|---|---|
| Purpose | Validate and save the monthly budget |
| Validation | Empty → "Please enter your monthly budget."; `isNaN` or ≤ 0 → "must be a number greater than 0"; > `MAX_AMOUNT` → "That looks too large…"; > 2 decimals → error |
| Extra check | If the new budget is less than what is already spent → `confirm`; Cancel → stop |
| Side effects | Sets `budget` (rounded), saves, refreshes, toast "Monthly budget saved: 3,000.00 EGP 🎯" |

The validation uses one variable `error` and an `if / else if` chain, so only the first problem is shown — the simplest message for a single field.

### `updateBudgetForm()`
Budget set → field shows it and the button says "Update Budget"; otherwise empty field and "Save Budget". The button text tells the user whether a budget already exists.

---

## Part 7 — Adding expenses

### `createCategoryOptions()`
For each category, builds `<label class="category-option"><input type="radio" name="category" value="Food"><span><span>🍔</span><span>Food</span></span></label>`. The label gets the CSS variables `--cat-color` and `--cat-light` so the selected style uses the category's color. Each radio's `change` clears the category error.

### `getSelectedCategory()` → name or `""`
Loops over the radios and returns the checked value.

### Date input set-up
`dateInput.max = getTodayString()` (no future dates in the picker) and `dateInput.value = getTodayString()` (default today). Each field has an `input` listener that clears its error.

### `addExpense()`
| | |
|---|---|
| Purpose | Validate, optionally confirm, and add an expense |
| Called from | Expense form `submit` |
| Side effects | Pushes, saves, partially clears the form, refreshes, toast, focus |

Steps:
1. Read name (trimmed), amount text, `Number(amountText)`, date, category. Clear all errors.
2. Name: empty → error; < 2 characters → error.
3. Amount: empty → error; `isNaN` or ≤ 0 → error; > `MAX_AMOUNT` → error; > 2 decimals → error.
4. Date: empty → error; after today → error.
5. Category: none → group error (red borders on all buttons).
6. If errors: red toast; focus the first wrong input, or the first category button; return.
7. **Over-budget check:** `remaining = roundMoney(budget - getTotalExpenses())`. If a budget is set and `amount > remaining`: question "This expense will put you over your budget by X EGP. Add it anyway?" — `X = amount - Math.max(remaining, 0)`; if already over (`remaining <= 0`), "You are already over your budget. Add this expense anyway?". Cancel → return.
8. Push `{ id, name, amount: roundMoney(amount), category, date }`; save.
9. Clear name, amount and the category selection; **keep the date** (several expenses are often from the same day).
10. `refreshAll()`; toast "Added: Lunch (85.00 EGP) ✅"; focus the name field.

---

## Part 8 — List, filter and delete

### `createFilterOptions()`
Adds an option per category (with icon) to `#category-filter`. Its `change` event calls `renderExpenseList`.

### `getSortedExpenses()` → Array
Copy (`slice()`) sorted by date descending; for the same date, the larger id (added later) first: `return b.id - a.id` (a negative/positive number tells `sort` the order).

### `renderExpenseList()`
| | |
|---|---|
| Steps | Clear the list; loop over sorted expenses; `continue` if the filter does not match; count and sum the shown ones; append `createExpenseItem(expense)`; write the summary "Showing 2 of 6 expenses · Total: 0.30 EGP" (empty when there are no expenses); empty messages: "No expenses yet. Add your first expense using the form above." or "No expenses in this category." |

### `createExpenseItem(expense)` → `<li>`
A grid row with: the icon in a colored square (`--cat-light`), the name, a meta line (colored category label + 📅 date), the amount `"-85.00 EGP"`, and a Delete button whose `aria-label` includes the name and amount ("Delete Lunch, 85.00 EGP"). The row sets `--cat-color`/`--cat-light` so all its parts use the category's colors.

### `deleteExpense(expense)`
Confirm `Delete "Lunch" (85.00 EGP)?` → rebuild `expenses` without it (loop + push) → save → refresh → toast.

---

## Part 9 — Start-up

```js
function refreshAll() {
  renderDashboard();
  renderExpenseList();
  updateBudgetForm();
}
// write "EGP" into every element with class "currency-name"
createCategoryOptions();
createFilterOptions();
refreshAll();
```

---

## Concepts used

| Concept | Where |
|---|---|
| Named constants | Settings at the top |
| `isNaN`, `Number()` | Amount validation |
| `Math.round`, `Math.max` | Money rounding; overspend amount |
| `toLocaleString` with options | Money formatting |
| Sort compare function | `getSortedExpenses` |
| CSS variables set from JS | Category colors |
| `if / else if` chains | Validation and warning levels |
