# Performance Explanation — Life Organizer

## Summary

The app is very light: three small text files (about 40 KB together), no images, no external downloads and no server requests. It opens instantly and works offline.

## Where time is spent

| Operation | Cost | Comment |
|---|---|---|
| Page load | 3 local files | No network, no fonts or libraries to download |
| `renderTasks()` | One loop over all tasks, creating a card for each match | Linear in the number of tasks |
| `updateDashboard()` | One loop to count completed tasks, one loop for today's tasks | Linear |
| `saveData()` | `JSON.stringify` of both arrays | Linear; tiny for normal use |
| `toggleTask` / `deleteTask` | One loop to find the task | Linear |

For a student's normal use (tens or even a few hundred tasks), all of these finish in well under a millisecond to a few milliseconds.

## Design choices that keep it fast

- **Redraw only what changed:** completing a task redraws the task list and the dashboard, not the Goals page.
- **No layout-heavy effects:** animations are limited to the progress bar width and the toast (opacity and transform), which browsers animate cheaply.
- **No images:** icons are emoji characters.

## Measurements

No formal performance measurement (for example with a profiler or load tool) was done, because the app has no server and the amount of data is tiny. The statements above are based on the structure of the code (each action is one pass over the arrays).

## Limits

If someone stored many thousands of tasks, redrawing the whole list after every click would become noticeable, and LocalStorage (about 5 MB) would eventually fill up. This is far beyond the expected use. See [KNOWN_LIMITATIONS.md](KNOWN_LIMITATIONS.md).
