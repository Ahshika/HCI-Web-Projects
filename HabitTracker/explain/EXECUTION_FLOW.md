# Execution Flow — Habit Tracker

## 1. Page load

1. HTML built, CSS applied, `script.js` runs.
2. Settings defined; `habits = loadHabits()`.
3. Listeners: idea chips, name field, habit form.
4. Today's long date is written in the header.
5. `createCategoryOptions()` and `createFrequencyOptions()` build the form choices.
6. `refreshAll()` draws the dashboard and the habit cards.

## 2. Adding a habit

1. The user types a name (or taps an idea chip, which fills the name **and** selects its category), chooses a category and a frequency.
2. Submit → `addHabit()`:
   - name required, at least 3 characters, not already tracked (case-insensitive);
   - category required;
   - on errors: messages, red toast, focus;
   - otherwise push `{ id, name, category, frequency, createdOn: today, completions: [] }`, save, reset the form, refresh, green toast "New habit added: … 🌱".

## 3. Marking a habit done

1. The user taps "○ Mark as done" → `toggleToday(id)`.
2. If the habit is not scheduled today, nothing happens (the button is disabled anyway).
3. Today's date is added to `completions` (or removed, if it was already there → undo).
4. Save, `refreshAll()`:
   - the card turns green, its title is crossed out, the button reads "✓ Done today (tap to undo)";
   - the streak, the dots, the counters, the daily bar, the chart and the weekly % update;
   - when all of today's habits are done, the celebration banner appears.
5. Focus returns to the same habit's button; the card plays a short "pop" animation.
6. Toast: "✅ Great job! … done.", or "🔥 4 days in a row!…" when the streak is 2 or more, or "🎉 All habits done for today. Amazing!" when everything is done. Undo shows "… marked as not done."

## 4. Deleting a habit

Delete (🗑) → confirmation that mentions the streak if there is one → remove → save → refresh → toast.

## 5. A new day

No code runs at midnight. When the page is opened (or refreshed) on a new day, `getTodayString()` returns the new date: yesterday's completions now appear in the dots and streaks, and today starts with all habits "not done yet".
