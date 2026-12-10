# Data Flow — Emergency Campus Guide

## Sources

All data is defined in `script.js` and never changes while the app runs:

| Array | Items | Used by |
|---|---|---|
| `locations` | 11 places | Important locations, location cards, markers, details panel, guide map buttons |
| `typeNames` | 4 type labels | Badges, marker labels |
| `contacts` | 5 contacts | Home contact list |
| `emergencies` | 4 guides | Emergency cards and guide |

## Flows

```
locations ─filter by search text─▶ createLocationCard ─▶ #location-list
locations ─x, y─▶ marker buttons ─click─▶ selectLocation ─▶ #map-details
emergencies[id] ─steps─▶ <ol> in #guide;  call ─▶ tel: link;  mapId ─▶ showOnMap
contacts ─canCall?─▶ tel: link  or  "Ext. …" label
```

## Transformations

| Data | Transformation | Function |
|---|---|---|
| Search text | `trim().toLowerCase()`, "name contains" check | `renderLocations` |
| Hours | `days` + `open`/`close` + current time → Boolean | `isOpenNow` |
| Current time | `getHours() + getMinutes() / 60` → e.g. 14.5 for 14:30 | `isOpenNow` |
| Boolean → label | `true` → "● Open now" (green), `false` → "● Closed now" (gray) | `createOpenBadge` |
| Type → color | `"emergency"` → CSS class `type-emergency` → `--type-color` red | cards, markers, legend |
| Position | `x: 57, y: 64` → `style.left = "57%"`, `style.top = "64%"` | `renderMarkers` |
| Phone number | `"123"` → `href="tel:123"` | `createCallLink`, `renderContacts` |

## No user data

The app reads no user input except the search text, saves nothing, and sends nothing anywhere.
