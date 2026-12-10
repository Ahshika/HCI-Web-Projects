# Architecture

## Project structure
```
GymMatch/
├── index.html      Home page (no JavaScript)
├── gym.html        Find My Gym page       → loads data.js then gym.js
├── diet.html       Diet Plan page         → loads diet.js
├── style.css       Shared design for all 3 pages
├── data.js         Data only: areas, gyms (sample), workout splits
├── gym.js          Logic of the gym page
├── diet.js         Logic of the diet page
├── tests/          Playwright tests (not part of the website itself)
├── test-results/   Real test outputs, screenshots, security scans
├── docs/           Security report
└── explain/        This explanation
```

## Languages and their role
| Language | Role | Files |
|---|---|---|
| HTML5 | Structure and content of the pages, forms | `index.html`, `gym.html`, `diet.html` |
| CSS3 | Design, colours, layout (Flexbox, Grid), phone support (media query) | `style.css` |
| JavaScript (ES6, plain, no libraries) | Reading the forms, calculations, building the results | `data.js`, `gym.js`, `diet.js` |

## Execution flow — Find My Gym
1. Browser opens `gym.html`, applies `style.css`.
2. `data.js` runs → creates `areas`, `gyms`, `splits`.
3. `gym.js` runs → fills the area and hour drop-downs, connects the form `submit` event to `handleGymForm`.
4. User fills the form and presses **Find my gym** → `handleGymForm`:
   validate → `getSplitForDays` → `getRequiredEquipment` → `evaluateGym` for every gym → sort by score → `buildGymCard` ×4 + `buildPlanHtml` → shown on the page.

## Execution flow — Diet Plan
1. `diet.js` connects the form to `handleDietForm`.
2. On submit: validate → `calculateBMI` → `calculateBMR` (Katch-McArdle if body fat given, else Mifflin-St Jeor) → × activity factor → + goal calories → `calculateMacros` → `buildDietHtml` → shown.

## Data flow
```
User input (form) ──► Number(...) ──► validation ──► calculation functions ──► result object ──► HTML strings ──► page
data.js (gyms, areas, splits) ─────────────────────────┘
```
Nothing is sent anywhere: all data stays in the browser.

## Design decisions
| Decision | Why |
|---|---|
| Plain HTML/CSS/JS, no libraries | Project requirement; easy to explain in the discussion. |
| Data in its own file (`data.js`) | Change gyms without touching the logic (separation of concerns). |
| Small functions, each doing one job | Easy to read, test and explain. |
| Named constants for all rules (score points, activity factors) | No "magic numbers"; rules can be changed in one place. |
| Straight-line distance + average speed | Real road time needs an online map service; not allowed in this project. Clearly labelled "about". |
| Score with reasons (green/red list) | HCI: the user understands *why* — transparency and trust. |
| Labels on every field, error messages in words, `role="alert"`, `aria-live` | HCI/accessibility: clear feedback, works with screen readers. |
| Active link in the navbar | HCI: user always knows where they are. |
| Responsive grid + media query | Works on phones (tested at 375 px width). |
| "Not medical advice" note | Honest and responsible design. |
