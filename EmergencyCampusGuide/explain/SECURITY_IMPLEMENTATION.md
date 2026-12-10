# Security and Safety Implementation — Emergency Campus Guide

## Scope

The app stores nothing, has no server, login or network requests, and the only user input is the search text. The main risks are therefore about **accuracy and safety of information**, not data protection.

| Risk | Applies? |
|---|---|
| Wrong or outdated emergency numbers | **Yes — most important** |
| Unsafe emergency advice | Yes |
| XSS through the search text | Low (search text is only compared and shown inside a message) |
| Personal data exposure | No (nothing is collected or saved) |
| Server attacks, authentication, storage | No |

## 1. Accuracy of emergency information — IMPLEMENTED (documented)

- National numbers (123, 180, 122) are the real Egyptian emergency numbers.
- Campus extensions are **examples**, labelled as such on the Home page ("Campus extensions are examples for this project. Replace them…") and in [CONFIGURATION.md](CONFIGURATION.md).
- The campus layout is fictional, so the app cannot be mistaken for an official guide of a real university.

## 2. Safe, general advice — IMPLEMENTED

The steps are short, general safety advice (stay calm, call for help, do not use elevators in a fire, go to the assembly point, do not confront an attacker). The Emergency page states: "This guide gives general advice. Always follow instructions from campus security and emergency staff."

## 3. Safe output — IMPLEMENTED

All text is inserted with `textContent` (`createElement`). The search text is shown back only inside the result-count message, also with `textContent`. `innerHTML` is only used with `""`.

## 4. Call links

`tel:` links are built only from numbers in the app's own data (`createCallLink`, `renderContacts`), never from user input. Tapping them asks the phone to call; nothing is dialled automatically.

## 5. Privacy

No data is collected, stored or sent. No cookies, analytics or external resources.

## Remaining risks

| Item | Status |
|---|---|
| Real campus numbers not yet entered | OPEN — must be replaced before real use |
| Advice not reviewed by a safety professional | OPEN — general guidance only |
| Automated scanners | NOT TESTED (no server code, secrets or storage) |
