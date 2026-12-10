# Architecture — QueueLess

## One list of tickets, everything else is calculated

The core idea: **every ticket ever taken is kept in one array, `tickets`, in the order it was taken.** Each ticket has a `status`. All queue views are calculated from that array:

| Question | Answer computed by |
|---|---|
| Who is waiting for Student Affairs, in order? | `getWaiting("student")` — the tickets with status `"waiting"` and that service, in array order |
| Who is at the counter? | `getServing("student")` — the ticket with status `"serving"` |
| How many people are ahead of me? | `getPeopleAhead(ticket)` — my position in `getWaiting(...)` |
| How long will I wait? | `estimateWait(service, ahead)` |

Because the array keeps the order tickets were taken, "first come, first served" needs no extra sorting.

## Ticket model and life cycle

```js
{ id: 1795865…, code: "S-004", name: "Ahmed", service: "student",
  status: "waiting", time: "1:28 PM" }
```

```
waiting ──callNext──▶ serving ──callNext (next person)──▶ done
   │
   └──cancelTicket──▶ cancelled
```

## Other state

| Variable | Meaning |
|---|---|
| `lastNumbers` | Object `{ student: 4, admin: 0, cafeteria: 1, library: 0 }` — the last number given per service, so the next ticket is `+1` |
| `lastCalledId` | Id of the ticket called most recently — shown in "Now Serving" |
| `myTicketId` | Id of the ticket taken on this page — shown in "Your Ticket" and highlighted in the list |

All four values are saved together under one LocalStorage key, `"queueless"`, as one object. Saving them together keeps them consistent (for example, `lastNumbers` can never be saved without the tickets it numbered).

## The wait-time model

```
estimated wait = (people waiting ahead of you + 1 if someone is at the counter) × average minutes of the service
```

Example: Student Affairs (5 min); Ali is at the counter; Mona is waiting; you took the next ticket → (1 + 1) × 5 = **~10 min**.

This is a simple, explainable model; it assumes every person takes the average time.

## Busy levels

`getLevel(waitingCount, busyLimit, fullLimit)` turns a number into a level:

| Waiting | Level |
|---|---|
| 0 | 🟢 No wait |
| below `busyLimit` | 🔵 Normal |
| below `fullLimit` | 🟠 Busy |
| otherwise | 🔴 Very busy |

The same function is used for each service (limits 4 and 8) and for the whole system (limits 6 and 15) — one rule, two scales.

## Rendering

`refreshAll()` redraws the dashboard, your ticket, the waiting list, the staff buttons and the wait preview after every action. Since all values are calculated from `tickets`, they are always consistent.

## Simulation vs. real system

In a real system the tickets would live on a server and every phone would receive updates in real time. Here, as required, everything runs locally; the Staff Panel stands in for the counter staff.
