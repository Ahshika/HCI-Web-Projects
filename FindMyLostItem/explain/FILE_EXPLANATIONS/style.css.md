# `style.css` — Detailed Explanation (Find My Lost Item)

## 1. Variables

`:root` defines the navy primary color (`#1e3a8a`), backgrounds, text colors, the three status colors with light versions (`--lost` orange, `--found` green, `--returned` blue), `--danger`, `--radius`, `--shadow`, and `color-scheme: light` (keeps form controls and the dialog light even in dark mode).

## 2. Base

Box-sizing reset; system font; `.hidden { display: none !important }`; `.sr-only` (visually hidden, read by screen readers); a visible `:focus-visible` outline on all interactive elements.

## 3. Top bar

`.topbar` is `position: sticky; top: 0`, so navigation stays visible while scrolling. `.topbar-inner` centers content (max 1150 px) and places brand and nav at opposite ends (`justify-content: space-between`). `.nav-btn.active` is white with navy text.

## 4. Home

| Rule | Effect |
|---|---|
| `.hero` | Navy-to-blue gradient banner, centered white text |
| `.search-box` | Input and button side by side (Flexbox, input `flex: 1`); the yellow Search button contrasts with the blue banner |
| `.stats` | 4-column grid of clickable cards; each has a colored top border matching its status |
| `.recent` | Two columns: Recently Lost / Recently Found |

## 5. Item cards

- `.item-grid { grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)) }` — responsive grid without media queries.
- `.item-card` — the card is a `<button>`, so the rule resets the button's default font, color and alignment (`font: inherit; text-align: left`). Hover lifts it and strengthens the shadow.
- `.item-image` — 150 px tall area; `img { object-fit: cover }` fills it without stretching; `.status` is placed on top with `position: absolute` (the parent is `position: relative`).
- `.item-grid.small` — on the home page, cards become horizontal (image on the left, 110 px wide).
- `.item-info span` elements use `display: block` to appear on separate lines inside the button.

## 6. Status labels

`.status` — rounded pill with bold text. `.status-lost`, `.status-found`, `.status-returned` set background, text and border colors. The text always includes an icon and a word, so color is an extra signal, not the only one.

## 7. Filters

`.filters { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr auto; align-items: end }` — the search box is twice as wide as each select; the Clear button aligns with the bottoms of the fields.

## 8. Forms

Two-column `.form-row`; full-width inputs; `.invalid` (red border, pale red background; `!important` so it wins over other input styles); `.hint` (small gray helper text); `.error` with reserved height; `.image-preview` (thumbnail 120 × 90 px with `object-fit: cover` and the Remove button).

## 9. Buttons

`.btn-lost` (orange) and `.btn-found` (green) use the status colors, so the action's color matches its meaning everywhere. `.btn-secondary` is outlined. `.btn-small` and `.close-btn` set explicit `color` and `background` so they stay readable in dark mode.

## 10. Dialog

| Rule | Effect |
|---|---|
| `dialog { width: min(620px, calc(100% - 32px)); max-height: calc(100% - 32px); margin: auto; background; color }` | Centered, never wider than the screen minus 16 px on each side; explicit colors fix dark-mode readability (bug found in testing) |
| `dialog::backdrop { background: rgba(15, 23, 42, 0.55) }` | Darkens the page behind the window |
| `.close-btn` | Round button in the top-right corner over the image |
| `.details-image` | 240 px area; photos use `object-fit: contain` on a dark background so the whole photo is visible |
| `.details-list { grid-template-columns: 130px 1fr }` | Labels in one column, values in the other |
| `.btn-status` + `[data-status="…"]:hover` / `.current` | Each status button takes its status color when hovered or current |

## 11. Toast

Fixed bottom-right, fades and slides in with `.show`; red with `.error`; `z-index: 20` keeps it above the sticky top bar.

## 12. Responsive rules

| Breakpoint | Changes |
|---|---|
| `max-width: 900px` | Top bar stacks; nav becomes a 4-column grid; stats 2 columns; recent lists one column; filters 2 columns with the search box spanning both |
| `max-width: 600px` | Smaller padding and heading; search button under the input; forms and filters one column; details list one column; smaller details image; toast full width |
