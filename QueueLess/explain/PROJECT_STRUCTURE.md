# Project Structure — QueueLess

```
QueueLess/
├── index.html    Header with section links, dashboard, ticket form, your ticket, waiting list, staff panel, toast
├── style.css     Theme, big numbers, status colors, ticket design, tables, responsive layout, animations
├── script.js     Queue data, storage, wait-time calculations, rendering, ticket actions, staff simulation
└── explain/      This documentation
```

| File | Lines (approx.) | Responsibility |
|---|---|---|
| `index.html` | 163 | One scrolling page with four anchored areas (Dashboard, Take a Number, Waiting List, Staff Panel) |
| `style.css` | 534 | Visual design, ticket look, animations, responsive rules |
| `script.js` | 711 | All logic |

## Sections inside `script.js`

1. `services` constant
2. Queue state: `tickets`, `lastNumbers`, `lastCalledId`, `myTicketId`
3. Storage: `saveQueue`, `loadQueue`, `resetData`
4. Helpers: `createId`, `getService`, `findTicket`, `makeCode`, `getWaiting`, `getServing`, `countAllWaiting`, `getPeopleAhead`, `estimateWait`, `estimateNewTicketWait`, `formatMinutes`, `getLevel`, `createElement`, `showMessage`
5. Dashboard: `renderDashboard`, `renderServiceCards`
6. Take a number: `createServiceOptions`, `getSelectedService`, `updateWaitPreview`, `takeNumber`
7. Your ticket: `renderMyTicket`, `cancelTicket`
8. Waiting list: `createFilterOptions`, `renderWaitingList`
9. Staff panel: `renderCallButtons`, `callNext`, Reset Queue
10. Start-up: `refreshAll`

## Why one page instead of tabs

All four areas are needed together during a demo (take a number, watch it in the list, call it from the staff panel, see the ticket change). A single scrolling page with anchor links (`#dashboard`, `#take-number`, …) keeps everything one scroll away. On wide screens, the form and the ticket sit side by side.
