# Execution Flow — Find My Lost Item

## 1. Page load

1. HTML is built, CSS applied, `script.js` runs.
2. Constants are defined; `items = loadItems()`.
3. Listeners are attached: nav buttons, `[data-go]` buttons, status shortcuts (`[data-show-status]`), home search, Browse search and filters, Clear filters, both report forms (via `setupReportForm("lost")` and `setupReportForm("found")`), photo inputs, Remove-photo buttons, status buttons, dialog close button and backdrop.
4. `setupReportForm` also sets each date input's `max` and value to today.
5. `fillSelects()` adds category and location options to all dropdowns.
6. `refreshAll()` draws the home page and the browse list.

## 2. Reporting an item

1. User opens Report Lost (or Found), fills the form, optionally picks a photo.
2. **Photo chosen** → `handleImage(type)`: checks file type and size → reads the file → shrinks it to max 600 px → stores it in `chosenImages[type]` → shows a preview.
3. **Submit** → `submitReport(type)`:
   - validates 6 fields (name, category, description, location, date, contact);
   - on errors: red messages, red toast, focus on the first wrong field, stop;
   - builds the item (`status` = `type`), pushes it, tries to save;
   - if saving fails (storage full): removes the item again and shows an error;
   - on success: resets the form, redraws, opens Browse with filters cleared, toast.

## 3. Searching and filtering

- Home search submit → filters reset → the search text is copied into the Browse search box → Browse opens with results.
- In Browse, every keystroke (`input`) or filter change (`change`) calls `renderBrowse()`, which loops over items newest-first and shows only those that match all filters, plus "Showing X of Y items".
- A counter or "See all …" link → `resetFilters()`, status filter set → Browse opens.

## 4. Viewing details and changing status

1. Click a card (a `<button>`) → `openDetails(id)` → fills the dialog → `dialog.showModal()`.
2. Click "Found" or "Returned" → `changeStatus(newStatus)` → updates the item, saves, redraws the page behind the dialog, refreshes the dialog content, toast.
3. Close with ✕, the **Esc** key (built into `<dialog>`), or by clicking the dark area outside the window.

## 5. Clearing a form

The "Clear form" button is a `reset` button. The browser empties the fields; the form's `reset` listener then (after `setTimeout(..., 0)`, i.e. once the browser has finished) clears errors, removes the photo and puts today's date back.
