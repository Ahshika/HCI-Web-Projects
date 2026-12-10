# Data Flow — Budget Buddy

## Stored data

| LocalStorage key | Contents |
|---|---|
| `budget` | The budget as text, e.g. `"3000"` |
| `expenses` | JSON array of expenses |

## From input to storage

```
"85"  (text in the amount field)
  │  Number("85") → 85, checks (> 0, ≤ 1,000,000, ≤ 2 decimals)
  ▼
roundMoney(85) → 85
  ▼
expenses.push({ id, name: "Lunch", amount: 85, category: "Food", date: "2026-11-28" })
  ▼
saveData(): localStorage "budget" = String(budget), "expenses" = JSON.stringify(expenses)
```

## From storage to screen

```
expenses ─getTotalExpenses()─▶ spent ─▶ remaining = roundMoney(budget − spent)
                                     └─▶ percent = round(spent / budget × 100) ─▶ bar + warning
expenses ─per category totals─▶ category bars (share of spent)
expenses ─getSortedExpenses()─▶ filter by category ─▶ list rows + summary
```

## Transformations

| Data | From → To | Function |
|---|---|---|
| Typed amount | `"12.5"` → `12.5` | `Number()` |
| Rounding | `0.1 + 0.2` → `0.3` | `roundMoney` (`Math.round(value * 100) / 100`) |
| Display | `1234.5` → `"1,234.50"` | `formatMoney` (`toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })`) |
| Display with currency | `"1,234.50"` + small `EGP` | `showMoney` |
| Expense amount in the list | `85` → `"-85.00 EGP"` | `createExpenseItem` (minus sign = money going out) |
| Date | `"2026-11-28"` → `"Sat, Nov 28, 2026"` | `formatDate` |
| Category | `"Food"` → `{ icon 🍔, color, light }` | `getCategory` |

## Not stored

Totals, remaining balance, percentages, warning level and category totals are always recalculated, so they can never disagree with the list of expenses.
