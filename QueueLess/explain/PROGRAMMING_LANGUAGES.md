# Programming Languages

The project uses exactly three languages. All three run inside the web browser; nothing runs on a server.

| Language | Version | Role | Main file |
|---|---|---|---|
| HTML | HTML5 (Living Standard) | Structure and content of the page: sections, forms, buttons, lists | `index.html` |
| CSS | CSS3 (Living Standard) | Colors, layout, spacing, responsive design, animations | `style.css` |
| JavaScript | ECMAScript 2015+ (ES6), run by the browser | Behavior: validation, saving data, updating the page | `script.js` |

## HTML — `index.html`
- Defines **what** is on the page. Every section, form field and button is written here.
- Uses *semantic* elements (`header`, `nav`, `main`, `section`, `form`, `label`, `button`) so the page is understandable to screen readers and search engines.
- Elements that JavaScript needs to change have an `id` (for example `id="toast"`).
- Loads the other two files: `<link rel="stylesheet" href="style.css">` in the `<head>` and `<script src="script.js"></script>` at the end of `<body>` (so all HTML elements exist before the script runs).

## CSS — `style.css`
- Defines **how** the page looks.
- Colors are stored once as *CSS custom properties* (variables) inside `:root`, for example `--primary`. Changing one variable changes the whole theme.
- Layout uses **Flexbox** (one direction) and **CSS Grid** (rows and columns).
- `@media (max-width: ...)` rules change the layout for tablets and phones (responsive design).
- `@media (prefers-reduced-motion: reduce)` (where animations exist) turns animations off for users who ask their system for less motion.

## JavaScript — `script.js`
- Defines **what happens** when the user does something.
- Only basic features are used, as required by the course: variables (`let`, `const`), functions, `if/else`, `for` loops, arrays, objects, DOM manipulation and events.
- ES6 features used: `let`/`const`, template-free string concatenation, `Array.prototype.indexOf`, `Array.prototype.slice`. No classes, modules, `async/await`, or arrow functions are required to understand the code.

## How the languages work together

```
index.html  ──loads──▶  style.css   (how it looks)
     │
     └──loads──▶  script.js   (what it does)
                       │
                       ├─ reads the HTML elements (document.getElementById)
                       ├─ changes them (textContent, classList, appendChild)
                       └─ adds/removes CSS classes, which style.css styles
```

JavaScript never writes colors or layout directly (except a few calculated values such as a progress-bar width); it adds or removes **CSS classes**, and the CSS decides what those classes look like. This keeps the three languages separated by responsibility.
