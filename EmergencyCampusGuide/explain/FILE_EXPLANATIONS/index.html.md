# `index.html` — Detailed Explanation (Emergency Campus Guide)

## Head

`lang="en"`, UTF-8, `viewport` meta for phones, title, stylesheet link.

## Header (always visible)

```html
<header class="header">
  <div class="header-inner">
    <button class="brand" data-go="home">🧭 Campus Guide</button>
    <button class="sos-btn" data-go="emergency">🚨 Emergency</button>
  </div>
  <nav class="tabs"> Home · Emergency · Locations · Campus Map </nav>
</header>
```
- The **Emergency** button is in the header so it is one tap away from every page.
- The tabs are `<button>`s with `data-section`; Home starts `active` with `aria-current="page"`.

## Home (`#home`)

| Part | Details |
|---|---|
| `.welcome` | Heading, sentence, and `form#home-search-form role="search"` with a visually hidden label (`.visually-hidden`) |
| Quick Access | Five `.quick-btn` buttons: "I need help now" (red, `data-go="emergency"`), Medical Unit and Security Office (`data-show-location`), Find a place and Campus map (`data-go`) |
| Emergency Contacts | `ul#contact-list` (filled by JS) and a note that campus extensions are examples |
| Important Locations | `ul#important-list` (filled by JS) |

## Emergency (`#emergency`)

- `.call-bar` — three `<a href="tel:…">` links (Ambulance 123, Fire 180, Police 122). Being real links, they work even if JavaScript fails.
- `#emergency-buttons` — container for the four emergency cards (built by JS).
- `#guide.hidden` with `tabindex="-1"` and `aria-live="polite"` — `h2#guide-title`, `ol#guide-steps` (an ordered list, because the order of steps matters), `#guide-actions`.
- A note that the guide is general advice.

## Locations (`#locations`)

A visible label "Search locations by name" with `input#location-search type="search"`, `p#results-count` (`aria-live="polite"`), and `div#location-list`.

## Map (`#map`)

```html
<div class="map" id="campus-map">
  <div class="map-area green" style="left:3%; top:78%; width:32%; height:19%;"><span>Main Square</span></div>
  <div class="road road-h" style="top:42%;"></div>
  <div class="building" style="left:6%; top:8%; width:28%; height:30%;"><span>A · Engineering</span></div>
  …
  <div id="map-markers"></div>
</div>
```

- The **drawing** (buildings, roads, Main Square, parking, Main Gate) is static HTML. Each piece has inline `left/top/width/height` in percent: these values are the "coordinates" of the drawing, kept next to each element so they are easy to adjust.
- `#map-markers` — markers are added here by JavaScript from the location data.
- `ul.legend` (`aria-label="Map legend"`) — four colored dots with labels.
- `aside#map-details` (`tabindex="-1"`, `aria-live="polite"`) — shows the selected place; starts with "👆 Tap a marker…".

## Accessibility summary

Buttons for every action; `tel:` links for calls; visible or visually hidden labels for search fields; ordered list for steps; live regions for results, the guide and map details; focusable containers (`tabindex="-1"`) so focus can be moved to new content; decorative emoji hidden with `aria-hidden`.
