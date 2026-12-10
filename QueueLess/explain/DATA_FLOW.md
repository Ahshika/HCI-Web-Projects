# Data Flow — QueueLess

## Flow of a ticket

```
name + service ─▶ takeNumber() ─validate─▶ lastNumbers[service]++ ─▶ makeCode() "S-004"
                                                     │
                                       tickets.push({ … status: "waiting" })
                                       myTicketId = new id
                                                     │
                               saveQueue() ─▶ localStorage["queueless"] (one JSON object)
                                                     │
                               refreshAll() ─▶ dashboard, ticket, list, staff panel, preview
```

## What is stored vs. calculated

| Stored (in `"queueless"`) | Calculated every time |
|---|---|
| `tickets` (all tickets with status) | People waiting per service and in total |
| `lastNumbers` | Who is being served |
| `lastCalledId` | People ahead of each ticket and its position |
| `myTicketId` | Estimated waits, average wait, busy levels |

Calculating instead of storing means values like "people ahead" can never be out of date — cancelling one ticket automatically moves everyone behind it up.

## Transformations

| Data | Transformation | Function |
|---|---|---|
| Service + number | `"student"`, `4` → `"S-004"` (padded to 3 digits) | `makeCode` |
| Minutes | `0` → "No wait", `15` → "~15 min", `75` → "~1 h 15 min" | `formatMinutes` |
| Count → level | `5` waiting (limits 4/8) → 🟠 Busy | `getLevel` |
| Time taken | `Date` → `"1:28 PM"` | `toLocaleTimeString` in `takeNumber` |
| Service key → details | `"library"` → `{ name, prefix, icon, minutes, color }` | `getService` |

## Saving format

```json
{
  "tickets": [{"id":1795865303001,"code":"S-001","name":"Ali","service":"student","status":"done","time":"1:20 PM"}],
  "lastNumbers": {"student":3,"admin":1,"cafeteria":1,"library":0},
  "lastCalledId": 1795865303004,
  "myTicketId": 1795865303004
}
```
