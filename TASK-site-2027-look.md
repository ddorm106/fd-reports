# TASK (Antigravity): bring the other fdtraining.org pages to the homepage's 2027 look

Branch `antigravity/site-2027-look` (this worktree, cut from `claude/home-2027-look`). Work ONLY in this folder. No pushes, no deploys, no wrangler, no live site. Commit with messages starting `[antigravity]`.

Sgt. Dorman: "can you update the ui and css on the other tabs career portal, monthly evals, ppe gear inspection and so on" and "all but the training sheets".

## The look to match
`index.html` in this folder is the approved 2027 homepage: read its `<style>` block and the small `<script>` at the top of `<head>` (`window.cfdMonthColors`). Dark page (#0c0e11), cards #16191e with a 1px #2b3038 border, 14px radius and a colored top edge, bold white headings, uppercase letter-spaced section labels with a fading accent line, pill chips, solid accent buttons with uppercase text, a header band with a 120deg gradient (deep -> dark accent -> accent). The accent is NOT fixed: it follows the month (January blue #2F80ED ... ) from `/training-2027.json`, with department orange #F26A1B as the fallback.

## Pages in scope
A. Hub pages with their own inline `<style>` (old red #e8394f / gold #e6a817 look): `monthly-evaluations/index.html`, `training-courses/index.html`, `equipment-courses/index.html`.
B. Form pages on the shared stylesheets `reports/monthly/report.css`, `reports/requests/requests.css`, `reports/gear/gear.css` (old slate #2c3e50 look): `gear-inspection/`, `training-request/`, `equipment-checkout/`, `book-checkout/`, `repair-request/`, and the evaluation forms `firefighter-report/`, `rescue-driver-report/`, `engine-driver-report/`, `aerial-report/`, `aoic-report/` (pageN.html) which use report.css.

## NOT in scope (do not open or change)
`training-sheets/`, `premade-sheets/`, `cfd-preplan/`, `magazine/`, `divisionscan/`, `g/`, `index.html` (already done), anything outside this folder. The Career Portal is a different codebase and is not part of this task.

## How
1. Make ONE shared pair at the site root: `site-2027.css` (the tokens and the shared pieces: page, header band, section label, card, chips, buttons, form fields, tables, status pills) and `site-2027.js` (applies the month colors exactly as index.html does: last visit's colors from localStorage key `cfd_month_colors` at once, then `/training-2027.json`; orange fallback; sets `--cfd-red`, `--cfd-red-glow`, `--cfd-gold`, `--cfd-gold-dim`, `--hd-deep`, `--hd-ad` on `:root`). Do not change index.html to use them.
2. A pages: replace the old inline look with the shared file plus a small page-specific remainder. B pages: restyle through the three shared stylesheets (and link `site-2027.css` + `site-2027.js` from each page).
3. Bump every `?v=` you touch and the cache version in `sw.js` (line 2 and CACHE_NAME, 1.23 -> 1.24); add the two new files to FILES_TO_CACHE if the others of their kind are listed there.

## Hard rules
- LOOK ONLY. No change to what any page does: do not touch `<script>` logic, form field `name`/`id`/`class` hooks that scripts or CSS selectors use, sign-in gate scripts, fetch URLs, or the order/meaning of fields. If a class must be renamed to restyle, don't: add a class instead.
- PRINT AND PDF MUST NOT CHANGE. The evaluation and request forms are printed / saved as PDF. Everything inside `@media print` stays exactly as it is, and every new dark-theme rule must be screen-only (wrap in `@media screen` or prove print is unaffected). Signature pads and canvases must stay readable (a signature canvas keeps a white background).
- Text must pass 4.5:1 contrast in every month color (check January #2F80ED, June #D9A404, August #8B5CF6 and the orange fallback).
- Phone first: these are filled in on phones and iPads. Check 390 px wide and 1180 px wide (iPad landscape) and 1400 px.
- No new dependencies, no web fonts that the homepage does not already use, no images added. Do not invent text, names or data.

## Done when (write it in `REPORT-site-2027-look.md` in this folder)
- For EVERY page in scope: an after screenshot at 390 px and at 1400 px under `qa-shots/` (serve this folder with `python3 -m http.server` on 127.0.0.1 and open the pages; some pages show a sign-in gate locally: say which, and show what could be seen), zero console errors that were not there before (say which errors exist on the untouched page).
- For three forms (one evaluation pageN, gear-inspection, training-request): a PDF or print-emulation screenshot before and after, proving print did not change.
- A list of every file changed, and anything you could not check.
