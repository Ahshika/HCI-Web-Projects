# Design Decisions — Emergency Campus Guide

## Technical decisions

| # | Decision | Reason | Rejected alternative |
|---|---|---|---|
| 1 | All campus information as data in `script.js` | One definition per place used by every view; easy to update | Writing each card and marker by hand in HTML |
| 2 | Map drawn with percentage-positioned `div`s inside a 4:3 box | Scales to any screen; works offline; no API | Image map (hard to keep markers aligned when scaling) or online maps (not allowed, need internet) |
| 3 | Markers are `<button>`s | Clickable, keyboard accessible and announced by screen readers | `div`s with click listeners |
| 4 | `showOnMap(id)` used by every "go to place" action | Consistent behavior from all entry points | Separate code per button |
| 5 | Hours stored both as display text and as numbers | Text reads naturally; numbers allow "Open now" | Parsing the text |
| 6 | No storage | Nothing to remember; no personal data | Saving searches or favorites (not requested) |
| 7 | Fictional campus, real national numbers, labelled example extensions | Avoids impersonating a real university; national numbers are useful and correct | Inventing phone numbers that might belong to real people |

## HCI decisions

| # | Decision | Principle |
|---|---|---|
| 1 | Red **Emergency** button in the header on every page | Fast access; always visible |
| 2 | Red reserved for emergencies; the largest buttons are emergency actions | Clear hierarchy; color meaning stays consistent |
| 3 | Call buttons shown first on the Emergency page | The most urgent action needs the fewest steps |
| 4 | Short, numbered steps with large number circles | Readable under stress |
| 5 | Each guide links to the relevant place on the map | Information connected to action |
| 6 | Pulsing ring on emergency markers | Important places stand out on the map |
| 7 | "Open now / Closed now" next to hours | Answers the real question without mental calculation |
| 8 | Search with a helpful empty message ("Try a shorter word like lab…") | Error recovery |
| 9 | Focus moves to the guide or the map details after an action | Screen-reader and keyboard users follow the change |
| 10 | Larger base font (17 px) | Readability |
| 11 | On phones, map details appear under the map and the page scrolls to the map | Small screens still show marker and details |
| 12 | Disclaimer about general advice and example numbers | Honesty; safety |
