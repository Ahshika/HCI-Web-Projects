# Security Implementation — Life Organizer

## Scope and threat model

The app runs entirely in the user's own browser. It has no server, no login, no network requests and no secrets. The realistic risks are therefore small:

| Risk | Applies? | Why |
|---|---|---|
| Cross-site scripting (XSS) through user text | **Yes** | Task titles and descriptions are user text shown on the page |
| Broken or tampered saved data | **Yes** | LocalStorage text can be edited by the user or damaged |
| Invalid input (empty, wrong dates) | **Yes** | Forms accept free text |
| SQL injection, server attacks, authentication, CSRF, API keys | No | There is no server, database, login or API |

## 1. Safe output (XSS prevention) — IMPLEMENTED, TESTED

All user text is inserted with **`textContent`** (in `createTaskCard`, `showTodayTasks`, `renderGoals`, `createBadge`). `textContent` always shows text as text; HTML tags inside it are not executed.

`innerHTML` is used only with the empty string `""` to clear a list before redrawing it, never with user data.

**Test:** a task titled `<b>xss</b>` was added; it appeared as the literal text `<b>xss</b>` and no `<b>` element was created.

## 2. Input validation — IMPLEMENTED, TESTED

| Field | Checks |
|---|---|
| Task title | Required after trimming spaces, minimum 3 characters, maximum 60 (`maxlength`) |
| Due date | Required, must not be before today (also blocked by `min` on the date input) |
| Description | Optional, maximum 200 |
| Category / priority | Chosen from fixed `<select>` lists |
| Goal | Required, minimum 3, maximum 80 |

The form has `novalidate` so the browser's default pop-ups are replaced by the app's clearer messages; the checks themselves are done in JavaScript.

> Note: in a real multi-user system, validation in the browser would never be enough because a server must check data again. Here there is no server; the data only affects the user's own browser.

## 3. Damaged saved data — IMPLEMENTED

`loadData` wraps `JSON.parse` in `try/catch`. If the saved text is not valid JSON, the app starts with an empty list instead of crashing.

## 4. Destructive actions — IMPLEMENTED

Deleting a task or goal asks for confirmation with `confirm(...)`.

## 5. Privacy

- No data leaves the computer: there are no network requests, analytics, cookies or external scripts.
- Data in LocalStorage is **not encrypted**. Anyone with access to the same browser profile can read it. The app is not meant for sensitive information.

## Remaining risks

| Risk | Status |
|---|---|
| A user editing LocalStorage by hand can insert odd values (for example an unknown category) | NOT HANDLED — affects only that user's own copy |
| LocalStorage full (≈5 MB) | NOT HANDLED — very unlikely with text-only tasks |
| Automated security scans (Semgrep, Gitleaks) | NOT TESTED — no secrets or server code exist to scan |
