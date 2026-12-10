# Security Implementation — Find My Lost Item

## Scope

Local single-browser app: no server, login, network requests or secrets. It does handle **personal contact information** and **uploaded images**, so those get extra attention.

| Risk | Applies? |
|---|---|
| Script injection (XSS) via names, descriptions, contacts | Yes |
| Malicious or huge uploaded files | Yes |
| Exposure of contact information | Yes (by design it is shown to viewers) |
| Damaged storage / storage full | Yes |
| SQL injection, authentication, server attacks | No |

## 1. Safe output — IMPLEMENTED, TESTED

All user text is shown with `textContent` (through `createElement`, or directly in `openDetails`). `innerHTML` only receives `""` to clear containers. A report named `<img src=x onerror=alert(1)>` appeared as plain text and created no image (tested).

## 2. Input validation — IMPLEMENTED, TESTED

| Field | Check |
|---|---|
| Name | Required, ≥ 2 characters |
| Category, location | Must be chosen from fixed lists |
| Description | Required, ≥ 10 characters |
| Date | Required, not in the future (also `max` on the date input) |
| Contact | Email shape (`@`, a dot after it, no spaces) **or** phone (only digits, spaces, `+ - ( )`, 8–15 digits) |

## 3. Uploaded images — IMPLEMENTED, TESTED

| Protection | How |
|---|---|
| Only images | `accept="image/*"` on the input, and `file.type` must start with `image/` (a `.txt`/`.pdf` was rejected in testing) |
| Size limit | Files over 10 MB are refused |
| Broken images | `image.onerror` shows an error instead of failing silently |
| Re-encoding | The image is drawn onto a canvas and saved as a new JPEG. Only pixels are kept; any hidden data in the original file (e.g. camera metadata such as GPS location) is dropped |
| No execution | Images are shown with `<img src="data:…">`, which cannot run code |

## 4. Privacy

- The form states: "Visible to other students so they can reach you." Users know before submitting that their contact will be shown.
- No data is sent anywhere; no external scripts, cookies or analytics.
- LocalStorage is not encrypted; anyone using the same browser profile can read the reports.

## 5. Reliability

`loadItems` tolerates damaged JSON; `saveItems` reports failure and the new item is rolled back.

## Remaining risks

| Item | Status |
|---|---|
| No ownership: anyone using the page can change any item's status | NOT HANDLED — acceptable for a single-browser simulation; a real system would need accounts |
| No spam/abuse protection | NOT APPLICABLE locally; required for a real public service |
| Automated scanners | NOT TESTED (no server code or secrets) |
