# Architecture — Emergency Campus Guide

## Data → views

Unlike the other projects, this app has **no user-created data and no storage**. It is a guide: fixed information is turned into several views.

```
locations ──▶ Home "Important Locations"
          ──▶ Locations page cards (filtered by search)
          ──▶ Map markers + details panel
          ──▶ Emergency guides' "Show on map" buttons
contacts  ──▶ Home "Emergency Contacts"
emergencies ─▶ Emergency cards + step-by-step guide
```

Each place is defined **once**; all four views use the same object, so information can never disagree between the list and the map.

## The location model

```js
{
  id: "medical", name: "Medical Unit", type: "emergency", icon: "🏥",
  building: "Building F", floor: "Ground floor, Room F-05",
  description: "First aid and a doctor on duty…",
  hoursText: "Open 24 hours, every day", alwaysOpen: true,
  x: 57, y: 64,            // marker position on the map, in percent
  phone: "Ext. 1111"       // optional
}
```

Places with normal hours have `days` (0 = Sunday … 6 = Saturday), `open` and `close` (24-hour numbers; `7.5` means 7:30). `isOpenNow` uses these to show "Open now" / "Closed now".

## The map: HTML boxes + percentage positions

The map is a `div` with a fixed **aspect ratio** (4:3). Buildings, roads and areas are absolutely-positioned boxes inside it, sized and placed in **percentages**. Markers use the `x`/`y` percentages from the data. Because everything is in percentages of the same box, the whole map scales correctly on any screen width without recalculation.

## Navigation helpers

`showOnMap(id)` is the central "go to a place" action, used by location cards, important locations, quick-access buttons and emergency guides. It switches to the Map tab, selects the marker and fills the details panel — so every path to a place behaves the same way.

## Layers

| Layer | Functions |
|---|---|
| Data | `locations`, `typeNames`, `contacts`, `emergencies` |
| Helpers | `findLocation`, `createElement`, `isOpenNow`, `createOpenBadge`, `createInfoList`, `createMapButton`, `createCallLink` |
| Rendering | `renderContacts`, `renderImportantLocations`, `renderEmergencyButtons`, `renderLocations`, `createLocationCard`, `renderMarkers` |
| Interaction | `showSection`, `showGuide`, `selectLocation`, `showOnMap` |

## Why no storage

Nothing the user does needs to be remembered (search text and the selected marker are temporary). Storing nothing also means there is no personal data at all.
