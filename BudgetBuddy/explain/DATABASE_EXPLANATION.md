# Data Storage (LocalStorage) — Budget Buddy

No database. Data is saved in the browser's LocalStorage.

## Keys

| Key | Type | Example |
|---|---|---|
| `budget` | Number saved as text | `"3000"` |
| `expenses` | JSON array | `[{"id":1795865563001,"name":"Lunch","amount":85,"category":"Food","date":"2026-11-28"}]` |

## Expense fields

| Field | Type | Rules |
|---|---|---|
| `id` | Number | Unique (`createId`) |
| `name` | String | 2–40 characters |
| `amount` | Number | > 0, ≤ 1,000,000, rounded to 2 decimals |
| `category` | String | One of the 6 categories |
| `date` | `"YYYY-MM-DD"` | Not in the future |

## Loading

- `loadBudget()` → `Number(localStorage.getItem("budget"))`. Missing (`null` → 0), damaged (`NaN`) or ≤ 0 → returns `0` ("not set"). The check `saved > 0` is false for `NaN`, so a damaged value is handled without `try/catch`.
- `loadExpenses()` → parsed array, or `[]` if missing or damaged (`try/catch`).

## Saving

`saveData()` writes both keys after every change.

## Properties

Per browser, not synced, not encrypted, cleared with browser data. Amounts are personal but not secret; the app is not meant for bank details (it never asks for them).
