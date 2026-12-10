# `style.css` — Detailed Explanation (Habit Tracker)

## 1. Theme and base

`:root` — green primary (`#15803d`) for growth, orange for streaks, red for missed days, gray for rest days, `--radius`, `--shadow`, `color-scheme: light`. `html { scroll-behavior: smooth; scroll-padding-top: 90px }` for the anchor links under the sticky header. Green focus outlines, including the visible box of each category radio.

## 2. Header

Sticky green bar with the brand, today's date and three links.

## 3. Statistics and daily bar

- `.stats` 4 columns; each `.stat-card` has a colored top border (gray total, green done, amber remaining, orange streak).
- `.progress-bar` 20 px track; `.progress-fill` green gradient with `transition: width 0.5s`.
- `.motivation` — bold dark-green text.

## 4. Weekly chart (HTML/CSS)

| Rule | Effect |
|---|---|
| `.week-chart { grid-template-columns: repeat(7, 1fr); align-items: end }` | Seven columns aligned at the bottom |
| `.day-bar-track { height: 140px; display: flex; align-items: flex-end }` | A vertical track; the fill grows from the bottom |
| `.day-bar-fill` (height set by JS) | Green; `.partial` lighter green for 1–99 % |
| `.day-column.today` | Bold green label and an outline around today's bar |

## 5. Form

Text input and select styles; `.invalid`; `.error`. `.chip` — small rounded suggestion buttons that turn green on hover.

**Category choices:** `.category-options` 5 columns. The radio input is hidden visually (but still focusable); `.category-option > span` is the visible box with the icon above the name; `input:checked + span` uses the category colors (`--cat-color`, `--cat-light`). The child selector `>` styles only the outer box, not the inner icon and text spans.

## 6. Habit cards

| Rule | Effect |
|---|---|
| `.habit-grid` | `auto-fill, minmax(300px, 1fr)` |
| `.habit-card { border-left: 6px solid var(--cat-color) }` | Category color stripe |
| `.habit-card.done` | Light green background, green borders, crossed-out title |
| `.habit-card.rest-day { opacity: 0.75 }` | Visually quieter on rest days |
| `.habit-card.pop` + `@keyframes pop` | Grows to 104 % and back in 0.45 s when completed |
| `.habit-icon` | 46 px rounded square in the category's light color |
| `.label`, `.label-category` | Small pills for category and frequency |
| `.streak` | Orange "🔥 N" with a small caption |

## 7. Week dots

`.week-dots` — 7-column grid. `.dot` 26 px circles:

| Class | Look |
|---|---|
| `.dot-done` | Solid green with white ✓ |
| `.dot-missed` | Light red with red ✕ |
| `.dot-rest` | Gray with "–" |
| `.dot-today` | Dashed green border |
| `.dot-none` | Dotted gray outline |

Each state differs by symbol and border style as well as color.

## 8. Buttons

- `.btn-check` — large outlined green button; `.checked` solid green; `:disabled` gray with a "not-allowed" cursor.
- `.btn-delete` — small outlined button, red on hover.
- `.btn-primary` — the green "Add Habit" button.

## 9. Celebration and toast

`.celebration` — yellow-to-green gradient banner with a green border. Toast as in the other projects, with an extra `.success` (green) variant.

## 10. Reduced motion

`@media (prefers-reduced-motion: reduce)` turns off smooth scrolling, the card pop and the bar transitions.

## 11. Responsive rules

| Breakpoint | Changes |
|---|---|
| `max-width: 950px` | Stats 2 columns; form and chart stacked |
| `max-width: 600px` | Header stacks; nav 3 columns; smaller numbers; category choices 3 columns; habit cards one column; chart bars 110 px tall; toast full width |
