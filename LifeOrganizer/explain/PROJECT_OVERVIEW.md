# Project Overview — Life Organizer

## Purpose

Life Organizer is a single-page web application that helps university students organize their daily life: they record tasks, give them a category, priority and due date, mark them as done, and keep a list of personal goals. A dashboard summarizes their progress.

It was built for a **Human-Computer Interaction (HCI)** course, so ease of use, clear feedback and accessibility were as important as the features.

## Target users

University students who want one simple place for study tasks, personal tasks and goals. No account or installation is needed.

## Features

| Area | What the user can do |
|---|---|
| Dashboard | See a greeting that changes with the time of day, today's date, total / completed / pending tasks, a progress bar, and the list of tasks due today |
| Tasks | Add a task (title, optional description, category, priority, due date), mark it completed or undo, delete it |
| Categories | University, Personal, Work, Health, Other |
| Priorities | Low (green), Medium (orange), High (red) — shown with color **and** text |
| Filtering | All, Pending, Completed, High Priority |
| Goals | Add a goal, mark it achieved or undo, delete it |
| Saving | Tasks and goals are kept in the browser (LocalStorage) after a refresh |

## HCI goals and how they are met

| HCI goal | How the app achieves it |
|---|---|
| Simple navigation | A sidebar with only three pages: Dashboard, Tasks, Goals. The current page is highlighted |
| Clear visual hierarchy | Large page titles, big numbers on dashboard cards, colored left border showing priority |
| Immediate feedback | A short message ("toast") after every action; numbers and progress bar update at once |
| Error prevention | Due date cannot be in the past (blocked in the date picker and checked again); deleting asks for confirmation |
| Clear error messages | Red text under the exact field ("Please enter a task title."), and the cursor moves to that field |
| Accessibility | Labels for every input, visible keyboard focus, `aria-live` for messages, `aria-pressed` on filters, priority never shown by color alone |
| Minimal cognitive load | Sensible defaults (today's date, Medium priority), short forms, empty-state messages that say what to do next |

## Out of scope

As required, there is no backend, no login, no database and no framework. See [KNOWN_LIMITATIONS.md](KNOWN_LIMITATIONS.md).
