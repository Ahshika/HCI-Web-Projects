# `script.js` — Detailed Explanation (QueueLess)

The script runs at the end of `<body>`. It loads the saved queue, attaches listeners, builds the service choices and filters, and draws the page. Everything is plain JavaScript.

Each function lists purpose/reason, callers, parameters, return value, side effects, edge cases, dependencies, and steps.

---

## Part 1 — `services` (configuration data)

```js
const services = [
  { key: "student",   name: "Student Affairs",           prefix: "S", icon: "🎓", minutes: 5, color: "#7c3aed" },
  { key: "admin",     name: "University Administration", prefix: "A", icon: "🏛️", minutes: 8, color: "#1d4ed8" },
  { key: "cafeteria", name: "Cafeteria",                 prefix: "C", icon: "☕", minutes: 3, color: "#c2410c" },
  { key: "library",   name: "Library",                   prefix: "L", icon: "📚", minutes: 4, color: "#0f766e" }
];
```

| Property | Used for |
|---|---|
| `key` | Internal id stored in tickets (`ticket.service`) |
| `name`, `icon` | Display |
| `prefix` | Ticket letter (`S-004`) |
| `minutes` | Average time per person, for wait estimates |
| `color` | The service's color in cards, codes and staff buttons (passed to CSS as `--service-color`) |

## Part 2 — Queue state

```js
let tickets = [];        // every ticket, in the order taken
let lastNumbers = {};    // { student: 4, admin: 0, … }
let lastCalledId = null; // ticket shown in "Now Serving"
let myTicketId = null;   // ticket shown in "Your Ticket"
loadQueue();
```

---

## Part 3 — Saving and loading

### `saveQueue()`
Saves one object `{ tickets, lastNumbers, lastCalledId, myTicketId }` under the key `"queueless"`. Called after every change.

### `loadQueue()`
| | |
|---|---|
| Purpose | Restore the saved queue at start-up |
| Steps | 1) `resetData()` — safe empty defaults. 2) Read `"queueless"`; if `null`, keep the defaults. 3) `JSON.parse` inside `try`; copy the four values into the globals. 4) `catch` → `resetData()` again |
| Why reset first | Guarantees valid values (for example every service key in `lastNumbers`) even on the first visit |

### `resetData()`
Empties `tickets`; creates `lastNumbers` with `0` for every service (loop over `services`); sets `lastCalledId` and `myTicketId` to `null`. Used by `loadQueue` and by **Reset Queue**.

---

## Part 4 — Helpers

### `createId()` (+ `let lastId`)
Unique id from `Date.now()`, adding 1 when the same millisecond repeats.

### `getService(key)` → service object or `null`
Loop over `services` comparing `key`.

### `findTicket(id)` → ticket or `null`
Loop over `tickets` comparing `id`.

### `makeCode(serviceKey, number)`
| | |
|---|---|
| Purpose | Build the visible ticket code |
| Example | `("student", 4)` → `"S-004"` |
| Steps | `text = String(number)`; `while (text.length < 3) text = "0" + text;` (padding); return `prefix + "-" + text` |
| Why padding | Codes of equal length are easier to read and compare on a display |

### `getWaiting(serviceKey)` → Array
All tickets with `status === "waiting"` and that service, **in the order they were taken** (the order of `tickets`). This order *is* the line.

### `getServing(serviceKey)` → ticket or `null`
The ticket with `status === "serving"` for that service.

### `countAllWaiting()` → Number
Number of waiting tickets across all services.

### `getPeopleAhead(ticket)` → Number
The ticket's index in `getWaiting(ticket.service)`: index 0 → nobody ahead. Returns 0 if not found.

### `estimateWait(serviceKey, peopleAhead)` → minutes
| | |
|---|---|
| Formula | `(peopleAhead + (getServing(serviceKey) !== null ? 1 : 0)) × service.minutes` (written with `if`) |
| Why add the person at the counter | They must finish before the line moves |
| Example | 1 ahead, someone serving, 5 min → 10 |

### `estimateNewTicketWait(serviceKey)`
`estimateWait(serviceKey, getWaiting(serviceKey).length)` — a newcomer has everyone currently waiting ahead of them.

### `formatMinutes(minutes)` → String
0 → `"No wait"`; under 60 → `"~15 min"`; otherwise hours and minutes `"~1 h 15 min"` (`Math.floor(minutes / 60)` and `minutes % 60`; `%` is the remainder operator). The `~` tells the user it is an estimate.

### `getLevel(waitingCount, busyLimit, fullLimit)` → `{ text, className }`
Returns 🟢 No wait / 🔵 Normal / 🟠 Busy / 🔴 Very busy with the matching CSS class (`level-empty`, `level-normal`, `level-busy`, `level-full`). Returning an **object** lets one function give both the label and the style.

### `createElement(tag, text, className)`
Creates an element with `textContent` (safe for user names) and an optional class.

### `showMessage(text, isError)` (+ `let toastTimer`)
Toast for 3 s; red when `isError`; previous timer cancelled.

---

## Part 5 — Dashboard

### `renderDashboard()`
| | |
|---|---|
| Purpose | Fill the four summary cards and the service cards |
| Called from | `refreshAll` |

Steps:
1. **Now Serving:** `findTicket(lastCalledId)`; if it exists and is still `serving`, show its code and "Name · Service"; otherwise "—" and "No one is at a counter right now".
2. **Total Waiting:** `countAllWaiting()`.
3. **Estimated Waiting Time:** average of `estimateNewTicketWait` over the four services, rounded; the number is written with `textContent`, then a `<span class="unit">min</span>` is appended (setting `textContent` replaces all children, so the unit is added after).
4. **Queue Status:** `getLevel(totalWaiting, 6, 15)` → pill text and class; plus an explanatory sentence ("The queue is moving normally.", "Very busy. Your number saves you standing in line!").
5. `renderServiceCards()`.

### `renderServiceCards()`
For each service: an `<article class="service-card">` with `style.setProperty("--service-color", color)` (a CSS variable set from JavaScript, used by the card's border and number), the icon and name, "Now serving" + the serving code or "—", "Waiting: N" and "Wait: ~X min", and a level badge from `getLevel(count, 4, 8)`.

---

## Part 6 — Take a queue number

### `createServiceOptions()`
Builds one large radio "card" per service inside `#service-options`: `<label class="service-option"><input type="radio" name="service" value="student"><span>🎓 Student Affairs</span></label>`. Each radio's `change` listener clears the service error and calls `updateWaitPreview()`. Radio buttons with the same `name` allow only one choice; the `<label>` wrapping makes the whole card clickable.

### `getSelectedService()` → key or `""`
Loops over the radios and returns the checked one's value.

### `updateWaitPreview()`
Shows, before the ticket is taken: "⏱ Student Affairs: 2 people are waiting. Estimated wait: ~15 min." — with correct grammar for 0 ("Nobody is waiting") and 1 ("1 person is waiting"). Without a selection: "Choose a service to see the current waiting time." The element has `aria-live="polite"`.

### `takeNumber()`
| | |
|---|---|
| Purpose | Validate and create a ticket |
| Called from | Form `submit` |
| Side effects | Increments `lastNumbers`, pushes a ticket, sets `myTicketId`, saves, resets the form, redraws, toast, scrolls |

Steps:
1. Read trimmed name and selected service; clear old errors.
2. Name empty / shorter than 2 → error. No service → the options box gets `invalid` and an error.
3. If still valid, loop over tickets: an **active** ticket (`waiting` or `serving`) with the same service and the same name (lower-cased) → error "Ali already has ticket S-001 for Student Affairs." (`break` stops at the first match).
4. On errors: red toast; focus the name if it is wrong, else the first radio; return.
5. `lastNumbers[serviceKey] = lastNumbers[serviceKey] + 1`.
6. Push `{ id, code: makeCode(...), name, service, status: "waiting", time }` where `time` is e.g. "1:28 PM" from `toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })`.
7. `myTicketId = newTicket.id`; `saveQueue()`; `ticketForm.reset()`; `refreshAll()`; toast "Your number is S-004…"; `scrollIntoView` on "Your Ticket".

---

## Part 7 — Your ticket

### `renderMyTicket()`
| | |
|---|---|
| Purpose | Show the user's ticket and its live status |
| Edge cases | No ticket → show the empty state ("You don't have a ticket yet.") |

| Ticket status | Status text | People ahead / wait | Buttons |
|---|---|---|---|
| waiting, ahead > 0 | "⏳ Waiting" | number / `formatMinutes(estimateWait(...))` | Cancel |
| waiting, ahead = 0 | "⏳ You are next in line!" | 0 / estimate | Cancel |
| serving | "✅ It's your turn! Go to the Student Affairs counter." (pulsing) | 0 / "Now" | none |
| done | "✔ Served. Thank you for using QueueLess!" | — | Take Another Number |
| cancelled | "✖ This ticket was cancelled" | — | Take Another Number |

The status element's class (`status-waiting`, `status-serving`, `status-done`, `status-cancelled`) gives the color. The ticket box has `aria-live="polite"`, so changes are announced.

### Button listeners
- **Cancel My Ticket** → `cancelTicket(myTicketId)`.
- **Take Another Number** → scroll to the form and focus the name field.

### `cancelTicket(id)`
| | |
|---|---|
| Purpose | Cancel a waiting ticket |
| Edge cases | Unknown, serving, done or already cancelled tickets → ignored |
| Steps | Confirm ("Cancel ticket S-004 (Ahmed)? This place in the line will be lost.") → `status = "cancelled"` → save → refresh → toast |
| Effect on others | Everyone behind moves up automatically because positions are calculated |

---

## Part 8 — Waiting list

### `createFilterOptions()`
Adds one `<option>` per service to `#list-filter` (after "All services"). The filter's `change` event calls `renderWaitingList`.

### `renderWaitingList()`
| | |
|---|---|
| Purpose | Table of waiting tickets |
| Steps | Loop over tickets; `continue` (skip) if not waiting or not matching the filter; for each row: position `"#" + (ahead + 1)` within its own service, the code in the service color, name, service, estimated wait, and a Cancel button (`aria-label` "Cancel ticket S-004 of Ahmed"). The user's own row gets class `my-row` (CSS adds " (you)") |
| Empty | One row spanning 6 columns: "Nobody is waiting. 🎉" or "Nobody is waiting for Library." |

---

## Part 9 — Staff panel

### `renderCallButtons()`
One button per service: "📢 Call Next: Student Affairs" with "2 waiting" on the right, colored by `--service-color`; click → `callNext(service.key)`.

### `callNext(serviceKey)`
| | |
|---|---|
| Purpose | Simulate the counter calling the next person |
| Steps | 1) Current serving ticket → `done`. 2) If nobody waits: save, refresh, toast ("S-003 finished. Nobody else is waiting…" or, if nobody was being served either, a red "Nobody is waiting for Library."), return. 3) First waiting → `serving`, `lastCalledId = next.id`. 4) Save, refresh. 5) Restart the flash animation: remove class `flash`, read `offsetWidth` (forces the browser to apply the removal), add `flash`. 6) Toast — a special "🔔 … it's YOUR turn!" when `next.id === myTicketId` |

### Reset Queue listener
Empty queue → toast "The queue is already empty."; otherwise confirm → `resetData()` → `saveQueue()` → `refreshAll()` → toast.

---

## Part 10 — Start-up

```js
function refreshAll() {
  renderDashboard();
  renderMyTicket();
  renderWaitingList();
  renderCallButtons();
  updateWaitPreview();
}
createServiceOptions();
createFilterOptions();
refreshAll();
```

---

## JavaScript concepts used

| Concept | Example |
|---|---|
| Object as a map | `lastNumbers[serviceKey]` |
| Function returning an object | `getLevel` returns `{ text, className }` |
| `%` remainder, `Math.floor` | `formatMinutes` |
| `continue` / `break` | Skipping rows; stopping the duplicate search |
| CSS variable from JS | `style.setProperty("--service-color", color)` |
| `while` loop | Zero-padding in `makeCode` |
