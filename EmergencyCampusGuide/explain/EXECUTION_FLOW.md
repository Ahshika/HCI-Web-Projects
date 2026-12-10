# Execution Flow — Emergency Campus Guide

## 1. Page load

1. HTML built (including the static map drawing), CSS applied, `script.js` runs.
2. Data arrays are defined.
3. Listeners: tab buttons, `[data-go]` buttons (Emergency button, quick access, brand), `[data-show-location]` quick-access buttons, home search form, Locations search input.
4. Start-up calls: `renderContacts()`, `renderImportantLocations()`, `renderEmergencyButtons()`, `renderLocations()`, `renderMarkers()`.

## 2. Emergency path (the most important flow)

1. The user presses the red **Emergency** button (header) or "I need help now" (home) → `showSection("emergency")`.
2. The three call buttons are visible immediately (`tel:` links: one tap calls on a phone).
3. The user chooses a situation, e.g. **Fire** → `showGuide("fire")`:
   - that card turns red and gets `aria-expanded="true"`; the others are reset;
   - the guide box is filled with the title and numbered steps;
   - action buttons are added: "📞 Call Fire 180" and "📍 Show Emergency Assembly Point on map";
   - the guide is scrolled into view and focused, so screen readers start reading it.
4. "Show … on map" → `showOnMap("assembly")`.

## 3. Finding a place

- **Search:** typing in Locations calls `renderLocations()` on every keystroke; the result count is announced.
- **Home search:** submitting copies the text to the Locations search and opens the page.
- **Show on map:** `showOnMap(id)` → Map tab → `selectLocation(id)` → marker highlighted, details panel filled → on narrow screens, scroll to the map → focus the details panel.

## 4. Using the map directly

Clicking (or pressing Enter on) a marker → `selectLocation(id)` → that marker gets `selected` and `aria-pressed="true"`; the details panel shows type, name, description, building, floor, hours with Open/Closed, phone when available, and a call button for the Medical Unit (123) and Security Office (122).

## 5. "Open now" calculation

Every time a card, the important list or the details panel is drawn, `isOpenNow` compares the current day and time with the place's `days`, `open` and `close`. The label is therefore correct at the moment it is shown (it is not updated live while the page stays open).
