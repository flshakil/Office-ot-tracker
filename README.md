# Office OT Tracker (React 18 + Vite 5 + TypeScript)

Exact 1:1 technical migration of `Office_OT_Tracker.html` into a modular React 18 + Vite 5 + TypeScript architecture, preserving 100% of the original design, calculations, 60-minute `HH.MM` formatting, `'otv1'` `localStorage` compatibility, and features.

## Folder Structure
- `src/app/` — Entry (`main.tsx`, `App.tsx`)
- `src/types/` — Strict TypeScript interfaces (`tracker.ts`)
- `src/utils/` — Centralized time & OT calculation utilities (`time.ts`, `otCalc.ts`)
- `src/services/storage/` — Typed `'otv1'` localStorage adapter (`otStorage.ts`)
- `src/components/layout/` & `src/components/common/` — Layout shell, overlays, and modal portals
- `src/engine/` — StrictMode-safe preserved runtime engine (`trackerEngine.ts`)
- `src/styles/` — Exact preserved CSS (`globals.css`)

## Commands
```bash
npm install
npm run dev
npm run lint
npx tsc --noEmit
npm run build
```
