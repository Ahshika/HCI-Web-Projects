# Architecture — Budget Buddy

## State → render

Two pieces of data drive the whole app:

```js
let budget = 3000;          // a number (0 = not set yet)
let expenses = [ … ];       // array of { id, name, amount, category, date }
```

Every value on the dashboard — total spent, remaining, percentage, warning level, category totals — is **calculated** from these two each time the page is redrawn. Nothing derived is stored. After any change, `refreshAll()` redraws:

```js
function refreshAll() {
  renderDashboard();     // cards + progress/warning + category chart
  renderExpenseList();   // list + summary line
  updateBudgetForm();    // budget field and its button text
}
```

## Settings at the top

```js
const CURRENCY = "EGP";
const WARNING_PERCENT = 70;
const DANGER_PERCENT = 90;
const MAX_AMOUNT = 1000000;
const categories = [ { name, icon, color, light }, … ];
```

Named constants instead of "magic numbers" make the rules visible and easy to change in one place (for example a different currency or warning level).

## Money handling

JavaScript stores numbers in binary, so `0.1 + 0.2` is `0.30000000000000004`. Budget Buddy avoids showing or comparing such values:

- every amount is rounded to cents when saved (`roundMoney`);
- every total is rounded after adding (`getTotalExpenses`, category totals);
- amounts are displayed with exactly two decimals and thousands separators (`formatMoney`).

## Layers

| Layer | Functions |
|---|---|
| Storage | `loadBudget`, `loadExpenses`, `saveData` |
| Money and date helpers | `roundMoney`, `formatMoney`, `hasValidDecimals`, `getTotalExpenses`, `getTodayString`, `formatDate` |
| UI helpers | `createElement`, `showMoney`, `showMessage`, `showError`, `clearError`, `getCategory` |
| Logic | `saveBudget`, `addExpense`, `deleteExpense`, `getSortedExpenses` |
| Rendering | `refreshAll`, `renderDashboard`, `renderProgress`, `renderCategoryBars`, `renderExpenseList`, `createExpenseItem`, `updateBudgetForm`, `createCategoryOptions`, `createFilterOptions` |

## Warning model

```
percent = round(spent / budget × 100)

budget = 0            → "Set your monthly budget…"     (blue)
percent <  70         → "✅ You are on track"           (green)
70 ≤ percent < 90     → "⚠️ Careful: …"                 (orange)
90 ≤ percent < 100    → "🚨 Warning: … Only X left!"    (red)
percent ≥ 100         → "⛔ Over budget! / whole budget used" (red)
```

The bar's width is capped at 100 %, but the percentage number shows the real value (e.g. 110 %).
