# Frameworks and Libraries

## Frameworks: none

The project does **not** use React, Vue, Angular, Bootstrap, Tailwind, jQuery or any other framework or library.

**Why:** the course requires plain HTML, CSS and basic JavaScript, and the code must be understandable by a beginner. Without a framework, every line that changes the page is visible in `script.js`, so nothing happens "by magic".

## Built-in browser features used instead

These are not libraries; they are part of every modern browser and need no download.

| Feature | What is used | Why |
|---|---|---|
| DOM API | `document.getElementById`, `querySelector(All)`, `createElement`, `appendChild`, `classList`, `textContent` | Reading and updating the page |
| Events | `addEventListener('click' | 'submit' | 'input' | 'change')` | Reacting to the user |
| JSON | `JSON.stringify`, `JSON.parse` | Turning arrays/objects into text for storage and back |
| Date | `new Date()`, `getFullYear`, `getMonth`, `getDate`, `getDay`, `toLocaleDateString` | Today's date, formatting dates |
| Timers | `setTimeout`, `clearTimeout` | Hiding the feedback message (toast) after a few seconds |
| tel: links | `<a href="tel:123">` | Calling emergency numbers on a phone |
| scrollIntoView / focus | `scrollIntoView()`, `focus({ preventScroll: true })` | Moving the user (and screen readers) to the guide or map details |

## Fonts and icons

- **Font:** `"Segoe UI", Arial, sans-serif` — fonts already installed on the computer. No web fonts are downloaded.
- **Icons:** standard emoji characters (for example 📚, ✅). They need no image files or icon library. Decorative emoji are hidden from screen readers with `aria-hidden="true"`.
