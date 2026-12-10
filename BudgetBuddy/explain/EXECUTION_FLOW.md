# Execution Flow — Budget Buddy

## 1. Page load

1. HTML built, CSS applied, `script.js` runs.
2. Constants defined; `budget = loadBudget()`, `expenses = loadExpenses()`.
3. Listeners attached: budget field and form, expense fields and form, category filter.
4. The expense date input gets `max = today` and `value = today`.
5. The currency name ("EGP") is written into the form labels.
6. `createCategoryOptions()` builds the 6 category buttons; `createFilterOptions()` fills the filter.
7. `refreshAll()` draws everything.

## 2. Setting the budget

Submit → `saveBudget()`:
1. Validate: not empty → a number > 0 → not above 1,000,000 → at most 2 decimals.
2. If the new budget is lower than what was already spent → confirm ("Your expenses (… EGP) are already higher than this budget. Save it anyway?"). Cancel → stop.
3. `budget = roundMoney(amount)`, save, refresh, toast "Monthly budget saved: 3,000.00 EGP 🎯".

## 3. Adding an expense

Submit → `addExpense()`:
1. Validate name, amount, date, category; show all errors at once; focus the first wrong field.
2. If a budget is set and the amount is more than what remains → confirm ("This expense will put you over your budget by 285.30 EGP. Add it anyway?"). Cancel → nothing is added.
3. Push `{ id, name, amount (rounded), category, date }`, save.
4. Clear name, amount and category (the **date is kept**), refresh, toast "Added: Lunch (85.00 EGP) ✅", focus the name field.

## 4. What refresh shows

- Cards: budget, spent, remaining (red if negative), count.
- Progress bar width and color, percentage, warning message.
- Category chart: one bar per category with amount and share of spending.
- List: newest first, filtered by the selected category, with a summary line.
- Budget field: shows the saved budget; button "Update Budget".

## 5. Filtering

Changing the category filter → `renderExpenseList()` → only that category's expenses and their total.

## 6. Deleting

Delete → confirm with name and amount → remove → save → refresh → toast "Expense deleted 🗑️". The totals, bar and warning update immediately (a warning may go away).
