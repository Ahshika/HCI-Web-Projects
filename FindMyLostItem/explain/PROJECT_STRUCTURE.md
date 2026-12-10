# Project Structure — Find My Lost Item

```
FindMyLostItem/
├── index.html     Top bar, 4 sections (Home, Browse, Report Lost, Report Found), details <dialog>, toast
├── style.css      Theme, hero, cards, status labels, filters, forms, dialog, responsive rules
├── script.js      Lists, storage, rendering, search/filter, report forms, photo handling, details and status
└── explain/       This documentation (README … KNOWN_LIMITATIONS, FILE_EXPLANATIONS/, DIAGRAMS/)
```

| File | Lines (approx.) | Responsibility |
|---|---|---|
| `index.html` | 307 | Page structure, the two report forms, the filter bar, the details dialog |
| `style.css` | 519 | Visual design and responsive layout |
| `script.js` | 737 | All behavior |

## Sections inside `script.js`

1. Fixed lists: `categories` (name + icon), `locations`, `statusLabels`
2. State: `items`, `currentItemId`, `chosenImages`
3. Helpers: `loadItems`, `saveItems`, `createId`, `getTodayString`, `formatDate`, `getCategoryIcon`, `findItem`, `createElement`, `createStatusLabel`, `showMessage`, `showError`, `clearError`
4. `fillSelects` — fills category and location dropdowns
5. Navigation: `showSection`, status shortcuts
6. Item cards: `createItemCard`, `showEmpty`
7. Home: `renderHome`, `renderRecent`, home search
8. Browse: `resetFilters`, `matchesFilters`, `renderBrowse`
9. Report forms (shared for "lost" and "found"): `setupReportForm`, `clearFormErrors`, `isValidContact`, `submitReport`
10. Photo: `handleImage`, `removeImage`
11. Details and status: `openDetails`, `changeStatus`, dialog closing
12. Start-up: `refreshAll`, `fillSelects()`

## One form logic for two forms

The Lost and Found forms have the same fields with ids prefixed `lost-` and `found-` (e.g. `lost-name`, `found-name`). The JavaScript functions take a `type` parameter (`"lost"` or `"found"`) and build the ids from it, so the same code serves both forms.
