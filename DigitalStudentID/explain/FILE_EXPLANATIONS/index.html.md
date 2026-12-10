# `index.html` — Detailed Explanation (Digital Student ID)

## Head

`lang="en"`, UTF-8, `viewport` meta, title, stylesheet link.

## Header

Logo 🎓, "Digital Student ID", the university name (`.university-name`, filled by JS), and `<nav aria-label="Main navigation">` with three buttons: Dashboard, My ID Card, Edit Profile.

## Dashboard (`#dashboard`)

- `.welcome.card-box` — `.welcome-photo.photo-holder` (`aria-hidden`, decorative here because the name is next to it), `h1` "Welcome, <span class="first-name">!", `.student-id-text` · `.faculty-text`, `.year-text`, and a "🪪 Show My ID Card" button (`data-go="card"`).
- **Quick Access** — four `button.quick-btn` with `data-go` = `schedule`, `subjects`, `services`, `info`; each has an icon, a title and a short description.

## ID Card (`#card`)

```html
<div class="card-stage">
  <button type="button" class="id-card" id="id-card" aria-label="Student ID card, front side. Press to flip.">
    <span class="id-card-inner">
      <span class="id-face id-front"> … </span>
      <span class="id-face id-back"> … </span>
    </span>
  </button>
</div>
```

- The card is a `<button>`, so it can be activated with mouse, touch or keyboard. Valid HTML only allows inline elements inside a button, so the card is built from `<span>`s that CSS turns into blocks and flex boxes.
- **Front:** `.id-top` (logo, `.university-name`, "STUDENT IDENTITY CARD"), `.id-body` (`.id-photo.photo-holder` and `.id-info` with `.name-text`, and rows for Student ID, Faculty, Department, Academic Year — each a small label and a value), `.id-bottom` ("Valid for academic year <strong class="academic-year">" and the **DEMO** label).
- **Back:** `.id-stripe` (dark band like a magnetic stripe, decorative), `#qr` (filled by JS, `aria-hidden` because it is decorative), the name, the ID number, the return note and the demo note.
- `.card-actions.no-print` — Flip, Show Details (`aria-expanded`, `aria-controls="details-panel"`) and Print buttons. The class `no-print` hides them when printing.
- `#details-panel.hidden.no-print` — `<dl id="details-list">` and an "Edit these details" button.

## Edit Profile (`#profile`)

`form#profile-form novalidate`:

| Part | Elements |
|---|---|
| Photo | `#form-photo.photo-holder` preview; `input#photo-input type="file" accept="image/*"` with a hint and error; "Remove photo" button |
| Full name | `input#name-input` (max 40, `autocomplete="name"`) |
| Student ID | `input#id-input` (max 10, `inputmode="numeric"` → number keyboard on phones) with the hint "6 to 10 digits, numbers only." |
| Faculty | `select#faculty-input` (options from JS) |
| Department | `input#department-input` (max 40) |
| Academic year | `select#year-input` (options from JS) |
| Buttons | "💾 Save Changes" (submit) and "↩ Undo Changes" |

Each field has a `<label>` and an error paragraph linked with `aria-describedby` (the Student ID field links both its hint and its error).

## Quick-access pages

Each starts with `button.back-btn` "← Back to Dashboard":
- `#schedule` — a table (Day, Time, Subject, Room) with `tbody#schedule-table`, inside `.table-wrapper`; note "Sample schedule for this project."
- `#subjects` — `#subject-list.tile-grid`; sample note.
- `#services` — `#service-list.tile-grid`.
- `#info` — photo and `<dl id="info-list">`, plus "Edit Profile" and "View ID Card" buttons.

## Toast

`<div id="toast" role="status" aria-live="polite">`.
