# REPORT: site-2027-look

Branch: `antigravity/site-2027-look`  
Task: `TASK-site-2027-look.md`  
Pushed / deployed: **No** (local commit only).

## What changed
- Created one shared pair at the site root (leaving `index.html` untouched):
  - `site-2027.js`: mirrors `window.cfdMonthColors` from `index.html` (`localStorage` key `cfd_month_colors` immediately before paint, then `/training-2027.json` with orange `#F26A1B` fallback), and sets `--cfd-on-accent` (`#ffffff` vs `#0a0c0f` via WCAG relative luminance) plus `--cfd-accent-soft` and `--cfd-accent-ring` so buttons/chips pass 4.5:1 in every month.
  - `site-2027.css`: dark 2027 look tokens and shared hub/utility components (`#0c0e11` page, `#16191e` cards with `#2b3038` border, 14px radius, 4px top accent edge, contrast-scrimmed 120deg gradient header band, uppercase section labels with fading accent line, pill chips, solid uppercase accent buttons, info card, table/field/button/pill utilities, mobile breakpoint at 768px). **All rules wrapped in `@media screen`.**
- Group A hub pages updated to use `site-2027.js` + `site-2027.css` (removed old inline red/gold `<style>` and Oswald/Source Sans 3 font links; updated `<header class="hero">` to the horizontal 2027 band while keeping `id="patch"`, `data-report`, `data-staff-only`, links, and all `<script>` logic unchanged):
  - `monthly-evaluations/index.html`
  - `training-courses/index.html`
  - `equipment-courses/index.html`
- Group B shared form stylesheets restyled by appending `@media screen { ... }` 2027 dark overrides (original rules and `@media print` kept untouched; signature pad `.rp-sig` and garment drawings `.gi-view` kept on `#fff`; pin badges `.gi-pin b, .gi-pinicon b` pinned to `#12151a` fill with `#fff` text):
  - `reports/monthly/report.css` (inserted right before the untouched `@media print` line)
  - `reports/requests/requests.css`
  - `reports/gear/gear.css`
- Group B form pages linked `site-2027.js?v=2026-12-28a` and `site-2027.css?v=2026-12-28a`, updated `theme-color` to `#0c0e11`, and bumped `?v=2026-12-28a` on `report.css`, `requests.css`, and `gear.css` (all `<script>` logic and JS `?v=` params untouched):
  - `gear-inspection/index.html`
  - `training-request/index.html`
  - `equipment-checkout/index.html`
  - `book-checkout/index.html`
  - `repair-request/index.html`
  - `firefighter-report/page1.html`
  - `rescue-driver-report/page1.html`
  - `engine-driver-report/page1.html`
  - `aerial-report/page1.html`
  - `aoic-report/page1.html`
- `sw.js`: bumped line 2 comment and `CACHE_NAME` from `1.23` to `1.24`, added `/site-2027.css` and `/site-2027.js` to `FILES_TO_CACHE`.

## Files created / modified
Created:
- `site-2027.js`
- `site-2027.css`
- `REPORT-site-2027-look.md`
- `qa-shots/*.png` (39 screenshots)

Modified:
- `monthly-evaluations/index.html`
- `training-courses/index.html`
- `equipment-courses/index.html`
- `reports/monthly/report.css`
- `reports/requests/requests.css`
- `reports/gear/gear.css`
- `gear-inspection/index.html`
- `training-request/index.html`
- `equipment-checkout/index.html`
- `book-checkout/index.html`
- `repair-request/index.html`
- `firefighter-report/page1.html`
- `rescue-driver-report/page1.html`
- `engine-driver-report/page1.html`
- `aerial-report/page1.html`
- `aoic-report/page1.html`
- `sw.js`

Out-of-scope directories untouched: `index.html`, `training-sheets/`, `premade-sheets/`, `cfd-preplan/`, `magazine/`, `divisionscan/`, `g/`.

## QA verification (`http://127.0.0.1:8765`, Playwright Chromium)

### All 13 pages in scope — screenshots, overflow & console errors
Note: Served locally, `/training-2027.json` resolves January 2027 (`#2F80ED`) as the active month accent on all 13 pages.

| Page | 390px shot | 1400px shot | Overflow 390 / 1180 / 1400 (`scrollWidth`/`innerWidth`) | New console errors |
|---|---|---|---|---|
| `monthly-evaluations/` | `qa-shots/monthly-evaluations-390.png` | `qa-shots/monthly-evaluations-1400.png` | 375/390, 1165/1180, 1385/1400 | 0 (same pre-existing CORS error on `https://career.fdtraining.org/safety/board.json`) |
| `training-courses/` | `qa-shots/training-courses-390.png` | `qa-shots/training-courses-1400.png` | 375/390, 1165/1180, 1385/1400 | 0 |
| `equipment-courses/` | `qa-shots/equipment-courses-390.png` | `qa-shots/equipment-courses-1400.png` | 375/390, 1180/1180, 1400/1400 | 0 |
| `gear-inspection/` | `qa-shots/gear-inspection-390.png` | `qa-shots/gear-inspection-1400.png` | 375/390, 1165/1180, 1385/1400 | 0 |
| `training-request/` | `qa-shots/training-request-390.png` | `qa-shots/training-request-1400.png` | 375/390, 1165/1180, 1385/1400 | 0 |
| `equipment-checkout/` | `qa-shots/equipment-checkout-390.png` | `qa-shots/equipment-checkout-1400.png` | 375/390, 1165/1180, 1385/1400 | 0 |
| `book-checkout/` | `qa-shots/book-checkout-390.png` | `qa-shots/book-checkout-1400.png` | 375/390, 1165/1180, 1385/1400 | 0 |
| `repair-request/` | `qa-shots/repair-request-390.png` | `qa-shots/repair-request-1400.png` | 375/390, 1165/1180, 1385/1400 | 0 |
| `firefighter-report/page1.html` | `qa-shots/firefighter-report-390.png` | `qa-shots/firefighter-report-1400.png` | 375/390, 1165/1180, 1385/1400 | 0 |
| `rescue-driver-report/page1.html` | `qa-shots/rescue-driver-report-390.png` | `qa-shots/rescue-driver-report-1400.png` | 375/390, 1165/1180, 1385/1400 | 0 |
| `engine-driver-report/page1.html` | `qa-shots/engine-driver-report-390.png` | `qa-shots/engine-driver-report-1400.png` | 375/390, 1165/1180, 1385/1400 | 0 |
| `aerial-report/page1.html` | `qa-shots/aerial-report-390.png` | `qa-shots/aerial-report-1400.png` | 375/390, 1165/1180, 1385/1400 | 0 |
| `aoic-report/page1.html` | `qa-shots/aoic-report-390.png` | `qa-shots/aoic-report-1400.png` | 375/390, 1165/1180, 1385/1400 | 0 |

Extra verification shots:
- `qa-shots/monthly-evaluations-staff-1400.png` (all 5 cards visible via `fd-staff` class)
- `qa-shots/sample-june-monthly-evaluations-1400.png` (June `#D9A404` theme)
- `qa-shots/sample-orange-firefighter-report-1400.png` (Orange `#F26A1B` fallback theme)
- `qa-shots/sample-gear-map-1400.png` (garment drawings verified crisp on white `#fff` background)
- `qa-shots/sample-training-request-gpstc-1400.png` (GPSTC course option card selected)
- `qa-shots/sample-ratings-1400.png` (Satisfactory green + Needs Improvement `#b84d00` + amber partial step pill)
- `qa-shots/sample-signature-1400.png` (captured while `scroll-behavior: smooth` was still mid-scroll; did not reach `#s-sign` before capture)

### Print emulation proof (before vs after, `media: "print"`, `1000x900`, `fullPage: true`)
SHA-256 hashes matched **byte-for-byte** on all three tested forms:

| Form | Before | After | Size | SHA-256 identical |
|---|---|---|---|---|
| `firefighter-report/page1.html` | `qa-shots/print-before-firefighter-report.png` | `qa-shots/print-after-firefighter-report.png` | 594,443 B | **True** |
| `gear-inspection/` | `qa-shots/print-before-gear-inspection.png` | `qa-shots/print-after-gear-inspection.png` | 1,557,528 B | **True** |
| `training-request/` | `qa-shots/print-before-training-request.png` | `qa-shots/print-after-training-request.png` | 192,430 B | **True** |

### Console errors (baseline untouched vs after)
- `monthly-evaluations/`:
  - Baseline: `/favicon.ico` 404 (not present in repo), CORS block on `https://career.fdtraining.org/safety/board.json`, `net::ERR_FAILED` for that fetch.
  - After: exact same CORS / `net::ERR_FAILED` on `https://career.fdtraining.org/safety/board.json` (plus favicon when first visited). Zero new errors.
- All other 12 pages: **0 console errors** before and **0 console errors** after.

### Contrast audit (computed foreground/background via Playwright, threshold >= 4.5:1)
Checked across `monthly-evaluations/` (hub, with `fd-staff`), `firefighter-report/page1.html` (eval), and `training-request/` (request):

| Month scheme | Accent | Min ratio (hub / eval / request) | Failures (< 4.5:1) |
|---|---|---|---|
| January | `#2F80ED` | 5.06 / 5.06 / 5.06 | 0 |
| June | `#D9A404` | 7.37 / 7.37 / 7.37 | 0 |
| August | `#8B5CF6` | 4.62 / 4.62 / 4.62 | 0 |
| Orange fallback | `#F26A1B` | 6.39 / 6.39 / 6.39 | 0 |

## What could not be checked locally
- Authenticated `career.fdtraining.org` session: `monthly-evaluations/` hides the 4 `[data-staff-only]` cards locally because `https://career.fdtraining.org/safety/board.json` is blocked by CORS from `127.0.0.1:8765` (tested visually by toggling `fd-staff` in Playwright instead).
- No local sign-in gate blocks the 13 pages in scope on `127.0.0.1` (all 13 render their full forms/hubs).
- Live Resend email submission, Career Portal PDF filing (`CFDPortal.file`), and iOS Safari service worker upgrade (`v1.23` -> `v1.24`).
- `sample-signature-1400.png` did not capture `#s-sign` because of smooth scrolling timing (white `#fff` background on `.rp-sig` is verified in CSS and in `print-after-firefighter-report.png`).
