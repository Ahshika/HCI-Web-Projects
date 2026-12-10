# Design Decisions — Digital Student ID

## Technical decisions

| # | Decision | Reason | Rejected alternative |
|---|---|---|---|
| 1 | Card proportions 85.6 : 54 (`aspect-ratio`) | Matches real ID cards; instantly recognizable | Arbitrary rectangle |
| 2 | Text sizes in `cqw` (container query units) | The card scales as one piece on any screen | Media queries for each size (text would not scale smoothly) |
| 3 | Flip done with CSS 3D (`rotateY`, `backface-visibility`); JS only toggles a class | Smooth, simple, keeps behavior and style separate | Animating with JavaScript |
| 4 | Whole card is a `<button>` | Click, tap and keyboard (Enter/Space) all flip it | `div` with a click listener |
| 5 | Form is a draft; `student` changes only on valid Save | Enables Undo, unsaved-changes warning, photo preview | Saving every keystroke |
| 6 | `copyStudent` for backups and the sample | Changing a copy never changes the original object | Assigning the object directly (both names would point to the same object) |
| 7 | Same class on every element showing the same value (`.name-text`) | One call updates all of them | Separate ids and code for each place |
| 8 | QR pattern generated from the ID, but decorative | Looks realistic and unique per student without pretending to be a real code | A real QR library (not allowed; would make a fake ID more convincing) |
| 9 | Printing via `@media print` + `window.print()` | Works in every browser; "Save as PDF" included | A PDF library (not allowed) |
| 10 | Student ID stored as text | Keeps leading zeros; it is an identifier, not a quantity | Number |

## HCI decisions

| # | Decision | Principle |
|---|---|---|
| 1 | Familiar ID-card layout (header band, photo left, labelled fields) | Match the real world |
| 2 | Name and ID number largest; labels small and uppercase | Visual hierarchy |
| 3 | Initials instead of an empty photo frame | Never show an empty-looking card |
| 4 | Hint "Tap the card or press Flip card" | Make the interaction discoverable |
| 5 | Screen readers told which side is showing | Accessibility |
| 6 | Show Details as an alternative to reading small card text | Flexibility; readability |
| 7 | Toast explains how to save as PDF before the print window opens | Help users complete their goal |
| 8 | Photo preview before saving; Remove photo; Undo Changes | User control and freedom |
| 9 | Warning before leaving with unsaved changes (in app and tab) | Error prevention |
| 10 | Quick-access pages keep the Dashboard tab active and have a back button | Users always know where they are |
| 11 | Navy and gold "university" palette everywhere | Consistency; professional look |
| 12 | DEMO marking | Honesty; prevents misuse |
