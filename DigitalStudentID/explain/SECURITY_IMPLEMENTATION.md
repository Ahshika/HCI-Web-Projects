# Security Implementation — Digital Student ID

## Scope

A local simulation with no server, login or network. It stores a profile and a photo in the browser. Because it imitates an **identity document**, preventing misuse as a fake ID is part of its safety design.

| Risk | Applies? |
|---|---|
| Misuse as a fake student ID | **Yes** |
| XSS through profile fields | Yes |
| Malicious or huge photo files | Yes |
| Personal data on a shared computer | Yes |
| Server attacks, authentication, SQL | No |

## 1. Not usable as a real ID — IMPLEMENTED

- Fictional university name ("Horizon University") and fictional sample student.
- A red **DEMO** label on the front of the card.
- The back says "Demo card for an HCI project, not an official document." — also on printed copies.
- The QR element is decorative: it encodes nothing and cannot be scanned or verified.

## 2. Safe output — IMPLEMENTED

All profile text is written with `textContent` (`setTextForClass`, `createElement`). The photo is shown as an `<img>` with a data URL, which cannot run code.

## 3. Input validation — IMPLEMENTED, TESTED

| Field | Checks |
|---|---|
| Name | Required; first and last name (contains a space); at least 3 characters; no digits or symbols (`isValidName`) |
| Student ID | Required; digits only (`isOnlyDigits`); 6–10 long |
| Faculty, year | From fixed lists |
| Department | Required; at least 2 characters |
| Photo | Image type only; under 10 MB; decoding errors handled |

## 4. Photo handling — IMPLEMENTED, TESTED

Re-drawing the photo on a canvas and saving it as a new 300 px JPEG keeps only the pixels and drops hidden file data such as camera GPS metadata. A non-image file (PDF) was rejected in testing.

## 5. Data safety for the user — IMPLEMENTED, TESTED

- Unsaved-changes warning inside the app and when closing the tab.
- Failed saves are rolled back.

## 6. Privacy

Nothing leaves the device. On a shared computer, other users of the same browser profile can open the app and see the saved profile and photo; users should remove their photo or clear browser data on shared machines.

## Remaining risks

| Item | Status |
|---|---|
| Someone could edit the HTML to remove the DEMO marks | Cannot be prevented in client-side code; acceptable for a course project |
| Automated scanners | NOT TESTED (no server code or secrets) |
