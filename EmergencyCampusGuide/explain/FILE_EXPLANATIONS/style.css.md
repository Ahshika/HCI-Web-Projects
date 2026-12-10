# `style.css` — Detailed Explanation (Emergency Campus Guide)

## 1. Variables and base

`:root` — blue primary, red danger, colors per place type (`--faculty`, `--lab`, `--service`, `--emergency`), `--radius`, `--shadow`, `color-scheme: light`. `body` uses **17 px** text (slightly larger than usual, for readability under stress). Strong yellow focus outline (`#fbbf24`), visible on both light and dark backgrounds, including on containers focused by script (`[tabindex="-1"]:focus-visible`).

`#guide, #campus-map { scroll-margin-top: 130px }` — when the script scrolls to them, they stop below the sticky header instead of under it.

## 2. Header

Sticky blue header. `.sos-btn` — red, white border, pill shape, bold: the most noticeable control on every page. `.tab.active` — white with blue text.

## 3. Home

`.welcome` gradient banner with the search form. `.quick-grid` — 5 equal buttons (min height 110 px; large touch targets). `.quick-danger` — the red "I need help now" button. `.call-link` (red pill) and `.ext-label` (light blue pill) in the contacts list.

## 4. Emergency

| Rule | Effect |
|---|---|
| `.call-bar` | Three large colored call links in a row (red ambulance, orange fire, blue police) |
| `.emergency-grid` | Four large cards (min height 150 px, 2.8rem icons) |
| `.emergency-btn.active` | The chosen card turns solid red |
| `.guide` | Thick red border around the instructions |
| `.guide-steps` with `counter-reset` / `counter-increment` and `li::before { content: counter(step) }` | CSS counters draw the step numbers inside red circles, so the HTML list stays simple |

## 5. Location cards

`.location-grid` — `repeat(auto-fill, minmax(290px, 1fr))`. `.location-card { border-top: 5px solid var(--type-color) }`; `.type-badge` uses the same variable. The type classes set the variable:

```css
.type-faculty   { --type-color: var(--faculty); }
.type-lab       { --type-color: var(--lab); }
.type-service   { --type-color: var(--service); }
.type-emergency { --type-color: var(--emergency); }
```
The same classes color the cards, markers and legend dots — one color system everywhere.

`.info-list` — two-column grid of label/value. `.open-yes` green and `.open-no` gray badges.

## 6. The map

| Rule | Effect |
|---|---|
| `.map { position: relative; aspect-ratio: 4 / 3; overflow: hidden }` | A box that keeps its shape at any width; children are positioned inside it |
| `.building, .map-area, .road, .gate { position: absolute }` | Placed by the percentages written in the HTML |
| `.building` | Beige box with a darker border and a small shadow, label at the top |
| `.map-area.green` / `.parking` | Green dashed square / gray parking area |
| `.road-h` / `.road-v` | Gray strips |
| `.gate` | Dark label "Main Gate" |

## 7. Markers

```css
.marker {
  position: absolute;
  transform: translate(-50%, -50%);   /* center the marker on its x/y point */
  width: 38px; height: 38px; border-radius: 50%;
  background: var(--type-color); border: 3px solid #fff;
}
.marker.selected { transform: translate(-50%, -50%) scale(1.25);
                   box-shadow: 0 0 0 5px rgba(251, 191, 36, 0.85), …; }
.marker.type-emergency::after { … animation: pulse 1.8s infinite; }
```
- Selected marker: bigger with a yellow ring.
- Emergency markers: a pulsing red ring drawn with a pseudo-element, so no extra HTML is needed.

`.map-details { position: sticky; top: 130px }` — on wide screens, the details stay visible next to the map while scrolling.

## 8. Reduced motion

`@media (prefers-reduced-motion: reduce)` removes the marker pulse and the quick-button hover movement.

## 9. Responsive rules

| Breakpoint | Changes |
|---|---|
| `max-width: 960px` | Quick access 3 columns; emergency cards 2 columns; home columns and map/details stack; details no longer sticky |
| `max-width: 600px` | 16 px text; compact header; tabs as a 4-column grid with icons above labels; search button under the input; quick access 2 columns with the red button full width; call links stacked; smaller map labels (0.6rem) and markers (30 px) so the map fits a phone |
