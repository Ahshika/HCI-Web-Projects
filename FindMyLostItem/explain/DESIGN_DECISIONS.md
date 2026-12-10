# Design Decisions — Find My Lost Item

## Technical decisions

| # | Decision | Reason | Rejected alternative |
|---|---|---|---|
| 1 | Separate `type` (report kind) and `status` (current state) | An item can become "returned" while the app still knows how it was reported | One field (would lose the original report kind) |
| 2 | Locations chosen from a fixed list, plus optional free "place details" | Filters only work if everyone uses the same names ("Library" vs "library 2nd fl") | Free-text location |
| 3 | Categories and locations defined once in JS and used to build all dropdowns | Forms and filters can never disagree | Writing the options in HTML twice |
| 4 | One set of functions for both forms (`type` parameter) | No duplicated code | Two copies of every function |
| 5 | Photos resized to 600 px JPEG before saving | LocalStorage is small; keeps the app fast | Saving the original file |
| 6 | `saveItems()` returns success, and failed saves are rolled back | The screen never shows unsaved data | Ignoring storage errors |
| 7 | Native `<dialog>` with `showModal()` | Built-in focus handling, Esc to close, backdrop — no library | A custom div overlay |
| 8 | Whole card is a `<button>` | Works with mouse, touch and keyboard without extra code | A `<div>` with a click listener (not keyboard accessible) |
| 9 | Newest first by looping backwards | Simple; no sorting code | Sorting by date each time |
| 10 | No delete feature | Not requested; "Returned" status closes a case without losing history | A delete button |

## HCI decisions

| # | Decision | Principle |
|---|---|---|
| 1 | Two big "I lost something" / "I found something" buttons on the home page | Match the user's goal; minimal steps |
| 2 | Search bar on the home page, results update while typing | Fast search; immediate feedback |
| 3 | Counters are clickable shortcuts to filtered lists | Fewer steps |
| 4 | Status shown with icon + word + color (🔴 Lost) | Accessibility: color is not the only signal |
| 5 | Two different empty messages ("No items reported yet" vs "No items match your search… Clear filters") | Explain *why* nothing is shown and how to fix it |
| 6 | Placeholders with real examples ("e.g. Blue water bottle") | Reduce uncertainty when filling forms |
| 7 | Found-item description hint: "you may keep one detail secret to verify the real owner" | Help users act safely |
| 8 | Contact field notes that it will be visible to others | Transparency about personal data |
| 9 | Photo preview with "Remove photo" | Visibility and user control before submitting |
| 10 | Labels adapt to the report kind ("Last seen at" vs "Found at") | Clear, context-specific information |
| 11 | After submitting, the user is taken to Browse and sees their report | Confirms the result of the action |
| 12 | Different colors for the Lost (orange) and Found (green) form buttons | Consistent meaning of colors across the app |
