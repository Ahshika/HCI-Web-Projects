# Security Implementation — Habit Tracker

## Scope

Local, single-user, no server, login, network or secrets.

| Risk | Applies? |
|---|---|
| XSS through habit names | Yes |
| Invalid input | Yes |
| Damaged storage | Yes |
| Accidental deletion | Yes (HCI) |
| Server attacks, authentication, SQL | No |

## 1. Safe output — IMPLEMENTED

Habit names are displayed with `textContent` (`createElement`); `innerHTML` is only used with `""` to clear containers.

## 2. Input validation — IMPLEMENTED, TESTED

- Name: trimmed, required, at least 3 characters, at most 40, not a duplicate.
- Category: one of the generated radio buttons.
- Frequency: one of the generated options; `getFrequency` falls back to "Every day" for an unknown key.

## 3. Robustness — IMPLEMENTED

- `loadHabits` handles damaged JSON.
- `toggleToday` ignores unknown ids and unscheduled days even if called directly.
- `getStreak` stops after one year, so a damaged `createdOn` value cannot cause an endless loop.

## 4. Destructive actions — IMPLEMENTED, TESTED

Deleting asks for confirmation and mentions the streak that will be lost. Marking done can always be undone.

## 5. Privacy

No data leaves the device; no external scripts, cookies or analytics. Habit names may be personal; anyone using the same browser profile can read them.

## Remaining risks

| Item | Status |
|---|---|
| Manual editing of LocalStorage | NOT HANDLED (affects only the user's own copy) |
| Automated scanners | NOT TESTED (no server code or secrets) |
