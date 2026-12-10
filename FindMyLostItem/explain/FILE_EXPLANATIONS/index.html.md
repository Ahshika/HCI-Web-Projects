# `index.html` — Detailed Explanation (Find My Lost Item)

## Head

`lang="en"`, `charset="UTF-8"`, the `viewport` meta for phones, the title and the stylesheet link.

## Structure

```
<body>
 ├─ <header class="topbar">       brand button + <nav> with 4 buttons
 ├─ <main class="main">
 │    ├─ section#home (active)     hero with search, stats, recent lists
 │    ├─ section#browse            filters + results
 │    ├─ section#report-lost       lost form
 │    └─ section#report-found      found form
 ├─ <dialog id="details-dialog">   item details + status buttons
 ├─ div#toast                      feedback (role="status", aria-live="polite")
 └─ <script src="script.js">
```

## Top bar

- `button.brand[data-go="home"]` — the logo is a button back to Home, with `aria-label` "Find My Lost Item, go to home page".
- `<nav aria-label="Main navigation">` with four `button.nav-btn[data-section]`. Home starts `active` with `aria-current="page"`.

## Home (`#home`)

| Part | Details |
|---|---|
| `.hero` | Big heading "Lost something on campus?", a sentence, and `form#home-search-form` with `role="search"` (identifies the search region for assistive technology). Its label is visually hidden (`.sr-only`) but present for screen readers; the input is `type="search"` (adds a clear ✕ on some browsers and a search key on phone keyboards) |
| `.hero-actions` | Two buttons with `data-go` to the report forms |
| `.stats` | Four `button.stat-card` with `data-show-status` = `all`, `lost`, `found`, `returned`; numbers in `#count-total`, `#count-lost`, `#count-found`, `#count-returned` |
| `.recent` | Two columns, each with a heading, a "See all … →" link-button (`data-show-status`) and a container (`#recent-lost`, `#recent-found`) |

## Browse (`#browse`)

- `.filters.card` — `#search-input` (type search), `#filter-status` (options written in HTML), `#filter-category.category-select` and `#filter-location.location-select` (options added by `fillSelects()`; the HTML contains only the "All …" option with `value="all"`), and `#clear-filters`.
- `p#results-count` with `aria-live="polite"` — screen readers announce the new count when filters change.
- `div#item-list.item-grid` — filled by `renderBrowse()`.

## Report forms (`#report-lost`, `#report-found`)

Both forms are identical except for the id prefix (`lost-` / `found-`), labels and placeholders:

| Field | Element | Notes |
|---|---|---|
| Item name | `input#lost-name` (max 50) | Required |
| Category | `select#lost-category.category-select` | First option "Choose a category..." with `value=""` so "nothing chosen" can be detected |
| Description | `textarea#lost-description` (max 300) | Placeholder suggests what to write (color, brand, stickers…). The Found form suggests keeping one detail secret to verify the owner |
| Location | `select#lost-location.location-select` | Fixed list |
| Place details | `input#lost-place` (optional) | Free text, e.g. "2nd floor, near the printers" |
| Date | `input#lost-date.report-date type="date"` | `max` and value set by JavaScript |
| Contact | `input#lost-contact` | `aria-describedby="lost-contact-hint lost-contact-error"`: screen readers read both the hint ("Visible to other students…") and any error |
| Photo | `input#lost-image type="file" accept="image/*"` | `accept` makes the file picker show images (and offers the camera on phones) |
| Preview | `div#lost-preview.image-preview.hidden` | An `<img>` and a "Remove photo" button with `data-type="lost"` |
| Buttons | Submit ("Submit Lost Report") and `type="reset"` ("Clear form") | |

Each required field has `<p class="error" id="…-error">`. Forms use `novalidate` so the app's own messages are shown.

## Details dialog

```html
<dialog id="details-dialog" aria-labelledby="details-title">
```

- `<dialog>` is a native HTML element. Opened with `showModal()`, it appears above the page with a dark backdrop, keeps keyboard focus inside, and closes with **Esc**.
- `aria-labelledby` gives the dialog its accessible name (the item title).
- Contents: close button (`aria-label="Close details"`), `#details-image`, `#details-status`, `h2#details-title`, `#details-description`, a definition list `<dl class="details-list">` (Category, Location, Date, Contact, Reported on — the `<dt>` labels for location and date get their text from JavaScript), and three `button.btn-status[data-status]`.

A `<dl>` (definition list) is the semantic HTML element for label/value pairs.

## Accessibility summary

Labels for all fields, hints and errors linked via `aria-describedby`, `role="search"`, live regions (results count, toast), native `<dialog>`, real buttons for cards and actions, decorative emoji hidden with `aria-hidden`.
