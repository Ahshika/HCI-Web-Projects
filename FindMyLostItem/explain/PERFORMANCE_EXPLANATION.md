# Performance Explanation — Find My Lost Item

## Summary

Three local files (about 55 KB), no network requests. The only heavy operation is processing a photo, and it is done once per upload.

## Photos: the main performance decision

A phone photo is often 2–5 MB and 4000 px wide. Storing it directly would:
- fill LocalStorage (≈ 5 MB) after one or two reports;
- make every save (`JSON.stringify` of all items) and every page draw slow.

`handleImage` therefore shrinks each photo to at most 600 px and saves it as JPEG at 70 % quality. In testing a 1600 × 1200 image became **about 3 KB** (a real photo is typically 30–60 KB). The resizing takes a few milliseconds on the canvas.

## Other operations

| Operation | Cost |
|---|---|
| `renderBrowse()` on each keystroke | One loop over all items with a few string checks; instant for hundreds of items |
| `renderHome()` | One counting loop + two short backward loops (stop after 3 matches) |
| `saveItems()` | Stringify the whole array; small thanks to compressed photos |
| Cards with photos | `object-fit: cover` crops visually; the browser decodes small JPEGs quickly |

## Measurements

No formal profiling was done; the photo-size result above was measured during testing. No delays were noticed while typing in the search box.

## Limits

With a very large number of reports with photos, LocalStorage would eventually fill up; the app detects this and tells the user (see [DATABASE_EXPLANATION.md](DATABASE_EXPLANATION.md)).
