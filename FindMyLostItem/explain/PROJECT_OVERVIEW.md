# Project Overview — Find My Lost Item

## Purpose

Find My Lost Item is a lost-and-found board for a university campus. Students report things they have lost or found, browse all reports, search by name, filter by status/category/location, open an item to see its details and contact information, and update its status (Lost → Found → Returned).

It is an **HCI course project** built with HTML, CSS and basic JavaScript only; reports are saved with LocalStorage.

## Users

- A student who **lost** something and wants to report it and check whether someone found it.
- A student who **found** something and wants the owner to know where to get it.

## Features

| Feature | Details |
|---|---|
| Home page | Project name, a large search bar, "I lost something" / "I found something" buttons, counters (reported, still lost, found, returned — each opens the filtered list), "Recently Lost" and "Recently Found" (3 newest each) |
| Report Lost | Item name, category, description, last known location (+ optional place details), date lost, contact information, optional photo |
| Report Found | The same fields: location found, date found |
| Browse | Item cards (photo or category icon, name, category, location, date, status label), newest first |
| Search | By item name, live while typing |
| Filters | Status (Lost / Found / Returned), category, location; "Clear filters"; result count |
| Item details | A window (dialog) with everything, including contact and when it was reported |
| Status | Buttons in the details window to change between Lost, Found and Returned |

## HCI goals and how they are met

| Goal | Implementation |
|---|---|
| Make reporting easy | Two clear entry buttons on the home page; short forms with examples in placeholders; today's date pre-filled |
| Make search fast | Search on the home page and in Browse; results update on every keystroke; counters double as shortcuts |
| Clear information | Status labels with icon + word + color; cards show the four key facts; details in a structured list |
| Prevent form mistakes | Locations chosen from a list (so filters stay accurate); date cannot be in the future; contact must be a valid email or phone; minimum description length; image type and size checked |
| Immediate feedback | Toast messages, photo preview, error text under fields, live result count |
| Accessibility | Labels, keyboard-operable cards and dialog (Esc closes it), `aria-live` regions, status not shown by color alone |
| Simple navigation | Four top-level links; the dialog keeps users in place instead of opening a new page |
