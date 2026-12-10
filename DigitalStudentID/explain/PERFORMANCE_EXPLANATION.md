# Performance Explanation — Digital Student ID

## Summary

Three local files (about 55 KB), no network. The heaviest work is building the 441-cell QR pattern and processing a photo; both are fast.

## Operations

| Operation | Work |
|---|---|
| `renderStudent()` | Fills about 20 elements and rebuilds the QR grid (441 small `<span>`s) |
| `drawQrPattern()` | 441 iterations with simple arithmetic |
| Photo processing | Once per upload: decode, draw on a 300 px canvas, encode JPEG |
| Flip | CSS `transform` animation, handled by the browser's compositor (smooth even on phones) |

## Photo size

Photos are shrunk to at most 300 px (more than enough for a card photo) and saved as JPEG at 80 % quality — about 4–30 KB instead of several megabytes. This keeps saving and loading instant and leaves plenty of LocalStorage space.

## Sizing with container units

Card text uses `cqw` (percent of the card's width). The browser recalculates sizes automatically when the card resizes; no JavaScript resize listeners are needed.

## Measurements

No formal profiling; no delays observed in testing.
