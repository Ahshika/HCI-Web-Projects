# Data Storage (LocalStorage) — QueueLess

No database server. The whole queue is saved in the browser's LocalStorage under **one key**, `"queueless"`, as one JSON object.

## Structure

| Field | Type | Meaning |
|---|---|---|
| `tickets` | Array | Every ticket taken since the last reset |
| `lastNumbers` | Object | Last number per service key |
| `lastCalledId` | Number or `null` | Most recently called ticket |
| `myTicketId` | Number or `null` | This page's own ticket |

### Ticket

| Field | Type | Rules |
|---|---|---|
| `id` | Number | Unique (`createId`) |
| `code` | String | `prefix + "-" + 3 digits`, unique per service |
| `name` | String | 2–30 characters |
| `service` | String | A key from `services` |
| `status` | String | `"waiting"`, `"serving"`, `"done"`, `"cancelled"` |
| `time` | String | Time the ticket was taken |

## Rules kept by the code

| Rule | Where |
|---|---|
| At most one `serving` ticket per service | `callNext` marks the current one `done` before calling the next |
| Numbers never repeat within a service until reset | `lastNumbers` only increases |
| One active ticket per name per service | `takeNumber` |
| Only waiting tickets can be cancelled | `cancelTicket` |

## Why one key

The four values depend on each other. Saving them in one object with one `setItem` call means they are always saved together.

## Loading

`loadQueue()` first calls `resetData()` (safe defaults), then reads and parses the saved object inside `try/catch`. If the saved text is damaged, it resets to an empty queue instead of crashing.

## Growth

Finished and cancelled tickets stay in the array until **Reset Queue** (they are needed for "Served"/"Cancelled" on your ticket). For a demo this is a few kilobytes at most.
