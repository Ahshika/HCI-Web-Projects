# Known Limitations — Find My Lost Item

## Most important

- **Reports are not shared.** Because there is no server (as required), reports exist only in the browser where they were created. Other students cannot see them. This is a simulation of how a real lost-and-found service would look and behave.

## Functional

- Reports cannot be edited or deleted (status can be changed).
- Anyone using the page can change any item's status; there is no ownership or login.
- No automatic matching between lost and found reports.
- Search looks at the item **name** only (as specified), not the description.
- One photo per report.

## Data

- LocalStorage only: about 5 MB, per browser, lost if browser data is cleared, not encrypted.

## Technical

- Tested in Chromium only; no screen-reader test; no saved automated test suite.
- The date of a report cannot be in the future, but very old dates are allowed.
