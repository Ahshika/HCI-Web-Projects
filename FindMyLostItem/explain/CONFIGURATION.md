# Configuration — Find My Lost Item

No configuration file, environment variables or secrets. Adjustable values:

## `script.js`

| What | Where | Value |
|---|---|---|
| Categories and their icons | `const categories` | Electronics 📱, Bags & Wallets 🎒, Keys 🔑, ID & Cards 🪪, Books & Notes 📚, Clothing 🧥, Accessories ⌚, Other 📦 |
| Campus locations | `const locations` | Library, Cafeteria, Main Building, Lecture Halls, Computer Labs, Sports Area, Parking, Student Activities, Other |
| Status labels | `const statusLabels` | 🔴 Lost, 🟢 Found, 🔵 Returned |
| Photo size limit before processing | `handleImage` | 10 MB |
| Stored photo size | `maxSize` in `handleImage`; JPEG quality `0.7` | max 600 × 600 px |
| Minimum name / description length | `submitReport` | 2 / 10 characters |
| Phone number digits | `isValidContact` | 8 to 15 digits |
| Recent items per column | `renderRecent` | 3 |
| Toast time | `showMessage` | 2.8 s |
| LocalStorage key | `loadItems` / `saveItems` | `"items"` |

Changing `categories` or `locations` updates the report forms **and** the filters automatically, because `fillSelects()` builds all of them from these arrays.

## `index.html`

`maxlength` on fields (name 50, description 300, place 60, contact 60).

## `style.css`

Colors in `:root` (including `--lost`, `--found`, `--returned`), breakpoints `900px` and `600px`.
