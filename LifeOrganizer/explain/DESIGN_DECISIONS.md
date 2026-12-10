# Design Decisions — Life Organizer

Each decision lists the choice, the reason, and the alternative that was rejected.

## Technical decisions

| # | Decision | Reason | Rejected alternative |
|---|---|---|---|
| 1 | Plain HTML/CSS/JavaScript in three files | Required by the course; easy for beginners to read | React/Vue, Bootstrap |
| 2 | One page with sections shown/hidden by a CSS class | Instant navigation, no reloading, simple code | Three separate HTML pages (would duplicate the sidebar and reload data) |
| 3 | Arrays are the single source of truth; the page is redrawn from them | Screen and data can never disagree | Updating single numbers by hand after each action (easy to forget one) |
| 4 | LocalStorage for saving | Required to keep data after refresh without a backend | No saving (data lost on refresh) |
| 5 | `createId()` instead of plain `Date.now()` | Two items created in the same millisecond got the same id (bug found in testing) | Array position as id (changes when an item is deleted) |
| 6 | Dates stored as `"YYYY-MM-DD"` text from the local date | Matches the date input; can be compared as text; no time-zone shift | `toISOString()` (UTC, can be off by one day) |
| 7 | `textContent` for all user text | Prevents HTML/script injection | `innerHTML` with string concatenation |
| 8 | `novalidate` on forms + own validation | Clear, consistent messages under each field | Browser default pop-up bubbles (look different in each browser, disappear quickly) |

## HCI decisions

| # | Decision | HCI principle |
|---|---|---|
| 1 | Sidebar with only three items; the current one highlighted (`aria-current="page"`) | Simple navigation, visibility of system status |
| 2 | Toast message after every action | Immediate feedback |
| 3 | Errors shown in red under the field + cursor moved to the first wrong field | Clear error messages, help users recover |
| 4 | Date picker cannot choose a past date (`min`), default is today | Error prevention, sensible defaults |
| 5 | Priority shown with a colored border **and** a text badge ("High priority") | Accessibility: never rely on color alone |
| 6 | Confirmation before deleting | Error prevention for actions that cannot be undone |
| 7 | "Complete" can be undone ("↩ Undo") | User control and freedom |
| 8 | Empty states ("You have no tasks yet. Use the form above…") | Tell users what to do next, reduce confusion |
| 9 | Greeting based on the time of day + today's date on the dashboard | Friendly, relevant information at a glance |
| 10 | Same card style for tasks and goals, same button styles everywhere | Consistency |
| 11 | Visible focus outline, labels for every field, `aria-live` toast | Accessibility for keyboard and screen-reader users |
| 12 | Sidebar becomes a top bar on screens under 800 px | Responsive design |
