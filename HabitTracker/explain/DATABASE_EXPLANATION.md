# Data Storage (LocalStorage) — Habit Tracker

No database. Habits are saved in the browser's LocalStorage under the key `habits`.

## Habit fields

| Field | Type | Rules |
|---|---|---|
| `id` | Number | Unique (`createId`) |
| `name` | String | 3–40 characters; unique (case-insensitive) |
| `category` | String | One of the 5 categories |
| `frequency` | String | `"daily"`, `"weekdays"` or `"weekend"` |
| `createdOn` | `"YYYY-MM-DD"` | Day the habit was added; days before it are "not tracked" |
| `completions` | Array of `"YYYY-MM-DD"` | Days marked done; today is added or removed by `toggleToday` |

## Example

```json
[{"id":1795866535001,"name":"Morning run","category":"Fitness","frequency":"daily",
  "createdOn":"2026-11-21","completions":["2026-11-26","2026-11-27","2026-11-28"]}]
```

## Loading and saving

- `loadHabits()` → parsed array, or `[]` if missing or damaged (`try/catch`).
- `saveHabits()` → writes the whole array after every change.

## Size

Each completion is about 13 characters. A habit done every day for a year adds about 5 KB — tiny compared with the ~5 MB limit.

## Properties

Per browser, not synced, not encrypted, cleared with browser data.
