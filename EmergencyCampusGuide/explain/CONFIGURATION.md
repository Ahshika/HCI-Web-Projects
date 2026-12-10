# Configuration — Emergency Campus Guide

All campus information is data at the top of `script.js`. **Before using the guide for a real campus, replace the sample data.**

## `locations`

Each place: `id` (unique), `name`, `type` (`faculty`, `lab`, `service`, `emergency`), `icon`, `building`, `floor`, `description`, `hoursText` (what users read), and either `alwaysOpen: true` or `days` + `open` + `close` (used for "Open now"), plus `x`, `y` (marker position in % of the map) and optional `phone`.

**Adding a place:** add one object. It appears automatically in the Locations list (and search) and as a marker on the map. If it is on a new building, also draw the building in `index.html` (a `div.building` with `left/top/width/height` in %).

## `contacts`

`name`, `note`, `number`, and `canCall`: `true` creates a `tel:` call button; `false` shows the number as a label (used for internal extensions that phones cannot dial directly).

| Contact | Number | Status |
|---|---|---|
| Ambulance | 123 | Real (Egypt) |
| Fire Department | 180 | Real (Egypt) |
| Police | 122 | Real (Egypt) |
| Campus Medical Unit | Ext. 1111 | **Example — replace** |
| Campus Security | Ext. 2222 | **Example — replace** |

The example extensions also appear in the emergency steps text and in the `phone` fields of the Medical Unit and Security Office.

## `emergencies`

`id`, `title`, `icon`, `hint`, `steps` (array of sentences), `call` (number or `""` for none), `callLabel`, `mapId` (the place shown by the guide's map button).

## Other values

- `importantIds` in `renderImportantLocations` — which places appear on the home page.
- `window.innerWidth <= 960` in `showOnMap` — width below which the page scrolls to the map (matches the CSS breakpoint where the map and details stack).
- `style.css`: colors in `:root` (`--faculty`, `--lab`, `--service`, `--emergency`, `--danger`), base font size 17 px, breakpoints 960 px and 600 px, marker size 38 px (30 px on phones).
