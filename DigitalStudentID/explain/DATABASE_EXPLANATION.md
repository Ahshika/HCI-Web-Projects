# Data Storage (LocalStorage) — Digital Student ID

No database. The profile is one object in LocalStorage under the key `student`.

## Fields

| Field | Type | Rules |
|---|---|---|
| `name` | String | First and last name (must contain a space), 3–40 characters, letters only (no digits or symbols) |
| `studentId` | String | Digits only, 6–10 characters. Stored as **text**, not a number, so leading zeros are kept (`"00123456"`) |
| `faculty` | String | One of `faculties` |
| `department` | String | 2–40 characters |
| `year` | String | One of `years` |
| `photo` | String | `""` or a JPEG data URL (max 300 px, about 4–30 KB) |

## Loading

`loadStudent()`: nothing saved → a copy of `sampleStudent`; damaged text → a copy of `sampleStudent` (`try/catch`). A **copy** (`copyStudent`) is used so editing never changes the `sampleStudent` constant itself.

## Saving

`saveStudent()` writes the object with `JSON.stringify` inside `try/catch` and returns `true`/`false`. `saveProfile` keeps a backup copy before changing `student`; if saving fails (storage full), it restores the backup and shows "The photo is too large to save…", so the screen never shows unsaved data.

## Properties

Per browser, not synced, not encrypted, cleared with browser data. The photo is a personal image: anyone using the same browser profile could see it.
