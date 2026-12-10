# Project Overview — QueueLess

## Purpose

QueueLess simulates a **virtual queue system** for campus services. Instead of standing in a long line, a student enters their name, chooses a service, and receives a numbered ticket (for example `S-004`) with an estimated waiting time. A "Staff Panel" simulates the counter calling the next person, so the whole flow can be demonstrated on one computer.

It is an HCI course project, built with HTML, CSS and basic JavaScript, running entirely in the browser (no server, no real-time communication).

## Services

| Service | Ticket letter | Average time per person |
|---|---|---|
| Student Affairs 🎓 | S | 5 min |
| University Administration 🏛️ | A | 8 min |
| Cafeteria ☕ | C | 3 min |
| Library 📚 | L | 4 min |

Each service has its **own line** and its own numbering (S-001, S-002 … and separately C-001 …).

## Features

| Feature | Details |
|---|---|
| Dashboard | Now Serving (large number), total waiting, average estimated wait for a new ticket, overall queue status (🟢 Empty / 🔵 Normal / 🟠 Busy / 🔴 Very busy); one card per service with its current number, people waiting, wait time and status |
| Take a number | Name + service (large choice buttons); the expected wait is shown **before** taking the ticket |
| Your ticket | Big number, name, service, people ahead, estimated wait, time taken, and a live status: Waiting → You are next → It's your turn → Served (or Cancelled) |
| Waiting list | Table of everyone waiting with their position in their own line and wait time; filter by service; your row marked "(you)" |
| Cancel | From your ticket or from the waiting list, with confirmation |
| Staff Panel | "Call Next" per service; "Reset Queue" with confirmation |
| Saving | The queue is kept in LocalStorage, so a refresh does not lose it |

## HCI goals and how they are met

| Goal | Implementation |
|---|---|
| Simple interaction | One short form; big tap targets; one button to get a number |
| Clear feedback | Toast after every action; the "Now Serving" number animates when it changes; your ticket tells you when it is your turn |
| Reducing confusion | Wait time shown before committing; each service has its own letter and color; your own row is highlighted |
| Easy ticket creation | Two inputs; prevented duplicates ("Ali already has ticket S-001…") |
| Visual status indicators | Status pills with icon + word + color; pulsing "your turn" label |
| Accessible interface | Labels and a `fieldset`/`legend` for the service choice, `aria-live` on Now Serving and the ticket, keyboard-friendly controls, reduced motion respected |
