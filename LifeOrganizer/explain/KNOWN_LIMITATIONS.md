# Known Limitations — Life Organizer

These are deliberate limits of the scope (the assignment asked for a simple, local, beginner-level app) or known gaps.

## Functional

- **No editing:** a task or goal cannot be edited after it is created; it must be deleted and added again.
- **No sorting options:** tasks are shown in the order they were added.
- **No reminders or notifications** for due dates.
- **Overdue tasks are not highlighted** specially; they keep their due date but no "overdue" label.
- **Goals have no deadline or progress percentage**, only achieved / not achieved.
- **Today's tasks** shows only tasks whose due date is exactly today.

## Data

- Data is stored **only in this browser** (LocalStorage). It is not synced between devices or browsers and is lost if the browser data is cleared.
- No export/import or backup.
- No multi-user support or login.

## Technical

- `confirm()` uses the browser's own dialog, whose look cannot be styled.
- Tested only in a Chromium-based browser; not tested in Firefox or Safari, and not with screen-reader software (see [TESTING_EXPLANATION.md](TESTING_EXPLANATION.md)).
- No automated test suite is included in the project.
- With thousands of tasks, redrawing the full list after each action would become slower (see [PERFORMANCE_EXPLANATION.md](PERFORMANCE_EXPLANATION.md)).
