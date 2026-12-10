# Office OT Tracker (React + Vite)

Attendance, overtime and salary estimate. All data stays in your browser (`localStorage`); there is no server.
This is the React + Vite version of the original single-file `index.html`, with the same design.

## Run it

```bash
npm install
npm run dev        # development server
npm run build      # production build in dist/
npm run preview    # try the production build locally
npm test           # 31 automatic tests
```
Node 18 or newer.

## Put it online

The build output (`dist/`) is a plain static site.

* **Vercel / Netlify:** push this folder to GitHub, import the repository, keep the defaults
  (build command `npm run build`, output folder `dist`).
* **GitHub Pages:** build locally (`npm run build`) and publish the `dist/` folder. Paths are relative, so a sub-folder address works.
* Use **HTTPS** (all of the above do). The PIN lock needs a secure connection; on plain `http://` it cannot be turned on.

## Things to know

* **Backups:** Settings → Backup. Browser data can be lost if the browser storage is cleared. Download a backup now and then.
  Backup files contain your salary and payment numbers: keep them private.
* **PIN lock** is a privacy lock for this device, not strong protection: someone who can open the browser's storage can still try to guess a 4-digit PIN offline.
* **"Login with Gmail"** on the welcome screen is not a real Google sign-in. It only saves the e-mail you type, on this device (same as the original).
* **Auto Import:** `.xlsx`, `.csv/.tsv/.txt`, pasted text and screenshots. Old `.xls` / `.ods` files must be saved as `.xlsx` first.
  Screenshot reading runs fully in your browser with the files in `public/tesseract/` (about 11 MB, loaded only when you import a screenshot).
* Tilawat audio in the dua pages needs internet (everyayah.com, server8.mp3quran.net).
* Namaz times: the "Asr: Hanafi/Shafi" setting is stored but, as in the original, the calculation always uses the Hanafi rule.

## Layout

```
src/lib/         logic without screens: hours/overtime (core.js), state changes (actions.js, wallet.js),
                 storage + backup cleaning (storage.js), PIN (lock.js), QR (qr.js), import (importer.js, importIO.js),
                 canvas painters for the cards (idpaint.js, qrpaint.js, paycard.js, badge.js, sharecard.js), prayer times (namaz.js)
src/components/  one file per screen or overlay
public/tesseract OCR engine and English data, self-hosted (see its README.txt and SHA256SUMS.txt)
tests/           app-level tests (simulated browser) and logic tests
FIXES.md         every difference from the original: bugs fixed, security changes, what was left as is
```

## Security notes

* A Content-Security-Policy in `index.html` allows only this site's own scripts, plus the two audio hosts. No third-party scripts, fonts or CDNs are loaded.
* Text typed by the user is always rendered as text, never as HTML.
* Backups are checked and cleaned when restored (wrong types removed, only safe image types kept, the PIN is never imported).
* `npm audit` reports advisories that come from `exceljs`'s Node-only helpers (zip/glob tools). They are not part of the browser bundle that is shipped (checked), but they appear when you run `npm audit`.
