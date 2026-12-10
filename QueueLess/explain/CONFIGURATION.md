# Configuration — QueueLess

No configuration file, environment variables or secrets.

## `script.js`

| What | Where | Value |
|---|---|---|
| Services: key, name, ticket letter, icon, minutes per person, color | `const services` | See the table in PROJECT_OVERVIEW |
| Busy levels per service | `getLevel(waitingCount, 4, 8)` in `renderServiceCards` | Normal under 4, Busy under 8, Very busy from 8 |
| Busy levels for the whole queue | `getLevel(totalWaiting, 6, 15)` in `renderDashboard` | Normal under 6, Busy under 15 |
| Ticket number length | `makeCode` (`while (text.length < 3)`) | 3 digits (001–999) |
| Minimum name length | `takeNumber` | 2 characters |
| Toast time | `showMessage` | 3 s |
| LocalStorage key | `saveQueue` / `loadQueue` | `"queueless"` |

**Adding a service:** add one object to `services` with a unique `key` and `prefix`. The choice buttons, service cards, staff buttons and filter are all built from this array, so no HTML change is needed.

## `style.css`

Theme colors in `:root`; breakpoints `1000px`, `700px`, `420px`; `scroll-padding-top` (space for the sticky header when jumping to a section).

## `index.html`

`maxlength="30"` on the name field.
