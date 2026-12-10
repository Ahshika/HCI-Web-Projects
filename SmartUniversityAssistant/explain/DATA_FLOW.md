# Data Flow — Smart University Assistant

## Stores

| Store | Contents |
|---|---|
| Form fields | Values being typed |
| JS arrays `subjects`, `lectures`, `exams`, `assignments` + object `profile` | Working data |
| LocalStorage keys with the same names | JSON copies of the data |
| The page | Cards, grid, tables, counters — redrawn from the arrays |

## General flow

```
form ─▶ add/save function ─▶ validate ─▶ array.push / update ─▶ saveData() ─▶ LocalStorage
                                                       │
                                                       └─▶ refreshAll() ─▶ every section redrawn
```

## Joining data with `subjectId`

When a lecture, exam or assignment is drawn, its `subjectId` is turned into a name with `getSubjectName(subjectId)`, which loops over `subjects`. The dropdowns store the subject **id** as the option `value`; because option values are always text, the add functions convert it back with `Number(...)` so it can be compared with `===`.

## Transformations

| Data | From | To | Function |
|---|---|---|---|
| Time | `"14:30"` | `"2:30 PM"` | `formatTime` |
| Date | `"2026-12-05"` | `"Sat, Dec 5, 2026"` | `formatDate` |
| Date → countdown | `"2026-12-05"` | number of days / "Tomorrow", "In 5 days" | `daysUntil`, `daysLeftText` |
| Today's weekday | `Date` | `"Saturday"` | `getTodayName` |
| Lists → sorted lists | array | copy sorted by date/time | `sortByDate` (a copy, so the saved order is not changed) |
| Marks → result | 42 / 50 | 84 %, "Very Good 👏" | `calculateGrade` |

## Comparing dates and times as text

`"YYYY-MM-DD"` dates and `"HH:MM"` times (24-hour, from `<input type="time">`) can be compared as text: `"09:00" < "10:30"` is `true`. This is used for:
- blocking past dates (`date < getTodayString()`),
- checking end time after start time (`end <= start`),
- the lecture overlap check (`start < other.end && end > other.start`),
- sorting.

## Derived values (never saved)

Counters on the dashboard, "upcoming" exams, "today's" lectures, statuses like "Overdue" and the countdown text are calculated each time from the saved data and today's date. They are not stored, so they are always correct for the current day.
