# Known Limitations — Digital Student ID

## By design

- **Simulation only:** not an official document, no verification, the QR pattern cannot be scanned.
- The university, sample student, schedule, subjects and services are fictional sample content.
- The schedule, subjects and services pages are **read-only sample data**; they are not connected to the profile.

## Functional

- One profile per browser.
- No photo cropping; the photo is centered and cropped automatically by CSS (`object-fit: cover`).
- "Valid for academic year" is calculated from today's date (September start), not stored.
- Printing relies on the browser's print window; the result depends on the browser's print settings (for example "Background graphics" may need to be enabled in some browsers to print colors).

## Data

- LocalStorage only: per browser, not encrypted, cleared with browser data; the photo is visible to anyone using the same browser profile.

## Technical

- Container query units (`cqw`) need a browser from 2023 or later (Chrome/Edge 105+, Firefox 110+, Safari 16+).
- Tested in Chromium only; the real print window and screen readers were not tested; no saved automated tests.
