# `style.css` — Detailed Explanation (Budget Buddy)

## 1. Variables and base

`:root` — indigo primary (`#4338ca`), green/orange/red with light versions, `--radius`, `--shadow`, `color-scheme: light`. `html { scroll-behavior: smooth; scroll-padding-top: 90px }` for the anchor links under the sticky header. Visible `:focus-visible` outlines, including on the visible box of each category radio (`.category-option input:focus-visible + span`).

## 2. Header

Sticky indigo bar; brand on the left, links on the right.

## 3. Dashboard cards

`.cards` — 4 columns. `.stat-card` top border colors: budget indigo, spent pink, remaining green, count cyan. `.stat-value` — 1.9rem bold; `word-break: break-word` keeps large amounts inside the card. `.stat-value .currency` — smaller gray "EGP". `.stat-value.negative` — red.

## 4. Progress bar with warning marks

```css
.progress-bar  { position: relative; height: 22px; overflow: hidden; border-radius: 999px; }
.progress-fill { width: 0; background: var(--green); transition: width 0.5s ease, background 0.3s; }
.progress-fill.level-warning { background: #d97706; }
.progress-fill.level-danger  { background: var(--red); }
.progress-mark { position: absolute; top: 0; bottom: 0; width: 2px; background: rgba(255,255,255,0.9); }
.mark-70 { left: 70%; }  .mark-90 { left: 90%; }
```
- The marks are thin white lines placed at 70 % and 90 % of the bar (`position: absolute` inside the `relative` bar).
- `.progress-scale span` labels are positioned at the same percentages; `translateX(-50%)` centers each label on its mark.
- Width and color changes animate.

## 5. Budget message levels

`.budget-message` has a thick left border. `.level-none` (indigo), `.level-ok` (green), `.level-warning` (orange), `.level-danger` (red) set background, text and border colors. The class is set by `renderProgress`.

## 6. Category chart

`.category-row { display: grid; grid-template-columns: 170px 1fr 150px }` → name | bar | amount. `.category-track` is a gray rounded track; `.category-fill` gets its width and color from JavaScript and animates.

## 7. Forms

Two-column `.form-row`; inputs 11–13 px padding; `.invalid`; `.error` with reserved height.

**Category buttons:** `.category-options` 3-column grid. The radio input is invisible but still focusable; the visible box is `.category-option > span`. `input:checked + span` uses the category's own colors (`--cat-color`, `--cat-light`, set by JavaScript). The `>` child selector is important: a plain `.category-option span` also matched the inner icon/name spans and drew boxes inside boxes (bug found in testing).

## 8. Buttons

`.btn-primary` indigo; `.btn-full` full width; `.btn-delete` outlined, red on hover.

## 9. Expense list

```css
.expense-item { display: grid; grid-template-columns: 44px 1fr auto auto; gap: 14px; }
```
icon | name and meta | amount | delete. `.expense-icon` is a 44 px rounded square with the category's light color. `.category-label` is a pill in the category colors. `.expense-amount` bold, no wrapping.

## 10. Toast and motion

Toast as in the other projects. `@media (prefers-reduced-motion: reduce)` turns off smooth scrolling and bar animations.

## 11. Responsive rules

| Breakpoint | Changes |
|---|---|
| `max-width: 950px` | Cards 2 columns; budget and expense forms stack |
| `max-width: 650px` | Header stacks; nav 3 columns; smaller amounts; form rows one column; category buttons 2 columns; chart rows put the bar on its own line under name and amount; expense rows move the Delete button under the text |
