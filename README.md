# Office OT Tracker (Vite + React)

Phase 1: the app now runs on Vite + React. The original application code is
unchanged (`public/app-legacy.js`) and the original styles are unchanged
(`src/legacy/style.css`). Behavior and look are identical to the single-file version.

## Run
    npm install
    npm run dev        # development
    npm run build      # production build into dist/
    npm run preview    # serve dist/ locally

## Deploy on Vercel
1. Put these files at the root of a GitHub repository.
2. Vercel: Add New > Project > import the repo. Vercel detects Vite automatically
   (Build command `npm run build`, Output directory `dist`). Click Deploy.

## Structure
    index.html               page shell (same markup the old script expects)
    src/main.jsx             React entry
    src/LegacyHost.jsx       React component that starts the original app
    src/legacy/style.css     original CSS, unchanged
    public/app-legacy.js     original JavaScript, unchanged

## Next phases
- Phase 2: security hardening (validate saved data and backups, escape output, crash screen)
- Phase 3: move each page into real React components, with the same parity tests
