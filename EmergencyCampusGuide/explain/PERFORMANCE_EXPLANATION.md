# Performance Explanation — Emergency Campus Guide

## Summary

Three local files (about 55 KB), no images, no map service, no network. In an emergency the page must open instantly even without internet — this design guarantees it.

## Why the map is HTML/CSS

An online map (Google Maps, etc.) would need an internet connection, download hundreds of kilobytes and was not allowed by the assignment. The HTML/CSS map is a handful of `div`s: it appears immediately and works offline.

## Work done

| Operation | Work |
|---|---|
| Start-up | Builds 5 contacts, 5 important places, 4 emergency cards, 11 location cards and 11 markers |
| Search keystroke | One pass over 11 locations |
| Marker click | Updates 11 markers' classes and rebuilds one panel |

All of this is trivially fast.

## Animation

Emergency markers have a pulsing ring (`::after` with `transform` and `opacity`), which browsers animate cheaply. It is disabled for users who prefer reduced motion.

## Measurements

No formal profiling; no delays observed in testing.
