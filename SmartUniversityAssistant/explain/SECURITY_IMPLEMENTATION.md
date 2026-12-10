# Security Implementation — Smart University Assistant

## Scope

A local, single-user app with no server, login, network requests or secrets. Relevant risks: script injection through user text, invalid input, damaged saved data, accidental deletion.

| Risk | Applies? |
|---|---|
| Cross-site scripting (XSS) via subject names, titles, locations | Yes |
| Invalid / inconsistent data | Yes |
| Damaged LocalStorage | Yes |
| SQL injection, authentication, server-side attacks, secrets | No (none of these exist) |

## 1. Safe output — IMPLEMENTED, TESTED

Every value typed by the user is put on the page through `createElement(tag, text)`, which uses **`textContent`**. `innerHTML` is only used with `""` to empty a container before redrawing.

**Test:** an assignment titled `<img src=x onerror=alert(1)>` was added. It was shown as plain text; no `<img>` element was created and no script ran.

## 2. Input validation — IMPLEMENTED, TESTED

| Form | Checks |
|---|---|
| Subject | Name required, not duplicate (case-insensitive); instructor required; max lengths |
| Lecture | Subject exists; start and end required; end after start; location required; no overlap |
| Exam | Subject exists; date required and not in the past; location required |
| Assignment | Title required; deadline required and not in the past |
| Grade | Both required; obtained ≥ 0; maximum > 0; obtained ≤ maximum |
| Profile | Trimmed, max 40 characters each |

Dropdown values (subject id, day) come from lists the app built itself. The subject id is converted with `Number()` before use.

## 3. Data integrity — IMPLEMENTED

- Cascade delete removes items that would point to a deleted subject.
- `getSubjectName` falls back to `"Unknown subject"` instead of failing.
- `loadData` / `loadProfile` catch damaged JSON and start fresh.

## 4. Destructive actions — IMPLEMENTED

Every delete asks for confirmation; deleting a subject states how many linked items will also be removed.

## 5. Privacy

No data leaves the device; there are no external scripts, cookies or analytics. LocalStorage is not encrypted, so the app is not suitable for sensitive data.

## Remaining risks

| Item | Status |
|---|---|
| Manual editing of LocalStorage can create odd values | NOT HANDLED (affects only the user's own copy) |
| Storage quota (~5 MB) | NOT HANDLED (text data is far below it) |
| Automated scanners (Semgrep, Gitleaks) | NOT TESTED (no server code or secrets exist) |
