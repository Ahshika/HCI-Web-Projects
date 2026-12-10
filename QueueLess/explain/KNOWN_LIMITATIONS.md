# Known Limitations — QueueLess

## By design (simulation)

- **No real-time sharing:** the queue exists only in this browser. Other devices cannot join it or see updates. (The assignment excluded server communication.)
- The **Staff Panel** is on the same page and open to anyone.
- Anyone can cancel any waiting ticket from the list.

## Functional

- Wait times assume every person takes the service's average time; they do not learn from real serving times.
- "Your Ticket" shows only the most recent ticket taken on this page.
- No notifications or sound when it is your turn (only on-screen changes and a message).
- Finished and cancelled tickets stay in storage until Reset.
- Ticket numbers above 999 would show four digits (no wrap-around).

## Technical

- LocalStorage only; per browser; cleared with browser data.
- Tested in Chromium only; no screen-reader test; no saved automated tests.
