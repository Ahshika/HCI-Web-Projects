# Data Storage (LocalStorage) — Life Organizer

There is **no database**. As the assignment required, data is saved only in the browser with **LocalStorage**.

## What LocalStorage is

A small key → text store that every browser gives to each website (here: to the page's location). It keeps data after the page is refreshed or the browser is closed. It can only store **text**, usually up to about 5 MB.

## Keys used

| Key | Contents | Written by | Read by |
|---|---|---|---|
| `tasks` | JSON array of task objects | `saveData()` | `loadData("tasks")` at start-up |
| `goals` | JSON array of goal objects | `saveData()` | `loadData("goals")` at start-up |

Example of the saved text:

```json
[{"id":1795864529587,"title":"Study HCI","description":"","category":"University","priority":"High","dueDate":"2026-11-28","completed":true}]
```

## "Schema" of a task

| Field | Type | Rules |
|---|---|---|
| `id` | Number | Unique (from `createId()`), used to find the task |
| `title` | String | Required, 3–60 characters, trimmed |
| `description` | String | Optional, up to 200 characters, may be `""` |
| `category` | String | One of the five categories |
| `priority` | String | `"Low"`, `"Medium"` or `"High"` |
| `dueDate` | String `YYYY-MM-DD` | Required, not in the past when created |
| `completed` | Boolean | `false` when created |

A goal has `id` (Number), `title` (String, 3–80 characters) and `completed` (Boolean).

## How saving works

`saveData()` turns both arrays into text with `JSON.stringify` and writes them. It is called after **every** change (add, complete, delete), so the saved data always matches the screen.

## How loading works

`loadData(key)`:
1. `localStorage.getItem(key)` → text, or `null` the first time.
2. `null` → return `[]` (empty list).
3. Otherwise `JSON.parse(text)` inside `try/catch`; if the text is damaged, return `[]` instead of crashing the app.

## Important properties

- **Per browser:** data saved in Chrome is not visible in Edge, or on another computer.
- **Not shared:** other users cannot see it; there is no sync.
- **Can be cleared:** clearing browsing data deletes it. Private windows may delete it when closed.
- **Not secret:** anyone using the same browser profile can read it (DevTools → Application → Local Storage). Do not store passwords or private data in this app.
