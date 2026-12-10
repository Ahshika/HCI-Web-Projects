# Execution Flow — QueueLess

## 1. Page load

1. HTML built, CSS applied, `script.js` runs.
2. `loadQueue()` → `resetData()` (empty defaults), then reads `"queueless"` from LocalStorage if present.
3. Listeners are attached (name input, ticket form, cancel / take-another buttons, list filter, reset button).
4. `createServiceOptions()` builds the four service choice buttons; `createFilterOptions()` fills the list filter.
5. `refreshAll()` draws everything.

## 2. Taking a number

1. The user types a name and taps a service. On each service change, `updateWaitPreview()` shows e.g. "⏱ Student Affairs: 2 people are waiting. Estimated wait: ~15 min."
2. Submit → `takeNumber()`:
   - validation: name required, at least 2 characters, service chosen, and the same name does not already hold an active ticket for that service;
   - on error: messages, red toast, focus on the problem;
   - otherwise: `lastNumbers[service] + 1` → code like `S-004`; ticket pushed with status `"waiting"`; `myTicketId` set; saved; form reset; `refreshAll()`; toast "Your number is S-004…"; the page scrolls to **Your Ticket**.

## 3. Staff calls the next person

`callNext(service)`:
1. The person currently `serving` for that service (if any) becomes `done`.
2. If nobody is waiting: save, refresh, toast "Nobody (else) is waiting…", stop.
3. Otherwise the first waiting ticket becomes `serving` and `lastCalledId` points to it.
4. Save, refresh, replay the "flash" animation on Now Serving.
5. Toast: "📢 Now serving S-002 (Mona)…" — or "🔔 S-003, it's YOUR turn!" if it is the user's own ticket.

The user's ticket card updates automatically during this: people ahead and wait time decrease, then "You are next in line!", then "✅ It's your turn! Go to the … counter." and finally "✔ Served".

## 4. Cancelling

From **Cancel My Ticket** or a row's **Cancel** button → `cancelTicket(id)` → only waiting tickets can be cancelled → confirmation ("This place in the line will be lost.") → status `cancelled` → save, refresh, toast. Everyone behind moves up automatically, because positions are calculated from the waiting list.

## 5. Reset

**Reset Queue** → if there are no tickets, toast "already empty"; otherwise confirmation → `resetData()` (all tickets removed, numbers restart from 001) → save → refresh → toast.

## 6. Navigation

The header links are normal anchor links (`href="#waiting-list"`). CSS `scroll-behavior: smooth` scrolls smoothly, and `scroll-padding-top` stops the sticky header from covering the section title.
