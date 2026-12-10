# Architecture — Find My Lost Item

## Overview

A single HTML page with four sections and one modal `<dialog>`. All reports live in one array, `items`, saved in LocalStorage. After every change the page is redrawn from the array (`refreshAll()` → `renderHome()` + `renderBrowse()`).

```
           ┌────────────── items (array) ──────────────┐
report ──▶ │ push new item                              │ ──▶ saveItems() ──▶ LocalStorage "items"
status ──▶ │ change item.status                         │
           └────────────────────────────────────────────┘
                         │
                         ▼
        renderHome()  (counters, recent lost/found)
        renderBrowse() (cards filtered by search + filters)
        openDetails()  (dialog for one item)
```

## The item model

```js
{
  id: 1795865…,            // unique number
  type: "lost",            // the kind of REPORT – never changes
  status: "lost",          // CURRENT status: "lost" | "found" | "returned"
  name, category, description,
  location, place,         // place = optional extra details
  date,                    // "YYYY-MM-DD": date lost or found
  contact,                 // email or phone
  image,                   // "" or a small JPEG as a data URL
  reportedOn               // "YYYY-MM-DD"
}
```

Keeping `type` and `status` separate is an important design choice: a lost item can later be marked "returned", but the app still knows it was *reported as lost* (used for the labels "Last seen at / Date lost" versus "Found at / Date found").

## Fixed lists drive the UI

`categories`, `locations` and `statusLabels` are defined once at the top of `script.js`. `fillSelects()` builds the dropdowns of **both** report forms **and** the filters from them. Using the same lists everywhere guarantees that the filter values match what was reported.

## Parameterized form code

Functions such as `submitReport(type)`, `handleImage(type)` and `removeImage(type)` work for both forms by building element ids like `type + "-name"`. This removes duplicated code (DRY) while the HTML stays simple.

## Global state

| Variable | Meaning |
|---|---|
| `items` | All reports |
| `currentItemId` | The item shown in the details dialog (used by the status buttons) |
| `chosenImages` | `{ lost: "", found: "" }` — the processed photo of each form before it is submitted |
| `toastTimer`, `lastId` | Helper state |

## Layers

| Layer | Functions |
|---|---|
| Storage | `loadItems`, `saveItems` |
| Helpers | `createId`, `getTodayString`, `formatDate`, `getCategoryIcon`, `findItem`, `createElement`, `createStatusLabel`, `showMessage`, `showError`, `clearError`, `isValidContact` |
| Logic | `submitReport`, `changeStatus`, `handleImage`, `removeImage`, `matchesFilters`, `resetFilters` |
| Rendering | `fillSelects`, `createItemCard`, `showEmpty`, `renderHome`, `renderRecent`, `renderBrowse`, `openDetails`, `refreshAll` |
| Navigation | `showSection` |
