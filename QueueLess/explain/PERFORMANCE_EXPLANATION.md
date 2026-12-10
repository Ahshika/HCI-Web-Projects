# Performance Explanation — QueueLess

## Summary

Three local files (about 50 KB), no network. Each action recalculates the queue from the `tickets` array and redraws the page; for the size of a demo queue this is instant.

## Cost of the calculations

| Function | Work |
|---|---|
| `getWaiting(service)` | One pass over all tickets |
| `getPeopleAhead(ticket)` | `getWaiting` + a pass over that list |
| `renderWaitingList()` | For each waiting ticket, `getPeopleAhead` → roughly *n²* steps for *n* tickets |
| `renderDashboard()` | A few passes per service |

With 50 tickets, the waiting list needs about 2,500 simple steps — far below a millisecond. The *n²* part would only matter with thousands of tickets, which a single counter never has in a day (and Reset clears the list).

## Animations

The "flash" on Now Serving and the pulsing "your turn" label animate `transform` and `box-shadow`, which browsers handle efficiently. They are switched off with `prefers-reduced-motion`.

**Restarting an animation:** to play the flash again on every call, the code removes the class, reads `nowServing.offsetWidth` (this forces the browser to apply the removal immediately), then adds the class again. Without the read, the browser would merge the two changes and the animation would not replay.

## Measurements

No formal profiling; no delays were observed during testing.
