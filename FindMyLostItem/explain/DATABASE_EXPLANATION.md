# Data Storage (LocalStorage) — Find My Lost Item

No database. Reports are saved in the browser's LocalStorage under one key.

## Key `items` — array of reports

| Field | Type | Rules |
|---|---|---|
| `id` | Number | Unique (`createId`) |
| `type` | `"lost"` / `"found"` | Kind of report; never changes |
| `status` | `"lost"` / `"found"` / `"returned"` | Starts equal to `type`; changed in the details dialog |
| `name` | String | Required, 2–50 characters |
| `category` | String | One of `categories` |
| `description` | String | Required, 10–300 characters |
| `location` | String | One of `locations` |
| `place` | String | Optional extra details, max 60 |
| `date` | `"YYYY-MM-DD"` | Required, not in the future |
| `contact` | String | Valid email or phone (8–15 digits) |
| `image` | String | `""` or a JPEG data URL (max 600 px) |
| `reportedOn` | `"YYYY-MM-DD"` | Day the report was created |

## Saving and loading

- `loadItems()` → parsed array, or `[]` if nothing is saved or the text is damaged (`try/catch`).
- `saveItems()` → writes the array with `JSON.stringify` inside `try/catch` and **returns `true` or `false`**. This matters because photos make the data larger: if the ~5 MB limit is reached, `setItem` throws. `submitReport` then removes the new item from the array again (`items.pop()`) and tells the user "Storage is full. Try again without a photo." — so the screen never shows a report that was not saved.

## Size

Text-only reports are about 0.3 KB each. A processed photo adds roughly 3–60 KB. Several hundred reports with photos fit within the limit.

## Important

This is a **simulation**: data is stored only in the current browser. Other students cannot see your reports, because there is no server. In a real system the reports would be stored on a shared server. See [KNOWN_LIMITATIONS.md](KNOWN_LIMITATIONS.md).
