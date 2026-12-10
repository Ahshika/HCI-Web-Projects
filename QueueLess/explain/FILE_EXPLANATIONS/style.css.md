# `style.css` — Detailed Explanation (QueueLess)

## 1. Variables and base

`:root` defines a teal primary color (`#0f766e`), status colors (green, orange, red, blue, gray) with light versions, `--radius: 16px`, `--shadow`, and `color-scheme: light`.

`html { scroll-behavior: smooth; scroll-padding-top: 90px }` — anchor links scroll smoothly and stop 90 px below the top, so the sticky header does not cover the section title.

`.hidden`, `.muted`, `.sr-only` utility classes; visible `:focus-visible` outlines (including on the hidden radio's visible box: `.service-option input:focus-visible + span`).

## 2. Header

Sticky teal bar with the brand and anchor links.

## 3. Summary and big numbers

| Rule | Effect |
|---|---|
| `.summary` | 4-column grid |
| `.big-number` | 2.8rem, weight 800 — readable from a distance |
| `.now-serving-card` | Filled teal card with white text and an even larger number (3.2rem): the most important information |
| `.flash` + `@keyframes flash` | Scales the number up to 115 % and back in 0.8 s when a new number is called |
| `.status-pill`, `.badge`, `.level-empty/normal/busy/full` | Rounded labels: green, blue, orange, red with light backgrounds |

## 4. Service cards

`.services` 4-column grid. `.service-card { border-top: 5px solid var(--service-color) }` and `.service-number { color: var(--service-color) }` — the color comes from the CSS variable that JavaScript sets on each card, so one CSS rule styles all four services differently.

## 5. Form

- Text input and select: full width, 12–14 px padding.
- `.invalid`, `.error` — red border and message.
- **Service choice cards:** the real radio `input` is made invisible (`opacity: 0`, 1 px) but stays in the page, so keyboard and screen readers still use it. The visible box is the label's direct child span: `.service-option > span`. `input:checked + span` highlights the selected box (`+` = "the element right after"). The `>` (direct child) selector matters: with a plain descendant selector, the icon and name spans inside the box also got borders (bug found in testing).
- `.wait-preview` — gray info box.

## 6. Buttons

`.btn-primary` (teal), `.btn-large` (full width, bigger text for the main action), `.btn-secondary`, `.btn-danger` (red, Reset), `.btn-danger-outline` (Cancel My Ticket), `.btn-small` (row Cancel; turns red on hover).

## 7. Ticket

| Rule | Effect |
|---|---|
| `.ticket { border: 2px dashed var(--primary) }` + gradient | Looks like a paper ticket |
| `.ticket-number` | 4.2rem — the largest text on the page |
| `.status-waiting/serving/done/cancelled` | Blue / green / gray / red labels |
| `.status-serving { animation: pulse 1.5s infinite }` | A soft pulsing ring when it is your turn |
| `.ticket-details` | Two-column label/value grid |

## 8. Waiting list

- `.table-wrapper { overflow-x: auto; position: relative }` — the table scrolls sideways inside its card on phones; `position: relative` keeps the hidden "Actions" header inside it (bug found in testing).
- `th, td { white-space: nowrap }` keeps codes and times on one line.
- `.code-cell` bold and larger.
- `tr.my-row` light teal; `tr.my-row td:nth-child(3)::after { content: " (you)" }` — CSS adds the word "(you)" after the name in the user's own row.

## 9. Staff panel

`.call-btn` — full-width buttons with a thick left border in the service color and the waiting count on the right.

## 10. Reduced motion

```css
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .flash, .status-serving { animation: none; }
}
```
Users who ask their system for less motion get no animations.

## 11. Responsive rules

| Breakpoint | Changes |
|---|---|
| `max-width: 1000px` | Summary and service cards 2 columns; the two-column areas stack |
| `max-width: 700px` | Header stacks; nav 4-column grid; smaller numbers; Now Serving spans the full row; toast full width; larger `scroll-padding-top` for the taller header |
| `max-width: 420px` | Service cards and service choices one column |

`.two-columns > * { min-width: 0 }` allows the grid columns to shrink below the table's width (grid items otherwise grow to fit their content). This fixed sideways scrolling on phones.
