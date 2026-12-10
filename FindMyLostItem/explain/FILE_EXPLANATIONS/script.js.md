# `script.js` — Detailed Explanation (Find My Lost Item)

`script.js` is loaded at the end of `<body>`. It defines the fixed lists, loads the saved reports, attaches all event listeners, fills the dropdowns and draws the pages. Only basic JavaScript is used; the browser features `FileReader`, `Image`, `<canvas>` and `<dialog>` are explained where they appear.

Each function lists: purpose and reason, where it is called, parameters, return value, side effects, edge cases/errors, dependencies, security/performance, and steps.

---

## Part 1 — Fixed lists (lines 7–35)

```js
const categories = [ { name: "Electronics", icon: "📱" }, … ];
const locations  = [ "Library", "Cafeteria", … , "Other" ];
const statusLabels = { lost: "🔴 Lost", found: "🟢 Found", returned: "🔵 Returned" };
```

- `categories` is an array of **objects** because each category needs two pieces of information (name and icon).
- `locations` is a simple array of strings.
- `statusLabels` is an object used like a dictionary: `statusLabels["lost"]` → `"🔴 Lost"`. Each label combines an icon, a word and (through CSS) a color.

These are `const` because they never change while the app runs.

## Part 2 — State (lines 37–43)

| Variable | Meaning |
|---|---|
| `let items = loadItems();` | All reports |
| `let currentItemId = null;` | The item open in the details dialog |
| `const chosenImages = { lost: "", found: "" };` | The processed photo of each form, waiting for submit. `const` because the object itself never changes, only its two properties |

---

## Part 3 — Helpers

### `loadItems()`
Reads `localStorage["items"]`; returns `[]` if missing; `JSON.parse` inside `try/catch` so damaged data starts a fresh list instead of crashing.

### `saveItems()`
| | |
|---|---|
| Purpose | Save `items`; report whether it worked |
| Returns | `true` on success, `false` if `setItem` threw (storage full or blocked) |
| Why it returns a value | With photos, the data can approach the ~5 MB limit. `submitReport` uses the result to undo a report that could not be saved |
| Called from | `submitReport`, `changeStatus` |

### `createId()` (+ `let lastId`)
Unique id: `Date.now()`, or `lastId + 1` if that time was already used.

### `getTodayString()`
Local date `"YYYY-MM-DD"` (padded month/day). Used for the date inputs' `max`/default and `reportedOn`, and to reject future dates.

### `formatDate(dateString)`
`"2026-11-28"` → `"Nov 28, 2026"`; builds the `Date` from its parts so local time is used.

### `getCategoryIcon(categoryName)`
Loops over `categories` and returns the matching icon, or `"📦"` if none matches (safe fallback).

### `findItem(id)`
Returns the item with that id, or `null`. Used by `openDetails` and `changeStatus`.

### `createElement(tag, text, className)`
Creates an element; sets `textContent` (never HTML — this is the XSS protection) and the class if given.

### `createStatusLabel(status)`
Returns `<span class="status status-lost">🔴 Lost</span>` (or found/returned). One function so every status label in the app looks the same.

### `showMessage(text, isError)` (+ `let toastTimer`)
Shows the toast for 2.8 s; red when `isError`. `clearTimeout` prevents an older timer from hiding a newer message early.

### `showError(inputId, message)` / `clearError(inputId)`
Add/remove the `invalid` class and write/clear the text of `inputId + "-error"`.

---

## Part 4 — `fillSelects()`

| | |
|---|---|
| Purpose | Add the category and location options to every dropdown that has class `category-select` or `location-select` |
| Called from | Start-up (once) |
| Why | The two report forms **and** the two filters use the same lists, so they always match |
| Steps | For each `.category-select`: for each category, append `<option value="Electronics">📱 Electronics</option>`. Then the same for `.location-select` with the locations |
| Note | The HTML already contains the first option of each select ("Choose a category..." with `value=""`, or "All categories" with `value="all"`); the new options are added after it |

---

## Part 5 — Navigation

- Loops attach click listeners to `.nav-btn` (→ `showSection(button.dataset.section)`) and to every `[data-go]` element (brand button, hero buttons).
- **`showSection(sectionId)`** removes `active`/`aria-current` from all sections and nav buttons, adds them to the chosen ones, and scrolls to the top.
- **Status shortcuts** (`[data-show-status]` — home counters and "See all" links): `resetFilters()`, set the status filter to the button's value, `renderBrowse()`, `showSection("browse")`.

---

## Part 6 — Item cards

### `createItemCard(item)`
| | |
|---|---|
| Purpose | Build the card for one report |
| Returns | A `<button class="item-card">` |
| Why a button | The whole card is clickable and keyboard-accessible (Tab + Enter) without extra code |
| Accessibility | `aria-label` "Black Wallet, lost. Show details" gives screen readers a short, clear name instead of reading every line |
| Security | All text via `textContent`; the photo is an `<img>` whose `src` is the stored data URL |

Steps:
1. Create the button; its click calls `openDetails(item.id)`.
2. Image area (`span.item-image`): the photo (with `alt=""` because the name is right below it) or the category icon; then the status label on top (positioned by CSS).
3. Info area: name, `icon + category`, `📍 location`, `📅 date`.
4. Return the card.

A card is made of `<span>`s with CSS `display: block` because a `<button>` may only contain *phrasing* (inline) content in valid HTML.

### `showEmpty(container, text)`
Appends a `<p class="empty-box">` with the message.

---

## Part 7 — Home page

### `renderHome()`
Counts items by status in one loop, writes the four counters, then calls `renderRecent` for lost and found.

### `renderRecent(status, containerId, emptyText)`
| | |
|---|---|
| Purpose | Show the 3 newest items with a given status |
| Parameters | `status` — `"lost"`/`"found"`; `containerId` — String; `emptyText` — String |
| Steps | Clear the container; loop **backwards** from the last item (`i >= 0 && shown < 3`), appending cards whose status matches; if none, show `emptyText` |
| Why backwards | New items are pushed at the end, so going backwards gives newest first without sorting |
| Performance | Stops as soon as 3 matches are found |

### Home search
On submit: `preventDefault()`, `resetFilters()`, copy the home search text into the Browse search box, `renderBrowse()`, `showSection("browse")`.

---

## Part 8 — Browse, search and filters

`searchInput`, `statusFilter`, `categoryFilter`, `locationFilter` are stored in constants. The search box listens to `input` (every keystroke) and the three selects to `change`, each calling `renderBrowse` directly — results update immediately.

"Clear filters" → `resetFilters()`, `renderBrowse()`, toast, focus back on the search box.

### `resetFilters()`
Empties the search box and sets the three selects back to `"all"`.

### `matchesFilters(item)`
| | |
|---|---|
| Purpose | Decide whether an item passes the search **and** all three filters |
| Returns | Boolean |
| Steps | 1) `search = searchInput.value.trim().toLowerCase()`; if not empty and `item.name.toLowerCase().indexOf(search) === -1` → `false` (name does not contain the text). 2) status filter not `"all"` and different → `false`. 3) same for category. 4) same for location. 5) otherwise `true` |
| Why lowercase | "KEY" finds "Car keys" (case-insensitive search) |
| Why "early return" | Each `return false` stops as soon as one rule fails; easy to read |

### `renderBrowse()`
Clears the list; loops backwards; appends matching cards; writes "Showing X of Y items" (the element has `aria-live="polite"`, so screen readers hear the new count); shows one of two empty messages: no reports at all, or no match ("Try another word or click "Clear filters"").

---

## Part 9 — Report forms

```js
const reportTypes = ["lost", "found"];
for (let i = 0; i < reportTypes.length; i++) {
  setupReportForm(reportTypes[i]);
}
```

### `setupReportForm(type)`
| | |
|---|---|
| Purpose | Attach all listeners for one form |
| Parameters | `type` — `"lost"` or `"found"` |
| Steps | 1) Date input: `max = today` (the picker cannot choose a future day) and `value = today`. 2) `submit` → `preventDefault()` + `submitReport(type)`. 3) `reset` → `setTimeout(…, 0)` then `clearFormErrors`, `removeImage`, date back to today. 4) For six fields, an `input` listener clears that field's error. 5) Photo input `change` → `handleImage(type)` |
| Why `setTimeout(…, 0)` on reset | The `reset` event fires **before** the browser clears the fields. Waiting until the current work finishes lets the code run after the browser has reset the form (otherwise the date would be cleared again) |

### `clearFormErrors(type)`
Calls `clearError` for the seven fields of that form (including the photo).

### `isValidContact(text)`
| | |
|---|---|
| Purpose | Accept an email **or** a phone number |
| Returns | Boolean |
| Email rule (text contains `@`) | `@` is not first; there is a dot at least 2 characters after the `@`; the dot is not the last character; no spaces. `ahmed@uni.edu` ✓, `ahmed@uni` ✗ |
| Phone rule (no `@`) | Every character must be a digit, space, `+`, `-`, `(` or `)`; the number of digits must be 8–15. `+20 100 123 4567` ✓, `0100 12` ✗ |
| Why not a complex pattern | Loops and `indexOf` are easier for beginners to follow than a regular expression, and the rule is strict enough to catch typing mistakes |

### `submitReport(type)`
| | |
|---|---|
| Purpose | Validate the form and publish the report |
| Called from | The form's `submit` listener |
| Side effects | May add to `items`, save, reset the form, redraw, switch to Browse, show toast |

Steps:
1. Read and trim name, description, place, contact; read category, location, date.
2. Clear old errors; `isValid = true`.
3. Validate: name (required, ≥ 2), category chosen, description (required, ≥ 10 — enough to identify an item), location chosen, date (required, `date > today` → "cannot be in the future"), contact (required, `isValidContact`).
4. If invalid: red toast, focus the first `.invalid` element in this form (`querySelector("#" + type + "-form .invalid")`), return.
5. Build `newItem` with `type: type` and `status: type`, `image: chosenImages[type]`, `reportedOn: today`.
6. `items.push(newItem)`; `if (!saveItems())` → `items.pop()` (undo), show the storage error on the photo field and a red toast, return.
7. `form.reset()` (also triggers the reset listener: photo removed, date back to today).
8. `refreshAll()`, switch to Browse, reset filters, `renderBrowse()` so the new report is visible at the top.
9. Toast: "Your lost item report was published ✅" or "Thank you! The found item was published 🙌".

---

## Part 10 — Photo handling

### `handleImage(type)`
| | |
|---|---|
| Purpose | Check, shrink and preview the chosen photo |
| Called from | The photo input's `change` event |
| Edge cases | No file (user cancelled) → remove photo. Not an image (`file.type` not starting with `image/`) → error. Over 10 MB → error. File that cannot be decoded → `image.onerror` → error |
| Side effects | Sets `chosenImages[type]`; shows the preview |
| Security | Re-drawing on a canvas keeps only the pixels and drops hidden file data (e.g. GPS metadata) |
| Performance | Output max 600 px, JPEG quality 0.7 → small enough for LocalStorage |

Steps:
1. Clear the photo error; get `input.files[0]`.
2. Type and size checks.
3. `new FileReader()`; `reader.readAsDataURL(file)` reads the file as a data URL. Reading is **asynchronous**: the code continues, and `reader.onload` runs when it is finished.
4. In `onload`: create `new Image()` and set `image.src = reader.result`. When the image is decoded, `image.onload` runs.
5. In `image.onload`: compute the new size — if wider or taller than 600, scale the larger side to 600 and the other side proportionally (`Math.round(height * 600 / width)`).
6. Create a `<canvas>` of that size, `getContext("2d").drawImage(image, 0, 0, width, height)`.
7. `chosenImages[type] = canvas.toDataURL("image/jpeg", 0.7)`.
8. Put it in the preview `<img>` and show the preview box.

### `removeImage(type)`
Empties `chosenImages[type]` and the file input, and hides the preview. The "Remove photo" buttons (`data-type="lost"`/`"found"`) call it and show "Photo removed".

---

## Part 11 — Details dialog and status

`const dialog = document.getElementById("details-dialog");`

### `openDetails(id)`
| | |
|---|---|
| Purpose | Fill and open the details window for one item |
| Parameters | `id` — Number |
| Edge cases | Unknown id → return. Called again while open (after a status change) → only refreshes the content (`if (!dialog.open) dialog.showModal()`) |
| Accessibility | `showModal()` traps keyboard focus inside the window and makes the rest of the page inert; **Esc** closes it; the `<dialog>` has `aria-labelledby="details-title"` |

Steps:
1. `currentItemId = id`.
2. Image area: photo with `alt="Photo of …"` (here the photo is the main content, so it gets a real description) or the category icon.
3. Status label text and class.
4. Title, description, category (with icon), location (`location — place` when place is given), formatted date, contact, "Nov 28, 2026 (reported as lost)".
5. Labels depend on `item.type`: "Last seen at / Date lost" or "Found at / Date found".
6. Status buttons: the one equal to `item.status` gets class `current` and `aria-pressed="true"`, the others `false`.
7. Open the dialog if it is not already open.

### Status buttons → `changeStatus(newStatus)`
| | |
|---|---|
| Purpose | Change the open item's status |
| Edge cases | Same status as now → nothing happens |
| Steps | Find the item → set `status` → `saveItems()` → `refreshAll()` (counters and lists behind the dialog update) → `openDetails(item.id)` (dialog shows the new state) → toast: special message for "returned" ("Great news! … returned to its owner 🎉"), otherwise "Status changed to found" |

### Closing
- ✕ button → `dialog.close()`.
- Clicking the dark backdrop: a click on the backdrop is reported with `event.target === dialog` (clicks inside the content have other targets), so `dialog.close()` runs only for outside clicks.

---

## Part 12 — Start-up

```js
function refreshAll() { renderHome(); renderBrowse(); }
fillSelects();
refreshAll();
```
`fillSelects()` must run before drawing, so the filter dropdowns have their options.

---

## Notable JavaScript concepts used

| Concept | Where |
|---|---|
| Object as dictionary (`statusLabels[status]`) | Status labels |
| Asynchronous callbacks (`reader.onload`, `image.onload`) | Photo processing |
| `try/catch` | Loading and saving |
| Early `return` | Validation, unknown ids |
| Backward loop | Newest-first lists |
| String building of ids (`type + "-name"`) | Shared form code |
| Closures (listeners remembering `type` or `item`) | Forms and cards |
