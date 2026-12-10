# `style.css` — Detailed Explanation (Smart University Assistant)

## 1. Variables (`:root`)

Colors (`--primary` blue `#2563eb`, `--accent` amber, `--success`, `--warning`, `--danger` and their light versions), `--radius: 14px`, `--shadow`, and `color-scheme: light` (keeps form controls light even when the computer uses dark mode). All later rules use `var(--…)`, so the theme is changed in one place.

## 2. Base

- `* { box-sizing: border-box; margin: 0; padding: 0 }` — predictable sizes.
- `body` — system font, 16 px, line height 1.5, text and background colors.
- `.hidden { display: none !important }` — used by JavaScript to hide hints, the result box and the Cancel button. `!important` makes sure no other rule shows them.
- `.sr-only` — hides text visually but keeps it for screen readers (used for the "Actions" table header).
- `:focus-visible` outline on buttons and fields — visible keyboard focus.

## 3. Sidebar

- `.sidebar` — fixed on the left, 250 px wide, dark navy background (`#0f2a5c`), white text.
- `.nav-btn` — full-width, light gray text; `:hover` slightly lighter; `.active` white background with navy bold text (clear "you are here").

## 4. Main area and sections

`.main { margin-left: 250px; padding: 32px; max-width: 1250px }`. `.section { display: none }` / `.section.active { display: block }` implement the page switching.

## 5. Cards and dashboard

- `.card` — white rounded panel with border and shadow (used everywhere: consistency).
- `.cards` — 4-column grid of statistic cards.
- `.stat-card` — the cards are `<button>`s, so the rule resets the button's font and color, centers the content, and adds a blue top border. `:hover` lifts the card 2 px to show it is clickable.
- `.stat-number` — 2.2rem bold blue: the most important number is the most visible.
- `.two-columns` — two equal columns for the dashboard lists.
- `.simple-list li` — row with name on the left and gray details on the right (`justify-content: space-between`).

## 6. Forms

- `.form-row` — 2 columns; `.form-row.three` — 3 columns.
- Inputs, selects, textareas — full width, 10–12 px padding, rounded, inheriting the page font.
- `input.invalid` — red border and pale red background.
- `.error` — small red text with reserved height (`min-height`) so the form does not jump.
- `.form-disabled { opacity: 0.5; pointer-events: none }` — the faded, unclickable state of a form when there are no subjects.
- `.no-subjects-hint` — amber background with dark amber text.

## 7. Buttons

`.btn-primary` (filled blue), `.btn-secondary` (light with border), `.btn-small` (outlined small buttons on cards), `.btn-edit:hover` (blue) and `.btn-delete:hover` (red) so the hover color hints at the action. `.link-btn` looks like an underlined link but is a button.

## 8. Subject cards

`.subject-grid { grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)) }` — as many 260 px+ columns as fit, so the grid adapts to any screen without media queries. `.subject-card` has a blue top border; `.card-actions { margin-top: auto }` pushes the buttons to the bottom of each card so they line up.

## 9. Weekly schedule

| Rule | Effect |
|---|---|
| `.week-grid { grid-template-columns: repeat(7, 1fr) }` | Seven day columns, like a calendar |
| `.day-column` | White rounded column, minimum height 180 px |
| `.day-column.today { border: 2px solid var(--primary) }` and `.today .day-name` blue | Today stands out |
| `.day-name` | Light blue header with the day name |
| `.lecture-block { border-left: 4px solid var(--accent) }` | A small card for each lecture |
| `.no-lectures` | Gray centered "No lectures" |

## 10. Tables

- `.table-wrapper { overflow-x: auto; position: relative }` — the table can scroll sideways inside its card on small screens. `position: relative` keeps the absolutely-positioned `.sr-only` header text inside this box; without it, that text made the whole page scroll sideways on phones (bug found in testing).
- `th` — small uppercase gray labels on a light background.
- `tr.done-row` — faded text; `.title-cell` line-through for completed/finished rows.
- `.badge-success/warning/danger/info` — rounded status labels with light backgrounds and dark text.

## 11. Grade result

`.grade-card { max-width: 600px }`; `.grade-percent` 2.6rem bold; `.progress-bar`/`.progress-fill` with an animated width (`transition: width 0.4s`).

## 12. Toast

Fixed bottom-right, dark, hidden with `opacity: 0`; `.show` fades and slides it in; `.error` makes it red.

## 13. Responsive rules

| Breakpoint | Changes |
|---|---|
| `max-width: 1100px` | Weekly grid 4 columns (wraps to two rows); statistic cards 2 columns |
| `max-width: 800px` | Sidebar becomes a top block; nav becomes a 3×2 grid of buttons with the icon above the text (so labels like "Schedule" fit); main area uses full width; all two/three-column rows become one column; the weekly grid becomes one column (one day under another) |
| `max-width: 420px` | Statistic cards stay 2 columns but with smaller numbers and labels |
