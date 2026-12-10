# Project Structure — Budget Buddy

```
BudgetBuddy/
├── index.html    Header, dashboard (cards, progress, category chart), budget form, expense form, expense list, toast
├── style.css     Theme, stat cards, progress bar with marks, warning levels, chart bars, category buttons, list, responsive
├── script.js     Constants, storage, money helpers, rendering, validation, warnings, filtering
└── explain/      This documentation
```

| File | Lines (approx.) | Responsibility |
|---|---|---|
| `index.html` | 147 | Page structure |
| `style.css` | 474 | Look and responsive layout |
| `script.js` | 626 | All behavior |

## Sections inside `script.js`

1. Settings: `CURRENCY`, `WARNING_PERCENT`, `DANGER_PERCENT`, `MAX_AMOUNT`, `categories`
2. Data: `budget`, `expenses`
3. Storage: `loadBudget`, `loadExpenses`, `saveData`
4. Helpers: `createId`, `roundMoney`, `formatMoney`, `getTodayString`, `formatDate`, `getCategory`, `getTotalExpenses`, `hasValidDecimals`, `createElement`, `showMoney`, `showMessage`, `showError`, `clearError`
5. Dashboard: `renderDashboard`, `renderProgress`, `renderCategoryBars`
6. Budget: `saveBudget`, `updateBudgetForm`
7. Expenses: `createCategoryOptions`, `getSelectedCategory`, `addExpense`
8. List: `createFilterOptions`, `getSortedExpenses`, `renderExpenseList`, `createExpenseItem`, `deleteExpense`
9. Start-up: `refreshAll`
