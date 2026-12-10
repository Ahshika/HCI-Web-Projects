# Frameworks and Libraries

## Frameworks: none

The project does **not** use React, Vue, Angular, Bootstrap, Tailwind, jQuery or any other framework or library.

**Why:** the course requires plain HTML, CSS and basic JavaScript, and the code must be understandable by a beginner. Without a framework, every line that changes the page is visible in `script.js`, so nothing happens "by magic".

## Built-in browser features used instead

These are not libraries; they are part of every modern browser and need no download.

| Feature | What is used | Why |
|---|---|---|
| LocalStorage | `localStorage.getItem`, `localStorage.setItem` | Saving data so it survives a page refresh |
| DOM API | `document.getElementById`, `querySelector(All)`, `createElement`, `appendChild`, `classList`, `textContent` | Reading and updating the page |
| Events | `addEventListener('click' | 'submit' | 'input' | 'change')` | Reacting to the user |
| JSON | `JSON.stringify`, `JSON.parse` | Turning arrays/objects into text for storage and back |
| Date | `new Date()`, `getFullYear`, `getMonth`, `getDate`, `getDay`, `toLocaleDateString` | Today's date, formatting dates |
| Timers | `setTimeout`, `clearTimeout` | Hiding the feedback message (toast) after a few seconds |
| FileReader | `new FileReader()`, `readAsDataURL` | Reading the optional photo the user chooses |
| Canvas | `<canvas>`, `getContext('2d')`, `drawImage`, `toDataURL` | Making the photo smaller before saving it |
| <dialog> | `showModal()`, `close()` | The item details window |

## Fonts and icons

- **Font:** `"Segoe UI", Arial, sans-serif` — fonts already installed on the computer. No web fonts are downloaded.
- **Icons:** standard emoji characters (for example 📚, ✅). They need no image files or icon library. Decorative emoji are hidden from screen readers with `aria-hidden="true"`.
