# Office OT Tracker (React 18 + Vite 5 + TypeScript)

Exact 1:1 technical migration of `Office_OT_Tracker.html` into a modular React 18 + Vite 5 + TypeScript architecture, preserving 100% of the original design, calculations, 60-minute `HH.MM` formatting, `'otv1'` `localStorage` compatibility, and features.

## Folder Structure
- `src/app/` — Entry (`main.tsx`, `App.tsx`)
- `src/components/layout/` & `src/components/common/` — Layout shell, overlays, and modal portals
- `src/engine/` — preserved legacy runtime engine (`trackerEngine.ts`, `@ts-nocheck`, excluded from lint). All app logic and UI rendering currently live here.
- `src/styles/` — Exact preserved CSS (`globals.css`)

## Commands
```bash
npm install
npm run dev
npm run lint
npx tsc --noEmit
npm run build
```

## Security notes
- Backup restore normalises settings (types, enums, photo format) and strips unknown/prototype keys from imported data.
- Excel import/export uses `@e965/xlsx` (SheetJS 0.20.3, published with npm provenance) and OCR uses `tesseract.js` 5.1.1. Both are bundled with the app; the OCR worker, wasm core and English model are self-hosted in `public/ocr/` (copied from `node_modules` by `scripts/copy-ocr-assets.mjs` on `predev`/`prebuild`). No third-party CDN is needed at runtime for these features.
- `vercel.json` sets basic security headers. A strict script CSP needs the inline `onclick` handlers in the engine to be migrated first.

## Tests
- `npm test` — fast jsdom smoke test (engine mount + backup restore hardening).
- `python3 tests/e2e.py` — real Chromium test (needs `pip install playwright && playwright install chromium`, and `npm run build` first): restore round-trip, Excel (.xlsx/.xls/.ods) import in the Asia/Dhaka timezone, screenshot OCR, `.xlsx` export, and a check that no external network requests are made.
- `npm run lint` also enforces real-bug rules (undefined names, duplicate keys) on the legacy engine.
