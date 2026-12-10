# `script.js` — Detailed Explanation (Emergency Campus Guide)

Runs at the end of `<body>`. Defines the campus data, attaches listeners and builds the contacts, emergency cards, location cards and map markers. Plain JavaScript; no storage.

Each function lists purpose/reason, callers, parameters, return value, side effects, edge cases, dependencies, and steps.

---

## Part 1 — Data

### `locations` (array of 11 objects)
See [ARCHITECTURE.md](../ARCHITECTURE.md) for the fields. Notes:
- `type` decides the color (faculty blue, lab purple, service teal, emergency red).
- `x`, `y` are percentages of the map's width and height.
- `days` uses JavaScript's numbering (0 = Sunday). Most places are Sun–Thu (`[0, 1, 2, 3, 4]`); the Library also opens on Saturday (`[6, 0, 1, 2, 3, 4]`).
- `open: 7.5` means 7:30 — hours as decimal numbers make comparisons simple.

### `typeNames`
Object mapping `type` → readable label (`emergency` → "Emergency").

### `contacts` (5 objects)
`name`, `note`, `number`, `canCall`. The comment in the code marks which numbers are real and which are examples.

### `emergencies` (4 objects)
`id`, `title`, `icon`, `hint` (small text on the card), `steps` (array of strings), `call` (number to call or `""`), `callLabel`, `mapId` (place to show on the map).

Putting the guides in data means a new emergency type is added by adding one object; no HTML changes are needed.

---

## Part 2 — Helpers

### `findLocation(id)` → location or `null`
Loop over `locations` comparing `id`.

### `createElement(tag, text, className)`
Creates an element; `textContent` for text (safe); optional class.

### `isOpenNow(location)` → Boolean
| | |
|---|---|
| Purpose | Is this place open at this moment? |
| Called from | `createOpenBadge` |
| Steps | 1) `alwaysOpen` → `true`. 2) `today = now.getDay()`; `hour = now.getHours() + now.getMinutes() / 60` (14:30 → 14.5). 3) Loop over `location.days` to see if `today` is included. 4) Return `openToday && hour >= open && hour < close` |
| Edge cases | Closing time is exclusive: at exactly 17:00 a place closing at 17 is closed. Public holidays are not known |

### `createOpenBadge(location)` → `<span>`
"● Open now" (class `open-yes`, green) or "● Closed now" (`open-no`, gray). The dot and the words carry the meaning, not only the color.

### `createInfoList(location)` → `<dl>`
A definition list with Building, Floor, Hours (text + open badge) and, if the place has one, Phone. Used by both location cards and the map details, so the information always looks the same (consistency).

### `createMapButton(locationId, text)` → `<button>`
A blue button whose click calls `showOnMap(locationId)`.

### `createCallLink(number, label)` → `<a>`
A red link styled as a button with `href = "tel:" + number`. On phones, tapping opens the dialler with the number filled in.

---

## Part 3 — Navigation

- **Tabs** (`.tab`): click → `showSection(tab.dataset.section)`.
- **`[data-go]`** elements (header Emergency button, brand, quick-access buttons): click → `showSection(el.dataset.go)`.
- **`[data-show-location]`** quick-access buttons (Medical Unit, Security Office): click → `showOnMap(el.dataset.showLocation)`. In JavaScript, the HTML attribute `data-show-location` becomes `dataset.showLocation` (dashes become camelCase).

### `showSection(sectionId)`
Hides all sections and un-highlights all tabs, then shows the chosen section, highlights its tab (`active`, `aria-current="page"`) and scrolls to the top.

---

## Part 4 — Home

### `renderContacts()`
For each contact: a `<li>` with the name and a small note, then either a call link "📞 123" (`aria-label` "Call Ambulance, 123") when `canCall` is true, or a label "Ext. 1111".

### `renderImportantLocations()`
Uses the list `importantIds = ["medical", "security", "assembly", "student-affairs", "library"]` (the order is the priority order) and, for each, shows icon + name, "Building · Floor", and a "📍 Map" button (`aria-label` "Show Medical Unit on the map").

### Home search
Submit → copy the text into the Locations search box → `renderLocations()` → `showSection("locations")`.

---

## Part 5 — Emergency

### `renderEmergencyButtons()`
For each emergency, a large `<button class="emergency-btn">` with icon, title and hint. It also gets:
- `data-id` (which emergency it is),
- `aria-expanded="false"` and `aria-controls="guide"` — tells screen readers that the button opens the guide area,
- a click listener → `showGuide(emergency.id)`.

### `showGuide(emergencyId)`
| | |
|---|---|
| Purpose | Show the step-by-step instructions for one situation |
| Parameters | `emergencyId` — String |
| Side effects | Highlights one card, fills and shows `#guide`, scrolls and moves focus |

Steps:
1. Find the emergency object (loop); return if not found.
2. Loop over the cards: the chosen one gets `active` and `aria-expanded="true"`, the others lose them.
3. Title: "🔥 Fire Emergency: what to do".
4. Fill `<ol id="guide-steps">` with one `<li>` per step (CSS draws the numbered circles).
5. Actions: a call link if `call` is not empty, and a "📍 Show … on map" button for `mapId`.
6. Show the guide, `scrollIntoView({ block: "start" })`, then `focus({ preventScroll: true })` — the guide has `tabindex="-1"` so it can receive focus; screen readers then read the steps. `preventScroll` avoids a second jump.

---

## Part 6 — Locations and search

`searchInput.addEventListener("input", renderLocations)` — results update on every keystroke.

### `renderLocations()`
| | |
|---|---|
| Steps | Clear the list; `search = value.trim().toLowerCase()`; for each location, skip it (`continue`) if the search is not empty and the lower-cased name does not contain it; otherwise append `createLocationCard(location)` |
| Count text | Empty search → "Showing all 11 locations"; else "2 results for "lab"" (singular "result" when 1) |
| Empty | "No location found. Try a shorter word like "lab", "library" or "medical"." — suggests how to recover |

### `createLocationCard(location)` → `<article>`
Class `location-card type-<type>` (the type class sets `--type-color`, used by the top border and badge). Contents: icon, `<h3>` name, type badge, `createInfoList`, description, and a "📍 Show on map" button.

---

## Part 7 — Map

### `renderMarkers()`
For each location, a `<button class="marker type-<type>">` with the icon, positioned with `style.left = x + "%"` and `style.top = y + "%"`. CSS `transform: translate(-50%, -50%)` centers the marker on that point. Each marker has `aria-label` "Medical Unit (Emergency)", a `title` tooltip, `data-id`, and a click listener → `selectLocation(id)`.

### `selectLocation(id)`
| | |
|---|---|
| Purpose | Highlight a marker and show the place's details |
| Steps | 1) Find the location; return if missing. 2) Loop over markers: the matching one gets `selected` and `aria-pressed="true"`, others lose them. 3) Rebuild `#map-details`: type badge, `<h2>` icon + name, description, `createInfoList`. 4) Actions: "📞 Ambulance 123" for the Medical Unit, "📞 Police 122" for the Security Office, and "🔎 All locations" (clears the search and opens the Locations tab) |

### `showOnMap(id)`
| | |
|---|---|
| Purpose | The single "take me to this place" action used across the app |
| Steps | `showSection("map")` → `selectLocation(id)` → if the window is 960 px or narrower (map and details stacked), scroll the map into view → focus the details panel (`tabindex="-1"`) without scrolling, so screen readers read the place |

---

## Part 8 — Start-up

```js
renderContacts();
renderImportantLocations();
renderEmergencyButtons();
renderLocations();
renderMarkers();
```

---

## Concepts used

| Concept | Where |
|---|---|
| Arrays of objects as a small "database" | `locations`, `emergencies`, `contacts` |
| `dataset` (data-* attributes) | Navigation, cards, markers |
| Percent positioning from JS | `style.left = x + "%"` |
| `tel:` links | Calling |
| `tabindex="-1"` + `focus()` | Moving screen-reader focus to new content |
| `continue` | Skipping non-matching locations |
