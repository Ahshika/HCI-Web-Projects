# Security Implementation — Budget Buddy

## Scope

A local, single-user app: no server, login, payments, bank connections, network requests or secrets. It records amounts the user types; it never handles real money or card data.

| Risk | Applies? |
|---|---|
| XSS through expense names | Yes |
| Invalid amounts / dates | Yes |
| Damaged storage | Yes |
| Accidental deletion or overspending | Yes (HCI) |
| Payment data, authentication, server attacks | No |

## 1. Safe output — IMPLEMENTED, TESTED

Expense names are displayed with `textContent` (`createElement`). A name `<img src=x onerror=alert(1)>` was shown as text and created no image (tested). `innerHTML` is only used with `""`.

## 2. Input validation — IMPLEMENTED, TESTED

| Field | Checks |
|---|---|
| Budget | Required; a number > 0; ≤ 1,000,000; ≤ 2 decimals |
| Expense name | Required; ≥ 2 characters; ≤ 40 |
| Amount | Required; a number > 0; ≤ 1,000,000; ≤ 2 decimals |
| Date | Required; not in the future (also `max` on the input) |
| Category | One of the generated radio buttons |

`isNaN(amount)` catches values that are not numbers. `hasValidDecimals` checks the **typed text**, because a number like `12.345` would otherwise be silently rounded.

## 3. Reliable money values — IMPLEMENTED, TESTED

Amounts and totals are rounded to cents, so displayed totals are exact (0.1 + 0.2 showed 0.30 in testing).

## 4. Confirmations — IMPLEMENTED, TESTED

- Before adding an expense that exceeds the remaining budget (declining adds nothing — tested).
- Before saving a budget lower than current spending.
- Before deleting an expense.

## 5. Privacy

No data leaves the device; no external scripts, cookies or analytics. LocalStorage is readable by anyone using the same browser profile.

## Remaining risks

| Item | Status |
|---|---|
| Manual editing of LocalStorage | NOT HANDLED (affects only the user's own copy) |
| Automated scanners | NOT TESTED (no server code or secrets) |
