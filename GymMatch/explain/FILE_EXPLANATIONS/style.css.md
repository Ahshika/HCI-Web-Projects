# style.css — explanation

One CSS file shared by all pages (write once, reuse everywhere).

| Block | What it does and why |
|---|---|
| `:root { --primary: ...; }` | CSS variables: the colours are written once and used with `var(--primary)`. Changing the theme = changing one line. `color-scheme: light` keeps form fields light even when Windows is in dark mode (a bug found in testing: fields looked black). |
| `* { box-sizing: border-box; margin: 0; padding: 0; }` | Resets browser default spacing. `border-box` means width includes padding and border, so `width: 100%` fields never overflow. |
| `body` | Font, light grey background, readable `line-height`. |
| `.navbar` | `display: flex` puts the logo left and links right (`justify-content: space-between`); `flex-wrap: wrap` lets it wrap on small screens. |
| `main` | `max-width: 1000px; margin: 0 auto;` centres the content and keeps lines readable on wide screens. |
| `.hero` | Dark banner on the home page. |
| `.card` | White box with border and rounded corners — used for every card on the site. |
| `.steps-grid, .gym-grid, .plan-grid, .stats-grid` | `display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));` — as many columns as fit, each at least 220px. On a phone it becomes one column automatically. |
| `.btn`, `.btn-outline` | Orange buttons; `cursor: pointer` and `:hover` colour show they are clickable (HCI affordance). |
| `.form ...` | Labels bold and above fields, full-width fields, white background, orange outline on `:focus` so keyboard users see where they are. |
| `.error` | Red bold text for error messages. |
| `.gym-card.best`, `.badge` | Orange border + badge for the best match (makes the main answer stand out). |
| `.good` / `.bad` | Green / red text for positive / negative reasons. |
| `.stat`, `.stat-value`, `.stat.highlight` | Big numbers in the diet results; the daily calories card is highlighted. |
| `table`, `th`, `td` | Meal table with borders and a dark header. |
| `@media (max-width: 600px)` | Phone adjustments: smaller padding and title, nav links spaced for small screens. |
