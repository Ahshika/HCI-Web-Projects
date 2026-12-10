# Data Flow — Find My Lost Item

## From form to storage

```
form fields ─trim─▶ submitReport(type) ─validate─▶ item object ─push─▶ items
photo file ─FileReader─▶ Image ─canvas (max 600 px, JPEG 70%)─▶ data URL ─▶ chosenImages[type] ─┘
items ─JSON.stringify─▶ localStorage["items"]
```

## From storage to screen

```
localStorage["items"] ─JSON.parse─▶ items
items ─count by status─▶ home counters
items (backwards, 3 per status) ─▶ "Recently Lost" / "Recently Found"
items (backwards) ─matchesFilters─▶ Browse cards + "Showing X of Y"
items ─findItem(id)─▶ details dialog
```

## Transformations

| Data | Transformation | Where |
|---|---|---|
| Text fields | `.trim()` | `submitReport` |
| Search text | `.trim().toLowerCase()` and `indexOf` on the lower-cased name (case-insensitive "contains") | `matchesFilters` |
| Photo | File → data URL → `Image` → resized on a `<canvas>` → JPEG data URL (≈ 3–60 KB) | `handleImage` |
| Date | `"2026-11-28"` → `"Nov 28, 2026"` | `formatDate` |
| Category | Name → emoji icon | `getCategoryIcon` |
| Status | `"returned"` → `"🔵 Returned"` + CSS class `status-returned` | `statusLabels`, `createStatusLabel` |
| Location | Location + optional place → `"Library — 2nd floor"` | `openDetails` |

## What a "data URL" is

A data URL is an image written as text, e.g. `data:image/jpeg;base64,/9j/4AAQ…`. Because LocalStorage stores only text, the photo must be in this form. Shrinking it first keeps each photo small so many reports fit in the ~5 MB storage limit.

## Order of items

New items are added at the **end** of the array. Lists that should show the newest first loop **backwards** (`for (let i = items.length - 1; i >= 0; i--)`) instead of sorting, which is simpler and keeps the stored order unchanged.
