# What changed compared with the original index.html

Design: the original CSS is copied unchanged. Screens that draw on a canvas (cards, badge, share card) use the original drawing code.
Where the original's own code could be run next to the new code (print pages, report text, share card, card painters, import parser),
the outputs were compared and matched; see "How it was checked" at the end.

## Bugs fixed (these were in the original)

| Area | Problem in the original | Now |
|---|---|---|
| QR codes | The hand-written encoder produced codes **no scanner could read** once the text was about 135 bytes or more (e.g. a normal contact card), and silently cut longer text. | Uses the `qrcode-generator` package; 13 test payloads (17 to 1115 bytes, including Bengali) were read back correctly by an independent decoder. |
| PIN lock | At start-up the code ran `S.lock=null`, so the PIN was erased on the next page load and never protected anything. | The lock really locks the app and also re-locks after 30 s in the background. |
| Forgot PIN | Said "delete all data" but left loans, lends, expenses, blood log and salary-received data. | Deletes everything. |
| Print pages | (Early port draft only) dots instead of amounts when "hide salary" was on. Matches the original now: print pages show real amounts. | Same as original. |
| Auto Import | A title such as "Attendance Report November 2026" was read as 20 November 2026 and added a fake row. | Ignored. |
| Auto Import | Excel colours were matched by absolute row number but rows were read from the first used row, so red rows could shift. | Same row numbering for both. |
| Auto Import | Whatever was typed in the preview was saved. | Dates and HH:MM times are checked first. |
| Ids | Loans/expenses/payments used only `Date.now()`; two quick saves could get the same id. | Ids are always unique. |
| Copy number | Said "Copied" even when the browser blocked clipboard access. | Says so when copying failed. |
| Rendering | `snapFor()` saved data while a screen was being drawn. | Pure calculation; no saving during drawing. |
| Records | Check-in/out and edits changed record objects in place. | Every change creates a new object (the old state is never modified). |

## Security changes

* No code from the internet: `xlsx@0.18.5` (known vulnerabilities) and `tesseract.js` were loaded from public CDNs without integrity checks. Now `exceljs` is bundled and loaded only when needed, and the OCR worker, WASM core and English data are in `public/tesseract/` (SHA-256 list included).
* Content-Security-Policy added (own scripts only, two audio hosts).
* PIN: new PINs use PBKDF2-SHA-256 (250,000 rounds, random salt) instead of one fast hash; old PINs still work and are upgraded when used; 30 s wait after 5 wrong tries (doubling); the PIN is never exported in a backup and a restored backup cannot replace it.
* Restoring a backup: 5 MB limit, structure checked, bad records removed, only png/jpeg/webp/gif photos accepted. Photos chosen for the ID card are re-encoded to a small JPEG.
* vCard fields are escaped, so a line break or `;` in a name cannot add extra fields to the QR contact card.
* Spreadsheet export stores text as text (a note beginning with "=" is not evaluated).
* Files larger than 15 MB are refused by Auto Import.
* All user text is shown as text (React escapes it); the original built HTML strings.

## Left as in the original (not changed on purpose)

* "Login with Gmail" is only a label stored on the device (not real sign-in).
* A 4-digit PIN stays a privacy lock only.
* Asr setting ("Hanafi / Shafi") is not used by the prayer-time calculation.
* Salary is hidden each time the app opens.

## Differences you may notice

* Old `.xls` and `.ods` files are not accepted by Auto Import (save as `.xlsx` or CSV).
* Changing the language rebuilds the screen (any half-typed form is cleared).
* "Print / PDF" opens the browser's print dialog for the print layout, as before; "Save as PDF" is a choice inside that dialog.

## How it was checked

* `npm test`: 31 tests. 17 drive the whole app in a simulated browser (first run, check in/out, records with undo, calendar, import, print layout, settings, backup restore, PIN lock and wrong PIN, forgot-PIN wipe, wallet, Bengali, dua popup, namaz/ID/QR/payment screens); 14 test the logic modules.
* Lint (ESLint with the React and hooks rules): no errors, no warnings.
* Comparisons with the original file's own code, same data in both: monthly report print, salary slip, expense (month and year), loan, lend and leave prints (text identical); report text; share-card, badge, three ID-card templates (front and back), QR card and payment card (identical drawing commands; only the QR dots differ because the encoder was replaced); import parser (CSV, TSV, pasted text, Excel grid; identical).
* Real files: an .xlsx with date cells, time cells and a red row, and a PNG screenshot read with the bundled OCR data, were imported correctly.

## Not tested

* In a real browser on a phone (no browser was available here). Please open it once and compare with the old page side by side.
* OCR from a camera photo of a printed sheet: only a clean generated screenshot was tried.
