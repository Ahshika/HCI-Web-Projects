# Security Report — GymMatch

Date: 2026-12-06

## 1. Scope
Static website: `index.html`, `gym.html`, `diet.html`, `style.css`, `data.js`, `gym.js`, `diet.js`. Runs fully in the browser. No server, no database, no login, no network requests, no cookies, no storage.

## 2. Threat model
| Item | Assessment |
|---|---|
| Attack surface | Only the form inputs on two pages. |
| Trust boundary | User input → JavaScript in the same browser. Nothing leaves the user's device. |
| Sensitive data | Body data (weight, height, age, body fat) — stays in page memory only, never stored or sent. |
| What an attacker could gain | Nothing beyond their own browser tab: there is no server or other users' data. |

## 3. Checks
| Area | Status | Notes |
|---|---|---|
| Authentication / authorization | NOT APPLICABLE | No accounts. |
| Database / API security | NOT APPLICABLE | None exists. |
| Input validation | IMPLEMENTED, TESTED (PASS) | All numeric inputs converted with `Number()` and range-checked; empty / NaN rejected (Playwright tests). Drop-down values checked (`findArea` returns `null` for unknown). |
| XSS (cross-site scripting) | REVIEWED — PASS | `innerHTML` is only used with data from `data.js` and computed numbers; user text is never inserted. Error messages use `textContent`. Numbers pass through `Number()`, so no text can reach the HTML. Semgrep XSS rules: 0 findings. |
| Secrets | TESTED — PASS | Gitleaks: no leaks. No keys or passwords exist in the project. |
| Dependencies | NOT APPLICABLE | The website has zero dependencies (Trivy not needed). |
| Privacy | PASS | No data saved or sent. |
| Information disclosure | PASS | No server, no stack traces. |

## 4. Tools run (real results in `test-results/security/`)
| Tool | Version | Command | Result |
|---|---|---|---|
| Semgrep Community Edition | 1.186.0 | `semgrep scan --config p/javascript --config p/xss --config p/secrets --metrics=off --exclude test-results --json --output test-results\security\semgrep.json .` | 104 rules, 7 files, **0 findings** |
| Gitleaks | 8.30.1 | `gitleaks dir . --report-path test-results\security\gitleaks.json --report-format json --no-banner` | **no leaks found** |

## 5. Findings and fixes
No security vulnerabilities found.

## 6. Not tested / remaining risks
- OWASP ZAP: NOT RUN — the site is static files with no server or HTTP endpoints to attack.
- Source protection / obfuscation: NOT APPLIED on purpose — this is a college project whose source must be readable for the discussion. If it is ever published as a real product, minify the JS and host it with HTTPS and security headers (Content-Security-Policy `default-src 'self'`, `X-Content-Type-Options: nosniff`).
- Gym data in `data.js` is public by design (it is shown on the page).

Never claim "fully secure": this report covers the checks above only.
