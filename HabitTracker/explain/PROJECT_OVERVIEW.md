# Project Overview — Habit Tracker

## Purpose

Habit Tracker helps users build positive habits. They create habits (with a category and a frequency), mark them done each day, and see their progress: daily completion, a 7-day chart, the weekly percentage and a streak counter for every habit. Feedback and motivational messages encourage them to keep going.

It is an HCI course project built with HTML, CSS and basic JavaScript, saving data in LocalStorage and working completely offline.

## Features

| Feature | Details |
|---|---|
| Dashboard | Total habits, completed today, remaining today, best current streak 🔥; daily progress bar with a motivational message |
| Add a habit | Name, category (Health ❤️, Study 📚, Fitness 💪, Personal 🌱, Other ⭐), frequency (Every day, Weekdays Sun–Thu, Weekend Fri–Sat); one-tap idea chips ("💧 Drink water", …) |
| Daily tracking | A large "○ Mark as done" button per habit; tap again to undo. On days the habit is not scheduled, the button shows "Rest day" and is disabled |
| Habit card | Icon, name, category and frequency labels, streak counter, and seven dots for the last 7 days (✓ done, ✕ missed, – rest day, today) |
| Weekly progress | 7-day bar chart (HTML/CSS) and the completion percentage of the last 7 days |
| Streaks | Consecutive scheduled days completed; rest days do not break a streak |
| Feedback | The card turns green and "pops", counters and bars update, toast messages ("🔥 4 days in a row!"), and a celebration banner when all of today's habits are done |
| Delete | With confirmation that mentions the streak that will be lost |

## HCI goals and how they are met

| Goal | Implementation |
|---|---|
| Easy habit tracking | One large button per habit on one page; no navigation needed |
| Simple interactions | Add form with idea chips; tap to complete, tap again to undo |
| Consistency | Each category keeps its icon and color in the form and the cards; the same symbols for done/missed/rest everywhere |
| Motivation | Streaks, motivational messages that change with progress, celebration banner |
| Immediate feedback | Visual change on the card, updated counters, chart and bar, toast |
| Accessible interface | Labels, `fieldset`/`legend`, `aria-pressed` on the check buttons, descriptive `aria-label`s for the dots and chart, focus kept on the pressed button, reduced-motion support |
