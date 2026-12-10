# Project Structure — Emergency Campus Guide

```
EmergencyCampusGuide/
├── index.html    Header (brand + Emergency button + tabs), Home, Emergency, Locations, Map (drawn with divs)
├── style.css     Theme, emergency styles, location cards, the map drawing, markers, responsive rules
├── script.js     Data (locations, contacts, emergency guides) and all behavior
└── explain/      This documentation (no DATABASE_EXPLANATION: the app stores nothing)
```

| File | Lines (approx.) | Responsibility |
|---|---|---|
| `index.html` | 164 | Page structure, including the static map drawing (buildings, roads, areas) |
| `style.css` | 666 | Visual design, map styles, markers, responsive layout |
| `script.js` | 547 | Campus data and behavior |

## Sections inside `script.js`

1. Data: `locations` (11 places with map positions and hours), `typeNames`, `contacts`, `emergencies`
2. Helpers: `findLocation`, `createElement`, `isOpenNow`, `createOpenBadge`, `createInfoList`, `createMapButton`, `createCallLink`
3. Navigation: tabs, `[data-go]`, `[data-show-location]`, `showSection`
4. Home: `renderContacts`, `renderImportantLocations`, home search
5. Emergency: `renderEmergencyButtons`, `showGuide`
6. Locations: `renderLocations`, `createLocationCard`
7. Map: `renderMarkers`, `selectLocation`, `showOnMap`
8. Start-up calls

## Data-driven design

The places, contacts and emergency steps are **data** at the top of `script.js`. The pages are generated from this data, so updating the campus (a new building, a new phone number, a different opening time) only means editing the data, not the HTML.
