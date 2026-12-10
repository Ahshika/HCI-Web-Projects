# Project Overview — Emergency Campus Guide

## Purpose

Emergency Campus Guide helps students **find places on campus quickly** and **get help fast in an emergency**. It combines emergency contacts, step-by-step emergency instructions, a searchable list of locations and an interactive campus map drawn with HTML and CSS.

It is an HCI course project built with HTML, CSS and basic JavaScript. It works completely offline and stores no data.

## Features

| Feature | Details |
|---|---|
| Home | Welcome message, a search box, Quick Access buttons ("I need help now", Medical Unit, Security Office, Find a place, Campus map), emergency contacts with call buttons, important locations with map buttons |
| Emergency | Three large call buttons (Ambulance 123, Fire 180, Police 122); four emergency cards (Medical, Fire, Lost Student, Security) that open numbered "what to do" steps with a call button and a "Show on map" button |
| Locations | 11 places (3 faculties, 2 laboratories, Library, Cafeteria, Student Affairs, Medical Unit, Security Office, Emergency Assembly Point) with building, floor, opening hours, an Open now / Closed now label and a description; search by name |
| Campus map | Buildings, roads, Main Square, parking and Main Gate drawn with HTML/CSS; colored markers by type (faculty, lab, service, emergency); clicking a marker shows its details |
| Always available | A red **Emergency** button in the header on every page |

## About the data

- **The campus is fictional** (sample buildings, floors and hours) so the project does not represent a real university.
- **National numbers are real Egyptian emergency numbers:** Ambulance 123, Fire 180, Police 122.
- **Campus extensions (Ext. 1111, Ext. 2222) are examples**, clearly marked in the app; replace them in `script.js` with real numbers.

## HCI goals and how they are met

| Goal | Implementation |
|---|---|
| Fast access to important information | Emergency button in every header; quick-access buttons; one tap from a card to the map |
| Clear emergency hierarchy | Red is used only for emergencies; the biggest buttons are the emergency ones; call buttons appear before the guides |
| Easy navigation | Four tabs; every "Show on map" opens the map with the place already selected |
| Accessible design | Real buttons and links, labels, `aria-expanded`/`aria-pressed`/`aria-live`, focus moved to new content, reduced-motion support |
| Minimal steps | Emergency → choose a situation → steps + call button (2 taps) |
| Readable information | Slightly larger base font (17 px), short numbered steps, building/floor/hours in a consistent list |
