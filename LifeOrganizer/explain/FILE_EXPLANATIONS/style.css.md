# `style.css` — Detailed Explanation (Life Organizer)

`style.css` controls the whole look of the app. The JavaScript only adds or removes class names; this file decides what those classes look like.

## 1. Theme variables (`:root`)

```css
:root {
  --primary: #4f46e5;
  --background: #f4f6fb;
  --low: #15803d;  --medium: #b45309;  --high: #b91c1c;
  --radius: 12px;
  --shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  color-scheme: light;
  …
}
```

- **Custom properties** (names starting with `--`) are variables. They are used later with `var(--primary)`. Changing a color here changes it everywhere (consistency, easy maintenance).
- The priority colors are dark enough to keep good contrast with white or light backgrounds.
- `color-scheme: light` tells the browser to draw form controls (inputs, selects, date pickers) in light style even if the computer uses dark mode; without it, some controls became unreadable in dark mode.

## 2. Reset and base

```css
* { box-sizing: border-box; margin: 0; padding: 0; }
```
- `box-sizing: border-box` makes `width` include padding and border, so sizes are predictable.
- Removing default margins gives full control over spacing.

`body` sets the font (`"Segoe UI", Arial, sans-serif`), 16 px base size, comfortable line height (1.5), the text color and background, and `display: flex` so the sidebar and main area sit side by side.

## 3. Keyboard focus

```css
button:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible {
  outline: 3px solid #a5b4fc;
  outline-offset: 2px;
}
```
`:focus-visible` shows a thick outline only when the user navigates with the keyboard (not on mouse clicks). This is essential for keyboard accessibility.

## 4. Sidebar

| Rule | Effect |
|---|---|
| `.sidebar { width: 240px; position: fixed; top: 0; bottom: 0; left: 0 }` | The sidebar stays in place while the page scrolls |
| `.nav-btn` | Full-width buttons, left-aligned text, rounded corners |
| `.nav-btn:hover` | Light background on hover (shows it is clickable) |
| `.nav-btn.active` | Light purple background and bold text for the current page |

## 5. Main area and sections

- `.main { margin-left: 240px }` leaves room for the fixed sidebar; `max-width: 1000px` keeps lines readable.
- `.section { display: none }` hides every page; `.section.active { display: block }` shows only the current one. This pair of rules is the whole navigation mechanism on the CSS side.

## 6. Cards and dashboard

- `.card` — white box, border, rounded corners (`var(--radius)`), soft shadow, padding. Reused for every panel (consistency).
- `.cards { display: grid; grid-template-columns: repeat(3, 1fr) }` — three equal statistic cards.
- `.stat-number` — large (2.2rem), bold, primary color: the most important information is the most visible (visual hierarchy).

## 7. Progress bar

```css
.progress-bar  { height: 16px; overflow: hidden; border-radius: 999px; }
.progress-fill { height: 100%; width: 0%; transition: width 0.4s ease; }
```
JavaScript changes only `width` on `.progress-fill`; `transition` animates the change smoothly. `border-radius: 999px` makes fully rounded ends.

## 8. Lists, forms and errors

- `.simple-list li` — rows with a thin divider; the last row has no divider.
- `.form-row { grid-template-columns: 1fr 1fr }` — two fields per row.
- Inputs: full width, 10–12 px padding (large enough to tap), rounded, same font as the page.
- `input.invalid` — red border and light red background when JavaScript marks a field wrong.
- `.error` — red, small text; `min-height` reserves space so the form does not jump when a message appears.
- `.inline-form` — the goal field and its button on one line using Flexbox.

## 9. Buttons

- `.btn-primary` — filled primary color: the main action.
- `.btn-small` — outlined secondary buttons on cards.
- `.btn-complete:hover` turns green and `.btn-delete:hover` turns red, so the color previews the action's meaning.

## 10. Filters

`.filter-btn` are pill-shaped (`border-radius: 999px`); `.filter-btn.active` is filled with the primary color so the current filter is obvious.

## 11. Task cards

```css
.task-card { border-left: 6px solid var(--border); display: flex; justify-content: space-between; }
.task-card.priority-low    { border-left-color: var(--low); }
.task-card.priority-medium { border-left-color: var(--medium); }
.task-card.priority-high   { border-left-color: var(--high); }
.task-card.completed       { opacity: 0.7; }
.task-card.completed .task-title { text-decoration: line-through; }
```
- The thick colored left border shows priority at a glance; the badge repeats it as text (color is never the only signal).
- Completed tasks fade and get a line-through title.
- `.badge-low/medium/high/done` — soft background with dark text in the matching color.

## 12. Empty state and toast

- `.empty-message` — centered gray text in a dashed box, used when a list is empty.
- `.toast` — fixed at the bottom right, dark background, hidden with `opacity: 0` and moved 10 px down. `.toast.show` sets `opacity: 1` and moves it up; `transition` animates both. `.toast.error` makes it red. `pointer-events: none` lets clicks pass through it.

## 13. Responsive design (`@media (max-width: 800px)`)

Below 800 px (tablets and phones):

| Change | Why |
|---|---|
| `body { flex-direction: column }`, sidebar `position: static; width: 100%` | Sidebar becomes a bar at the top |
| `.nav-list { display: flex }` with `flex: 1` items | Three navigation buttons in a row |
| `.main { margin-left: 0; padding: 20px 16px }` | Use the full width with a 16 px edge |
| `.cards`, `.form-row` become one column | Nothing is squeezed |
| `.inline-form` stacks vertically | The goal button gets the full width |
| `.task-card { flex-direction: column }` | Buttons go under the text |
| `.toast` stretches across the bottom | Readable on narrow screens |
