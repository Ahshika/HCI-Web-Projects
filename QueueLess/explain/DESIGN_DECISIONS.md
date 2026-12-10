# Design Decisions — QueueLess

## Technical decisions

| # | Decision | Reason | Rejected alternative |
|---|---|---|---|
| 1 | Separate line and numbering per service (S-, A-, C-, L-) | Real campus services have separate counters; wait times differ per service | One global queue (a cafeteria customer would wait for administration cases) |
| 2 | Keep all tickets in one array with a `status` | Order of arrival is preserved; every view is a simple filter | Separate arrays per state (tickets would have to move between arrays) |
| 3 | Calculate positions and waits instead of storing them | Always correct after cancellations | Stored positions that must be updated by hand |
| 4 | Simple wait model: (ahead + serving) × average minutes | Easy to understand and explain | Statistical models (not needed in a simulation) |
| 5 | One `getLevel` function with two scales | Same logic for services and for the whole system | Duplicated if/else blocks |
| 6 | All state in one LocalStorage object | Values that depend on each other are saved together | Several keys that could get out of sync |
| 7 | Services defined only in `script.js` | Adding a service needs one line | Writing service buttons/cards in HTML |
| 8 | Single scrolling page with anchors | During a demo, all parts are used together | Tabs that hide parts |

## HCI decisions

| # | Decision | Principle |
|---|---|---|
| 1 | Show the expected wait **before** taking a ticket | Inform decisions; reduce uncertainty |
| 2 | Very large ticket number and Now Serving number | Readable from a distance; clear hierarchy |
| 3 | Ticket status changes in plain language ("You are next in line!", "It's your turn! Go to the … counter.") | Clear feedback; match the real world |
| 4 | Animation when the served number changes; pulsing label on your turn | Draw attention to important changes |
| 5 | Each service has its own color and letter used everywhere (cards, codes, staff buttons) | Consistency; recognition |
| 6 | Status pills combine icon, word and color | Accessibility: not color alone |
| 7 | "(you)" on your own row in the list | Users find themselves immediately |
| 8 | Duplicate tickets prevented with an explanation of the existing ticket | Error prevention with a helpful message |
| 9 | Cancel and Reset ask first and explain the consequence | Prevent irreversible mistakes |
| 10 | Cancel hidden while being served; "Take Another Number" shown after Served/Cancelled | Show only the actions that make sense now |
| 11 | Staff panel clearly labelled "Simulation" | Avoid confusing demo controls with student actions |
| 12 | Large radio "cards" for services inside a `fieldset` with a `legend` | Easy to tap; accessible grouping |
