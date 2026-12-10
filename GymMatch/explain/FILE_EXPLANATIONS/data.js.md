# data.js — explanation

**What it is:** a file that only holds data (no functions).
**Why it exists:** separating data from logic means you can change gyms, areas or exercises without touching `gym.js`. This is the "Separation of Concerns" principle.
**Who uses it:** `gym.js` (loaded after it in `gym.html`).

## `areas` (array of objects)
Each object: `name` (text shown in the drop-down), `lat` and `lng` (approximate coordinates of the area centre, in degrees). 10 areas of Alexandria from Agami to Montaza. The coordinates are approximate area centres, good enough for estimating distance.

## `gyms` (array of objects)
Each gym:
| Property | Type | Meaning |
|---|---|---|
| `name` | text | Shown on the card |
| `area` | text | Area it is in |
| `lat`, `lng` | number | Location used for distance |
| `openHour`, `closeHour` | number (0–24) | Opening hours, 24-hour clock; 24 = midnight |
| `price` | number | Monthly subscription in EGP |
| `equipment` | array of text | Machines available; names must match the names used in `splits` |

**The 4 gyms are SAMPLE data** (named "Sample Gym - …"). Before the discussion, the team should replace them with real gyms they verified themselves (visit/call/official page). The equipment names must stay spelled exactly as in `splits` (e.g. `"Lat Pulldown"`), otherwise a machine will be counted as missing.

## `splits` (object with 3 splits)
`fullBody`, `upperLower`, `pushPullLegs`. Each split has:
- `name` — shown in the plan title.
- `days` — array of workout days; each day has a `title` and `exercises`.
- Each exercise: `name`, `sets` (e.g. `"3 x 8"` = 3 sets of 8 reps), `equipment` (the machine it needs, or `"Bodyweight"` for none).

Why an object (not an array) for `splits`? So the code can say `splits.fullBody` by name, which is easier to read than `splits[0]`.
