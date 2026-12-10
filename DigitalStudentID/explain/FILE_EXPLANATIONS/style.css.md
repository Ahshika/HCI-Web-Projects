# `style.css` — Detailed Explanation (Digital Student ID)

## 1. Theme

`:root` — `--navy` `#0b2a55`, `--navy-light`, `--gold` `#c99a2e`, `--gold-light`, neutrals, red, green, `--radius`, `--shadow`, `color-scheme: light`. Navy and gold give a formal "university" look. Focus outlines are gold.

## 2. Header and navigation

Sticky navy header with a 4 px gold bottom border. `.nav-btn.active` is white with navy text.

## 3. Photos

`.photo-holder` — gold-light background, navy initials, `overflow: hidden`; `img { object-fit: cover }` fills the frame without stretching. The same class is used on the dashboard, card, form and info page with different sizes.

## 4. Dashboard

`.welcome` — a card with a gold left border, round 88 px photo, text, and the main button. `.quick-grid` — 4 tiles with a navy top border that turns gold and lifts on hover.

## 5. The ID card

| Rule | Purpose |
|---|---|
| `.card-stage { perspective: 1400px }` | Gives depth to the 3D rotation |
| `.id-card { width: min(540px, 100%); aspect-ratio: 85.6 / 54; container-type: inline-size }` | Real ID-card proportions; becomes a "container" so children can size text relative to it |
| `.id-card-inner { transform-style: preserve-3d; transition: transform 0.7s }` | The two faces rotate together in 3D |
| `.id-card.flipped .id-card-inner { transform: rotateY(180deg) }` | The flip |
| `.id-face { position: absolute; inset: 0; backface-visibility: hidden }` | Both faces stacked; each is invisible when facing away |
| `.id-back { transform: rotateY(180deg) }` | The back starts turned around, so it shows after the flip |

**`cqw` units:** `1cqw` = 1 % of the card's width. Every size inside the card (fonts, padding, photo width, QR size) uses `cqw`, so the card scales as a picture would.

Front details: `.id-top` navy gradient header with a gold underline; `.id-photo` 25 cqw wide, 3:4 ratio, gold frame; `.id-name` large navy; `.id-label` tiny uppercase gray; `.id-value` medium; `.id-number` monospace with letter spacing (like printed numbers); `.id-bottom` gold-light band; `.id-demo` red bordered "DEMO".

Back details: `.id-stripe` dark band; `.qr` — CSS grid of 21 equal columns, white with a border; `.qr .on` navy cells; `.demo-note` red.

## 6. Details, form, tables, tiles

- `.details-list` — two-column grid (label | value).
- `.photo-edit` — preview next to the file controls.
- `.form-row` 2 columns; `.form-half` limits the year select to half width.
- Inputs, `.invalid`, `.error`, `.hint` as in the other projects.
- `.table-wrapper { overflow-x: auto; position: relative }` — scrollable table; `position: relative` keeps absolutely positioned content inside.
- `.tile-grid` — `auto-fill, minmax(250px, 1fr)`; `.tile` with a navy left border.

## 7. Reduced motion

`@media (prefers-reduced-motion: reduce)` removes the flip animation (the card switches sides instantly) and the tile hover movement.

## 8. Responsive rules

| Breakpoint | Changes |
|---|---|
| `max-width: 900px` | Quick-access tiles 2 columns |
| `max-width: 640px` | Header stacks; nav 3 columns; welcome card centered and stacked with a full-width button; form rows one column; details list one column; info page stacked |

The card itself needs no breakpoint thanks to `cqw`.

## 9. Print rules (`@media print`)

```css
@page { size: A4 landscape; margin: 12mm; }
.header, .toast, .no-print, .section:not(#card) { display: none !important; }
.id-card-inner, .id-card.flipped .id-card-inner { transform: none; display: flex; gap: 10mm; }
.id-face { position: relative; width: 125mm; transform: none; backface-visibility: visible; container-type: inline-size; }
* { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
```
- Only the card section is printed.
- The 3D flip is undone, and the two faces are placed side by side, both upright, 125 mm wide.
- Each face becomes its own size container, so `cqw` text keeps the right proportions.
- `print-color-adjust: exact` asks the browser to print background colors (the navy header and gold band).
