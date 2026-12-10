# Architecture — Digital Student ID

## One saved object, many displays

```js
let student = {
  name: "Sara Mahmoud", studentId: "20231045",
  faculty: "Faculty of Computer Science", department: "Software Engineering",
  year: "Third Year", photo: ""        // "" or a small JPEG data URL
};
```

`renderStudent()` copies this object to every place that shows it: the card front and back, the dashboard, both details lists, every photo holder, and the QR pattern. It is called at start-up and after a successful save.

## Saved data vs. form data

The form is a **draft**. Typing changes only the form fields (and `formPhoto` for the photo). The saved `student` changes only when the user presses **Save Changes** and validation passes. This separation enables:

- **Undo Changes** — refill the form from `student`;
- **Unsaved-changes warning** — the flag `hasUnsavedChanges` is set by any edit and cleared on save/undo;
- **Photo preview** — the new photo appears in the form but not on the card until saved.

```
form fields + formPhoto  ──Save (valid)──▶  student  ──saveStudent()──▶ LocalStorage
          ▲                                     │
          └──────────── fillForm() ◀────────────┘   (start-up, Undo, leaving without saving)
```

## The card: CSS 3D flip

```
.id-card            (button; perspective comes from its parent .card-stage)
 └─ .id-card-inner  (transform-style: preserve-3d; rotates 180° when .flipped)
     ├─ .id-front   (backface-visibility: hidden)
     └─ .id-back    (already rotated 180°, backface-visibility: hidden)
```

JavaScript only toggles the class `flipped`; CSS does the animation. Card text sizes use `cqw` units (percent of the card's width), so the card looks the same at 540 px on a laptop and 343 px on a phone.

## Decorative QR pattern

`drawQrPattern(studentId)` builds a 21 × 21 grid of cells. The three corner squares imitate real QR "finder patterns"; the other cells are on/off according to a small formula seeded by the ID digits. The same ID always produces the same pattern, and different IDs produce different patterns. **It contains no data and cannot be scanned** — the assignment asked for a "QR-style decorative element".

## Printing

A `@media print` block in the CSS hides everything except the card, places front and back side by side (both upright, even if the card was flipped on screen) at a real-card-like size, and keeps background colors. JavaScript just calls `window.print()`; the browser's print window can also "Save as PDF".

## Layers

| Layer | Functions |
|---|---|
| Storage | `loadStudent`, `saveStudent`, `copyStudent` |
| Helpers | `createElement`, `getInitials`, `fillPhoto`, `setTextForClass`, `getAcademicYear`, `showMessage`, `isValidName`, `isOnlyDigits` |
| Rendering | `renderStudent`, `renderDetailsList`, `drawQrPattern`, `renderSchedule`, `renderSubjects`, `renderServices` |
| Interaction | `showSection`, `flipCard`, `fillForm`, `saveProfile`, photo handlers |
