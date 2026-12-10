# HTML pages — index.html, gym.html, diet.html

All three pages share the same skeleton:

```html
<!DOCTYPE html>                <!-- tells the browser this is HTML5 -->
<html lang="en">               <!-- page language (helps screen readers) -->
<head>
  <meta charset="UTF-8">       <!-- supports all characters -->
  <meta name="viewport" content="width=device-width, initial-scale=1.0"> <!-- correct size on phones -->
  <title>...</title>           <!-- text on the browser tab -->
  <link rel="stylesheet" href="style.css"> <!-- one shared CSS file -->
</head>
```

**Navbar:** `<header class="navbar">` with the logo and `<nav>` links. The current page's link has `class="active"` (orange) so the user always knows where they are — an HCI "visibility of system status" principle.

**Footer:** short note (sample data / not medical advice).

## index.html — Home
- `<section class="hero">`: title, one sentence explaining the site, and two big buttons (links styled as buttons with `class="btn"`).
- "How it works": 3 cards (1. enter details, 2. compare, 3. get your plan) so a new user understands the site in seconds.
- No JavaScript needed on this page.

## gym.html — Find My Gym
- `<form id="gym-form" novalidate>` — `novalidate` turns off the browser's own pop-up messages so our JavaScript shows clear, consistent messages instead.
- Each field has a `<label for="...">` connected to the input's `id`. Clicking the label focuses the field, and screen readers read the label (accessibility).
- Fields: `#area` (filled by JS from `data.js`), `#days` (2–6), `#hour` (filled by JS), `#budget` (number, `min`/`max`).
- `<p id="gym-error" class="error" role="alert" hidden>` — hidden until there is an error; `role="alert"` makes screen readers announce it.
- `<section id="gym-results" aria-live="polite">` — results appear here; `aria-live` tells screen readers new content arrived.
- Scripts at the end of `<body>` so the HTML elements exist before the JS looks for them. `data.js` first, then `gym.js`.

## diet.html — Diet Plan
- Same form pattern: gender, weight, height, age, optional body fat (with a `placeholder` hint "Leave empty if you don't know"), activity level, goal.
- `step="0.1"` lets weight and body fat have one decimal.
- `#diet-error` and `#diet-results` work like on the gym page.
- Loads only `diet.js`.
