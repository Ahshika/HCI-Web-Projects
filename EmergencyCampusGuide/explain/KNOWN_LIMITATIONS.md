# Known Limitations — Emergency Campus Guide

## Data

- **Sample campus:** buildings, floors, hours and the map layout are fictional.
- **Example campus extensions** (Ext. 1111, Ext. 2222) must be replaced with real numbers before real use.
- The emergency steps are general advice and were not reviewed by a safety professional.
- No data is saved (no favorites or history) — by design, since none was required.

## Functional

- No "you are here" position (no GPS, by design: no external APIs).
- No walking directions or routes between places.
- Search matches the place **name** only (as specified).
- "Open now" is calculated when the information is drawn; it does not change live while the page stays open. Public holidays are not considered.
- Campus extensions are not clickable call links (internal extensions cannot be dialled directly from a phone).

## Technical

- Markers are 30 px on phones (slightly below the commonly recommended 44 px touch size) so the map fits; they do not overlap.
- Building labels on very small screens use small text (0.6rem) and can be partly covered by markers.
- Tested in Chromium only; no real phone call or screen-reader test; no saved automated tests.
