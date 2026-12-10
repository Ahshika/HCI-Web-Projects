# Configuration — Budget Buddy

No configuration file, environment variables or secrets. The settings are constants at the top of `script.js`:

| Constant | Value | Meaning |
|---|---|---|
| `CURRENCY` | `"EGP"` | Shown after every amount and in the form labels. Change to `"USD"`, `"SAR"`, … |
| `WARNING_PERCENT` | `70` | From this percentage the warning turns orange |
| `DANGER_PERCENT` | `90` | From this percentage the warning turns red |
| `MAX_AMOUNT` | `1000000` | Largest allowed budget or expense (catches typing mistakes) |
| `categories` | 6 objects | Name, icon, main color and light color of each category |

Adding a category (one more object in `categories`) automatically adds its button, filter option, chart bar and list label.

> If you change `WARNING_PERCENT` or `DANGER_PERCENT`, also move the white marks on the progress bar in `style.css` (`.mark-70 { left: 70% }`, `.mark-90 { left: 90% }`) and the scale labels.

Other values: toast time 3 s (`showMessage`); minimum expense name length 2 (`addExpense`); LocalStorage keys `budget` and `expenses`; `maxlength="40"` on the expense name; CSS colors in `:root`; breakpoints `950px` and `650px`.
