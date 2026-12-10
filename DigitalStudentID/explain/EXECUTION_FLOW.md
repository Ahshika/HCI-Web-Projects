# Execution Flow — Digital Student ID

## 1. Page load

1. HTML built, CSS applied, `script.js` runs.
2. Constants and sample data defined; `student = loadStudent()` (saved profile or the sample student); `formPhoto = student.photo`; `hasUnsavedChanges = false`.
3. Listeners: nav buttons, every `[data-go]` (tiles, back buttons, links), the card and the Flip / Details / Print buttons, form fields, Save, Undo, photo input, Remove photo, `beforeunload`.
4. Start-up calls: `fillSelect` for faculties and years → `renderSchedule()`, `renderSubjects()`, `renderServices()` → `renderStudent()` → `fillForm()`.

## 2. Viewing and using the card

- **Flip:** click the card or "Flip Card" → `flipCard()` toggles `flipped` → CSS rotates the card in 0.7 s; the card's `aria-label` changes to "…back side…" / "…front side…".
- **Show Details:** toggles the details panel; the button text and `aria-expanded` change.
- **Print / Save as PDF:** a toast explains how to save as PDF → `window.print()` → the browser applies the print CSS.

## 3. Editing the profile

1. The form is filled with the saved data.
2. Typing in any field → `hasUnsavedChanges = true` and that field's error disappears.
3. Choosing a photo → checked, resized to max 300 px, stored in `formPhoto`, shown in the form preview only; `hasUnsavedChanges = true`; toast "Photo ready. Press "Save Changes"…".
4. **Save Changes** → `saveProfile()`:
   - validation of name, ID, faculty, department and year;
   - on errors: messages, red toast, focus on the first wrong field;
   - otherwise copy the form into `student` (keeping a backup), save; if saving fails, restore the backup and show an error;
   - on success: `hasUnsavedChanges = false`, `renderStudent()` updates every display, toast "Profile saved. Your ID card has been updated ✅".
5. **Undo Changes** → if there are changes, `fillForm()` restores the saved values and photo.

## 4. Leaving with unsaved changes

- Inside the app: `showSection()` notices the profile page is open with changes and asks "You have unsaved changes. Leave without saving?". Cancel → stay. OK → `fillForm()` discards the draft, then navigate.
- Closing or reloading the tab: the `beforeunload` listener asks the browser to show its standard "Leave site?" warning.

## 5. Quick-access pages

Tiles on the dashboard → `showSection("schedule" | "subjects" | "services" | "info")`. These pages keep the **Dashboard** tab highlighted (they belong to it) and have a "← Back to Dashboard" button.
