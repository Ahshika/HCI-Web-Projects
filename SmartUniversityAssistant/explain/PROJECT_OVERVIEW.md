# Project Overview — Smart University Assistant

## Purpose

Smart University Assistant is a single-page web application that lets a university student manage their academic life in one place: subjects, the weekly lecture schedule, exams, assignments and a grade calculator. A dashboard shows what matters today.

It was built for a **Human-Computer Interaction (HCI)** course using only HTML, CSS and basic JavaScript.

## Target users

University students who want to see their subjects, lectures, exams and deadlines together, without an account or installation.

## Features

| Section | What the user can do |
|---|---|
| Dashboard | Welcome with their name, current semester, today's date; cards for number of subjects, upcoming exams, pending assignments and lectures today (each card opens its section); lists of today's lectures, upcoming exams and pending assignments; a profile form (name, semester) |
| Subjects | Add a subject (name, instructor, optional information), view subjects as cards, **edit** and delete them |
| Schedule | Add a lecture (subject, day, start, end, location); see a calendar-like weekly grid (Saturday → Friday) with today highlighted; delete lectures |
| Exams | Add an exam (subject, date, location); see a table sorted by date with a colored countdown; delete exams |
| Assignments | Add an assignment (title, subject, deadline); mark it completed with a checkbox; see its status (days left, overdue, completed); delete |
| Grades | Enter obtained and maximum marks; see the percentage, a progress bar and a rating (Excellent → Fail) |
| Saving | Everything (and the profile) is saved in the browser with LocalStorage |

Subjects are the base of the app: lectures, exams and assignments all belong to a subject.

## HCI goals and how they are met

| HCI goal | How |
|---|---|
| Simple, intuitive navigation | A sidebar with six clearly named sections; dashboard cards are shortcuts to their section |
| Consistency | Same card, form, error, table and button styles in every section |
| Immediate feedback | A toast after every action; dashboard numbers and lists update at once |
| Error prevention | Forms that need a subject are disabled until one exists (with a "Go to Subjects →" link); overlapping lectures are blocked; past dates are blocked; duplicate subjects are blocked; deleting a subject tells you how many linked items will also be deleted |
| Easy forms | Few fields, dropdowns instead of typing where possible, sensible default times |
| Clear information organization | Exams and assignments sorted by date; countdown badges colored by urgency; the schedule laid out like a weekly calendar |
| Readable text and accessibility | Labels on all fields, visible focus, `aria-live` messages, table headers with `scope`, status shown with words as well as color |
