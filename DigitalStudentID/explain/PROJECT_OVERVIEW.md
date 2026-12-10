# Project Overview — Digital Student ID

## Purpose

Digital Student ID **simulates** a digital university student identity card. It shows a professional ID card (front and back), a student dashboard with quick access to academic pages, and a profile editor so the student can update their information and photo. The card can be flipped, its details shown in a list, and printed or saved as PDF.

It is an HCI course project built with HTML, CSS and basic JavaScript, saving the profile in LocalStorage.

> **Not an official document.** The university ("Horizon University") and the sample student ("Sara Mahmoud") are fictional, the card carries a **DEMO** label, and the back states "Demo card for an HCI project, not an official document." The QR pattern is decorative and cannot be scanned.

## Features

| Feature | Details |
|---|---|
| Student profile | Name, student ID, faculty, department, academic year, photo |
| Digital ID card | Front: university name and logo, photo (or initials), name, ID number, faculty, department, academic year, "Valid for academic year 2026/2027", DEMO label. Back: decorative QR-style pattern generated from the ID, name, ID number, return note, demo notice |
| Card interaction | Flip (tap the card or the button, 3D animation), Show/Hide Details, Print / Save as PDF (prints front and back side by side) |
| Dashboard | Welcome with photo, ID and faculty; "Show My ID Card"; Quick Access to Schedule, Subjects, University Services and Student Information |
| Quick-access pages | Sample weekly schedule (table), registered subjects, university services with locations, student information |
| Edit profile | Form with validation, photo upload with preview, Undo Changes, warning before leaving with unsaved changes |

## HCI goals and how they are met

| Goal | Implementation |
|---|---|
| Clear information | The card follows the familiar layout of real ID cards; labels in small capitals above values |
| Easy interaction | The whole card is a button; one-tap flip; quick-access tiles with short descriptions |
| Visual hierarchy | Name and ID number are the largest text on the card; the university header is the strongest color block |
| Consistent design | Navy and gold used everywhere; the same card style for tiles and panels; the photo shown the same way on dashboard, card and profile |
| Accessibility | The card announces which side is showing; labels and error messages for every field; keyboard focus outline in gold; reduced-motion support |
| Error prevention | Validation of name and ID; unsaved-changes warning (inside the app and when closing the tab); photo preview before saving; Undo |
