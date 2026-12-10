# Test Summary — GymMatch

- **Date:** 2026-12-06
- **Environment:** Windows 11 Pro 10.0.26300, Node.js v26.2.0, Microsoft Edge (installed), run from files (`file://`).
- **Cost:** all tools free and open source — paid tools: NONE.

## Tools
| Tool | Version | Licence / cost | Why this tool |
|---|---|---|---|
| Playwright Test (`@playwright/test`) | 1.65.2 (installed globally on 2026-12-06) | Apache-2.0, free | Approved tool for web UI / end-to-end tests: opens the real pages in a real browser (Edge), clicks, types and checks the results, and can call the page's JS functions directly. |
| Semgrep Community Edition | 1.186.0 | LGPL-2.1, free | Approved static security scanner for JavaScript and XSS patterns. |
| Gitleaks | 8.30.1 | MIT, free | Approved secret scanner. |

## Functional tests (Playwright)
**Command** (run in `GymMatch\tests`):
```powershell
$env:NODE_PATH = (npm root -g); npx --no-install playwright test --config playwright.config.js
```

| Run | Tests | Passed | Failed | Skipped | Exit code | Raw output |
|---|---|---|---|---|---|---|
| Run 1 (first version) | 14 | 14 | 0 | 0 | 0 | `playwright-output-run1.txt` |
| Run 2 (after visual fixes) | 15 | 15 | 0 | 0 | 0 | `playwright-output-run2.txt`, `playwright-results.json`, `playwright-report/index.html` |

**Result: PASS.** What was tested is listed in `explain/FILE_EXPLANATIONS/tests.md` (home navigation, all gym logic functions, gym ranking and plan, all diet formulas and validation, phone width, dark-mode fields).

## Visual review
Screenshots in `screenshots/` (home, gym results, diet results, phone). Problems found by looking at them and fixed before Run 2:
1. Form fields looked black when Windows was in dark mode → fixed in `style.css` (`color-scheme: light`, white field background) + new test.
2. A very close gym showed "about 0 min by car" → `getTravelMinutes` now returns at least 1 + new test.
3. "Daily macros" heading touched the content above → added spacing.

## Security
| Tool | Command | Result | Evidence |
|---|---|---|---|
| Semgrep | `semgrep scan --config p/javascript --config p/xss --config p/secrets --metrics=off --exclude test-results --json --output test-results\security\semgrep.json .` | 0 findings (104 rules, 7 files) — PASS | `security/semgrep.json` |
| Gitleaks | `gitleaks dir . --report-path test-results\security\gitleaks.json --report-format json --no-banner` | no leaks — PASS | `security/gitleaks.json` |

## Not tested
| Category | Status | Reason |
|---|---|---|
| Firefox / Safari (WebKit) | NOT TESTED | Only Edge (Chromium) is installed; Playwright's own browsers were not downloaded. |
| Performance / load (k6) | NOT APPLICABLE | Static pages, no server. Every test page responded in under 1 s. |
| OWASP ZAP | NOT APPLICABLE | No server or HTTP endpoints. |
| Real gym data accuracy | NOT TESTED | Gyms are sample data; the team must verify real data. |
