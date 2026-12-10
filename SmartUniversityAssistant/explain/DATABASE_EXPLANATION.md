# Data Storage (LocalStorage) — Smart University Assistant

There is no database server. Data is saved in the browser's **LocalStorage** (a key → text store that survives page refreshes, about 5 MB, per browser).

## Keys ("tables")

| Key | Type | Fields |
|---|---|---|
| `subjects` | Array | `id` (Number), `name` (String, unique, max 50), `instructor` (String, max 50), `info` (String, optional, max 200) |
| `lectures` | Array | `id`, `subjectId` (→ `subjects.id`), `day` (`"Saturday"`…`"Friday"`), `start` (`"HH:MM"`), `end` (`"HH:MM"`, after `start`), `location` |
| `exams` | Array | `id`, `subjectId`, `date` (`"YYYY-MM-DD"`, not past when created), `location` |
| `assignments` | Array | `id`, `title`, `subjectId`, `deadline` (`"YYYY-MM-DD"`), `completed` (Boolean) |
| `profile` | Object | `name`, `semester` (both may be `""`) |

## Relationships and integrity

`subjectId` works like a **foreign key**: it points to a subject's `id`.

| Rule | Where it is enforced |
|---|---|
| A lecture/exam/assignment can only be created for an existing subject | The subject dropdowns list only existing subjects; forms are disabled when there are none; add functions also check `subjects.length === 0` |
| Deleting a subject deletes its lectures, exams and assignments (cascade) | `deleteSubject` + `removeItemsOfSubject` |
| Subject names are unique | `saveSubject` (case-insensitive comparison) |
| No two lectures overlap on the same day | `addLecture` |
| If a linked subject is somehow missing, the app still works | `getSubjectName` returns `"Unknown subject"` |

## Saving and loading

- `saveData()` writes all five keys with `JSON.stringify` after every change.
- `loadData(key)` returns the parsed array, or `[]` if nothing is saved or the text is damaged (`try/catch`).
- `loadProfile()` does the same for the profile object, with `{ name: "", semester: "" }` as the default.

## Properties

Data stays on this browser only, is not synced, is not encrypted, and is removed when browser data is cleared. It is not meant for sensitive information.
